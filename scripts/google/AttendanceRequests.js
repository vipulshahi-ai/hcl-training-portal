/* Students ask for attendance on classes they missed. Every request is one row in
 * the private attendance_requests Sheet. Marks change only after a faculty decision. */
PORTAL_SCHEMA_.attendance_requests = ['request_id','student_id','hcl_id','name','campus','dates','reason','state','submitted_at','reviewed_at','reviewer','note','penalty_classes'];
var ATTENDANCE_PENALTY_ = 2;

function attendanceRequestTable_(ctx) {
  if (ctx.book.getSheetByName('attendance_requests')) return;
  var sh = ctx.book.insertSheet('attendance_requests'), headers = ['record_id'].concat(PORTAL_SCHEMA_.attendance_requests, ['record_json']);
  sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sh.setFrozenRows(1); sh.setHiddenGridlines(true); sh.setColumnWidths(2, headers.length - 2, 155);
  sh.hideColumns(1); sh.hideColumns(headers.length);
}
// Reads run without the script lock, so they never create the Sheet.
function attendanceRequests_(ctx) {
  return ctx.book.getSheetByName('attendance_requests') ? records_(ctx, 'attendance_requests') : [];
}
function attendancePenalty_(ctx, studentId) {
  return attendanceRequests_(ctx).reduce(function (n, r) { return n + (r.student_id === studentId && r.state === 'REJECTED' ? r.penalty_classes || 0 : 0); }, 0);
}
function attendanceRequestable_(a) {
  return (a.status === 'ABSENT' || a.status === 'UNMARKED') && String(a.source_status || '').toLowerCase() !== 'drop';
}
function attendanceRequestPublic_(r) {
  return { request_id: r.request_id, reason: r.reason, state: r.state, submitted_at: r.submitted_at, reviewed_at: r.reviewed_at || null, note: r.note || '', penalty_classes: r.penalty_classes || 0,
    classes: r.classes.map(function (c) { return { attendance_id: c.attendance_id, date: c.date, module_id: c.module_id || '', faculty_name: c.faculty_name || '', granted: c.granted === undefined ? null : c.granted }; }) };
}
function studentAttendanceRequests_(ctx, studentId) {
  var rows = attendanceRequests_(ctx).filter(function (r) { return r.student_id === studentId; }), used = {};
  // One request per class. A rejected class needs a faculty decision to open again.
  rows.forEach(function (r) { if (r.state !== 'WITHDRAWN') r.classes.forEach(function (c) { used[c.attendance_id] = true; }); });
  return {
    penalty_per_request: ATTENDANCE_PENALTY_,
    available: records_(ctx, 'attendance').filter(function (a) { return a.student_id === studentId && attendanceRequestable_(a) && !used[a.attendance_id]; })
      .map(function (a) { return { attendance_id: a.attendance_id, date: a.date, status: a.status, module_id: a.module_id || '', module_title: a.module_title || '', faculty_name: a.faculty_name || '' }; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); }),
    requests: rows.map(attendanceRequestPublic_).sort(function (a, b) { return b.submitted_at.localeCompare(a.submitted_at); }),
  };
}
// Faculty handle requests made up only of their own classes. The owner handles every request.
function attendanceRequestScope_(s, r) {
  return !s.faculty_id || s.faculty_role === 'OWNER' || r.classes.every(function (c) { return c.faculty_id === s.faculty_id; });
}
function attendanceRequestRoute_(ctx, s, path, method, b) {
  if (path === '/me/attendance/requests' && method === 'POST') { studentOnly_(s); return submitAttendanceRequest_(ctx, s, b); }
  if (path === '/me/attendance/requests/withdraw' && method === 'POST') { studentOnly_(s); return withdrawAttendanceRequest_(ctx, s, b); }
  if (path === '/admin/attendance/requests' && method === 'GET') {
    facultyOnly_(s);
    var students = table_(ctx, 'students').data;
    return { penalty_per_request: ATTENDANCE_PENALTY_, requests: attendanceRequests_(ctx).filter(function (r) { return r.state !== 'WITHDRAWN' && attendanceRequestScope_(s, r); }).map(function (r) {
      var p = students[r.student_id] || {};
      return Object.assign(attendanceRequestPublic_(r), { name: p.name || r.name, hcl_id: r.hcl_id, campus: p.campus || r.campus, reviewer: r.reviewer || '' });
    }).sort(function (a, b) { return b.submitted_at.localeCompare(a.submitted_at); }) };
  }
  if (path === '/admin/attendance/requests/review' && method === 'POST') { facultyOnly_(s); return reviewAttendanceRequest_(ctx, s, b); }
  if (path === '/admin/attendance/requests/reopen' && method === 'POST') { facultyOnly_(s); return reopenAttendanceRequest_(ctx, s, b); }
  return undefined;
}
function submitAttendanceRequest_(ctx, s, b) {
  var ids = b.attendance_ids, reason = String(b.reason || '').trim(), seen = {};
  if (!Array.isArray(ids) || !ids.length || ids.length > 30) fail_(400, 'Select at least one class you missed.');
  if (reason.length < 20 || reason.length > 1500) fail_(400, 'Explain your reason in 20 to 1,500 characters.');
  if (b.confirm_true !== true) fail_(400, 'Confirm that your reason is true before you send the request.');
  attendanceRequestTable_(ctx);
  var available = studentAttendanceRequests_(ctx, s.student_id).available;
  var classes = ids.map(function (id) {
    var open = available.find(function (a) { return a.attendance_id === id; });
    if (!open || seen[id]) fail_(400, 'One of these classes can no longer be requested. Reload your attendance and select again.');
    seen[id] = true;
    var a = table_(ctx, 'attendance').data[id];
    return { attendance_id: id, date: a.date, module_id: a.module_id || '', faculty_id: a.faculty_id || null, faculty_name: a.faculty_name || '' };
  }).sort(function (a, b) { return a.date.localeCompare(b.date); });
  var student = table_(ctx, 'students').data[s.student_id], id = Utilities.getUuid();
  put_(ctx, 'attendance_requests', id, { request_id: id, student_id: s.student_id, hcl_id: student.hcl_id, name: student.name, campus: student.campus,
    dates: classes.map(function (c) { return c.date.split('-').reverse().join('-'); }).join(', '), reason: reason, state: 'PENDING', submitted_at: now_(), confirmed_true: true, penalty_classes: 0, classes: classes, history: [] });
  return finishWrite_(ctx, s.student_id, 'request_attendance', id, studentAttendanceRequests_(ctx, s.student_id));
}
function attendanceRequestRow_(ctx, id, state) {
  attendanceRequestTable_(ctx);
  var data = table_(ctx, 'attendance_requests').data, key = String(id || ''), r = Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
  if (!r) fail_(404, 'Attendance request not found.');
  if (state && r.state !== state) fail_(409, 'This request has already been decided. Reload the list.');
  return JSON.parse(JSON.stringify(r));
}
function withdrawAttendanceRequest_(ctx, s, b) {
  var r = attendanceRequestRow_(ctx, b.request_id);
  if (r.student_id !== s.student_id) fail_(404, 'Attendance request not found.');
  if (r.state !== 'PENDING') fail_(409, 'Faculty has already decided this request.');
  r.state = 'WITHDRAWN'; r.reviewed_at = now_();
  put_(ctx, 'attendance_requests', r.request_id, r);
  return finishWrite_(ctx, s.student_id, 'withdraw_attendance_request', r.request_id, studentAttendanceRequests_(ctx, s.student_id));
}
function reviewAttendanceRequest_(ctx, s, b) {
  var r = attendanceRequestRow_(ctx, b.request_id, 'PENDING'), note = String(b.note || '').trim(), approve = b.decision === 'APPROVE', granted = b.attendance_ids || [], stamp = now_();
  if (!attendanceRequestScope_(s, r)) fail_(403, 'Only the owner can decide this request.');
  if (['APPROVE', 'REJECT', 'REJECT_WITH_PENALTY'].indexOf(b.decision) < 0) fail_(400, 'Choose a decision for this request.');
  if (note.length > 1000) fail_(400, 'Keep the note under 1,000 characters.');
  if (!approve && !note) fail_(400, 'Write a short note so the student knows why the request was rejected.');
  if (approve && (!Array.isArray(granted) || !granted.length || granted.some(function (id) { return !r.classes.some(function (c) { return c.attendance_id === id; }); }))) fail_(400, 'Select the classes to mark present.');
  var ledger = table_(ctx, 'attendance').data;
  // Check every class before the first write.
  if (approve) granted.forEach(function (id) {
    var a = ledger[id];
    if (!a || (a.status !== 'PRESENT' && !attendanceRequestable_(a))) fail_(400, 'The class on ' + r.classes.find(function (c) { return c.attendance_id === id; }).date + ' is no longer an absence. Untick it and try again.');
  });
  r.classes.forEach(function (c) {
    c.granted = approve && granted.indexOf(c.attendance_id) >= 0;
    var a = ledger[c.attendance_id];
    if (!c.granted || a.status === 'PRESENT') return;
    c.before = { status: a.status, source_status: a.source_status, origin: a.origin || null };
    // PORTAL origin keeps a later workbook import from undoing the approval.
    put_(ctx, 'attendance', c.attendance_id, Object.assign({}, a, { status: 'PRESENT', source_status: 'Present', origin: 'PORTAL', request_id: r.request_id, updated_at: stamp }));
  });
  r.state = approve ? 'APPROVED' : 'REJECTED';
  r.penalty_classes = b.decision === 'REJECT_WITH_PENALTY' ? ATTENDANCE_PENALTY_ : 0;
  r.note = note; r.reviewed_at = stamp; r.reviewer = s.name || 'Faculty';
  r.history = (r.history || []).concat([{ decision: b.decision, note: note, at: stamp, actor: ctx.actor }]).slice(-20);
  put_(ctx, 'attendance_requests', r.request_id, r);
  return finishWrite_(ctx, 'faculty', 'review_attendance_request', r.request_id, { state: r.state });
}
// Correct a wrong decision: restore the marks this request changed and drop any penalty.
function reopenAttendanceRequest_(ctx, s, b) {
  var r = attendanceRequestRow_(ctx, b.request_id), stamp = now_();
  if (!attendanceRequestScope_(s, r)) fail_(403, 'Only the owner can change this request.');
  if (['APPROVED', 'REJECTED'].indexOf(r.state) < 0) fail_(409, 'This request is not decided. Reload the list.');
  r.classes.forEach(function (c) {
    var a = table_(ctx, 'attendance').data[c.attendance_id];
    // Leave the mark alone if faculty edited the class after the approval.
    if (c.before && a && a.request_id === r.request_id && a.status === 'PRESENT')
      put_(ctx, 'attendance', c.attendance_id, Object.assign({}, a, c.before, { request_id: null, updated_at: stamp }));
    delete c.before; delete c.granted;
  });
  r.state = 'PENDING'; r.penalty_classes = 0; r.reviewed_at = null; r.reviewer = ''; r.note = '';
  r.history = (r.history || []).concat([{ decision: 'REOPEN', at: stamp, actor: ctx.actor }]).slice(-20);
  put_(ctx, 'attendance_requests', r.request_id, r);
  return finishWrite_(ctx, 'faculty', 'reopen_attendance_request', r.request_id, { state: r.state });
}
