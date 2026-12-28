/* The original workbook is read-only. Faculty class entries use the private registry. */
function attendanceSource_() {
  return SpreadsheetApp.openById('1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs');
}
function attendanceFaculty_(ctx,requested,allowAll) {
  var s=ctx.faculty||{},own=s.faculty_id||'legacy',id=requested||own;
  if(s.faculty_id&&s.faculty_role!=='OWNER'&&id!==own)fail_(403,'Use your own faculty attendance.');
  if(id==='all'&&allowAll)return id;
  if(id!=='legacy'&&!facultyProfiles_(ctx).some(function(p){return p.faculty_id===id;}))fail_(400,'Select a faculty member.');
  if(id==='all')fail_(400,'Choose one faculty member to mark a class.');
  return id;
}
function attendanceModule_(ctx,id) {
  if(!/^m(?:[1-9]|1[0-9]|2[0-3])$/.test(String(id||'')))fail_(400,'Select the course module for this class.');
  var module=records_(ctx,'modules').find(function(m){return m.id===id;});
  return module?module.title:'Module '+id.slice(1);
}
function attendanceMatches_(c,faculty) {
  return faculty==='all'||(faculty==='legacy'?!c.faculty_id&&!c.module_id:c.faculty_id===faculty);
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
  var faculty=attendanceFaculty_(ctx,b.faculty_id,false),scoped=faculty!=='legacy';
  // Faculty classes live in the registry, so workbook date columns must not block them.
  if (!scoped) head.slice(2).forEach(function (h, i) {
    if (!h) return;
    var p;
    try { p = attendanceHeader_(h); } catch (e) { return; } // Roster refresh names unreadable headings.
    if (p.date === date) {
      if (index >= 0) fail_(409, 'Duplicate class dates in the source.');
      index = i + 2;
      duration = p.duration_hours;
    }
  });
  var moduleId=scoped?String(b.module_id||''):'',
    moduleTitle=scoped?attendanceModule_(ctx,moduleId):'',
    person=scoped?facultyProfiles_(ctx).find(function(p){return p.faculty_id===faculty;}):null,
    classId=scoped?b.campus+':'+date+':'+faculty+':'+moduleId:b.campus+':'+date;
  var current = table_(ctx, 'class_sessions').data[classId],
    manual = current && current.origin === 'PORTAL',
    profiles = records_(ctx, 'students'),
    ledger = records_(ctx, 'attendance'),
    seen = {},
    students = [];
  if(scoped)duration=null;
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
        ledger.find(function (r) {
          // An approved attendance request counts even when the class came from the workbook.
          return (manual || r.request_id) && r.student_id === profile.student_id && r.date === date && (scoped?r.session_id===classId:!r.faculty_id&&!r.module_id);
        }),
      raw = saved ? saved.source_status : scoped||index < 0 ? '' : String(row[index] || '').trim();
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
    session_id:classId,faculty_id:scoped?faculty:null,faculty_name:person?person.name:'Earlier attendance',module_id:moduleId,module_title:moduleTitle,
    campus: b.campus,
    column: index < 0 ? null : index + 1,
    exists: (!scoped&&index >= 0) || !!manual,
    duration_hours: duration,
    students: students,
    revision: hash_(
      JSON.stringify({
        head: scoped ? head.slice(0, 2) : head,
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
    session_id:v.session_id,faculty_id:v.faculty_id,faculty_name:v.faculty_name,module_id:v.module_id,module_title:v.module_title,
    duration_hours: v.duration_hours,
    exists: v.exists,
    revision: v.revision,
    students: v.students.map(function (s) {
      return { hcl_id: s.hcl_id, name: s.name, state: s.state, source_status: s.source_status };
    }),
  };
}
function attendanceRoute_(ctx, path, method, b) {
  var exportMatch = path.match(/^\/admin\/attendance\/export\/(GU|GCET)(?:\/([A-Za-z0-9-]+))?$/);
  if (exportMatch && method === 'GET') return attendanceExport_(ctx, exportMatch[1],attendanceFaculty_(ctx,exportMatch[2],true));
  if (path === '/admin/attendance/classes' && method === 'GET')
    return {
      faculty:(ctx.faculty&&ctx.faculty.faculty_id&&ctx.faculty.faculty_role!=='OWNER'?facultyProfiles_(ctx).filter(function(p){return p.faculty_id===ctx.faculty.faculty_id;}):[{faculty_id:'legacy',name:'Earlier attendance'}].concat(facultyProfiles_(ctx))).map(function(p){return {faculty_id:p.faculty_id,name:p.name};}),
      modules:Array.from({length:23},function(_,i){var id='m'+(i+1),m=records_(ctx,'modules').find(function(m){return m.id===id;});return {id:id,title:(i+1)+'. '+(m?m.title:'Module '+(i+1))};}),
      classes: records_(ctx, 'class_sessions').filter(function(c){return !ctx.faculty||!ctx.faculty.faculty_id||ctx.faculty.faculty_role==='OWNER'||c.faculty_id===ctx.faculty.faculty_id;})
        .map(function (c) {
          return { session_id:c.session_id,campus: c.campus, date: c.date, duration_hours: c.duration_hours,faculty_id:c.faculty_id||'legacy',faculty_name:c.faculty_name||'Earlier attendance',module_id:c.module_id||'',module_title:c.module_title||'' };
        })
        .sort(function (a, b) {
          return b.date.localeCompare(a.date);
        }),
    };
  if (path === '/admin/attendance/load' && method === 'POST')
    return attendanceClassPublic_(attendanceClass_(ctx, b));
  if (path === '/admin/attendance/save' && method === 'POST') {
    var hours = Number(b.duration_hours);
    if ([1, 1.5, 2, 2.5, 3].indexOf(hours) < 0) fail_(400, 'Select a class duration of 1, 1.5, 2, 2.5 or 3 hours.');
    syncRoster_(ctx, true, true);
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
      id = view.session_id,
      folder = folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.admin), 'Class attendance'),view.campus);
    if(view.faculty_id)folder=folderChild_(folderChild_(folder,view.faculty_id),view.module_id);
    folder=folderChild_(folder,view.date);
    var artifact = jsonFile_(folder, Utilities.getUuid() + '.json', {
      session_id: id,
      campus: view.campus,
      date: view.date,
      faculty_id:view.faculty_id,faculty_name:view.faculty_name,module_id:view.module_id,module_title:view.module_title,
      duration_hours: hours,
      students: input,
      saved_at: stamp,
      actor: ctx.actor || 'faculty',
    });
    var existing = records_(ctx, 'attendance');
    view.students.forEach(function (s) {
      var old = existing.find(function (r) {
          return r.student_id === s.student_id && r.date === view.date && (view.faculty_id?r.session_id===id:!r.faculty_id&&!r.module_id);
        }),
        key = old ? old.attendance_id : s.student_id + ':' + (view.faculty_id?id:view.date),
        raw = states[s.hcl_id] === s.state ? s.source_status : values[states[s.hcl_id]];
      put_(ctx, 'attendance', key, {
        attendance_id: key,
        student_id: s.student_id,
        session_id: id,
        date: view.date,
        faculty_id:view.faculty_id,faculty_name:view.faculty_name,module_id:view.module_id,module_title:view.module_title,
        status: states[s.hcl_id] === 'DROP' ? 'UNMARKED' : states[s.hcl_id],
        source_status: raw,
        duration_hours: hours,
        origin: 'PORTAL',
        request_id: old && states[s.hcl_id] === 'PRESENT' ? old.request_id || null : null,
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
      faculty_id:view.faculty_id,faculty_name:view.faculty_name,module_id:view.module_id,module_title:view.module_title,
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
function attendanceExport_(ctx, campus,faculty) {
  faculty=faculty||'legacy';
  var students = records_(ctx, 'students').filter(function(s){return s.campus === campus && reportableStudent_(s);})
    .sort(function(a,b){return a.name.localeCompare(b.name) || a.hcl_id.localeCompare(b.hcl_id);});
  var ids = {}; students.forEach(function(s){ids[s.student_id]=true;});
  var entries = records_(ctx, 'attendance').filter(function(a){return ids[a.student_id]&&attendanceMatches_(a,faculty);}), columns = {}, values = {};
  var key=function(c){return c.faculty_id?c.session_id:c.date;};
  records_(ctx, 'class_sessions').filter(function(c){return c.campus === campus&&attendanceMatches_(c,faculty);}).forEach(function(c){columns[key(c)]=c;});
  entries.forEach(function(a){columns[key(a)]=columns[key(a)]||a; values[a.student_id+':'+key(a)]=a;});
  var ordered=Object.keys(columns).sort(function(a,b){return columns[a].date.localeCompare(columns[b].date)||a.localeCompare(b);}), labels={PRESENT:'Present',ABSENT:'Absent',EXCLUDED:'No class',UNMARKED:'',DROP:'Drop'};
  return {campus:campus,faculty_id:faculty,dates:ordered.map(function(k){return columns[k].date;}),column_labels:ordered.map(function(k){var c=columns[k];return c.date.split('-').reverse().join('-')+(c.faculty_id?' · Module '+String(c.module_id).slice(1)+' · '+c.faculty_name:faculty==='all'?' · Earlier attendance':'');}),rows:students.map(function(s){return {name:s.name,hcl_id:s.hcl_id,penalty:attendancePenalty_(ctx,s.student_id),statuses:ordered.map(function(d){
    var a=values[s.student_id+':'+d]; if(!a)return '';
    if(String(a.source_status||'').toLowerCase()==='drop')return 'Drop';
    if(String(a.source_status||'').toLowerCase()==='holiday')return 'Holiday';
    return labels[a.status] === undefined ? '' : labels[a.status];
  })};})};
}
