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
    var result = syncRoster_(ctx);
    seedResources_(ctx);
    SpreadsheetApp.flush();
    console.log(JSON.stringify({registry:ctx.book.getUrl(),drive:DriveApp.getFolderById(PORTAL_FOLDERS_.root).getUrl(),imported:result}));
  } finally {lock.releaseLock();}
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Portal').setTitle('HCL Training | Galgotias University')
    .addMetaTag('viewport','width=device-width, initial-scale=1');
}

function portalApi(request) {
  var locked = false, lock = LockService.getScriptLock();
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
    var result = route_(context_(), request.path, method, request.body || {}, String(request.token || ''));
    if (method === 'POST') SpreadsheetApp.flush();
    return {ok:true,data:result};
  } catch(e) {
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
  try {audit_(ctx,actor,operation,entity);} catch(e) {console.error('Audit append failed for '+operation);}
  return result;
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
function safeResource_(r) {var out={};['id','module_id','title','kind','format','description','byte_length','session_order'].forEach(function(k){out[k]=r[k];});return out;}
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
    modules:records_(ctx,'modules'),practicals:records_(ctx,'practicals'),resources:records_(ctx,'resources').filter(function(r){return r.published===true;}).sort(function(a,b){return a.session_order-b.session_order;}).map(safeResource_),
    submissions:submissions.map(safeSubmission_),grades:records_(ctx,'grades').filter(own).map(function(r){var out=Object.assign({},r);delete out.artifact;delete out.file_id;return out;}),
    progress:records_(ctx,'progress').filter(own),learning:{completed:Object.keys(accepted).length,required:PORTAL_CONTENT_.practicals.length},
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
function practiceSubmit_(ctx,s,b) {
  studentOnly_(s);
  var q=PORTAL_CONTENT_.practice,answers=b.answers;
  if(!answers||Object.keys(answers).length!==q.length||q.some(function(item){return !Number.isInteger(answers[item.id])||answers[item.id]<0||answers[item.id]>=item.options.length;})) fail_(400,'Answer every practice question.');
  var checks=q.map(function(item){return {question_id:item.id,correct:answers[item.id]===item.answer,answer:item.answer,explanation:item.explanation};});
  var result={score:checks.filter(function(c){return c.correct;}).length,maximum:q.length,official:false,checks:checks,submitted_at:now_(),saved:true};
  var id=Utilities.getUuid(), folder=folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments),s.student_id),'taskboard-foundations');
  var artifact=jsonFile_(folder,id+'.json',{attempt_id:id,student_id:s.student_id,answers:answers,result:result,identity_verified:false});
  put_(ctx,'grades',id,{grade_id:id,student_id:s.student_id,title:'TaskBoard foundations',kind:'PRACTICE',score:result.score,maximum:result.maximum,
    status:'PRACTICE_ONLY',submitted_at:result.submitted_at,artifact:artifact,file_id:artifact.file_id,identity_verified:false});
  return finishWrite_(ctx,s.student_id,'practice_submission',id,result);
}
function route_(ctx,path,method,b,token) {
  var props=PropertiesService.getScriptProperties(), idOnly=props.getProperty('HCL_ID_ONLY')==='true';
  if(path==='/health'&&method==='GET')return {status:'ok',storage_mode:'google-sheets-drive',demo_available:false,local_faculty_access:true,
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
    var id=s.student_id+':'+r.id;put_(ctx,'progress',id,{student_id:s.student_id,resource_id:r.id,state:'VIEWED',viewed_at:now_()});
    return finishWrite_(ctx,s.student_id,'view_resource',r.id,{state:'VIEWED'});
  }
  if(path==='/me/practicals'&&method==='POST')return submit_(ctx,s,b);
  if((match=path.match(/^\/submissions\/([a-z0-9-]+)\/attachment$/))&&method==='GET') {
    var row=table_(ctx,'submissions').data[match[1]];
    if(!row||(s.role!=='faculty'&&row.student_id!==s.student_id)||!row.attachment)fail_(404,'Attachment not found.');
    return blob_(DriveApp.getFileById(row.attachment.file_id));
  }
  if(path==='/practice'&&method==='GET')return {title:'TaskBoard foundations',graded:false,questions:PORTAL_CONTENT_.practice.map(function(q){return {id:q.id,topic:q.topic,prompt:q.prompt,options:q.options};})};
  if(path==='/practice/submit'&&method==='POST')return practiceSubmit_(ctx,s,b);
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

function syncRoster_(ctx) {
  var sourceId='1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs';
  if(ctx.book.getId()===sourceId)throw new Error('Source workbook cannot be the portal registry.');
  var source=SpreadsheetApp.openById(sourceId),prepared=[],seen={},stamp=now_(),attendanceIds={};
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
      if(!text)return;var parts=text.match(/^(\d{2})-(\d{2})-(\d{4})$/);
      if(!parts)throw new Error('Unrecognized attendance date.');
      var date=parts[3]+'-'+parts[2]+'-'+parts[1];
      if(isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw new Error('Invalid attendance date.');
      dates.push({index:i+2,date:date});
    });
    rows.slice(1).forEach(function(row,index){
      if(!row.some(function(v){return String(v).trim();}))return;
      var name=String(row[0]||'').trim(),hcl=String(row[1]||'').trim().toUpperCase();
      if(!name||!/^HCLTFP[0-9]+$/.test(hcl)||seen[hcl])throw new Error('Missing or duplicate HCL ID; roster was not imported.');seen[hcl]=true;
      var old=records_(ctx,'students').find(function(s){return s.hcl_id===hcl;}),id=old?old.student_id:'student-'+hash_(hcl).slice(0,24),review=false;
      var attendance=dates.map(function(d){var raw=String(row[d.index]||'').trim(),states={'present':'PRESENT','absent':'ABSENT','':'UNMARKED','holiday':'EXCLUDED','no class':'EXCLUDED','drop':'UNMARKED'};
        if(!(raw.toLowerCase() in states))throw new Error('Unrecognized attendance status; roster was not imported.');
        if(raw.toLowerCase()==='drop')review=true;
        return {attendance_id:attendanceIds[id+':'+d.date]||id+':'+d.date,student_id:id,session_id:campus+':'+d.date,date:d.date,status:states[raw.toLowerCase()],source_status:raw,updated_at:stamp};
      });
      prepared.push({student_id:id,hcl_id:hcl,name:name,campus:campus,training_batch:campus+' .NET Training',updated_at:stamp,enrollment_review_required:review,
        source_ref:{spreadsheet_id:sourceId,sheet_id:sheet.getSheetId(),row:index+2},attendance:attendance});
    });
  });
  if(!prepared.length)throw new Error('The roster contains no students.');
  var count=0;prepared.forEach(function(p){var attendance=p.attendance;delete p.attendance;put_(ctx,'students',p.student_id,p);
    if(!table_(ctx,'accounts').data[p.student_id])put_(ctx,'accounts',p.student_id,{student_id:p.student_id,state:'ID_ONLY',identity_verified:false});
    attendance.forEach(function(a){put_(ctx,'attendance',a.attendance_id,a);count++;});
  });
  var meta={key:'roster',value:stamp,roster_imported_at:stamp,source_modified_at:DriveApp.getFileById(sourceId).getLastUpdated().toISOString(),imported_students:prepared.length};
  put_(ctx,'settings','roster',meta);
  return finishWrite_(ctx,'faculty','sync_roster','attendance-source',{students:prepared.length,attendance_records:count});
}
function seedResources_(ctx) {
  PORTAL_CONTENT_.modules.forEach(function(r){put_(ctx,'modules',r.id,r);});
  PORTAL_CONTENT_.practicals.forEach(function(r){put_(ctx,'practicals',r.id,r);});
  [
    {id:'m18-foundations',module_id:'m18',title:'Web foundations and Docker setup',session_order:1},
    {id:'m18-containers',module_id:'m18',title:'First Docker container',session_order:2},
    {id:'m18-images-api',module_id:'m18',title:'Custom images and C# API',session_order:3},
    {id:'m18-cicd',module_id:'m18',title:'CI/CD and Kubernetes',session_order:4},
    {id:'m21-ai',module_id:'m21',title:'AI-augmented development',session_order:5}
  ].forEach(function(r){put_(ctx,'lessons',r.id,r);});
  PORTAL_CONTENT_.resources.forEach(function(r){if(r.file_id&&r.published)put_(ctx,'resources',r.id,r);});
}
