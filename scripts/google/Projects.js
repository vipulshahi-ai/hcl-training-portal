/* Capstone project sign-up and GitHub repository access.
 * A student picks one project pod and gives a GitHub username. The server
 * checks the username and the pod size, saves the choice, then sends a
 * collaborator invite to the pod repository. The GitHub token stays in the
 * private Script Property GITHUB_TOKEN and is never sent to the browser.
 *
 * Script Properties (all optional except GITHUB_TOKEN for invites):
 *   GITHUB_TOKEN    fine-grained token with Administration read and write on the pod repos
 *   GITHUB_ORG      owner of the pod repos (default gu-code-dev)
 *   POD_CAPACITY    students per pod (default 5)
 *   PROJECT_SIGNUP  "closed" stops new sign-ups (default open)
 *   PROJECT_LOCK_AT last time students can join, leave or switch pods
 *                   (ISO time, default 2026-12-22T23:59:00+05:30). After it,
 *                   only faculty can move students.
 */
Object.assign(PORTAL_SCHEMA_, {
  project_members: ['student_id', 'project_id', 'pod_id', 'repo', 'github_username', 'state', 'invite_status', 'joined_at', 'updated_at'],
});

var PORTAL_PROJECTS_ = [
  { id: 'kisanmandi', title: 'KisanMandi', summary: 'A farm produce marketplace that shows farmers what their crop is worth before they sell.' },
  { id: 'parkeasy', title: 'ParkEasy', summary: 'Smart parking with live occupancy, demand forecasts and fair prices.' },
  { id: 'greencycle', title: 'GreenCycle', summary: 'Doorstep recycling with planned routes, a points ledger and fraud checks.' },
  { id: 'hireflow', title: 'HireFlow', summary: 'A career co-pilot for internships and jobs: clear matches, honest resumes, tidy applications.' },
  { id: 'gu-space', title: 'GU-space', summary: 'University chat for students and faculty: channels, search and AI catch-up.' },
  { id: 'newssnap', title: 'NewsSnap', summary: 'Multilingual news in 60-second snaps: one story, every source, your language.' },
];
var PORTAL_PODS_ = ['a', 'b'];
var GITHUB_USERNAME_ = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;

function projectSettings_() {
  var p = PropertiesService.getScriptProperties(), lockAt = p.getProperty('PROJECT_LOCK_AT') || '2026-12-22T23:59:00+05:30', lock = Date.parse(lockAt);
  return {
    org: p.getProperty('GITHUB_ORG') || 'gu-code-dev',
    capacity: Number(p.getProperty('POD_CAPACITY')) || 5,
    lock_at: lockAt,
    locked: !isNaN(lock) && Date.now() > lock,
    open: String(p.getProperty('PROJECT_SIGNUP') || 'open').toLowerCase() !== 'closed' && !(Date.now() > lock),
    token: p.getProperty('GITHUB_TOKEN') || '',
  };
}
function setupProjects_(ctx) {
  if (ctx.book.getSheetByName('project_members')) return;
  // Reads run without the script lock, so two first visits could race here.
  try { ctx.book.insertSheet('project_members'); } catch (e) { if (ctx.book.getSheetByName('project_members')) return; throw e; }
  var sh = ctx.book.getSheetByName('project_members'),
    headers = ['record_id'].concat(PORTAL_SCHEMA_.project_members, ['record_json']);
  sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  sh.setHiddenGridlines(true);
  sh.setColumnWidths(2, headers.length - 2, 155);
  sh.hideColumns(1);
  sh.hideColumns(headers.length);
}
function projectMembers_(ctx) {
  setupProjects_(ctx);
  return records_(ctx, 'project_members').filter(function (m) { return m.state === 'JOINED'; });
}
function podRepo_(settings, projectId, podId) { return settings.org + '/' + projectId + '-pod-' + podId; }
function podLabel_(podId) { return 'Pod ' + podId.toUpperCase(); }

function github_(settings, method, path, payload) {
  if (!settings.token) return { code: 0, body: null };
  var options = {
    method: method,
    muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + settings.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
  };
  if (payload) { options.contentType = 'application/json'; options.payload = JSON.stringify(payload); }
  var r = UrlFetchApp.fetch('https://api.github.com' + path, options), text = r.getContentText(), body = null;
  try { body = text ? JSON.parse(text) : null; } catch (e) { body = null; }
  return { code: r.getResponseCode(), body: body };
}
function inviteMessage_(code) {
  if (code === 0) return 'Invite waiting: the course lead has not connected GitHub yet.';
  if (code === 401) return 'Invite failed: the course GitHub token is invalid or expired. Tell your instructor.';
  if (code === 403) return 'Invite failed: GitHub refused the request. Tell your instructor.';
  if (code === 404) return 'Invite failed: the repository or user was not found. Tell your instructor.';
  if (code === 422) return 'Invite failed: GitHub limit reached for today. Try again tomorrow.';
  return 'Invite failed: GitHub did not answer. Try again in a few minutes.';
}
// Sends (or resends) the invite. 201 = invite sent, 204 = already has access.
function sendInvite_(settings, member) {
  var res = github_(settings, 'PUT', '/repos/' + member.repo + '/collaborators/' + encodeURIComponent(member.github_username), { permission: 'push' });
  if (res.code === 201) { member.invite_status = 'INVITED'; member.invite_error = ''; }
  else if (res.code === 204) { member.invite_status = 'ACTIVE'; member.invite_error = ''; }
  else { member.invite_status = res.code === 0 ? 'WAITING' : 'FAILED'; member.invite_error = inviteMessage_(res.code); }
  member.invite_checked_at = now_();
  return member;
}
// 204 = the student accepted and now has access.
function checkAccess_(settings, member) {
  var res = github_(settings, 'GET', '/repos/' + member.repo + '/collaborators/' + encodeURIComponent(member.github_username));
  if (res.code === 204) { member.invite_status = 'ACTIVE'; member.invite_error = ''; }
  member.invite_checked_at = now_();
  return member;
}
function safeMember_(m) {
  return { project_id: m.project_id, pod_id: m.pod_id, repo: m.repo, github_username: m.github_username, invite_status: m.invite_status, invite_error: m.invite_error || '', joined_at: m.joined_at };
}
function projectView_(ctx, s) {
  var settings = projectSettings_(), members = projectMembers_(ctx), mine = members.find(function (m) { return m.student_id === s.student_id; }), students = table_(ctx, 'students').data;
  var projects = PORTAL_PROJECTS_.map(function (p) {
    return Object.assign({}, p, {
      pods: PORTAL_PODS_.map(function (pod) {
        // Names only (no HCL IDs or GitHub usernames), so students can join friends.
        var inPod = members.filter(function (m) { return m.project_id === p.id && m.pod_id === pod; }), taken = inPod.length;
        var names = inPod.map(function (m) { return (students[m.student_id] || {}).name || 'Student'; }).sort();
        return { id: pod, label: podLabel_(pod), repo: podRepo_(settings, p.id, pod), taken: taken, capacity: settings.capacity, full: taken >= settings.capacity, members: names };
      }),
    });
  });
  var team = mine ? members.filter(function (m) { return m.project_id === mine.project_id && m.pod_id === mine.pod_id; }).map(function (m) {
    var st = students[m.student_id] || {};
    return { name: st.name || 'Student', github_username: m.github_username, invite_status: m.invite_status, you: m.student_id === s.student_id };
  }) : [];
  return { open: settings.open, locked: settings.locked, lock_at: settings.lock_at, capacity: settings.capacity, org: settings.org, projects: projects, membership: mine ? safeMember_(mine) : null, team: team };
}
function projectSummary_(ctx, studentId) {
  var m = projectMembers_(ctx).find(function (x) { return x.student_id === studentId; });
  if (!m) return null;
  var p = PORTAL_PROJECTS_.find(function (x) { return x.id === m.project_id; }) || { title: m.project_id };
  return { title: p.title, pod: podLabel_(m.pod_id), repo: m.repo, invite_status: m.invite_status };
}
function joinProject_(ctx, s, b) {
  studentOnly_(s);
  var settings = projectSettings_();
  if (settings.locked) fail_(403, 'Pod choices are locked. Ask your instructor to make changes.');
  if (!settings.open) fail_(403, 'Project sign-up is closed. Ask your instructor.');
  var project = PORTAL_PROJECTS_.find(function (p) { return p.id === b.project_id; }), pod = String(b.pod_id || '').toLowerCase();
  if (!project || PORTAL_PODS_.indexOf(pod) < 0) fail_(400, 'Choose a project and a pod.');
  var user = String(b.github_username || '').trim().replace(/^@/, '');
  if (!GITHUB_USERNAME_.test(user)) fail_(400, 'Enter a valid GitHub username, for example octocat.');
  setupProjects_(ctx);
  var t = table_(ctx, 'project_members'), members = projectMembers_(ctx);
  if (members.some(function (m) { return m.student_id === s.student_id; })) fail_(409, 'You are already in a pod. Leave it first to join another.');
  if (members.some(function (m) { return m.github_username.toLowerCase() === user.toLowerCase(); })) fail_(409, 'This GitHub username is already used by another student.');
  var taken = members.filter(function (m) { return m.project_id === project.id && m.pod_id === pod; }).length;
  if (taken >= settings.capacity) fail_(409, podLabel_(pod) + ' of ' + project.title + ' is full. Choose another pod.');
  if (settings.token) {
    var check = github_(settings, 'GET', '/users/' + encodeURIComponent(user));
    if (check.code === 404) fail_(400, 'GitHub has no user named ' + user + '. Check the spelling.');
    if (check.code === 200 && check.body && check.body.login) user = check.body.login;
  }
  var stamp = now_(), old = t.data[s.student_id] || {};
  var member = { student_id: s.student_id, project_id: project.id, pod_id: pod, repo: podRepo_(settings, project.id, pod), github_username: user,
    state: 'JOINED', invite_status: 'WAITING', invite_error: '', joined_at: stamp, updated_at: stamp, history: (old.history || []).slice(-10) };
  // Save the seat first, so a GitHub outage never loses the student's choice.
  put_(ctx, 'project_members', s.student_id, member);
  sendInvite_(settings, member);
  put_(ctx, 'project_members', s.student_id, member);
  finishWrite_(ctx, s.student_id, 'join_project', member.repo, safeMember_(member));
  return projectView_(ctx, s);
}
function refreshInvite_(ctx, s) {
  studentOnly_(s);
  var settings = projectSettings_(), member = projectMembers_(ctx).find(function (m) { return m.student_id === s.student_id; });
  if (!member) fail_(404, 'You have not joined a project yet.');
  if (member.invite_status === 'WAITING' || member.invite_status === 'FAILED') sendInvite_(settings, member);
  else if (member.invite_status === 'INVITED') checkAccess_(settings, member);
  member.updated_at = now_();
  put_(ctx, 'project_members', s.student_id, member);
  finishWrite_(ctx, s.student_id, 'refresh_project_invite', member.repo, safeMember_(member));
  return projectView_(ctx, s);
}
function facultyProjects_(ctx) {
  var settings = projectSettings_(), members = projectMembers_(ctx), students = table_(ctx, 'students').data;
  var inPod = {}; members.forEach(function (m) { inPod[m.student_id] = true; });
  var roster = records_(ctx, 'students').filter(reportableStudent_);
  var notJoined = roster.filter(function (st) { return !inPod[st.student_id]; })
    .map(function (st) { return { student_id: st.student_id, hcl_id: st.hcl_id, name: st.name, campus: st.campus }; })
    .sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
  return {
    open: settings.open, locked: settings.locked, lock_at: settings.lock_at, capacity: settings.capacity, org: settings.org, token_set: !!settings.token,
    total_students: roster.length,
    joined_students: roster.length - notJoined.length,
    not_joined: notJoined,
    pods: PORTAL_PROJECTS_.reduce(function (out, p) {
      return out.concat(PORTAL_PODS_.map(function (pod) {
        return { project_id: p.id, title: p.title, pod_id: pod, label: podLabel_(pod), repo: podRepo_(settings, p.id, pod),
          members: members.filter(function (m) { return m.project_id === p.id && m.pod_id === pod; }).map(function (m) {
            var st = students[m.student_id] || {};
            return Object.assign(safeMember_(m), { student_id: m.student_id, hcl_id: st.hcl_id, name: st.name, campus: st.campus });
          }) };
      }));
    }, []),
  };
}
// Removes repository access and cancels a pending invite. Best effort: the
// seat is freed even if GitHub is down; faculty can tidy GitHub by hand.
function revokeAccess_(settings, member) {
  if (!settings.token) return false;
  github_(settings, 'DELETE', '/repos/' + member.repo + '/collaborators/' + encodeURIComponent(member.github_username));
  var invites = github_(settings, 'GET', '/repos/' + member.repo + '/invitations?per_page=100');
  (Array.isArray(invites.body) ? invites.body : []).forEach(function (i) {
    if (i && i.invitee && String(i.invitee.login).toLowerCase() === member.github_username.toLowerCase()) github_(settings, 'DELETE', '/repos/' + member.repo + '/invitations/' + i.id);
  });
  return true;
}
function vacate_(ctx, settings, member, by) {
  var revoked = revokeAccess_(settings, member), stamp = now_();
  member.history = (member.history || []).concat([{ project_id: member.project_id, pod_id: member.pod_id, github_username: member.github_username, removed_at: stamp, removed_by: by }]).slice(-10);
  member.state = 'REMOVED'; member.updated_at = stamp;
  put_(ctx, 'project_members', member.student_id, member);
  return revoked;
}
function removeMember_(ctx, b) {
  var settings = projectSettings_(), t = table_(ctx, 'project_members'), member = t.data[String(b.student_id || '')];
  if (!member || member.state !== 'JOINED') fail_(404, 'This student is not in a pod.');
  var revoked = vacate_(ctx, settings, member, 'faculty');
  return finishWrite_(ctx, 'faculty', 'remove_project_member', member.student_id, { message: revoked ? 'Seat freed and repository access removed.' : 'Seat freed.' });
}
function leaveProject_(ctx, s) {
  studentOnly_(s);
  var settings = projectSettings_();
  if (settings.locked) fail_(403, 'Pod choices are locked. Ask your instructor to make changes.');
  var member = projectMembers_(ctx).find(function (m) { return m.student_id === s.student_id; });
  if (!member) fail_(404, 'You have not joined a project yet.');
  vacate_(ctx, settings, member, 'student');
  finishWrite_(ctx, s.student_id, 'leave_project', member.repo, { left: member.repo });
  return projectView_(ctx, s);
}
// Faculty can move a student at any time, also after the lock. Capacity still applies.
function moveMember_(ctx, b) {
  var settings = projectSettings_(), t = table_(ctx, 'project_members'), member = t.data[String(b.student_id || '')];
  if (!member || member.state !== 'JOINED') fail_(404, 'This student is not in a pod.');
  var project = PORTAL_PROJECTS_.find(function (p) { return p.id === b.project_id; }), pod = String(b.pod_id || '').toLowerCase();
  if (!project || PORTAL_PODS_.indexOf(pod) < 0) fail_(400, 'Choose a project and a pod.');
  if (member.project_id === project.id && member.pod_id === pod) fail_(400, 'The student is already in this pod.');
  var taken = projectMembers_(ctx).filter(function (m) { return m.project_id === project.id && m.pod_id === pod; }).length;
  if (taken >= settings.capacity) fail_(409, podLabel_(pod) + ' of ' + project.title + ' is full.');
  revokeAccess_(settings, member);
  var stamp = now_();
  member.history = (member.history || []).concat([{ project_id: member.project_id, pod_id: member.pod_id, github_username: member.github_username, removed_at: stamp, removed_by: 'faculty-move' }]).slice(-10);
  member.project_id = project.id; member.pod_id = pod; member.repo = podRepo_(settings, project.id, pod);
  member.invite_status = 'WAITING'; member.invite_error = ''; member.joined_at = stamp; member.updated_at = stamp;
  put_(ctx, 'project_members', member.student_id, member);
  sendInvite_(settings, member);
  put_(ctx, 'project_members', member.student_id, member);
  return finishWrite_(ctx, 'faculty', 'move_project_member', member.student_id, { message: 'Moved to ' + project.title + ' ' + podLabel_(pod) + '.' });
}
function refreshAllInvites_(ctx) {
  var settings = projectSettings_();
  if (!settings.token) fail_(400, 'Add GITHUB_TOKEN to Script Properties first.');
  projectMembers_(ctx).forEach(function (m) {
    if (m.invite_status === 'WAITING' || m.invite_status === 'FAILED') sendInvite_(settings, m);
    else if (m.invite_status === 'INVITED') checkAccess_(settings, m);
    else return;
    m.updated_at = now_();
    put_(ctx, 'project_members', m.student_id, m);
  });
  finishWrite_(ctx, 'faculty', 'refresh_project_invites', 'all', { refreshed: true });
  return facultyProjects_(ctx);
}
function projectRoute_(ctx, s, path, method, b) {
  if (path === '/me/project' && method === 'GET') { studentOnly_(s); return projectView_(ctx, s); }
  if (path === '/me/project/join' && method === 'POST') return joinProject_(ctx, s, b);
  if (path === '/me/project/refresh' && method === 'POST') return refreshInvite_(ctx, s);
  if (path === '/me/project/leave' && method === 'POST') return leaveProject_(ctx, s);
  if (path === '/admin/projects' && method === 'GET') { facultyOnly_(s); return facultyProjects_(ctx); }
  if (path === '/admin/projects/remove' && method === 'POST') { facultyOnly_(s); return removeMember_(ctx, b); }
  if (path === '/admin/projects/move' && method === 'POST') { facultyOnly_(s); return moveMember_(ctx, b); }
  if (path === '/admin/projects/refresh' && method === 'POST') { facultyOnly_(s); return refreshAllInvites_(ctx); }
  return undefined;
}
