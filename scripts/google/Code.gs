var PORTAL_RELEASE_ = "0.5.0";
var PORTAL_CONTENT_ = {
  "modules": [
    {
      "id": "m18",
      "number": "18",
      "title": "DevOps & deployment",
      "tag": "Docker \u00b7 CI/CD \u00b7 Kubernetes",
      "description": "Build, check and release the campus task board.",
      "color": "teal"
    },
    {
      "id": "m21",
      "number": "21",
      "title": "AI-augmented development",
      "tag": "C# \u00b7 Prompting \u00b7 Verification",
      "description": "Work with AI while keeping your code and decisions explainable.",
      "color": "violet"
    }
  ],
  "practicals": [
    {
      "id": "docker-reflection",
      "module_id": "m18",
      "title": "Run and explain the task board",
      "description": "Submit your lab notes and a screenshot or repository link. Explain the services and one issue you resolved."
    },
    {
      "id": "ai-taskboard",
      "module_id": "m21",
      "title": "Repair the C# TaskBoard",
      "description": "Submit the corrected source or repository link and explain how you verified blank titles, selected IDs and pending tasks."
    }
  ],
  "practice": [
    {
      "id": "docker-1",
      "topic": "Docker",
      "prompt": "What does a Compose file describe?",
      "options": [
        "The services and configuration of an application",
        "Only the source code of one class",
        "Only the Git commit history"
      ],
      "answer": 0,
      "explanation": "Compose describes services, images/builds, ports, networks and related configuration."
    },
    {
      "id": "docker-2",
      "topic": "Docker",
      "prompt": "A container has its HTML copied into the image. Its mount list is []. What does [] mean?",
      "options": [
        "The image cannot contain files",
        "There are no mounts attached to that container",
        "Docker is not installed"
      ],
      "answer": 1,
      "explanation": "[] is an empty list of mounts. Files copied into the image do not need a mounted host folder."
    },
    {
      "id": "csharp-1",
      "topic": "C# logic",
      "prompt": "Complete(id) always updates tasks[0]. Which case best reveals the bug?",
      "options": [
        "Complete only the first task",
        "Create no tasks",
        "Create two tasks and complete the second ID"
      ],
      "answer": 2,
      "explanation": "Completing a different ID tests whether the selected task is updated rather than the first task."
    },
    {
      "id": "csharp-2",
      "topic": "C# logic",
      "prompt": "Which condition selects pending tasks?",
      "options": [
        "task.IsDone",
        "!task.IsDone",
        "task.Id == 1"
      ],
      "answer": 1,
      "explanation": "Pending tasks are the ones for which IsDone is false."
    },
    {
      "id": "cicd-1",
      "topic": "CI/CD",
      "prompt": "A program compiles. What does a behavior test add?",
      "options": [
        "It proves all future inputs will work",
        "It replaces the need for requirements",
        "It checks a specified outcome for a chosen scenario"
      ],
      "answer": 2,
      "explanation": "Compilation checks language rules. A behavior test checks an expected outcome for specific inputs."
    }
  ],
  "resources": [
    {
      "id": "m18-docker-guide",
      "module_id": "m18",
      "session_order": 10,
      "title": "Docker & Docker Compose \u2014 illustrated guide",
      "kind": "Guide",
      "version": "35",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1_Illustrated_Beginner_Guide_v35.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 3438555,
      "sha256": "10fcaa4356febd4c8427cd4853b97f732b8369ea5e38b86c2c7891807f8858cb",
      "published": true,
      "file_id": "1D3o9D5sLiYS9KpfM0ciEXU60XK51ttsn",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1a",
      "module_id": "m18",
      "session_order": 20,
      "title": "Web foundations & Docker setup \u2014 classroom slides",
      "kind": "Presentation",
      "version": "2",
      "format": "PPTX",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1A_Classroom_Delivery_v2.pptx",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 752007,
      "sha256": "10a6137da231085e3455593363ab1c0ba5f7e37171f64ca46b7b0349d49fcf08",
      "published": true,
      "file_id": "1Y6zpcb5aQSi0l5Jr6LXjZvCHh3Bu3888",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1a-pdf",
      "module_id": "m18",
      "session_order": 21,
      "title": "Web foundations & Docker setup \u2014 slide PDF",
      "kind": "Presentation",
      "version": "2",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1A_Classroom_Delivery_v2.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 614404,
      "sha256": "3a568f022451d1e9462e3e48dba3cfbc446fa18adf32200297bc8097f25d44bb",
      "published": true,
      "file_id": "1dZ-9wkvlRVIHx5QRB6V_4WFyx-gMOauk",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-hands-1",
      "module_id": "m18",
      "session_order": 30,
      "title": "Hands-on Part 1 \u2014 Web foundations & Docker setup",
      "kind": "Hands-on",
      "version": "1",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Hands_On_Part_1_Web_Foundations_and_Docker_Setup.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 9938831,
      "sha256": "a821da0eef49dede19c6ef91804c05a46ad53b6f310574cf794e67d5cff53d16",
      "published": true,
      "file_id": "1QPz99qUI_ehzroByH0YBblXAEngzLBzg",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1b",
      "module_id": "m18",
      "session_order": 40,
      "title": "Containers & application delivery \u2014 classroom slides",
      "kind": "Presentation",
      "version": "5",
      "format": "PPTX",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1B_Classroom_Delivery_v5.pptx",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 1918269,
      "sha256": "32a66df41782711bb07843424c5fa9f5fbf98124137c8f2eb7310db7a1952c75",
      "published": true,
      "file_id": "1EgSLD7CNnzeO_IqCNoFZakiE8QEuDTZN",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-2",
      "module_id": "m18",
      "session_order": 50,
      "title": "Hands-on Part 2 \u2014 First Docker container",
      "kind": "Hands-on",
      "version": "4",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Hands_On_Part_2_First_Docker_Container_v4.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 3624309,
      "sha256": "b519d96ee8eb96e209fb2ccfabe8a8c4f3dc8d3f06d3fc2773eacbaa4f7677a9",
      "published": true,
      "file_id": "1qtDRS4TSrXBQziXUxgcgFj1v3PI2Y7pQ",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-3",
      "module_id": "m18",
      "session_order": 60,
      "title": "Hands-on Part 3 \u2014 Custom images & C# API",
      "kind": "Hands-on",
      "version": "18",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Hands_On_Part_3_Custom_Images_and_API_v18.pdf",
      "source_chat": "6b18189e-a8f0-83ec-9506-28be8444e404",
      "byte_length": 12145106,
      "sha256": "c26ef326d93395937b48772bf960cd16902eef6b422372bced149d04a5b565cf",
      "published": true,
      "file_id": "1bY-ayWnTsdc1FpAzwB0iqcPEWVs1td6s",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-api-source",
      "module_id": "m18",
      "session_order": 61,
      "title": "Campus API \u2014 C# starter source",
      "kind": "Hands-on",
      "version": "18",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Campus_API_Source_v18.zip",
      "source_chat": "6b18189e-a8f0-83ec-9506-28be8444e404",
      "byte_length": 644,
      "sha256": "0fc1b8456fbd280c2f6dd1f3668a69e50afedd2bb78cd0dae759df298f713988",
      "published": true,
      "file_id": "1PDixXjiLRKvHc1Z9aeETUikGzCRVB55E",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-docker-pack",
      "module_id": "m18",
      "session_order": 65,
      "title": "Docker & Compose \u2014 exercise pack",
      "kind": "Hands-on",
      "version": "1",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1_Exercise_Pack.zip",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 64801,
      "sha256": "2f438032ba77f6da28f92821399542559f96f89b37a7f7b61ca00cda514beb90",
      "published": true,
      "file_id": "1_PAThrTKmYCIlfd6pn_QY2ZTIKPItRPX",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-cicd-guide",
      "module_id": "m18",
      "session_order": 70,
      "title": "CI/CD & Kubernetes \u2014 illustrated guide",
      "kind": "Guide",
      "version": "25",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_2_Illustrated_Beginner_Guide_v25.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 925605,
      "sha256": "0ad5f6f87f3f07a9e91091fb0b5f538a33a8c275be28253dcc5ebd72d9f1089e",
      "published": true,
      "file_id": "1zjO00vELHU_b6mXv0V6w1APRlmbBdLfb",
      "lesson_id": "m18-cicd"
    },
    {
      "id": "m18-cicd-pack",
      "module_id": "m18",
      "session_order": 80,
      "title": "CI/CD \u2014 exercise pack",
      "kind": "Hands-on",
      "version": "1",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_2_Exercise_Pack.zip",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 72350,
      "sha256": "012cec8a2d3c594d83dcf83836d146682b7e3aa34a023684b48692ba4bedc77e",
      "published": true,
      "file_id": "1lWRVzYyZKciX-a6FgYP9na5H8Ej4RbBM",
      "lesson_id": "m18-cicd"
    },
    {
      "id": "m21-ai-guide",
      "module_id": "m21",
      "session_order": 90,
      "title": "AI-Augmented Development \u2014 beginner guide",
      "kind": "Guide",
      "version": "1",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "AI_Augmented_Development_Beginner_Guide_Module_21.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 133285,
      "sha256": "5f4ddb4c5f3428acbe11c8996b3fd09623c4ee5bcd74f436c1365972046f642e",
      "published": true,
      "file_id": "1C2_bR9yZL_KnTgU_JcAwluzXQGA7tNID",
      "lesson_id": "m21-ai"
    },
    {
      "id": "m21-ai-pack",
      "module_id": "m21",
      "session_order": 100,
      "title": "AI development \u2014 C# TaskBoard hands-on pack",
      "kind": "Hands-on",
      "version": "1",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "AI_Module_21_Hands_On.zip",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 14088,
      "sha256": "013f00b9059bd85acdf6b549a4e300eb9cc46fab7a7c599a685faf69e2f7a5e4",
      "published": true,
      "file_id": "1ZNNO58PRVwqZIgD2BaP8l6_U6gFPaszV",
      "lesson_id": "m21-ai"
    }
  ]
};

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
      var session=session_(ctx,token), key='command:'+command, actor=session.role+':'+(session.student_id||'faculty'), fingerprint=hash_(request.path+'\n'+JSON.stringify(body)), prior=table_(ctx,'settings').data[key];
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
  try {audit_(ctx,actor,operation,entity);} catch(e) {console.error('Audit append failed for '+operation);}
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
  return s;
}
function newSession_(ctx,role,student) {
  var token=Utilities.getUuid()+Utilities.getUuid(), stamp=now_(), subject=student ? student.student_id : 'faculty';
  put_(ctx,'sessions',hash_(token),{session_id:Utilities.getUuid(),student_id:student?student.student_id:null,role:role,
    auth_method:student?'hcl-id-only':'faculty-key',identity_verified:!student,issued_at:stamp,
    expires_at:new Date(Date.now()+30*60*1000).toISOString(),revoked_at:null});
  return finishWrite_(ctx,subject,'login',role,{access_token:token,role:role,identity_verified:!student});
}
function studentOnly_(s) {if(s.role!=='student') fail_(403,'Use a student account for this action.');}
function facultyOnly_(s) {if(s.role!=='faculty') fail_(403,'Faculty access is required.');}
function safeStudent_(s) {return {student_id:s.student_id,hcl_id:s.hcl_id,name:s.name,campus:s.campus,training_batch:s.training_batch};}
function safeResource_(r) {var out={};['id','module_id','title','kind','format','description','byte_length','session_order','version'].forEach(function(k){out[k]=r[k];});out.view_revision=hash_(r.file_id+':'+(r.version||''));return out;}
function attendance_(rows) {
  var eligible=rows.filter(function(r){return r.status!=='EXCLUDED';}), present=eligible.filter(function(r){return r.status==='PRESENT';}).length;
  var absent=eligible.filter(function(r){return r.status==='ABSENT';}).length, unmarked=eligible.length-present-absent;
  return {present:present,absent:absent,unmarked:unmarked,eligible:eligible.length,percentage:eligible.length?Math.round(present/eligible.length*10000)/100:null,
    provisional:unmarked>0,records:rows.map(function(r){return {date:r.date,status:r.status,source_status:r.source_status};}).sort(function(a,b){return a.date.localeCompare(b.date);})};
}
function metadata_(ctx) {return table_(ctx,'settings').data.roster || {};}
function dashboard_(ctx,s) {
  var id=s.student_id, own=function(r){return r.student_id===id;};
  var submissions=records_(ctx,'submissions').filter(own), meta=metadata_(ctx);
  var accepted={};submissions.forEach(function(r){if(r.state==='ACCEPTED')accepted[r.practical_id]=true;});
  return {student:safeStudent_(table_(ctx,'students').data[id]),attendance:attendance_(records_(ctx,'attendance').filter(own)),
    modules:records_(ctx,'modules').sort(function(a,b){return Number(a.number)-Number(b.number);}),practicals:records_(ctx,'practicals'),resources:records_(ctx,'resources').filter(function(r){return r.published===true;}).sort(function(a,b){return a.session_order-b.session_order;}).map(safeResource_),
    submissions:submissions.map(safeSubmission_),grades:records_(ctx,'grades').filter(own).map(function(r){var out=Object.assign({},r);delete out.artifact;delete out.file_id;return out;}),
    progress:records_(ctx,'progress').filter(own).map(function(p){var r=table_(ctx,'resources').data[p.resource_id],out=Object.assign({},p);out.current_version=!!r&&p.file_id===r.file_id&&p.resource_version===(r.version||'');delete out.file_id;return out;}),learning:{completed:Object.keys(accepted).length,required:PORTAL_CONTENT_.practicals.length},
    project:null,upcoming_tests:[],demo:false,identity_verified:false,storage_mode:'google-sheets-drive',
    source_updated_at:meta.source_modified_at||null,imported_at:meta.roster_imported_at||null};
}
function safeSubmission_(r) {var out=Object.assign({},r);delete out.file_id;delete out.attachment;return out;}
function blob_(file) {return {__blob:true,mime:file.getMimeType(),content:Utilities.base64Encode(file.getBlob().getBytes())};}
function folderChild_(parent,name) {var f=parent.getFoldersByName(name);return f.hasNext()?f.next():parent.createFolder(name);}
function jsonFile_(folder,name,data) {
  var text=JSON.stringify(data,null,2),file=folder.createFile(Utilities.newBlob(text,'application/json',name));
  return {file_id:file.getId(),sha256:hash_(text),byte_length:Utilities.newBlob(text).getBytes().length,mime:'application/json'};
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
function quizDefinition_(id) {
  var quizzes = { 'taskboard-foundations': {id:'taskboard-foundations',version:'1',title:'TaskBoard foundations',questions:PORTAL_CONTENT_.practice} };
  var quiz = quizzes[id || 'taskboard-foundations'];
  if (!quiz) fail_(400,'Select an available practice quiz.');
  return quiz;
}
function practiceSubmit_(ctx,s,b) {
  studentOnly_(s);
  var quiz=quizDefinition_(b.quiz_id),q=quiz.questions,answers=b.answers;
  if(b.quiz_version && String(b.quiz_version)!==quiz.version) fail_(409,'This quiz changed. Reload it before submitting.');
  if(!answers||Object.keys(answers).length!==q.length||q.some(function(item){return !Number.isInteger(answers[item.id])||answers[item.id]<0||answers[item.id]>=item.options.length;})) fail_(400,'Answer every practice question.');
  var checks=q.map(function(item){return {question_id:item.id,correct:answers[item.id]===item.answer,answer:item.answer,explanation:item.explanation};});
  var result={score:checks.filter(function(c){return c.correct;}).length,maximum:q.length,official:false,checks:checks,submitted_at:now_(),saved:true,quiz_id:quiz.id,quiz_version:quiz.version};
  var id=Utilities.getUuid(), folder=folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments),s.student_id),quiz.id);
  var artifact=jsonFile_(folder,id+'.json',{attempt_id:id,student_id:s.student_id,answers:answers,result:result,identity_verified:false});
  put_(ctx,'grades',id,{grade_id:id,student_id:s.student_id,title:quiz.title,quiz_id:quiz.id,quiz_version:quiz.version,kind:'PRACTICE',score:result.score,maximum:result.maximum,
    status:'PRACTICE_ONLY',submitted_at:result.submitted_at,artifact:artifact,file_id:artifact.file_id,identity_verified:false});
  return finishWrite_(ctx,s.student_id,'practice_submission',id,result);
}
function route_(ctx,path,method,b,token) {
  var props=PropertiesService.getScriptProperties(), idOnly=props.getProperty('HCL_ID_ONLY')==='true';
  if(path==='/health'&&method==='GET')return {status:'ok',storage_mode:'google-sheets-drive',demo_available:false,local_faculty_access:true,
    release:typeof PORTAL_RELEASE_ === 'undefined'?'development':PORTAL_RELEASE_,
    faculty_google_client_id:'',hcl_id_only:idOnly,strict_exams_enabled:false};
  if(path==='/auth/hcl/id-login'&&method==='POST') {
    if(!idOnly) fail_(404,'HCL ID-only access is unavailable.');
    var hcl=String(b.hcl_id||'').trim().toUpperCase();
    if(!/^HCLTFP[0-9]+$/.test(hcl))fail_(401,'This HCL ID is not available. Check your ID or contact your instructor.');
    var cache=CacheService.getScriptCache(),bucket='student-login:'+hash_(hcl)+':'+Math.floor(Date.now()/300000),count=Number(cache.get(bucket)||0);
    if(count>=10)fail_(429,'Please wait five minutes before signing in again.');cache.put(bucket,String(count+1),300);
    var student=records_(ctx,'students').find(function(r){return r.hcl_id===hcl;}), a=student&&table_(ctx,'accounts').data[student.student_id];
    if(!a||['SUSPENDED','ARCHIVED'].indexOf(a.state)>=0)fail_(401,'This HCL ID is not available. Check your ID or contact your instructor.');
    return newSession_(ctx,'student',student);
  }
  if(path==='/auth/admin'&&method==='POST') {
    var stored=props.getProperty('FACULTY_KEY_HASH'),actual=hash_(String(b.key||''));
    var cache=CacheService.getScriptCache(), bucket='faculty-attempts:'+Math.floor(Date.now()/300000),count=Number(cache.get(bucket)||0);
    if(count>=10)fail_(429,'Faculty sign-in is temporarily limited. Please try again in five minutes.');
    if(!stored||stored!==actual){cache.put(bucket,String(count+1),300);fail_(401,'Unable to sign in with those credentials.');}
    return newSession_(ctx,'faculty',null);
  }
  var s=session_(ctx,token), match;
  if(path==='/auth/logout'&&method==='POST') {s.revoked_at=now_();put_(ctx,'sessions',hash_(token),s);return finishWrite_(ctx,s.student_id||'faculty','logout',s.session_id,{message:'Signed out.'});}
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
  if((path==='/practice'||/^\/practice\/[a-z0-9-]+$/.test(path))&&method==='GET') {var quiz=quizDefinition_(path==='/practice'?'taskboard-foundations':path.split('/')[2]);return {id:quiz.id,version:quiz.version,title:quiz.title,graded:false,questions:quiz.questions.map(function(q){return {id:q.id,topic:q.topic,prompt:q.prompt,options:q.options};})};}
  if(path==='/practice/submit'&&method==='POST')return practiceSubmit_(ctx,s,b);
  var journeyResult=journeyRoute_(ctx,s,path,method,b);
  if(journeyResult!==undefined)return journeyResult;
  if(path.indexOf('/admin/attendance/')===0){facultyOnly_(s);return attendanceRoute_(ctx,path,method,b);}
  facultyOnly_(s);
  if(path==='/admin/students'&&method==='GET')return {students:records_(ctx,'students').map(function(student){return Object.assign(safeStudent_(student),{account_state:idOnly?'ID_ONLY':table_(ctx,'accounts').data[student.student_id].state,
    attendance:attendance_(records_(ctx,'attendance').filter(function(r){return r.student_id===student.student_id;}))});}),metadata:metadata_(ctx),storage_mode:'google-sheets-drive',hcl_id_only:idOnly};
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

function attendanceHeader_(text) {
  var raw=String(text||'').trim(),duration=raw.match(/\s*\((\d+(?:\.\d+)?)\s*Hrs?\.?\)\s*$/i);
  var value=raw.replace(/\s*\(\d+(?:\.\d+)?\s*Hrs?\.?\)\s*$/i,'').trim(),p,date;
  if((p=value.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/)))date=p[3]+'-'+('0'+p[2]).slice(-2)+'-'+('0'+p[1]).slice(-2);
  else if((p=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)))date=p[3]+'-'+('0'+p[1]).slice(-2)+'-'+('0'+p[2]).slice(-2);
  else if(/^\d{4}-\d{2}-\d{2}$/.test(value))date=value;
  else throw new Error('Unrecognized attendance date: '+raw.slice(0,100));
  if(isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw new Error('Invalid attendance date: '+raw.slice(0,100));
  return {date:date,duration_hours:duration?Number(duration[1]):null,source_header:raw};
}
function syncRoster_(ctx,dryRun) {
  var sourceId='1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs';
  if(ctx.book.getId()===sourceId)throw new Error('Source workbook cannot be the portal registry.');
  var source=SpreadsheetApp.openById(sourceId),prepared=[],classes=[],seen={},stamp=now_(),attendanceIds={};
  records_(ctx,'attendance').forEach(function(r){
    var key=r.student_id+':'+r.date;
    if(attendanceIds[key]&&attendanceIds[key]!==r.attendance_id)throw new Error('Duplicate attendance needs faculty repair before refresh.');
    attendanceIds[key]=r.attendance_id;
  });
  ['GU','GCET'].forEach(function(campus){
    var sheet=source.getSheetByName(campus);if(!sheet)throw new Error('Missing source campus tab.');
    var rows=sheet.getDataRange().getDisplayValues(),head=rows[0];
    if(head[0]!=='Name'||head[1]!=='ID')throw new Error('Attendance headers have changed.');
    var dates=[];head.slice(2).forEach(function(text,i){
      if(!text)return;var parsed=attendanceHeader_(text);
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
  if(dryRun)return {students:prepared.length};
  if(ctx.book.getSheetByName('class_sessions'))classes.forEach(function(c){var old=table_(ctx,'class_sessions').data[c.session_id];if(!old||old.origin!=='PORTAL')put_(ctx,'class_sessions',c.session_id,c);});
  var count=0;prepared.forEach(function(p){var attendance=p.attendance;delete p.attendance;put_(ctx,'students',p.student_id,p);
    if(!table_(ctx,'accounts').data[p.student_id])put_(ctx,'accounts',p.student_id,{student_id:p.student_id,state:'ID_ONLY',identity_verified:false});
    attendance.forEach(function(a){var old=table_(ctx,'attendance').data[a.attendance_id];if(!old||old.origin!=='PORTAL')put_(ctx,'attendance',a.attendance_id,a);count++;});
  });
  var meta={key:'roster',value:stamp,roster_imported_at:stamp,source_modified_at:DriveApp.getFileById(sourceId).getLastUpdated().toISOString(),imported_students:prepared.length};
  put_(ctx,'settings','roster',meta);
  return finishWrite_(ctx,'faculty','sync_roster','attendance-source',{students:prepared.length,attendance_records:count});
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

/* Learning journey extension. All helpers remain private to google.script.run. */
Object.assign(PORTAL_SCHEMA_, {
  milestones: [
    'id',
    'module_id',
    'sequence',
    'title',
    'kind',
    'maximum',
    'pass_score',
    'published',
    'due_date',
  ],
  journey_entries: [
    'entry_id',
    'student_id',
    'milestone_id',
    'submitted_at',
    'file_id',
    'attachment_name',
  ],
  journey_state: ['student_id', 'milestone_id', 'started_at'],
  class_sessions: ['session_id', 'campus', 'date', 'duration_hours', 'source_column', 'updated_at'],
  journey_reviews: [
    'review_id',
    'entry_id',
    'student_id',
    'milestone_id',
    'state',
    'score',
    'maximum',
    'reviewed_at',
    'file_id',
  ],
  reports: ['report_id', 'generated_at', 'student_count', 'folder_id', 'summary_file_id'],
});
var JOURNEY_MODULES_ = [
  ['m19', '19', 'Cloud Awareness', 'Cloud service models and deployment choices'],
  ['m20', '20', 'Security Practices', 'OWASP risks, validation and secure coding'],
  ['m22', '22', 'Agile & Project Readiness', 'Stories, sprints, reviews and communication'],
  [
    'm23',
    '23',
    'Full-Stack Capstone Project',
    'Build, demonstrate and reflect on a working solution',
  ],
];
// Versioned fresh-course defaults. Populated registries are never overwritten.
var JOURNEY_SEED_VERSION_ = '2026-12-12.2';
var JOURNEY_SEED_ = [
  {
    "id": "m18-docker",
    "module_id": "m18",
    "sequence": 1,
    "title": "Docker hands-on: build, run and verify",
    "kind": "ASSIGNMENT",
    "maximum": 7,
    "pass_score": 4.5,
    "instructions": "Use Module 18 Hands-on Part 1 (Web foundations & Docker setup), Part 2 (First Docker container) and Part 3 (Custom images & C# API), with the supplied API source/exercise pack. Run the application on your own laptop. Submit a repository/commit link or source ZIP, Dockerfile/Compose configuration, build/run commands, port mappings, successful HTTP response and one failure you diagnosed. Explain what you built and verified; never submit passwords, tokens or secrets. Use the separate Docker reflection checkpoint for your fuller reflection.",
    "rubric": "Working build and behavior 4; reproducible commands and supporting evidence 3.",
    "published": true,
    "due_date": ""
  },
  {
    "id": "m18-reflection",
    "module_id": "m18",
    "sequence": 2,
    "title": "Docker learning reflection",
    "kind": "REFLECTION",
    "maximum": 3,
    "pass_score": 2,
    "published": true,
    "due_date": "",
    "instructions": "Explain images versus containers and host versus container ports using your own Docker run. Describe one challenge, how you diagnosed it, the fix, what changed in your understanding, and one specific improvement you will make next. Cite your own command output, commit or screenshot. Complete the evidence, learning, challenge and next-improvement fields in this checkpoint.",
    "rubric": "Conceptual explanation 1; evidence-backed debugging reflection 1; specific next improvement 1."
  },
  {
    "id": "m18-practice-quiz",
    "module_id": "m18",
    "sequence": 3,
    "title": "Module 18 practice quiz",
    "kind": "QUIZ",
    "maximum": 0,
    "pass_score": 0,
    "published": true,
    "due_date": "",
    "instructions": "Choose Open practice quiz, or Practice & tests > Start practising. Answer all five TaskBoard foundations questions and submit. Your attempt and practice score are saved automatically and update this participation checkpoint. Retry to learn from the explanations. This activity adds no marks to the reviewed course total and does not certify mastery.",
    "rubric": "Practice participation only: a saved quiz attempt completes this activity. No contribution to reviewed course marks.",
    "quiz_id": "taskboard-foundations",
    "quiz_version": "1"
  },
  {
    "id": "m18-pipeline",
    "module_id": "m18",
    "sequence": 4,
    "title": "Build, test and release pipeline",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Create a GitHub Actions pipeline for the supplied .NET/Angular application. Show a successful build/test run and an intentional failure. Explain scan and deploy stages, and Kubernetes pods, services and deployments at concept level.",
    "rubric": "Build/test evidence 4; failure diagnosis 3; pipeline and Kubernetes explanation 3.",
    "published": true,
    "due_date": ""
  },
  {
    "id": "m19-cloud",
    "module_id": "m19",
    "sequence": 5,
    "title": "Explain a cloud deployment choice",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Prepare a one-page architecture for the application. Compare IaaS/PaaS/SaaS and justify compute, storage, database, API gateway and serverless choices. No paid cloud account is required.",
    "rubric": "Service-model accuracy 3; architecture and justification 4; trade-offs and reflection 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m20-security",
    "module_id": "m20",
    "sequence": 6,
    "title": "Find, fix and verify security issues",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Review the supplied C#/JavaScript application for input validation, authorization and secret-handling issues. Submit a before/after patch, negative tests and a short threat explanation. Run code on your own laptop.",
    "rubric": "Risk explanation 3; secure fix 4; negative tests and reflection 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m21-ai",
    "module_id": "m21",
    "sequence": 7,
    "title": "Use AI and verify the result",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Complete the published AI TaskBoard hands-on. Record sanitized prompts, the proposed change, a mistake you caught and the tests you ran. Explain responsible AI use and what you changed yourself.",
    "rubric": "Prompt/context quality 2; independent verification 5; explanation and responsible use 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m22-agile",
    "module_id": "m22",
    "sequence": 8,
    "title": "Plan and review a small sprint",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Write three user stories with acceptance criteria, a Definition of Done, a blocker update and a clear pull-request description. Review a peer change and reflect on feedback.",
    "rubric": "Stories and acceptance criteria 4; review/communication 3; retrospective 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-proposal",
    "module_id": "m23",
    "sequence": 9,
    "title": "Capstone proposal and individual contribution plan",
    "kind": "PROJECT",
    "maximum": 5,
    "pass_score": 3,
    "instructions": "Propose a full-stack solution, define users and scope, list milestones and identify your individual contribution. Include a repository and issue plan.",
    "rubric": "Problem and scope 2; feasible milestones 2; individual contribution 1.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-build",
    "module_id": "m23",
    "sequence": 10,
    "title": "Capstone implementation and verification",
    "kind": "PROJECT",
    "maximum": 20,
    "pass_score": 12,
    "instructions": "Submit the working repository and commit references, test results and your individual change log. Demonstrate validation, exception handling, logging, security and coding practices.",
    "rubric": "Working features 6; validation/errors/logging 4; security 4; tests 4; readable code 2.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-demo",
    "module_id": "m23",
    "sequence": 11,
    "title": "Capstone demonstration and code walkthrough",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Demonstrate the solution to your instructor, walk through your own code and answer questions. Submit the demo notes, peer feedback and improvements made.",
    "rubric": "Demonstration 4; code explanation and Q&A 4; response to feedback 2.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-reflection",
    "module_id": "m23",
    "sequence": 12,
    "title": "Learning journey reflection",
    "kind": "REFLECTION",
    "maximum": 5,
    "pass_score": 3,
    "instructions": "Compare your starting point with your current work. Cite three evidence items, one unresolved gap, feedback you acted on and a specific next learning goal.",
    "rubric": "Evidence-backed growth 2; honest gap analysis 1; feedback and next steps 2.",
    "published": false,
    "due_date": ""
  }
];
function setupJourney_(ctx) {
  [
    'milestones',
    'journey_entries',
    'journey_state',
    'journey_reviews',
    'reports',
    'class_sessions',
  ].forEach(function (name) {
    if (ctx.book.getSheetByName(name)) return;
    var sh = ctx.book.insertSheet(name),
      headers = ['record_id'].concat(PORTAL_SCHEMA_[name], ['record_json']);
    sh.getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontFamily('Open Sans')
      .setFontWeight('bold')
      .setBackground('#B0322C')
      .setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
    sh.setFrozenColumns(2);
    sh.setHiddenGridlines(true);
    sh.setColumnWidths(2, headers.length - 2, 155);
    sh.hideColumns(1);
    sh.hideColumns(headers.length);
  });
  JOURNEY_MODULES_.forEach(function (m) {
    if (!table_(ctx, 'modules').data[m[0]])
      put_(ctx, 'modules', m[0], {
        id: m[0],
        number: m[1],
        title: m[2],
        tag: m[3],
        description: m[3],
        color: 'blue',
      });
  });
  JOURNEY_MODULES_.forEach(function (m) {
    folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.learning), 'Module ' + m[1] + ' — ' + m[2]);
  });
  var existingMilestones = records_(ctx, 'milestones');
  if (!existingMilestones.length) {
    JOURNEY_SEED_.forEach(function (m) {
      var row = JSON.parse(JSON.stringify(m)); row.updated_at = now_();
      put_(ctx, 'milestones', row.id, row);
    });
    put_(ctx, 'settings', 'journey-seed', {key:'journey-seed', value:JOURNEY_SEED_VERSION_, state:'INITIALIZED', initialized_at:now_()});
  } else if (!table_(ctx, 'settings').data['journey-seed']) {
    put_(ctx, 'settings', 'journey-seed', {key:'journey-seed', value:JOURNEY_SEED_VERSION_, state:'EXISTING_PRESERVED', milestone_count:existingMilestones.length, checked_at:now_()});
  }
  var reports = folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.root), '05 Learning reports');
  put_(ctx, 'settings', 'reports-folder', { key: 'reports-folder', value: reports.getId() });
}
function journeyData_(ctx, id) {
  var milestones = records_(ctx, 'milestones').sort(function (a, b) {
    return a.sequence - b.sequence || a.id.localeCompare(b.id);
  });
  var entries = records_(ctx, 'journey_entries').filter(function (e) {
    return e.student_id === id;
  });
  var reviews = records_(ctx, 'journey_reviews').filter(function (e) {
    return e.student_id === id;
  });
  var started = records_(ctx, 'journey_state').filter(function (e) {
    return e.student_id === id;
  });
  var practice = records_(ctx, 'grades')
    .filter(function (g) {
      return g.student_id === id && g.kind === 'PRACTICE';
    })
    .sort(function (a, b) {
      return b.submitted_at.localeCompare(a.submitted_at);
    });
  var items = milestones.map(function (m) {
    if (m.kind === 'QUIZ') {
      var quizId = m.quiz_id || (m.id === 'm18-practice-quiz' ? 'taskboard-foundations' : ''),
        quizVersion = String(m.quiz_version || '1'),
        matched = practice.filter(function(g) {
          if (g.quiz_id) return g.quiz_id === quizId && String(g.quiz_version) === quizVersion;
          return quizId === 'taskboard-foundations' && quizVersion === '1' && g.title === 'TaskBoard foundations';
        }),
        attempt = matched[0] || null;
      return {
        milestone: m,
        state: m.published ? (attempt ? 'COMPLETED' : 'NOT_STARTED') : 'PLANNED',
        latest: null,
        review: null,
        attempts: matched.length,
        practice: attempt
          ? { score: attempt.score, maximum: attempt.maximum, submitted_at: attempt.submitted_at }
          : null,
      };
    }
    var attempts = entries
      .filter(function (e) {
        return e.milestone_id === m.id;
      })
      .sort(function (a, b) {
        return b.submitted_at.localeCompare(a.submitted_at) || b.entry_id.localeCompare(a.entry_id);
      });
    var latest = attempts[0] || null,
      review = latest
        ? reviews
            .filter(function (r) {
              return r.entry_id === latest.entry_id;
            })
            .sort(function (a, b) {
              return (
                b.reviewed_at.localeCompare(a.reviewed_at) || b.review_id.localeCompare(a.review_id)
              );
            })[0] || null
        : null;
    var state = latest
      ? review
        ? review.state === 'ACCEPTED'
          ? 'COMPLETED'
          : 'CHANGES_REQUESTED'
        : 'SUBMITTED'
      : m.published
        ? started.some(function (e) {
            return e.milestone_id === m.id;
          })
          ? 'IN_PROGRESS'
          : 'NOT_STARTED'
        : 'PLANNED';
    return {
      milestone: m,
      state: state,
      latest: latest ? publicEntry_(latest) : null,
      review: review ? publicReview_(review) : null,
      attempts: attempts.length,
    };
  });
  var active = items.filter(function (i) {
    return i.milestone.published;
  });
  return {
    items: items,
    completed: active.filter(function (i) {
      return i.state === 'COMPLETED';
    }).length,
    assigned: active.length,
    score: active.reduce(function (n, i) {
      return n + (i.review ? i.review.score : 0);
    }, 0),
    assessed_maximum: active.reduce(function (n, i) {
      return n + (i.review ? i.review.maximum : 0);
    }, 0),
    assigned_maximum: active.reduce(function (n, i) {
      return n + i.milestone.maximum;
    }, 0),
    identity_verified: false,
  };
}
function publicEntry_(e) {
  var r = Object.assign({}, e);
  delete r.file_id;
  delete r.attachment;
  return r;
}
function publicReview_(e) {
  var r = Object.assign({}, e);
  delete r.file_id;
  delete r.artifact;
  return r;
}
function boundedText_(value, min, max, label) {
  var text = String(value || '').trim();
  if (text.length < min || text.length > max)
    fail_(400, label + ' must contain ' + min + '–' + max + ' characters.');
  return text;
}
function saveMilestone_(ctx, b) {
  var old = b.id && table_(ctx, 'milestones').data[b.id];
  if (b.id && !old) fail_(404, 'Milestone not found.');
  if (!table_(ctx, 'modules').data[b.module_id]) fail_(400, 'Select a course module.');
  var maximum = Number(b.maximum),
    pass = Number(b.pass_score),
    sequence = Number(b.sequence);
  if (
    !Number.isFinite(maximum) ||
    maximum < 0 ||
    (b.kind !== 'QUIZ' && maximum === 0) ||
    maximum > 1000 ||
    !Number.isFinite(pass) ||
    pass < 0 ||
    pass > maximum ||
    !Number.isInteger(sequence) ||
    sequence < 1 ||
    sequence > 1000
  )
    fail_(400, 'Check the marks, pass score and sequence.');
  if (['ASSIGNMENT', 'ASSESSMENT', 'PROJECT', 'REFLECTION', 'QUIZ'].indexOf(b.kind) < 0)
    fail_(400, 'Select an assessment type.');
  if (b.kind === 'QUIZ' && (maximum !== 0 || pass !== 0))
    fail_(400, 'The practice quiz is ungraded. Set maximum and completion threshold to zero.');
  var quiz = b.kind === 'QUIZ' ? quizDefinition_(b.quiz_id || (old && old.id === 'm18-practice-quiz' ? 'taskboard-foundations' : '')) : null;
  if (b.kind === 'QUIZ' && !b.quiz_id && (!old || old.id !== 'm18-practice-quiz')) fail_(400, 'Select the practice quiz for this checkpoint.');
  var due = String(b.due_date || '');
  if (
    due &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(due) ||
      !Number.isFinite(Date.parse(due)) ||
      new Date(due).toISOString().slice(0, 10) !== due)
  )
    fail_(400, 'Use a valid due date.');
  // Freeze assessed marks/rubric identity after the first submission. Close/reopen remains available.
  if (
    old &&
    records_(ctx, 'journey_entries').some(function (e) {
      return e.milestone_id === old.id;
    }) &&
    (maximum !== old.maximum ||
      pass !== old.pass_score ||
      b.module_id !== old.module_id ||
      b.kind !== old.kind)
  )
    fail_(
      409,
      'This milestone has submissions. Keep its module, type and mark scale; create a new milestone for a different assessment.',
    );
  var id = old ? old.id : 'milestone-' + Utilities.getUuid(),
    row = {
      id: id,
      module_id: b.module_id,
      title: boundedText_(b.title, 3, 160, 'Title'),
      kind: b.kind,
      sequence: sequence,
      maximum: maximum,
      pass_score: pass,
      instructions: boundedText_(b.instructions, 20, 6000, 'Instructions'),
      rubric: boundedText_(b.rubric, 10, 2000, 'Rubric'),
      published: b.published === true,
      due_date: due,
      quiz_id: quiz ? quiz.id : null,
      quiz_version: quiz ? quiz.version : null,
      updated_at: now_(),
    };
  put_(ctx, 'milestones', id, row);
  return finishWrite_(ctx, 'faculty', 'save_milestone', id, row);
}
function lateSubmission_(due, stamp) {
  return !!due && Date.parse(stamp) > Date.parse(due + 'T23:59:59.999+05:30');
}
function submitJourney_(ctx, s, b) {
  studentOnly_(s);
  var m = table_(ctx, 'milestones').data[b.milestone_id];
  if (!m || !m.published) fail_(400, 'This milestone is not open for submission.');
  if (m.kind === 'QUIZ')
    fail_(400, 'Complete this activity using Practice & tests. Its result is saved automatically.');
  var id = Utilities.getUuid(), stamp = now_(),
    row = {
      entry_id: id,
      student_id: s.student_id,
      milestone_id: m.id,
      submitted_at: stamp,
      explanation: boundedText_(b.explanation, 20, 10000, 'Evidence explanation'),
      learned: boundedText_(b.learned, 20, 3000, 'What you learned'),
      challenge: boundedText_(b.challenge, 10, 2000, 'Challenge'),
      next_step: boundedText_(b.next_step, 10, 2000, 'Next step'),
      repository_url: String(b.repository_url || '').trim(),
      identity_verified: false,
      late: lateSubmission_(m.due_date, stamp),
      assessment_snapshot: JSON.parse(JSON.stringify(m)),
    };
  if (
    row.repository_url &&
    !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:[/?#].*)?$/.test(
      row.repository_url,
    )
  )
    fail_(400, 'Use an HTTPS GitHub repository or commit link.');
  var bytes = null,
    name = null;
  if (b.file && b.file.name) {
    try {
      bytes = Utilities.base64Decode(b.file.content);
    } catch (e) {
      fail_(400, 'Unreadable attachment.');
    }
    if (bytes.length > 2 * 1024 * 1024) fail_(413, 'Attachments must be 2 MiB or smaller.');
    name =
      String(b.file.name)
        .replace(/\\/g, '/')
        .split('/')
        .pop()
        .replace(/[\x00-\x1f]/g, '')
        .slice(0, 160) || 'attachment';
  }
  var folder = folderChild_(
    folderChild_(
      folderChild_(
        folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions), s.student_id),
        'Milestones',
      ),
      m.id,
    ),
    id,
  );
  if (bytes) {
    var f = folder.createFile(Utilities.newBlob(bytes, 'application/octet-stream', name));
    row.attachment = { file_id: f.getId(), name: name };
  }
  row.attachment_name = name;
  var artifact = jsonFile_(folder, 'submission.json', row);
  row.file_id = artifact.file_id;
  row.sha256 = artifact.sha256;
  put_(ctx, 'journey_entries', id, row);
  return finishWrite_(ctx, s.student_id, 'submit_milestone', id, publicEntry_(row));
}
function reviewJourney_(ctx, b) {
  var e = table_(ctx, 'journey_entries').data[b.entry_id];
  if (!e) fail_(404, 'Submission not found.');
  var m = e.assessment_snapshot || table_(ctx, 'milestones').data[e.milestone_id],
    score = Number(b.score);
  if (
    b.score === '' ||
    b.score === null ||
    b.score === undefined ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > m.maximum
  )
    fail_(400, 'Score must be between zero and ' + m.maximum + '.');
  if (['ACCEPTED', 'CHANGES_REQUESTED'].indexOf(b.state) < 0)
    fail_(400, 'Select a review outcome.');
  if (b.state === 'ACCEPTED' && score < m.pass_score)
    fail_(
      400,
      'Completion requires the milestone pass score. Request improvements or adjust the score based on evidence.',
    );
  var row = {
    review_id: Utilities.getUuid(),
    entry_id: e.entry_id,
    student_id: e.student_id,
    milestone_id: m.id,
    state: b.state,
    score: score,
    maximum: m.maximum,
    feedback: boundedText_(b.feedback, 10, 3000, 'Feedback'),
    reviewed_at: now_(),
    reviewer: 'faculty',
    identity_verified: false,
  };
  var folder = folderChild_(
      folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments), e.student_id),
      'Milestone reviews',
    ),
    artifact = jsonFile_(folder, row.review_id + '.json', row);
  row.file_id = artifact.file_id;
  row.artifact = artifact;
  put_(ctx, 'journey_reviews', row.review_id, row);
  return finishWrite_(ctx, 'faculty', 'review_milestone', row.review_id, publicReview_(row));
}
function learningFile_(file) {
  var frontier = [file],
    seen = {},
    depth = 0;
  while (frontier.length && depth++ < 12) {
    var next = [];
    frontier.forEach(function (f) {
      var p = f.getParents();
      while (p.hasNext()) {
        var parent = p.next(),
          id = parent.getId();
        if (!seen[id]) {
          seen[id] = true;
          next.push(parent);
        }
      }
    });
    if (seen[PORTAL_FOLDERS_.learning]) return true;
    frontier = next;
  }
  return false;
}
function saveResource_(ctx, b) {
  var old = b.id && table_(ctx, 'resources').data[b.id];
  if (b.id && !old) fail_(404, 'Resource not found.');
  var match =
    String(b.drive_file || (old && old.file_id) || '').match(/(?:\/d\/|id=)([A-Za-z0-9_-]{15,})/) ||
    String(b.drive_file || (old && old.file_id) || '').match(/^([A-Za-z0-9_-]{15,})$/);
  if (!match) fail_(400, 'Paste the Drive file link or ID.');
  var file;
  try {
    file = DriveApp.getFileById(match[1]);
  } catch (e) {
    fail_(400, 'The Drive file is not accessible to the portal owner.');
  }
  if (!learningFile_(file))
    fail_(400, 'Move the file into 01 Learning resources or a module subfolder first.');
  var formats = {
    'application/pdf': 'PDF',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
    'application/zip': 'ZIP',
    'application/x-zip-compressed': 'ZIP',
  };
  var format = formats[file.getMimeType()];
  if (!format) fail_(400, 'Use PDF, PPTX or ZIP.');
  if (!table_(ctx, 'modules').data[b.module_id]) fail_(400, 'Select a course module.');
  var order = Number(b.session_order);
  if (!Number.isInteger(order) || order < 1 || order > 1000)
    fail_(400, 'Use a session order from 1 to 1000.');
  var id = old ? old.id : 'resource-' + Utilities.getUuid(),
    row = Object.assign({}, old || {}, {
      id: id,
      module_id: b.module_id,
      lesson_id: '',
      session_order: order,
      title: boundedText_(b.title, 3, 180, 'Title'),
      description: boundedText_(b.description, 10, 2000, 'Description'),
      kind: boundedText_(b.kind, 2, 40, 'Kind'),
      format: format,
      version: String(b.version || '').slice(0, 40),
      file_id: file.getId(),
      byte_length: file.getSize(),
      published: b.published === true,
      updated_at: now_(),
    });
  put_(ctx, 'resources', id, row);
  return finishWrite_(ctx, 'faculty', 'save_resource', id, row);
}
function htmlEscape_(v) {
  return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function csv_(rows) {
  return rows
    .map(function (row) {
      return row
        .map(function (v) {
          var t = String(v === null || v === undefined ? '' : v);
          if (/^[\s]*[=+@-]/.test(t)) t = "'" + t;
          return '"' + t.replace(/"/g, '""') + '"';
        })
        .join(',');
    })
    .join('\r\n');
}
function reportFolder_(ctx) {
  var f = table_(ctx, 'settings').data['reports-folder'];
  if (!f) fail_(503, 'Run the owner initialization to prepare report storage.');
  return DriveApp.getFolderById(f.value);
}
function reportsGenerate_(ctx) {
  var stamp = now_(),
    id = Utilities.getUuid(),
    folder = reportFolder_(ctx).createFolder(stamp.replace(/[:.]/g, '-'));
  var allEntries = records_(ctx, 'journey_entries'),
    allReviews = records_(ctx, 'journey_reviews');
  var summary = [
    [
      'HCL ID',
      'Name',
      'Campus',
      'Present',
      'Eligible sessions',
      'Unmarked',
      'Attendance percent',
      'Completed milestones',
      'Assigned milestones',
      'Assessed marks',
      'Assessed maximum',
      'Assigned maximum',
      'Generated at',
    ],
  ];
  var gradeRows = [
    [
      'HCL ID',
      'Milestone',
      'Status',
      'Score',
      'Maximum',
      'Submitted at',
      'Reviewed at',
      'Feedback',
      'Evidence link',
      'Late submission',
    ],
  ];
  var students = records_(ctx, 'students');
  students.forEach(function (student) {
    var sid = student.student_id,
      j = journeyData_(ctx, sid),
      a = attendance_(
        records_(ctx, 'attendance').filter(function (r) {
          return r.student_id === sid;
        }),
      );
    summary.push([
      student.hcl_id,
      student.name,
      student.campus,
      a.present,
      a.eligible,
      a.unmarked,
      a.percentage,
      j.completed,
      j.assigned,
      j.assessed_maximum ? j.score : '',
      j.assessed_maximum || '',
      j.assigned_maximum,
      stamp,
    ]);
    var studentFolder = folder.createFolder(student.hcl_id),
      items = j.items
        .map(function (i) {
          var original =
              i.latest &&
              allEntries.find(function (e) {
                return e.entry_id === i.latest.entry_id;
              }),
            review =
              i.review &&
              allReviews.find(function (r) {
                return r.review_id === i.review.review_id;
              });
          var evidence = original
            ? 'https://drive.google.com/file/d/' + original.file_id + '/view'
            : '';
          gradeRows.push([
            student.hcl_id,
            i.milestone.title,
            i.state,
            i.review ? i.review.score : '',
            i.milestone.maximum,
            i.latest ? i.latest.submitted_at : '',
            i.review ? i.review.reviewed_at : '',
            i.review ? i.review.feedback : '',
            evidence,
            i.latest && i.latest.late ? 'Late' : '',
          ]);
          if (original) {
            DriveApp.getFileById(original.file_id).makeCopy(
              i.milestone.id + '-submission.json',
              studentFolder,
            );
            if (original.attachment)
              DriveApp.getFileById(original.attachment.file_id).makeCopy(
                i.milestone.id + '-' + original.attachment.name,
                studentFolder,
              );
          }
          if (review)
            DriveApp.getFileById(review.file_id).makeCopy(
              i.milestone.id + '-review.json',
              studentFolder,
            );
          return (
            '<section><h2>' +
            htmlEscape_(i.milestone.title) +
            '</h2><p>' +
            htmlEscape_(i.state) +
            (i.latest && i.latest.late ? ' · Late submission' : '') +
            ' | ' +
            (i.review
              ? htmlEscape_(i.review.score) + ' / ' + htmlEscape_(i.review.maximum)
              : 'Not assessed') +
            '</p>' +
            (i.latest
              ? '<h3>Evidence and reflection</h3><p>' +
                htmlEscape_(i.latest.explanation) +
                '</p><p><b>Learned:</b> ' +
                htmlEscape_(i.latest.learned) +
                '</p><p><b>Challenge:</b> ' +
                htmlEscape_(i.latest.challenge) +
                '</p><p><b>Next step:</b> ' +
                htmlEscape_(i.latest.next_step) +
                '</p>' +
                (i.latest.assessment_snapshot ? '<h3>Assessment at submission</h3><p>' + htmlEscape_(i.latest.assessment_snapshot.instructions) + '</p><p><b>Rubric:</b> ' + htmlEscape_(i.latest.assessment_snapshot.rubric) + '</p>' : '') +
                (i.latest.repository_url
                  ? '<p><a href="' +
                    htmlEscape_(i.latest.repository_url) +
                    '">Repository evidence</a></p>'
                  : '')
              : '') +
            (i.review
              ? '<p><b>Faculty feedback:</b> ' + htmlEscape_(i.review.feedback) + '</p>'
              : '') +
            '</section>'
          );
        })
        .join('');
    var practice = records_(ctx, 'grades')
      .filter(function (g) {
        return g.student_id === sid;
      })
      .map(function (g) {
        return (
          '<li>' + htmlEscape_(g.title) + ': ' + g.score + '/' + g.maximum + ' (practice only)</li>'
        );
      })
      .join('');
    var practicals = records_(ctx, 'submissions')
      .filter(function (e) {
        return e.student_id === sid;
      })
      .map(function (e) {
        DriveApp.getFileById(e.file_id).makeCopy(
          'practical-' + e.submission_id + '.json',
          studentFolder,
        );
        if (e.attachment)
          DriveApp.getFileById(e.attachment.file_id).makeCopy(
            'practical-' + e.submission_id + '-' + e.attachment_name,
            studentFolder,
          );
        return (
          '<li>' +
          htmlEscape_(e.practical_id) +
          ': ' +
          htmlEscape_(e.state) +
          '; ' +
          htmlEscape_(e.feedback) +
          '</li>'
        );
      })
      .join('');
    var resourceActivity = records_(ctx,'progress').filter(function(p){return p.student_id===sid;}).map(function(p){
      var resource=table_(ctx,'resources').data[p.resource_id], current=resource&&p.file_id===resource.file_id&&p.resource_version===(resource.version||'');
      return '<li>'+htmlEscape_(resource?resource.title:p.resource_id)+': '+htmlEscape_(p.resource_version||'version not recorded')+'; '+(current?'current version viewed':'earlier activity')+'</li>';
    }).join('');
    var html =
      '<!doctype html><meta charset="utf-8"><title>Learning journey report</title><style>body{font:16px Arial,sans-serif;max-width:900px;margin:40px auto;color:#252b31}h1{color:#b0322c}section{border-top:1px solid #ddd;padding:16px 0}p{white-space:pre-wrap}small{color:#555}@media print{section{break-inside:avoid}}</style><h1>Learning journey report</h1><h2>' +
      htmlEscape_(student.name) +
      '</h2><p>' +
      htmlEscape_(student.hcl_id) +
      ' | ' +
      htmlEscape_(student.campus) +
      '</p><p>Generated ' +
      htmlEscape_(stamp) +
      '<br>Attendance: ' +
      a.present +
      '/' +
      a.eligible +
      ' eligible sessions; ' +
      a.unmarked +
      ' unmarked. Completed milestones: ' +
      j.completed +
      '/' +
      j.assigned +
      '. Assessed marks: ' +
      (j.assessed_maximum ? j.score + '/' + j.assessed_maximum : 'Not assessed') +
      '.</p><small>HCL ID-only access does not verify student identity. These records describe submitted evidence and faculty reviews. Practice marks are excluded from milestone totals. Not assessed is not a zero mark. Planned checkpoints are not assigned work. Attendance is provisional when sessions are unmarked.</small>' +
      items +
      '<h2>Resource activity</h2><ul>'+resourceActivity+'</ul>'+
      '<h2>Practice history</h2><ul>' +
      practice +
      '</ul><h2>Practical review history</h2><ul>' +
      practicals +
      '</ul>';
    studentFolder.createFile(Utilities.newBlob(html, 'text/html', 'Learning-report.html'));
  });
  var summaryFile = folder.createFile(
    Utilities.newBlob('\ufeff' + csv_(summary), 'text/csv', 'Cohort-summary.csv'),
  );
  folder.createFile(
    Utilities.newBlob('\ufeff' + csv_(gradeRows), 'text/csv', 'Milestone-marks.csv'),
  );
  var row = {
    report_id: id,
    generated_at: stamp,
    student_count: students.length,
    folder_id: folder.getId(),
    summary_file_id: summaryFile.getId(),
  };
  put_(ctx, 'reports', id, row);
  return finishWrite_(ctx, 'faculty', 'generate_reports', id, {
    report: row,
    url: folder.getUrl(),
  });
}
function journeyRoute_(ctx, s, path, method, b) {
  var match;
  if (path === '/me/journey' && method === 'GET') {
    studentOnly_(s);
    return journeyData_(ctx, s.student_id);
  }
  if (path === '/me/journey/start' && method === 'POST') {
    studentOnly_(s);
    var m = table_(ctx, 'milestones').data[b.milestone_id];
    if (!m || !m.published) fail_(400, 'This milestone is not open.');
    var key = s.student_id + ':' + m.id,
      old = table_(ctx, 'journey_state').data[key];
    if (old) return old;
    var started = { student_id: s.student_id, milestone_id: m.id, started_at: now_() };
    put_(ctx, 'journey_state', key, started);
    return finishWrite_(ctx, s.student_id, 'start_milestone', m.id, started);
  }
  if (path === '/me/journey/submit' && method === 'POST') return submitJourney_(ctx, s, b);
  if ((match = path.match(/^\/journey\/entries\/([a-z0-9-]+)\/attachment$/)) && method === 'GET') {
    var e = table_(ctx, 'journey_entries').data[match[1]];
    if (!e || (s.role !== 'faculty' && e.student_id !== s.student_id) || !e.attachment)
      fail_(404, 'Attachment not found.');
    return blob_(DriveApp.getFileById(e.attachment.file_id));
  }
  if (path.indexOf('/admin/learning/') !== 0) return undefined;
  facultyOnly_(s);
  if (path === '/admin/learning/config' && method === 'GET')
    return {
      modules: records_(ctx, 'modules').sort(function (a, b) {
        return Number(a.number) - Number(b.number);
      }),
      quizzes: [quizDefinition_('taskboard-foundations')].map(function(q){return {id:q.id,version:q.version,title:q.title};}),
      save_receipts: records_(ctx,'settings').filter(function(r){return r.value==='save-receipt'&&(r.state==='PENDING'||r.state==='REVIEW_REQUIRED');}).slice(-30).map(function(r){return {key:r.key,state:r.state,path:r.path,started_at:r.started_at};}),
      milestones: records_(ctx, 'milestones').sort(function (a, b) {
        return a.sequence - b.sequence;
      }),
      resources: records_(ctx, 'resources'),
      reports: records_(ctx, 'reports'),
      reports_url: reportFolder_(ctx).getUrl(),
      materials_url: DriveApp.getFolderById(PORTAL_FOLDERS_.learning).getUrl(),
      source_url:
        'https://docs.google.com/spreadsheets/d/1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs/edit',
    };
  if (path === '/admin/learning/milestones' && method === 'POST') return saveMilestone_(ctx, b);
  if (path === '/admin/learning/resources' && method === 'POST') return saveResource_(ctx, b);
  if (path === '/admin/learning/review' && method === 'POST') return reviewJourney_(ctx, b);
  if (path === '/admin/learning/reports' && method === 'POST') return reportsGenerate_(ctx);
  if (path === '/admin/learning/cohort' && method === 'GET')
    return {
      students: records_(ctx, 'students').map(function (student) {
        return { student: safeStudent_(student), journey: journeyData_(ctx, student.student_id) };
      }),
      practice: records_(ctx, 'grades').map(function (r) {
        var g = Object.assign({}, r);
        delete g.artifact;
        delete g.file_id;
        return g;
      }),
    };
  fail_(404, 'Learning action not found.');
}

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
      actor: 'faculty',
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
