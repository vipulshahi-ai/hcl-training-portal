/* Faculty-entered class attendance. Only the selected source column is written. */
function attendanceSource_() {
  return SpreadsheetApp.openById('1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs');
}
function attendanceClass_(b) {
  if (['GU', 'GCET'].indexOf(b.campus) < 0) fail_(400, 'Select GU or GCET.');
  var date = String(b.date || '');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    fail_(400, 'Select a valid class date.');
  var sheet = attendanceSource_().getSheetByName(b.campus),
    rows = sheet.getDataRange().getDisplayValues(),
    head = rows[0],
    index = -1,
    duration = null;
  if (head[0] !== 'Name' || head[1] !== 'ID')
    fail_(409, 'The source roster headings changed. Review the original workbook.');
  head.slice(2).forEach(function (h, i) {
    if (!h) return;
    var parsed = attendanceHeader_(h);
    if (parsed.date === date) {
      if (index >= 0) fail_(409, 'Duplicate class dates in the source.');
      index = i + 2;
      duration = parsed.duration_hours;
    }
  });
  var seen = {},
    students = [];
  rows.slice(1).forEach(function (row, i) {
    if (
      !row.some(function (v) {
        return String(v).trim();
      })
    )
      return;
    var hcl = String(row[1] || '')
        .trim()
        .toUpperCase(),
      name = String(row[0] || '').trim();
    if (!name || !/^HCLTFP[0-9]+$/.test(hcl) || seen[hcl])
      fail_(409, 'Review the missing or duplicate source student ID.');
    seen[hcl] = true;
    var raw = index < 0 ? '' : String(row[index] || '').trim(),
      states = {
        present: 'PRESENT',
        absent: 'ABSENT',
        '': 'UNMARKED',
        holiday: 'EXCLUDED',
        'no class': 'EXCLUDED',
        drop: 'DROP',
      };
    if (!(raw.toLowerCase() in states))
      fail_(409, 'Review an unrecognized source attendance status.');
    students.push({
      hcl_id: hcl,
      name: name,
      state: states[raw.toLowerCase()],
      source_status: raw,
      row: i + 2,
    });
  });
  if (!students.length) fail_(409, 'No source students were found.');
  return {
    sheet: sheet,
    rows: rows,
    column: index < 0 ? null : index + 1,
    date: date,
    campus: b.campus,
    duration_hours: duration,
    students: students,
    revision: hash_(JSON.stringify({ head: head, students: students })),
  };
}
function attendanceClassPublic_(view) {
  return {
    date: view.date,
    campus: view.campus,
    duration_hours: view.duration_hours,
    exists: view.column !== null,
    revision: view.revision,
    students: view.students.map(function (s) {
      return { hcl_id: s.hcl_id, name: s.name, state: s.state, source_status: s.source_status };
    }),
  };
}
function attendanceRoute_(ctx, path, method, b) {
  if (path === '/admin/attendance/classes' && method === 'GET') {
    var book = attendanceSource_(),
      classes = [];
    ['GU', 'GCET'].forEach(function (campus) {
      var sheet = book.getSheetByName(campus),
        head = sheet.getDataRange().getDisplayValues()[0];
      head.slice(2).forEach(function (h) {
        if (h) {
          var parsed = attendanceHeader_(h);
          classes.push({
            campus: campus,
            date: parsed.date,
            duration_hours: parsed.duration_hours,
          });
        }
      });
    });
    return {
      classes: classes.sort(function (a, b) {
        return b.date.localeCompare(a.date);
      }),
    };
  }
  if (path === '/admin/attendance/load' && method === 'POST')
    return attendanceClassPublic_(attendanceClass_(b));
  if (path === '/admin/attendance/save' && method === 'POST') {
    var hours = Number(b.duration_hours);
    if ([1, 2, 3].indexOf(hours) < 0) fail_(400, 'Select a class duration of 1, 2 or 3 hours.');
    syncRoster_(ctx, true);
    var view = attendanceClass_(b);
    if (!b.revision || b.revision !== view.revision)
      fail_(409, 'The source roster or this class changed. Reload the class before saving.');
    var input = b.students;
    if (!Array.isArray(input) || input.length !== view.students.length)
      fail_(400, 'Attendance must include every loaded student.');
    var states = {},
      values = {
        PRESENT: 'Present',
        ABSENT: 'Absent',
        UNMARKED: '',
        EXCLUDED: 'No Class',
        DROP: 'Drop',
      };
    input.forEach(function (s) {
      if (states[s.hcl_id] || !Object.prototype.hasOwnProperty.call(values, s.state))
        fail_(400, 'Use one valid attendance status per student.');
      states[s.hcl_id] = s.state;
    });
    if (
      view.students.some(function (s) {
        return !Object.prototype.hasOwnProperty.call(states, s.hcl_id);
      })
    )
      fail_(409, 'The student list changed. Reload the class.');
    var column = view.column || view.rows[0].length + 1,
      sheet = view.sheet;
    if (column > sheet.getMaxColumns())
      sheet.insertColumnsAfter(sheet.getMaxColumns(), column - sheet.getMaxColumns());
    var parts = view.date.split('-'),
      header =
        parts[2] +
        '-' +
        parts[1] +
        '-' +
        parts[0] +
        ' (' +
        hours +
        (hours === 1 ? ' Hr.)' : ' Hrs.)');
    var byRow = {};
    view.students.forEach(function (s) {
      byRow[s.row] = s;
    });
    var cells = Array.from({ length: view.rows.length }, function (_, i) {
      var s = byRow[i + 1];
      return [
        i === 0
          ? header
          : s
            ? states[s.hcl_id] === s.state
              ? s.source_status
              : values[states[s.hcl_id]]
            : view.column
              ? view.rows[i][view.column - 1] || ''
              : '',
      ];
    });
    sheet.getRange(1, column, cells.length, 1).setValues(cells);
    SpreadsheetApp.flush();
    var imported;
    try {
      imported = syncRoster_(ctx);
    } catch (e) {
      fail_(
        503,
        'The source class was saved, but the dashboard refresh did not finish. Use Refresh attendance roster before retrying.',
      );
    }
    var id = view.campus + ':' + view.date;
    put_(ctx, 'class_sessions', id, {
      session_id: id,
      campus: view.campus,
      date: view.date,
      duration_hours: hours,
      source_column: column,
      updated_at: now_(),
    });
    return finishWrite_(ctx, 'faculty', 'save_class_attendance', id, {
      message: 'Class attendance saved and dashboards refreshed.',
      class: attendanceClassPublic_(attendanceClass_(b)),
      imported: imported,
    });
  }
  fail_(404, 'Attendance action not found.');
}
