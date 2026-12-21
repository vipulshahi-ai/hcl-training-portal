/* Faculty identity metadata lives in the private registry. Password material and
 * one-time-code hashes live in Script Properties, never in Sheets or receipts.
 */
PORTAL_SCHEMA_.faculty_profiles = ['faculty_id','name','email','role','state','updated_at'];
var FACULTY_PASSWORD_ROUNDS_ = 600000;

function facultyProfiles_(ctx) {
  return ctx.book.getSheetByName('faculty_profiles') ? records_(ctx,'faculty_profiles') : [];
}
function facultyAuthRecord_(id) {
  var raw=PropertiesService.getScriptProperties().getProperty('FACULTY_AUTH_'+id);
  return raw ? JSON.parse(raw) : {};
}
function facultyPublic_(p) {
  return {faculty_id:p.faculty_id,name:p.name,email:p.email,role:p.role,state:p.state,updated_at:p.updated_at};
}
function facultyOwner_(s) {
  facultyOnly_(s);
  if(s.faculty_id && s.faculty_role!=='OWNER') fail_(403,'Only the portal owner can manage faculty accounts.');
}
function facultyPassword_(password,salt,rounds) {
  var bytes=function(value){return Utilities.newBlob(value).getBytes().map(function(b){return (b+256)%256;});};
  return FacultyKdf.derive(bytes(password),bytes(salt),rounds);
}
function checkFacultyPassword_(password) {
  if(typeof password!=='string'||password.length<12||password.length>128||!/[A-Za-z]/.test(password)||!/[0-9]/.test(password))
    fail_(400,'Use 12–128 characters, with at least one letter and one number.');
}
function facultyLimit_(email) {
  var cache=CacheService.getScriptCache(), key='faculty-login:'+hash_(email), count=Number(cache.get(key)||0);
  if(count>=5) fail_(429,'Too many unsuccessful attempts. Wait 15 minutes and try again.');
  return {failed:function(){cache.put(key,String(count+1),900);},clear:function(){cache.put(key,'0',1);}};
}
function facultySession_(ctx,p,a) {
  var token=Utilities.getUuid()+Utilities.getUuid(),stamp=now_();
  put_(ctx,'sessions',hash_(token),{session_id:Utilities.getUuid(),student_id:null,faculty_id:p.faculty_id,faculty_role:p.role,
    name:p.name,email:p.email,role:'faculty',auth_method:'faculty-password',credential_version:a.version,
    issued_at:stamp,expires_at:new Date(Date.now()+30*60*1000).toISOString(),revoked_at:null});
  audit_(ctx,p.faculty_id,'faculty_login',p.faculty_id);
  return {access_token:token,role:'faculty',name:p.name,email:p.email,faculty_role:p.role,faculty_id:p.faculty_id};
}
function facultyEnsureTable_(ctx) {
  if(ctx.book.getSheetByName('faculty_profiles')) return;
  var sh=ctx.book.insertSheet('faculty_profiles'), headers=['record_id'].concat(PORTAL_SCHEMA_.faculty_profiles,['record_json']);
  sh.getRange(1,1,1,headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);sh.setFrozenColumns(2);sh.setHiddenGridlines(true);sh.hideColumns(1);sh.hideColumns(headers.length);
  sh.setColumnWidths(2,headers.length-2,180);
}
function facultyProvision_(ctx,s,b) {
  facultyOwner_(s);
  if(facultyProfiles_(ctx).length) fail_(409,'Faculty accounts already exist. Use the account list.');
  var input=b.profiles;
  if(!Array.isArray(input)||input.length!==3) fail_(400,'Enter the three faculty profiles.');
  var seen={},owners=0;
  var profiles=input.map(function(p){
    var email=String(p.email||'').trim().toLowerCase(),name=String(p.name||'').trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||name.length<2||name.length>100||seen[email])fail_(400,'Use a name and unique valid email for each faculty member.');
    if(['OWNER','FACULTY'].indexOf(p.role)<0)fail_(400,'Choose a faculty role.');
    if(p.role==='OWNER')owners++; seen[email]=true;
    return {faculty_id:'faculty-'+Utilities.getUuid(),name:name,email:email,role:p.role,state:'INVITED',updated_at:now_()};
  });
  if(owners!==1)fail_(400,'Choose exactly one portal owner.');
  facultyEnsureTable_(ctx);
  var properties={}, invites=[];
  profiles.forEach(function(p){var code=Utilities.getUuid()+Utilities.getUuid();
    properties['FACULTY_AUTH_'+p.faculty_id]=JSON.stringify({invitation_hash:hash_(code),invitation_expires_at:new Date(Date.now()+72*60*60*1000).toISOString(),version:0});
    invites.push({name:p.name,email:p.email,role:p.role,activation_code:code});
  });
  PropertiesService.getScriptProperties().setProperties(properties);
  profiles.forEach(function(p){put_(ctx,'faculty_profiles',p.faculty_id,p);});
  audit_(ctx,s.faculty_id||'faculty-owner','faculty_profiles_created','faculty_profiles');
  return {profiles:profiles.map(facultyPublic_),invitations:invites,message:'Accounts are ready. Share each code privately with its owner. Codes expire in 72 hours.'};
}
function facultyAuthRoute_(ctx,path,b,token) {
  if(path==='/auth/faculty/provision') return facultyProvision_(ctx,session_(ctx,token),b);
  if(path==='/auth/faculty/reset-code') {
    var owner=session_(ctx,token);facultyOwner_(owner);
    var target=facultyProfiles_(ctx).find(function(p){return p.faculty_id===b.faculty_id;});
    if(!target)fail_(404,'Faculty account not found.');
    var code=Utilities.getUuid()+Utilities.getUuid(),auth=facultyAuthRecord_(target.faculty_id);
    auth.invitation_hash=hash_(code);auth.invitation_expires_at=new Date(Date.now()+72*60*60*1000).toISOString();
    PropertiesService.getScriptProperties().setProperty('FACULTY_AUTH_'+target.faculty_id,JSON.stringify(auth));
    audit_(ctx,owner.faculty_id||'faculty-owner','faculty_reset_code_issued',target.faculty_id);
    return {email:target.email,activation_code:code,message:'The current password still works until the new code is used. Share this code privately.'};
  }
  var email=String(b.email||'').trim().toLowerCase(),p=facultyProfiles_(ctx).find(function(p){return p.email===email;}),
    limiter=facultyLimit_(email),a=p&&facultyAuthRecord_(p.faculty_id);
  if(path==='/auth/faculty/login') {
    if(!p||p.state!=='ACTIVE'||!a.password_hash||typeof b.password!=='string'||b.password.length>128||
      !sameText_(facultyPassword_(b.password,a.password_salt,a.password_rounds),a.password_hash)) {
      limiter.failed();fail_(401,'Unable to sign in. Check your email and password.');
    }
    limiter.clear();return facultySession_(ctx,p,a);
  }
  if(path==='/auth/faculty/activate') {
    var supplied=String(b.activation_code||''),inviteOk=a&&a.invitation_hash&&Date.parse(a.invitation_expires_at)>Date.now()&&sameText_(hash_(supplied),a.invitation_hash),
      recoveryOk=p&&p.role==='OWNER'&&a.recovery_hash&&sameText_(hash_(supplied),a.recovery_hash);
    if(!p||p.state==='DISABLED'||(!inviteOk&&!recoveryOk)){limiter.failed();fail_(401,'Check your email and one-time code. Ask the portal owner for a fresh code if it expired.');}
    checkFacultyPassword_(b.password);
    if(b.password!==b.confirm_password)fail_(400,'The two passwords must match.');
    a.password_salt=Utilities.getUuid()+Utilities.getUuid();a.password_rounds=FACULTY_PASSWORD_ROUNDS_;
    a.password_hash=facultyPassword_(b.password,a.password_salt,a.password_rounds);a.version=Number(a.version||0)+1;
    delete a.invitation_hash;delete a.invitation_expires_at;
    var recovery=p.role==='OWNER'?Utilities.getUuid()+Utilities.getUuid():null;
    if(recovery)a.recovery_hash=hash_(recovery);
    var properties=PropertiesService.getScriptProperties();properties.setProperty('FACULTY_AUTH_'+p.faculty_id,JSON.stringify(a));
    p.state='ACTIVE';p.updated_at=now_();put_(ctx,'faculty_profiles',p.faculty_id,p);
    if(p.role==='OWNER')properties.setProperty('FACULTY_LEGACY_DISABLED','true');
    limiter.clear();audit_(ctx,p.faculty_id,'faculty_password_set',p.faculty_id);
    var result=facultySession_(ctx,p,a);if(recovery)result.recovery_code=recovery;return result;
  }
  fail_(404,'Faculty sign-in action not found.');
}
function facultyAccountsRoute_(ctx,s,path) {
  facultyOwner_(s);
  if(path==='/admin/faculty/accounts')return {profiles:facultyProfiles_(ctx).map(facultyPublic_)};
  fail_(404,'Faculty account action not found.');
}
