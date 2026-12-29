/* Google Apps Script backend. Public entry points: doGet and portalApi only.
 * All other functions end in _ so google.script.run cannot invoke them.
 * Registry/Drive remain private; never return the registry or other students.
 */
var PORTAL_SCHEMA_ = {
  modules: ['id', 'number', 'title', 'tag'],
  lessons: ['id', 'module_id', 'title', 'session_order'],
  practicals: ['id', 'module_id', 'title'],
  students: ['student_id', 'hcl_id', 'name', 'campus', 'training_batch', 'updated_at'],
  attendance: ['attendance_id', 'student_id', 'session_id', 'date', 'status', 'source_status'],
  accounts: ['student_id', 'state', 'identity_verified'],
  resources: ['id', 'module_id', 'lesson_id', 'session_order', 'title', 'kind', 'format', 'version', 'file_id', 'byte_length', 'published'],
  progress: ['student_id', 'resource_id', 'state', 'viewed_at'],
  submissions: ['submission_id', 'student_id', 'practical_id', 'state', 'submitted_at', 'file_id', 'attachment_name'],
  grades: ['grade_id', 'student_id', 'title', 'kind', 'score', 'maximum', 'status', 'submitted_at', 'file_id'],
  sessions: ['session_id', 'student_id', 'role', 'auth_method', 'issued_at', 'expires_at', 'revoked_at'],
  audit: ['event_id', 'actor', 'operation', 'entity_id', 'server_at'],
  settings: ['key', 'value'],
};
var PORTAL_FOLDERS_ = {
  root: '1OSB0DJdfwItdVdsSGS4HO9zcYY8yignR',
  learning: '1qzrHoqgqNSjKkbEg_lmX4hlZrUMrsyXs',
  submissions: '15tLs34fMGtuRUslOWFRmD_Ap0nrXvhDy',
  assessments: '1NBM6_-4GCKP5Cy5VJO3vTflWaZhkpBvl',
  admin: '1uAodvv7tTvBbC023FQJsevKOAk6z1wHy',
};

function setupPortal_() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('DATA_SPREADSHEET_ID')) props.setProperty('DATA_SPREADSHEET_ID','14jE1s3T6GAW3RakxWvdY2nIAL-c4Rykl9PNPXfmLdJk');
  if (!props.getProperty('FACULTY_KEY_HASH')) {
    var key = Utilities.getUuid() + Utilities.getUuid();
    props.setProperties({FACULTY_ACCESS_KEY:key, FACULTY_KEY_HASH:hash_(key)});
  }
  if (!props.getProperty('HCL_ID_ONLY')) props.setProperty('HCL_ID_ONLY','true');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ctx = context_();
    seedResources_(ctx);
    setupJourney_(ctx);
    setupProjects_(ctx);
    attendanceRequestTable_(ctx);
    var result = syncRoster_(ctx);
    SpreadsheetApp.flush();
    console.log(JSON.stringify({registry:ctx.book.getUrl(),drive:DriveApp.getFolderById(PORTAL_FOLDERS_.root).getUrl(),imported:result}));
  } finally {lock.releaseLock();}
}

function doGet(event) {
  var view=event&&event.parameter&&event.parameter.view==='faculty'?'faculty':'login';
  var html=HtmlService.createHtmlOutputFromFile('Portal').getContent().replace('<head>','<head><meta name="portal-start-mode" content="'+view+'">');
  return HtmlService.createHtmlOutput(html).setTitle('HCL Training | Galgotias University')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport','width=device-width, initial-scale=1');
}

function portalApi(request) {
  var locked = false, lock = LockService.getScriptLock(), ctx;
  try {
    // Editor initialization: the Run dropdown excludes private (_) functions.
    // Only the authenticated Google owner may initialize by running portalApi
    // without arguments. Anonymous/other users cannot reach this path.
    if (request === undefined) {
      var active = Session.getActiveUser().getEmail(), owner = Session.getEffectiveUser().getEmail();
      if (!active || active !== owner) fail_(403,'Only the Google owner can initialize the portal.');
      setupPortal_();
      return {ok:true,data:{initialized:true}};
    }
    if (!request || typeof request.path !== 'string' || request.path.length > 250) fail_(400,'Invalid request.');
    if (JSON.stringify(request).length > 3 * 1024 * 1024) fail_(413,'Request is too large.');
    var method = request.method || 'GET';
    if (['GET','POST'].indexOf(method) < 0) fail_(405,'Unsupported method.');
    if (method === 'POST') { locked = lock.tryLock(20000); if (!locked) fail_(503,'The workspace is busy. Please retry.'); }
    ctx = context_();
    var body=request.body||{},token=String(request.token||''), command=request.command_id;
    if (command && method==='POST' && request.path.indexOf('/auth/')!==0 && request.path!=='/admin/attendance/load') {
      if(!/^[a-zA-Z0-9-]{16,100}$/.test(command)) fail_(400,'Invalid save identifier.');
      var session=session_(ctx,token), key='command:'+command, actor=session.role+':'+(session.student_id||session.faculty_id||'faculty'), fingerprint=hash_(request.path+'\n'+JSON.stringify(body)), prior=table_(ctx,'settings').data[key];
      if(prior) {
        if(prior.actor!==actor||prior.fingerprint!==fingerprint) fail_(409,'This save identifier belongs to a different request.');
        if(prior.state==='COMPLETED') return {ok:true,data:prior.result};
        if(prior.state==='REJECTED') fail_(prior.status,prior.detail);
        fail_(409,'The previous save was interrupted. Ask faculty to check its save receipt before submitting again.');
      }
      ctx.command={key:key,value:'save-receipt',actor:actor,path:request.path,fingerprint:fingerprint,state:'PENDING',started_at:now_()};
      put_(ctx,'settings',key,ctx.command);
    }
    var result = route_(ctx, request.path, method, body, token);
    completeCommand_(ctx,result);
    if (method === 'POST') SpreadsheetApp.flush();
    return {ok:true,data:result};
  } catch(e) {
    if(ctx&&ctx.command&&ctx.command.state!=='COMPLETED') {
      try {ctx.command.state=e.status&&e.status<500?'REJECTED':'REVIEW_REQUIRED';ctx.command.status=e.status||503;ctx.command.detail=e.status?e.message:'Interrupted save; check evidence before retrying.';put_(ctx,'settings',ctx.command.key,ctx.command);}catch(receiptError){console.error('Save receipt requires review.');}
    }
    if (!e.status) console.error('Portal request failed: ' + String(e.message).slice(0,300));
    return {ok:false,status:e.status || 503,detail:e.status ? e.message : 'Google storage is temporarily unavailable. Please retry.'};
  } finally {if (locked) lock.releaseLock();}
}
function fail_(status,message) {var e = new Error(message);e.status=status;throw e;}
function hash_(value) {return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(value)).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');}
function now_() {return new Date().toISOString();}
function context_() {
  var id = PropertiesService.getScriptProperties().getProperty('DATA_SPREADSHEET_ID');
  if (!id) fail_(503,'The Google registry has not been initialized.');
  return {book:SpreadsheetApp.openById(id),tables:{}};
}
function table_(ctx,name) {
  if (!PORTAL_SCHEMA_[name]) throw new Error('Unknown table.');
  if (!ctx.tables[name]) {
    var sheet=ctx.book.getSheetByName(name), data={}, rowMap={};
    if (!sheet) throw new Error('Missing registry table.');
    if (sheet.getLastRow()>1) sheet.getRange(2,1,sheet.getLastRow()-1,PORTAL_SCHEMA_[name].length+2).getValues().forEach(function(row,index){
      if (row[0]) {data[String(row[0])]=JSON.parse(row[row.length-1]);rowMap[String(row[0])]=index+2;}
    });
    ctx.tables[name]={sheet:sheet,data:data,rows:rowMap};
  }
  return ctx.tables[name];
}
function records_(ctx,name) {return Object.values(table_(ctx,name).data);}
function put_(ctx,name,id,record) {
  var t=table_(ctx,name), json=JSON.stringify(record);
  if (json.length>45000) fail_(400,'Record is too large. Attach a file instead.');
  var row=t.rows[id] || t.sheet.getLastRow()+1;
  var values=[id].concat(PORTAL_SCHEMA_[name].map(function(key){var v=record[key]; return v===undefined||v===null ? '' : typeof v==='string'&&/^[=+@-]/.test(v) ? "'"+v : v;})).concat([json]);
  if(row>t.sheet.getMaxRows()) t.sheet.insertRowsAfter(t.sheet.getMaxRows(),200);
  t.sheet.getRange(row,1,1,values.length).setValues([values]);
  t.rows[id]=row;t.data[id]=record;return record;
}
function audit_(ctx,actor,operation,entity) {
  var id=Utilities.getUuid();
  put_(ctx,'audit',id,{event_id:id,actor:actor,operation:operation,entity_id:entity||'',server_at:now_()});
}
function finishWrite_(ctx,actor,operation,entity,result) {
  // The data row is the save receipt. An audit failure must not report a saved
  // submission as failed and encourage an accidental duplicate resubmission.
  completeCommand_(ctx,result);
  try {audit_(ctx,actor==='faculty'&&ctx.actor?ctx.actor:actor,operation,entity);} catch(e) {console.error('Audit append failed for '+operation);}
  return result;
}
function completeCommand_(ctx,result) {
  if(!ctx.command||ctx.command.state==='COMPLETED') return;
  var receipt=Object.assign({},ctx.command,{state:'COMPLETED',result:result,completed_at:now_()});
  put_(ctx,'settings',receipt.key,receipt);ctx.command=receipt;
}
function session_(ctx,token) {
  var s=table_(ctx,'sessions').data[hash_(token)], props=PropertiesService.getScriptProperties();
  if(!token||!s||s.revoked_at||Date.parse(s.expires_at)<=Date.now()) fail_(401,'Your session has expired. Please sign in again.');
  if(s.role==='student') {
    var a=table_(ctx,'accounts').data[s.student_id];
    if(props.getProperty('HCL_ID_ONLY')!=='true'||!a||['SUSPENDED','ARCHIVED'].indexOf(a.state)>=0) fail_(401,'This account is unavailable.');
  }
  if(s.role==='faculty') {
    if(s.auth_method==='faculty-activation')fail_(403,'Set your new faculty password before opening the dashboard.');
    if(s.faculty_id) {
      var p=facultyProfiles_(ctx).find(function(p){return p.faculty_id===s.faculty_id;}),a=facultyAuthRecord_(s.faculty_id);
      if(!p||p.state!=='ACTIVE'||a.version!==s.credential_version)fail_(401,'Your faculty session has expired. Sign in again.');
      s.faculty_role=p.role;s.name=p.name;s.email=p.email;
    } else if(props.getProperty('FACULTY_LEGACY_DISABLED')==='true')fail_(401,'Use your faculty email and password to sign in.');
  }
  return s;
}
function newSession_(ctx,role,student,mustSetPassword) {
  var token=Utilities.getUuid()+Utilities.getUuid(), stamp=now_(), subject=student ? student.student_id : 'faculty';
  put_(ctx,'sessions',hash_(token),{session_id:Utilities.getUuid(),student_id:student?student.student_id:null,role:role,
    auth_method:student?(mustSetPassword?'hcl-id-only':'hcl-id-password'):'faculty-key',identity_verified:!student,must_set_password:!!mustSetPassword,issued_at:stamp,
    expires_at:new Date(Date.now()+30*60*1000).toISOString(),revoked_at:null});
  return finishWrite_(ctx,subject,'login',role,{access_token:token,role:role,identity_verified:!student,must_set_password:!!mustSetPassword,name:student?student.name:'',hcl_id:student?student.hcl_id:''});
}
function studentOnly_(s) {if(s.role!=='student') fail_(403,'Use a student account for this action.');}
function facultyOnly_(s) {if(s.role!=='faculty') fail_(403,'Faculty access is required.');}
function reportableStudent_(s) {return s.synthetic !== true && s.exclude_from_reports !== true;}
function safeStudent_(s) {return {student_id:s.student_id,hcl_id:s.hcl_id,name:s.name,campus:s.campus,training_batch:s.training_batch};}
function safeResource_(r) {var out={};['id','module_id','title','kind','format','description','byte_length','session_order','version','category','release_label','download_name'].forEach(function(k){out[k]=r[k];});out.view_revision=hash_(r.file_id+':'+(r.version||''));return out;}
// Approved absences are changed in the records. A penalty only lowers the attended count, so the saved marks stay true.
function attendance_(rows,penalty) {
  var eligible=rows.filter(function(r){return r.status!=='EXCLUDED';}), present=eligible.filter(function(r){return r.status==='PRESENT';}).length;
  var absent=eligible.filter(function(r){return r.status==='ABSENT';}).length, unmarked=eligible.length-present-absent;
  var counted=Math.max(0,present-(penalty||0));
  return {present:present,absent:absent,unmarked:unmarked,eligible:eligible.length,penalty:penalty||0,counted:counted,percentage:eligible.length?Math.round(counted/eligible.length*10000)/100:null,
    provisional:unmarked>0,records:rows.map(function(r){return {date:r.date,status:r.status,source_status:r.source_status,session_id:r.session_id,module_id:r.module_id,module_title:r.module_title,faculty_name:r.faculty_name,duration_hours:r.duration_hours};}).sort(function(a,b){return a.date.localeCompare(b.date);})};
}
function metadata_(ctx) {return table_(ctx,'settings').data.roster || {};}
function dashboard_(ctx,s) {
  var id=s.student_id, own=function(r){return r.student_id===id;};
  var submissions=records_(ctx,'submissions').filter(own), meta=metadata_(ctx);
  var accepted={};submissions.forEach(function(r){if(r.state==='ACCEPTED')accepted[r.practical_id]=true;});
  var journey=journeyData_(ctx,id);
  return {student:safeStudent_(table_(ctx,'students').data[id]),attendance:attendance_(records_(ctx,'attendance').filter(own),attendancePenalty_(ctx,id)),attendance_requests:studentAttendanceRequests_(ctx,id),
    modules:records_(ctx,'modules').sort(function(a,b){return Number(a.number)-Number(b.number);}),practicals:records_(ctx,'practicals'),resources:records_(ctx,'resources').filter(function(r){return r.published===true;}).sort(function(a,b){return a.session_order-b.session_order;}).map(safeResource_),
    submissions:submissions.map(safeSubmission_),grades:records_(ctx,'grades').filter(own).map(function(r){var out=Object.assign({},r);delete out.artifact;delete out.file_id;return out;}),
    progress:records_(ctx,'progress').filter(own).map(function(p){var r=table_(ctx,'resources').data[p.resource_id],out=Object.assign({},p);out.current_version=!!r&&p.file_id===r.file_id&&p.resource_version===(r.version||'');delete out.file_id;return out;}),learning:{completed:Object.keys(accepted).length,required:PORTAL_CONTENT_.practicals.length},
    journey:{completed:journey.completed,assigned:journey.assigned,score:journey.score,assessed_maximum:journey.assessed_maximum,assigned_maximum:journey.assigned_maximum,submitted:records_(ctx,'journey_entries').filter(own).length},
    practice_quizzes:publishedQuizzes_(ctx),
    project:projectSummary_(ctx,id),upcoming_tests:[],demo:false,identity_verified:false,storage_mode:'google-sheets-drive',
    source_updated_at:meta.source_modified_at||null,imported_at:meta.roster_imported_at||null};
}
function safeSubmission_(r) {var out=Object.assign({},r);delete out.file_id;delete out.attachment;return out;}
function blob_(file) {return {__blob:true,mime:file.getMimeType(),content:Utilities.base64Encode(file.getBlob().getBytes())};}
function folderChild_(parent,name) {var f=parent.getFoldersByName(name);return f.hasNext()?f.next():parent.createFolder(name);}
function jsonFile_(folder,name,data) {
  var blob=Utilities.newBlob(JSON.stringify(data,null,2),'application/json',name), bytes=blob.getBytes(), file=folder.createFile(blob);
  // Hash the saved bytes. The string overload can replace Unicode punctuation.
  var digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,bytes).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');
  return {file_id:file.getId(),sha256:digest,byte_length:bytes.length,mime:'application/json'};
}
function submit_(ctx,s,b) {
  studentOnly_(s);
  var practical=PORTAL_CONTENT_.practicals.find(function(p){return p.id===b.practical_id;}), explanation=String(b.explanation||'').trim(), repo=String(b.repository_url||'').trim();
  if(!practical||explanation.length<20||explanation.length>10000) fail_(400,'Select a published practical and explain your work in 20–10,000 characters.');
  if(repo&&!/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:[/?#].*)?$/.test(repo)) fail_(400,'Use an HTTPS GitHub repository or commit link.');
  var bytes=null,name=null;
  if(b.file&&b.file.name) {
    try {bytes=Utilities.base64Decode(b.file.content);} catch(e){fail_(400,'The attachment could not be read.');}
    if(bytes.length>2*1024*1024) fail_(413,'Attachments must be 2 MiB or smaller.');
    name=String(b.file.name).replace(/\\/g,'/').split('/').pop().replace(/[\x00-\x1f]/g,'').slice(0,160)||'attachment';
  }
  var id=Utilities.getUuid(), folder=folderChild_(folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions),s.student_id),practical.id),id), attachment=null;
  if(bytes) {var file=folder.createFile(Utilities.newBlob(bytes,'application/octet-stream',name));attachment={file_id:file.getId(),name:name};}
  var stamp=now_(), evidence={submission_id:id,student_id:s.student_id,practical_id:practical.id,explanation:explanation,repository_url:repo,attachment:attachment,submitted_at:stamp,identity_verified:false};
  var artifact=jsonFile_(folder,'submission.json',evidence);
  var row={submission_id:id,student_id:s.student_id,practical_id:practical.id,state:'SUBMITTED',submitted_at:stamp,
    file_id:artifact.file_id,artifact:artifact,attachment:attachment,attachment_name:name,feedback:'',reviewed_at:null,review_history:[],identity_verified:false};
  put_(ctx,'submissions',id,row);
  return finishWrite_(ctx,s.student_id,'submit_practical',id,safeSubmission_(row));
}
function quizDefinitions_() {
  return [{id:'taskboard-foundations',version:'1',title:'TaskBoard foundations (earlier practice)',pass_percent:0,questions:PORTAL_CONTENT_.practice}].concat(PORTAL_CONTENT_.quizzes || []);
}
function publishedQuizzes_(ctx) {
  var milestones=records_(ctx,'milestones').filter(function(m){return m.published===true&&m.kind==='QUIZ';});
  return quizDefinitions_().filter(function(q){return milestones.some(function(m){return m.quiz_id===q.id&&String(m.quiz_version)===String(q.version);});})
    .map(function(q){return {id:q.id,title:q.title,question_count:q.questions.length,pass_percent:q.pass_percent||0,intro:q.intro||''};});
}
function quizDefinition_(id) {
  var quizzes = {}; quizDefinitions_().forEach(function(q){quizzes[q.id]=q;});
  var quiz = quizzes[id || 'taskboard-foundations'];
  if (!quiz) fail_(400,'Select an available practice quiz.');
  return quiz;
}
// Practical (lab) quizzes. The checker in docs/labs/q4.sh prints an answer made
// from the student's code, the check number and the hash of a file inside the
// checker image. Those hashes stay in the LAB_KEYS script property, not in Git.
function labCode_(studentId) {return 'Q4-'+hash_('quiz4:'+studentId).slice(0,6).toUpperCase();}
function labKeys_() {
  var keys=String(PropertiesService.getScriptProperties().getProperty('LAB_KEYS')||'').split(',').map(function(k){return k.trim();}).filter(function(k){return /^[0-9a-f]{64}$/.test(k);});
  if(!keys.length) fail_(503,'This practical quiz is not ready yet. Ask your teacher.');
  return keys;
}
function labSolved_(ctx,studentId,quiz) {
  var solved={};
  records_(ctx,'grades').forEach(function(g){if(g.student_id===studentId&&g.quiz_id===quiz.id&&String(g.quiz_version)===String(quiz.version))(g.solved||[]).forEach(function(id){solved[id]=true;});});
  return quiz.questions.map(function(q){return q.id;}).filter(function(id){return solved[id];});
}
function publicQuiz_(ctx,s,quiz) {
  var out={id:quiz.id,version:quiz.version,title:quiz.title,graded:false,questions:quiz.questions.map(function(q){return {id:q.id,topic:q.topic,prompt:q.prompt,code:q.code,options:q.options};})};
  if(!quiz.lab) return out;
  studentOnly_(s); labKeys_();
  var code=labCode_(s.student_id), own=function(t){return String(t||'').split('{{CODE}}').join(code);};
  out.lab=true;out.student_code=code;out.setup=quiz.setup;out.starter=quiz.starter||null;out.solved=labSolved_(ctx,s.student_id,quiz);
  out.questions.forEach(function(q,i){var full=quiz.questions[i];q.prompt=own(q.prompt);q.code=own(q.code);q.steps=(full.steps||[]).map(own);q.help=full.help||'';q.check=full.check||'';});
  return out;
}
// Students can save after any task. Blank tasks are allowed, and a task passed in
// an earlier save of this quiz version stays passed.
function gradeLab_(ctx,s,quiz,answers) {
  if(!answers||typeof answers!=='object'||Array.isArray(answers)) fail_(400,'Enter at least one answer.');
  var code=labCode_(s.student_id),keys=labKeys_(),earlier=labSolved_(ctx,s.student_id,quiz),given=0;
  var checks=quiz.questions.map(function(q){
    var value=answers[q.id],kept=earlier.indexOf(q.id)>=0,blank=value===undefined||value===null||value==='',correct=false;
    if(!blank) {
      given++;
      if(q.kind==='CHECK') {
        var text=String(value).trim().toLowerCase();
        if(text.length>64) fail_(400,'Type only the 8-character answer from the check command.');
        correct=keys.some(function(k){return hash_(code+':'+q.check+':'+k).slice(0,8)===text;});
      } else {
        if(!Number.isInteger(value)||value<0||value>=q.options.length) fail_(400,'Choose one of the listed answers.');
        correct=value===q.answer;
      }
    }
    var passed=correct||kept;
    return {question_id:q.id,correct:passed,answered:!blank||kept,answer:passed&&q.kind!=='CHECK'?q.answer:-1,
      explanation:passed?q.explanation:blank?'':q.kind==='CHECK'?'This answer does not match your check. Run the check command again and copy the 8 characters after PASSED.':'Not quite. Repeat the experiment and look again.'};
  });
  if(!given) fail_(400,'Enter at least one answer.');
  return checks;
}
function practiceSubmit_(ctx,s,b) {
  studentOnly_(s);
  var quiz=quizDefinition_(b.quiz_id),q=quiz.questions,answers=b.answers;
  if(quiz.id!=='taskboard-foundations'&&!b.quiz_version) fail_(409,'Reload the current quiz before submitting.');
  if(b.quiz_version && String(b.quiz_version)!==quiz.version) fail_(409,'This quiz changed. Reload it before submitting.');
  if(!quiz.lab&&(!answers||Object.keys(answers).length!==q.length||q.some(function(item){return !Number.isInteger(answers[item.id])||answers[item.id]<0||answers[item.id]>=item.options.length;}))) fail_(400,'Answer every practice question.');
  var checks=quiz.lab?gradeLab_(ctx,s,quiz,answers):q.map(function(item){return {question_id:item.id,correct:answers[item.id]===item.answer,answer:item.answer,explanation:item.explanation};});
  var score=checks.filter(function(c){return c.correct;}).length, threshold=quiz.pass_percent||0;
  var result={score:score,maximum:q.length,official:false,checks:checks,submitted_at:now_(),saved:true,quiz_id:quiz.id,quiz_version:quiz.version,pass_percent:threshold,passed:score*100>=q.length*threshold};
  var id=Utilities.getUuid(), folder=folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments),s.student_id),quiz.id);
  result.attempt_id=id;
  var artifact=jsonFile_(folder,id+'.json',{attempt_id:id,student_id:s.student_id,answers:answers,result:result,quiz_snapshot:quiz,grading_method:'SERVER_ANSWER_KEY',identity_verified:false});
  put_(ctx,'grades',id,{grade_id:id,student_id:s.student_id,title:quiz.title,quiz_id:quiz.id,quiz_version:quiz.version,kind:'PRACTICE',score:result.score,maximum:result.maximum,
    status:'PRACTICE_ONLY',pass_percent:threshold,passed:result.passed,grading_method:'SERVER_ANSWER_KEY',submitted_at:result.submitted_at,solved:quiz.lab?checks.filter(function(c){return c.correct;}).map(function(c){return c.question_id;}):undefined,artifact:artifact,file_id:artifact.file_id,identity_verified:false});
  return finishWrite_(ctx,s.student_id,'practice_submission',id,result);
}
function route_(ctx,path,method,b,token) {
  var props=PropertiesService.getScriptProperties(), idOnly=props.getProperty('HCL_ID_ONLY')==='true';
  if(path==='/health'&&method==='GET')return {status:'ok',storage_mode:'google-sheets-drive',demo_available:false,local_faculty_access:true,
    faculty_accounts:true,faculty_legacy_access:props.getProperty('FACULTY_LEGACY_DISABLED')!=='true',
    release:typeof PORTAL_RELEASE_ === 'undefined'?'development':PORTAL_RELEASE_,
    faculty_google_client_id:'',hcl_id_only:idOnly,student_passwords:true,strict_exams_enabled:false};
  if(path==='/auth/hcl/id-login'&&method==='POST') {
    if(!idOnly) fail_(404,'HCL ID-only access is unavailable.');
    var hcl=String(b.hcl_id||'').trim().toUpperCase();
    if(!/^HCLTFP[0-9]+$/.test(hcl))fail_(401,'This HCL ID is not available. Check your ID or contact your instructor.');
    var cache=CacheService.getScriptCache(),bucket='student-login:'+hash_(hcl)+':'+Math.floor(Date.now()/300000),count=Number(cache.get(bucket)||0);
    if(count>=10)fail_(429,'Please wait five minutes before signing in again.');cache.put(bucket,String(count+1),300);
    var student=records_(ctx,'students').find(function(r){return r.hcl_id===hcl;}), a=student&&table_(ctx,'accounts').data[student.student_id];
    if(!a||['SUSPENDED','ARCHIVED'].indexOf(a.state)>=0)fail_(401,'This HCL ID is not available. Check your ID or contact your instructor.');
    return newSession_(ctx,'student',student,passwordGate_(hcl,a,String(b.password||'')));
  }
  if(path.indexOf('/auth/faculty/')===0&&method==='POST')return facultyAuthRoute_(ctx,path,b,token);
  if(path==='/auth/admin'&&method==='POST') {
    if(props.getProperty('FACULTY_LEGACY_DISABLED')==='true')fail_(401,'Use your faculty email and password to sign in.');
    var stored=props.getProperty('FACULTY_KEY_HASH'),actual=hash_(String(b.key||''));
    var cache=CacheService.getScriptCache(), bucket='faculty-attempts:'+Math.floor(Date.now()/300000),count=Number(cache.get(bucket)||0);
    if(count>=10)fail_(429,'Faculty sign-in is temporarily limited. Please try again in five minutes.');
    if(!stored||stored!==actual){cache.put(bucket,String(count+1),300);fail_(401,'Unable to sign in with those credentials.');}
    return newSession_(ctx,'faculty',null);
  }
  var s=session_(ctx,token), match;
  ctx.actor=s.faculty_id||s.student_id||'faculty';
  if(path.indexOf('/admin/faculty/')===0&&method==='GET')return facultyAccountsRoute_(ctx,s,path);
  if(path==='/auth/logout'&&method==='POST') {s.revoked_at=now_();put_(ctx,'sessions',hash_(token),s);return finishWrite_(ctx,s.student_id||'faculty','logout',s.session_id,{message:'Signed out.'});}
  // A student who has no password yet (or was allowed a reset) must set one first.
  if(path==='/auth/set-password'&&method==='POST')return setPassword_(ctx,s,b,token);
  if(s.must_set_password)fail_(403,'Set your password first.');
  if((match=path.match(/^\/admin\/students\/([a-z0-9-]+)\/password-reset$/))&&method==='POST'){facultyOnly_(s);return allowPasswordReset_(ctx,match[1],b);}
  if(path==='/me/dashboard'&&method==='GET'){studentOnly_(s);return dashboard_(ctx,s);}
  if((match=path.match(/^\/resources\/([a-z0-9-]+)\/download$/))&&method==='GET') {
    var resource=table_(ctx,'resources').data[match[1]];
    if(!resource||!resource.published)fail_(404,'Resource not found.');
    return blob_(DriveApp.getFileById(resource.file_id));
  }
  if((match=path.match(/^\/me\/resources\/([a-z0-9-]+)\/viewed$/))&&method==='POST') {
    studentOnly_(s);var r=table_(ctx,'resources').data[match[1]];
    if(!r||!r.published)fail_(404,'Resource not found.');
    if(b.view_revision && b.view_revision!==safeResource_(r).view_revision) fail_(409,'This resource changed. Reload the library before recording its view.');
    var id=s.student_id+':'+r.id;put_(ctx,'progress',id,{student_id:s.student_id,resource_id:r.id,state:'VIEWED',viewed_at:now_(),resource_version:r.version||'',file_id:r.file_id});
    return finishWrite_(ctx,s.student_id,'view_resource',r.id,{state:'VIEWED'});
  }
  if(path==='/me/practicals'&&method==='POST')return submit_(ctx,s,b);
  if((match=path.match(/^\/submissions\/([a-z0-9-]+)\/attachment$/))&&method==='GET') {
    var row=table_(ctx,'submissions').data[match[1]];
    if(!row||(s.role!=='faculty'&&row.student_id!==s.student_id)||!row.attachment)fail_(404,'Attachment not found.');
    return blob_(DriveApp.getFileById(row.attachment.file_id));
  }
  if((path==='/practice'||/^\/practice\/[a-z0-9-]+$/.test(path))&&method==='GET') return publicQuiz_(ctx,s,quizDefinition_(path==='/practice'?'taskboard-foundations':path.split('/')[2]));
  if(path==='/practice/submit'&&method==='POST')return practiceSubmit_(ctx,s,b);
  var projectResult=projectRoute_(ctx,s,path,method,b);
  if(projectResult!==undefined)return projectResult;
  var journeyResult=journeyRoute_(ctx,s,path,method,b);
  if(journeyResult!==undefined)return journeyResult;
  var attendanceRequest=attendanceRequestRoute_(ctx,s,path,method,b);
  if(attendanceRequest!==undefined)return attendanceRequest;
  if(path.indexOf('/admin/attendance/')===0){facultyOnly_(s);ctx.faculty=s;return attendanceRoute_(ctx,path,method,b);}
  facultyOnly_(s);
  if(path==='/admin/students'&&method==='GET')return {students:records_(ctx,'students').filter(reportableStudent_).map(function(student){return Object.assign(safeStudent_(student),{password_status:passwordStatus_(table_(ctx,'accounts').data[student.student_id]),account_state:idOnly?'ID_ONLY':table_(ctx,'accounts').data[student.student_id].state,
    attendance:attendance_(records_(ctx,'attendance').filter(function(r){return r.student_id===student.student_id;}),attendancePenalty_(ctx,student.student_id))});}),metadata:metadata_(ctx),storage_mode:'google-sheets-drive',hcl_id_only:idOnly};
  if(path==='/admin/roster/sync'&&method==='POST')return syncRoster_(ctx);
  if(path==='/admin/submissions'&&method==='GET')return {submissions:records_(ctx,'submissions').map(function(row){
    var evidence=JSON.parse(DriveApp.getFileById(row.file_id).getBlob().getDataAsString());
    return Object.assign(safeSubmission_(row),{student:safeStudent_(table_(ctx,'students').data[row.student_id]),explanation:evidence.explanation,repository_url:evidence.repository_url});
  }).sort(function(a,b){return b.submitted_at.localeCompare(a.submitted_at);})};
  if((match=path.match(/^\/admin\/submissions\/([a-z0-9-]+)\/review$/))&&method==='POST') {
    var row=table_(ctx,'submissions').data[match[1]],feedback=String(b.feedback||'').trim();
    if(!row)fail_(404,'Submission not found.');
    if(['ACCEPTED','CHANGES_REQUESTED'].indexOf(b.state)<0||feedback.length>3000||(b.state==='CHANGES_REQUESTED'&&!feedback))fail_(400,'Choose a review state and explain any requested improvements.');
    var stamp=now_(),history=(row.review_history||[]).concat([{state:b.state,feedback:feedback,reviewed_at:stamp,reviewer:'faculty'}]);
    // Keep history in Drive; a growing review history must not exceed a cell.
    var folder=folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions),row.student_id),'reviews');
    jsonFile_(folder,Utilities.getUuid()+'.json',{submission_id:row.submission_id,history:history});
    row.state=b.state;row.feedback=feedback;row.reviewed_at=stamp;row.review_history=history.slice(-20);
    put_(ctx,'submissions',row.submission_id,row);return finishWrite_(ctx,'faculty','review_practical',row.submission_id,safeSubmission_(row));
  }
  fail_(404,'This feature is not available in the current release.');
}

// A bad heading is a workbook problem, not a storage outage. Name it so faculty can fix it.
function attendanceDateError_(raw) {
  fail_(409,'Fix the date heading "'+raw.slice(0,60)+'" in the attendance workbook. Use day-month-year with dashes, for example 24-12-2026.');
}
function attendanceHeader_(text) {
  var raw=String(text||'').trim(),duration=raw.match(/\s*\((\d+(?:\.\d+)?)\s*Hrs?\.?\)\s*$/i);
  var value=raw.replace(/\s*\(\d+(?:\.\d+)?\s*Hrs?\.?\)\s*$/i,'').trim(),p,date;
  if((p=value.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/)))date=p[3]+'-'+('0'+p[2]).slice(-2)+'-'+('0'+p[1]).slice(-2);
  else if((p=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)))date=p[3]+'-'+('0'+p[1]).slice(-2)+'-'+('0'+p[2]).slice(-2);
  else if(/^\d{4}-\d{2}-\d{2}$/.test(value))date=value;
  else attendanceDateError_(raw);
  if(isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)attendanceDateError_(raw);
  return {date:date,duration_hours:duration?Number(duration[1]):null,source_header:raw};
}
// rosterOnly checks names and IDs without reading the workbook date columns.
function syncRoster_(ctx,dryRun,rosterOnly) {
  var sourceId='1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs';
  if(ctx.book.getId()===sourceId)throw new Error('Source workbook cannot be the portal registry.');
  var source=SpreadsheetApp.openById(sourceId),prepared=[],classes=[],skipped=[],seen={},stamp=now_(),attendanceIds={},
    saved=!rosterOnly&&ctx.book.getSheetByName('class_sessions')?records_(ctx,'class_sessions'):[];
  records_(ctx,'attendance').forEach(function(r){
    if(r.module_id||r.faculty_id)return;
    var key=r.student_id+':'+r.date;
    if(attendanceIds[key]&&attendanceIds[key]!==r.attendance_id)throw new Error('Duplicate attendance needs faculty repair before refresh.');
    attendanceIds[key]=r.attendance_id;
  });
  ['GU','GCET'].forEach(function(campus){
    var sheet=source.getSheetByName(campus);if(!sheet)throw new Error('Missing source campus tab.');
    var rows=sheet.getDataRange().getDisplayValues(),head=rows[0];
    if(head[0]!=='Name'||head[1]!=='ID')throw new Error('Attendance headers have changed.');
    var dates=[];if(!rosterOnly)head.slice(2).forEach(function(text,i){
      if(!text)return;var parsed;
      // One bad heading must not hold back the other dates. Report it instead.
      try{parsed=attendanceHeader_(text);}catch(e){skipped.push({campus:campus,heading:String(text).slice(0,60),reason:'unreadable'});return;}
      var sameDay=saved.filter(function(c){return c.campus===campus&&c.date===parsed.date;});
      // The class was already marked in the portal. Importing the column too would count it twice.
      if(sameDay.length&&sameDay.every(function(c){return c.faculty_id;})){skipped.push({campus:campus,heading:String(text).slice(0,60),reason:'saved'});return;}
      if(dates.some(function(d){return d.date===parsed.date;}))throw new Error('Duplicate attendance date in '+campus+'.');
      dates.push(Object.assign({index:i+2},parsed));
    });
    dates.forEach(function(d){classes.push({session_id:campus+':'+d.date,campus:campus,date:d.date,duration_hours:d.duration_hours,source_column:d.index+1,source_header:d.source_header,updated_at:stamp});});
    rows.slice(1).forEach(function(row,index){
      if(!row.some(function(v){return String(v).trim();}))return;
      var name=String(row[0]||'').trim(),hcl=String(row[1]||'').trim().toUpperCase();
      if(!name||!/^HCLTFP[0-9]+$/.test(hcl)||seen[hcl])throw new Error('Missing or duplicate HCL ID; roster was not imported.');seen[hcl]=true;
      var old=records_(ctx,'students').find(function(s){return s.hcl_id===hcl;}),id=old?old.student_id:'student-'+hash_(hcl).slice(0,24),review=false;
      var attendance=dates.map(function(d){var raw=String(row[d.index]||'').trim(),states={'present':'PRESENT','absent':'ABSENT','':'UNMARKED','holiday':'EXCLUDED','no class':'EXCLUDED','drop':'UNMARKED'};
        if(!(raw.toLowerCase() in states))throw new Error('Unrecognized attendance status; roster was not imported.');
        if(raw.toLowerCase()==='drop')review=true;
        return {attendance_id:attendanceIds[id+':'+d.date]||id+':'+d.date,student_id:id,session_id:campus+':'+d.date,date:d.date,status:states[raw.toLowerCase()],source_status:raw,source_header:d.source_header,duration_hours:d.duration_hours,updated_at:stamp};
      });
      prepared.push({student_id:id,hcl_id:hcl,name:name,campus:campus,training_batch:campus+' .NET Training',updated_at:stamp,enrollment_review_required:review,
        source_ref:{spreadsheet_id:sourceId,sheet_id:sheet.getSheetId(),row:index+2},attendance:attendance});
    });
  });
  if(!prepared.length)throw new Error('The roster contains no students.');
  if(dryRun||rosterOnly)return {students:prepared.length};
  if(ctx.book.getSheetByName('class_sessions'))classes.forEach(function(c){var old=table_(ctx,'class_sessions').data[c.session_id];if(!old||old.origin!=='PORTAL')put_(ctx,'class_sessions',c.session_id,c);});
  var count=0;prepared.forEach(function(p){var attendance=p.attendance;delete p.attendance;put_(ctx,'students',p.student_id,p);
    if(!table_(ctx,'accounts').data[p.student_id])put_(ctx,'accounts',p.student_id,{student_id:p.student_id,state:'ID_ONLY',identity_verified:false});
    attendance.forEach(function(a){var old=table_(ctx,'attendance').data[a.attendance_id];if(!old||old.origin!=='PORTAL')put_(ctx,'attendance',a.attendance_id,a);count++;});
  });
  var meta={key:'roster',value:stamp,roster_imported_at:stamp,source_modified_at:DriveApp.getFileById(sourceId).getLastUpdated().toISOString(),imported_students:prepared.length};
  put_(ctx,'settings','roster',meta);
  return finishWrite_(ctx,'faculty','sync_roster','attendance-source',{students:prepared.length,attendance_records:count,skipped:skipped});
}
function seedResources_(ctx) {
  PORTAL_CONTENT_.modules.forEach(function(r){if(!table_(ctx,'modules').data[r.id])put_(ctx,'modules',r.id,r);});
  PORTAL_CONTENT_.practicals.forEach(function(r){if(!table_(ctx,'practicals').data[r.id])put_(ctx,'practicals',r.id,r);});
  [
    {id:'m18-foundations',module_id:'m18',title:'Web foundations and Docker setup',session_order:1},
    {id:'m18-containers',module_id:'m18',title:'First Docker container',session_order:2},
    {id:'m18-images-api',module_id:'m18',title:'Custom images and C# API',session_order:3},
    {id:'m18-cicd',module_id:'m18',title:'CI/CD and Kubernetes',session_order:4},
    {id:'m21-ai',module_id:'m21',title:'AI-augmented development',session_order:5}
  ].forEach(function(r){put_(ctx,'lessons',r.id,r);});
  PORTAL_CONTENT_.resources.forEach(function(r){if(r.file_id&&r.published&&!table_(ctx,'resources').data[r.id])put_(ctx,'resources',r.id,r);});
}
