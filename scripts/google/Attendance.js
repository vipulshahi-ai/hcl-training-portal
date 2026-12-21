/* The original workbook is read-only. Faculty class entries use the private registry. */
function attendanceSource_() {
  return SpreadsheetApp.openById('1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs');
}
function attendanceClass_(ctx, b) {
  if (['GU', 'GCET'].indexOf(b.campus) < 0) fail_(400, 'Select GU or GCET.');
  var date = String(b.date || '');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    fail_(400, 'Select a valid class date.');
  var rows = attendanceSource_().getSheetByName(b.campus).getDataRange().getDisplayValues(),
    head = rows[0],
    index = -1,
    duration = null;
  if (head[0] !== 'Name' || head[1] !== 'ID')
    fail_(409, 'The source roster headings changed. Review the original workbook.');
  head.slice(2).forEach(function (h, i) {
    if (!h) return;
    var p = attendanceHeader_(h);
    if (p.date === date) {
      if (index >= 0) fail_(409, 'Duplicate class dates in the source.');
      index = i + 2;
      duration = p.duration_hours;
    }
  });
  var current = table_(ctx, 'class_sessions').data[b.campus + ':' + date],
    manual = current && current.origin === 'PORTAL',
    profiles = records_(ctx, 'students'),
    ledger = records_(ctx, 'attendance'),
    seen = {},
    students = [];
  if (manual) duration = current.duration_hours;
  rows.slice(1).forEach(function (row) {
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
    var profile = profiles.find(function (p) {
      return p.hcl_id === hcl;
    });
    if (!profile) fail_(409, 'Refresh the attendance roster before marking a newly added student.');
    var saved =
        manual &&
        ledger.find(function (r) {
          return r.student_id === profile.student_id && r.date === date;
        }),
      raw = saved ? saved.source_status : index < 0 ? '' : String(row[index] || '').trim();
    var states = {
      present: 'PRESENT',
      absent: 'ABSENT',
      '': 'UNMARKED',
      holiday: 'EXCLUDED',
      'no class': 'EXCLUDED',
      drop: 'DROP',
    };
    if (!(raw.toLowerCase() in states)) fail_(409, 'Review an unrecognized attendance status.');
    students.push({
      student_id: profile.student_id,
      hcl_id: hcl,
      name: name,
      state: states[raw.toLowerCase()],
      source_status: raw,
    });
  });
  if (!students.length) fail_(409, 'No source students were found.');
  return {
    date: date,
    campus: b.campus,
    column: index < 0 ? null : index + 1,
    exists: index >= 0 || !!manual,
    duration_hours: duration,
    students: students,
    revision: hash_(
      JSON.stringify({
        head: head,
        source_cells: rows.map(function (r) {
          return index < 0 ? '' : r[index];
        }),
        manual_revision: manual ? current.updated_at : null,
        students: students,
      }),
    ),
  };
}
function attendanceClassPublic_(v) {
  return {
    date: v.date,
    campus: v.campus,
    duration_hours: v.duration_hours,
    exists: v.exists,
    revision: v.revision,
    students: v.students.map(function (s) {
      return { hcl_id: s.hcl_id, name: s.name, state: s.state, source_status: s.source_status };
    }),
  };
}
function attendanceRoute_(ctx, path, method, b) {
  var exportMatch = path.match(/^\/admin\/attendance\/export\/(GU|GCET)$/);
  if (exportMatch && method === 'GET') return attendanceExport_(ctx, exportMatch[1]);
  if (path === '/admin/attendance/classes' && method === 'GET')
    return {
      classes: records_(ctx, 'class_sessions')
        .map(function (c) {
          return { campus: c.campus, date: c.date, duration_hours: c.duration_hours };
        })
        .sort(function (a, b) {
          return b.date.localeCompare(a.date);
        }),
    };
  if (path === '/admin/attendance/load' && method === 'POST')
    return attendanceClassPublic_(attendanceClass_(ctx, b));
  if (path === '/admin/attendance/save' && method === 'POST') {
    var hours = Number(b.duration_hours);
    if ([1, 2, 3].indexOf(hours) < 0) fail_(400, 'Select a class duration of 1, 2 or 3 hours.');
    syncRoster_(ctx, true);
    var view = attendanceClass_(ctx, b);
    if (!b.revision || b.revision !== view.revision)
      fail_(409, 'The roster or class changed. Reload the class before saving.');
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
      if (
        Object.prototype.hasOwnProperty.call(states, s.hcl_id) ||
        !Object.prototype.hasOwnProperty.call(values, s.state)
      )
        fail_(400, 'Use one valid attendance status per student.');
      states[s.hcl_id] = s.state;
    });
    if (
      view.students.some(function (s) {
        return !Object.prototype.hasOwnProperty.call(states, s.hcl_id);
      })
    )
      fail_(409, 'The student list changed. Reload the class.');
    var stamp = now_(),
      id = view.campus + ':' + view.date,
      folder = folderChild_(
        folderChild_(
          folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.admin), 'Class attendance'),
          view.campus,
        ),
        view.date,
      );
    var artifact = jsonFile_(folder, Utilities.getUuid() + '.json', {
      session_id: id,
      campus: view.campus,
      date: view.date,
      duration_hours: hours,
      students: input,
      saved_at: stamp,
      actor: ctx.actor || 'faculty',
    });
    var existing = records_(ctx, 'attendance');
    view.students.forEach(function (s) {
      var old = existing.find(function (r) {
          return r.student_id === s.student_id && r.date === view.date;
        }),
        key = old ? old.attendance_id : s.student_id + ':' + view.date,
        raw = states[s.hcl_id] === s.state ? s.source_status : values[states[s.hcl_id]];
      put_(ctx, 'attendance', key, {
        attendance_id: key,
        student_id: s.student_id,
        session_id: id,
        date: view.date,
        status: states[s.hcl_id] === 'DROP' ? 'UNMARKED' : states[s.hcl_id],
        source_status: raw,
        duration_hours: hours,
        origin: 'PORTAL',
        updated_at: stamp,
      });
      if (states[s.hcl_id] === 'DROP') {
        var p = table_(ctx, 'students').data[s.student_id];
        p.enrollment_review_required = true;
        put_(ctx, 'students', s.student_id, p);
      }
    });
    put_(ctx, 'class_sessions', id, {
      session_id: id,
      campus: view.campus,
      date: view.date,
      duration_hours: hours,
      source_column: view.column,
      origin: 'PORTAL',
      updated_at: stamp,
      file_id: artifact.file_id,
      artifact: artifact,
    });
    return finishWrite_(ctx, 'faculty', 'save_class_attendance', id, {
      message:
        'Class attendance saved in the portal Sheet and Drive. Student dashboards are updated.',
      class: attendanceClassPublic_(attendanceClass_(ctx, b)),
    });
  }
  fail_(404, 'Attendance action not found.');
}
function attendanceExport_(ctx, campus) {
  var students = records_(ctx, 'students').filter(function(s){return s.campus === campus && reportableStudent_(s);})
    .sort(function(a,b){return a.name.localeCompare(b.name) || a.hcl_id.localeCompare(b.hcl_id);});
  var ids = {}; students.forEach(function(s){ids[s.student_id]=true;});
  var entries = records_(ctx, 'attendance').filter(function(a){return ids[a.student_id];}), dates = {}, values = {};
  records_(ctx, 'class_sessions').filter(function(c){return c.campus === campus;}).forEach(function(c){dates[c.date]=true;});
  entries.forEach(function(a){dates[a.date]=true; values[a.student_id+':'+a.date]=a;});
  var ordered=Object.keys(dates).sort(), labels={PRESENT:'Present',ABSENT:'Absent',EXCLUDED:'No class',UNMARKED:'',DROP:'Drop'};
  return {campus:campus,dates:ordered,rows:students.map(function(s){return {name:s.name,hcl_id:s.hcl_id,statuses:ordered.map(function(d){
    var a=values[s.student_id+':'+d]; if(!a)return '';
    if(String(a.source_status||'').toLowerCase()==='drop')return 'Drop';
    if(String(a.source_status||'').toLowerCase()==='holiday')return 'Holiday';
    return labels[a.status] === undefined ? '' : labels[a.status];
  })};})};
}
