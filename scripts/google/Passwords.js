/* Student passwords on top of HCL ID sign-in.
 * - No password yet: the student signs in with the HCL ID only, then must set
 *   a password and confirm the account is theirs before anything else.
 * - Password set: sign-in needs the HCL ID and the password.
 * - Faculty "Allow reset": the next sign-in works with the HCL ID only and
 *   forces a new password.
 * Only a salted, stretched SHA-256 hash is stored (in the accounts record),
 * never the password. The browser sends the password over HTTPS through
 * google.script.run; it is never logged or written to save receipts.
 */
var PASSWORD_MIN_ = 8, PASSWORD_MAX_ = 128, PASSWORD_ROUNDS_ = 300;
var PASSWORD_FAILS_ = 5, PASSWORD_BLOCK_SECONDS_ = 900;

function passwordHash_(password, salt, rounds) {
  var value = salt + ':' + password;
  for (var i = 0; i < rounds; i++) value = hash_(salt + ':' + value);
  return value;
}
function passwordStatus_(a) {
  if (!a || !a.password_hash) return 'NOT_SET';
  return a.reset_allowed ? 'RESET_ALLOWED' : 'SET';
}
function sameText_(a, b) {
  a = String(a); b = String(b);
  var diff = a.length ^ b.length;
  for (var i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}
// Decides whether a student sign-in may proceed. Returns true when the
// student must set a new password before using the workspace.
function passwordGate_(hcl, a, password) {
  var status = passwordStatus_(a);
  if (status !== 'SET') return true;
  var cache = CacheService.getScriptCache(), key = 'password-fails:' + hash_(hcl), fails = Number(cache.get(key) || 0);
  if (fails >= PASSWORD_FAILS_) fail_(429, 'Too many wrong passwords. Wait 15 minutes, or ask your instructor to allow a reset.');
  if (!password) fail_(401, 'This account has a password. Enter your password to sign in.');
  if (!sameText_(passwordHash_(password, a.password_salt, a.password_rounds || PASSWORD_ROUNDS_), a.password_hash)) {
    cache.put(key, String(fails + 1), PASSWORD_BLOCK_SECONDS_);
    fail_(401, 'Wrong HCL ID or password. Forgot it? Ask your instructor to allow a reset.');
  }
  cache.put(key, '0', 1);
  return false;
}
function setPassword_(ctx, s, b, token) {
  studentOnly_(s);
  if (!s.must_set_password) fail_(403, 'Your password is already set. Ask your instructor to allow a reset to change it.');
  var password = String(b.password || '');
  if (password.length < PASSWORD_MIN_ || password.length > PASSWORD_MAX_) fail_(400, 'Use a password of ' + PASSWORD_MIN_ + ' to ' + PASSWORD_MAX_ + ' characters.');
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) fail_(400, 'Use at least one letter and one number.');
  var student = table_(ctx, 'students').data[s.student_id];
  if (password.toUpperCase().indexOf(String(student.hcl_id)) >= 0) fail_(400, 'Do not use your HCL ID in the password.');
  if (b.confirm_owner !== true) fail_(400, 'Confirm that this account belongs to you.');
  var a = table_(ctx, 'accounts').data[s.student_id], salt = Utilities.getUuid(), stamp = now_();
  a.password_salt = salt; a.password_rounds = PASSWORD_ROUNDS_;
  a.password_hash = passwordHash_(password, salt, PASSWORD_ROUNDS_);
  a.password_set_at = stamp; a.owner_confirmed_at = stamp; a.reset_allowed = false;
  put_(ctx, 'accounts', s.student_id, a);
  s.must_set_password = false;
  put_(ctx, 'sessions', hash_(token), s);
  return finishWrite_(ctx, s.student_id, 'set_password', s.student_id, { message: 'Your password is saved. Use it with your HCL ID next time.' });
}
function allowPasswordReset_(ctx, studentId, b) {
  var a = table_(ctx, 'accounts').data[studentId];
  if (!a) fail_(404, 'Student not found.');
  if (!a.password_hash) fail_(400, 'This student has not set a password yet.');
  a.reset_allowed = b.allow !== false;
  a.reset_changed_at = now_();
  put_(ctx, 'accounts', studentId, a);
  return finishWrite_(ctx, 'faculty', a.reset_allowed ? 'allow_password_reset' : 'cancel_password_reset', studentId, { student_id: studentId, password_status: passwordStatus_(a) });
}
