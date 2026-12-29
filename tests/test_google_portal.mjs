import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { createHash, randomUUID, pbkdf2Sync } from 'node:crypto';

// Contract tests exercise the deployable Apps Script entry point with in-memory
// Google service fakes. Production persistence is verified separately in Google.
const props = new Map([['DATA_SPREADSHEET_ID','test-registry'],['HCL_ID_ONLY','true'],['PROJECT_LOCK_AT','2099-12-31T23:59:00+05:30']]); // Fixed future lock so tests do not depend on today's date.
const cache = new Map(), sheets = new Map(), files = new Map();
let writes = 0, driveWrites = 0;
const range = (sheet,row,col,rows,cols) => ({
  getValues:()=>Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>sheet.cells[row+r-1]?.[col+c-1]??'')),
  setValues:values=>{writes++;values.forEach((v,r)=>{sheet.cells[row+r-1] ||= [];v.forEach((x,c)=>sheet.cells[row+r-1][col+c-1]=x);});},
});
const sheet = name => ({cells:[],getLastRow(){return this.cells.length;},getMaxRows:()=>10000,getRange(row,col,rows,cols){return range(this,row,col,rows,cols);}});
const book = {getSheetByName:name=>sheets.get(name),getId:()=> 'test-registry'};
const makeBlob = (value,mime,name)=>({value: typeof value==='string'?Buffer.from(value):Buffer.from(value),mime,name,getBytes(){return [...this.value];},getDataAsString(){return this.value.toString();}});
const folders = new Map();
const iterator = values => {let i=0;return {hasNext:()=>i<values.length,next:()=>values[i++]};};
function folder(id) {
  if(folders.has(id))return folders.get(id);
  const children=new Map(), f={getId:()=>id,getUrl:()=>`https://drive.google.com/drive/folders/${id}`,
    getFoldersByName:name=>iterator(children.has(name)?[children.get(name)]:[]),
    createFolder:name=>{const child=folder(id+'/'+name);children.set(name,child);return child;},
    getParents:()=>iterator([]),createFile:blob=>{
      driveWrites++;const key=randomUUID(), file={getId:()=>key,getMimeType:()=>blob.mime,getBlob:()=>blob,getSize:()=>blob.value.length,
        getParents:()=>iterator([f]),makeCopy:(name,destination)=>destination.createFile(makeBlob(blob.value,blob.mime,name))};files.set(key,file);return file;
    }};folders.set(id,f);return f;
}
const sandbox={console,PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v),setProperties:values=>Object.entries(values).forEach(([k,v])=>props.set(k,v)),deleteProperty:k=>props.delete(k)})},
  Session:{getActiveUser:()=>({getEmail:()=>''}),getEffectiveUser:()=>({getEmail:()=>'owner@example.test'})},
  Utilities:{getUuid:randomUUID,DigestAlgorithm:{SHA_256:'sha256'},computeDigest:(_,s)=>[...createHash('sha256').update(typeof s==='string'?s:Buffer.from(s)).digest()],
    newBlob:makeBlob,base64Decode:s=>[...Buffer.from(s,'base64')],base64Encode:s=>Buffer.from(s).toString('base64')},
  LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
  CacheService:{getScriptCache:()=>({get:k=>cache.get(k),put:(k,v)=>cache.set(k,v)})},
  SpreadsheetApp:{openById:()=>book,flush(){}},DriveApp:{getFolderById:folder,getFileById:id=>{if(!files.has(id))throw new Error('Missing Drive evidence');return files.get(id);}},
};
vm.createContext(sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Portal.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Content.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Activities.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Journey.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Attendance.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/AttendanceRequests.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Projects.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Passwords.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/FacultyCrypto.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/FacultyAccounts.js',import.meta.url),'utf8'),sandbox);
for(const name of Object.keys(sandbox.PORTAL_SCHEMA_)) {
  const s=sheet(name);s.cells=[['record_id',...sandbox.PORTAL_SCHEMA_[name],'record_json']];sheets.set(name,s);
}
const ctx=sandbox.context_();
for(const [id,hcl,name] of [['a','HCLTFP9991001','Test Student A'],['b','HCLTFP9991002','Test Student B']]) {
  sandbox.put_(ctx,'students',id,{student_id:id,hcl_id:hcl,name,campus:'GU',training_batch:'Synthetic cohort'});
  sandbox.put_(ctx,'accounts',id,{student_id:id,state:'ID_ONLY'});
  sandbox.put_(ctx,'attendance','imported-legacy-'+id,{attendance_id:'imported-legacy-'+id,student_id:id,date:'2026-12-07',status:'PRESENT',source_status:'Present'});
}
sandbox.seedResources_(ctx);
sandbox.setupJourney_(ctx);
assert.equal(sandbox.records_(ctx,'milestones').filter(m=>m.activity_id).length,6,'Fresh courses use the short activities');
// Keep the existing compatibility contracts on a populated legacy registry.
for(const old of sandbox.PORTAL_CONTENT_.module18_milestones) {
  const current={...sandbox.table_(sandbox.context_(),'milestones').data[old.id],...old};
  delete current.activity_id; delete current.activity_version;
  sandbox.put_(sandbox.context_(),'milestones',old.id,current);
}
const rawCall=(path,method='GET',body={},token='')=>JSON.parse(JSON.stringify(sandbox.portalApi({path,method,body,token})));
// Students set a password on first sign-in; later sign-ins send it. Most
// contracts below only need a signed-in student, so this helper does that.
const studentPasswords=new Map();
const call=(path,method='GET',body={},token='')=>{
  const hcl=String(body.hcl_id||'').trim().toUpperCase();
  if(path==='/auth/hcl/id-login'&&studentPasswords.has(hcl)&&body.password===undefined)body={...body,password:studentPasswords.get(hcl)};
  const reply=rawCall(path,method,body,token);
  if(path==='/auth/hcl/id-login'&&reply.ok&&reply.data.must_set_password){
    const password='Portal'+hcl.slice(-4)+'pass';
    assert.equal(rawCall('/me/dashboard','GET',{},reply.data.access_token).status,403,'Nothing works before a password is set');
    assert.equal(rawCall('/auth/set-password','POST',{password,confirm_owner:true},reply.data.access_token).ok,true);
    studentPasswords.set(hcl,password);
  }
  return reply;
};
assert.equal(call('/me/dashboard').status,401);
assert.equal(call('/admin/students').status,401);
assert.equal(sandbox.portalApi(undefined).status,403,'An anonymous caller cannot initialize the registry');
sandbox.Session.getActiveUser=()=>({getEmail:()=>'different-user@example.test'});
assert.equal(sandbox.portalApi(undefined).status,403,'A different Google user cannot initialize the registry');
assert.equal(call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP0000'}).status,401);
const login=call('/auth/hcl/id-login','POST',{hcl_id:' hcltfp9991001 '});assert.equal(login.ok,true);
const token=login.data.access_token;
assert.equal(JSON.stringify(sheets.get('sessions').cells).includes(token),false,'Only session hashes belong in Sheets');
const dashboard=call('/me/dashboard','GET',{},token);
assert.equal(dashboard.data.student.hcl_id,'HCLTFP9991001');assert.equal(dashboard.data.identity_verified,false);
assert.equal(JSON.stringify(dashboard).includes('Test Student B'),false);
assert.equal(call('/admin/students','GET',{},token).status,403);
assert.equal(call('/submissions/foreign-submission/attachment','GET',{},token).status,404);
const practice=call('/practice','GET',{},token);
assert.equal('answer' in practice.data.questions[0],false,'Do not reveal answer keys before submission');
const before=writes;
assert.equal(call('/practice/submit','POST',{answers:{}},token).status,400);assert.equal(writes,before);
const answers=Object.fromEntries(sandbox.PORTAL_CONTENT_.practice.map(q=>[q.id,q.answer]));
const result=call('/practice/submit','POST',{answers},token);
assert.equal(result.data.score,5);assert.equal(result.data.official,false);assert.equal(result.data.saved,true);
assert.equal(sheets.get('grades').cells.length,2);assert.equal(driveWrites,1);
const grade=JSON.parse(sheets.get('grades').cells[1].at(-1));assert.equal(files.has(grade.file_id),true);
assert.equal(call('/me/practicals','POST',{practical_id:'docker-reflection',explanation:'too short'},token).status,400);
const submission=call('/me/practicals','POST',{practical_id:'docker-reflection',explanation:'I ran the lab and verified the HTTP response.',repository_url:'https://github.com/example/test',file:{name:'evidence.txt',content:Buffer.from('test evidence').toString('base64')}},token);
assert.equal(submission.ok,true);assert.equal(submission.data.state,'SUBMITTED');
const latest=call('/me/dashboard','GET',{},token).data;
assert.equal(latest.submissions.length,1);assert.equal(latest.grades.length,1);assert.equal(latest.learning.completed,0);
assert.equal(call('/submissions/'+submission.data.submission_id+'/attachment','GET',{},token).data.__blob,true);
const bToken=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991002'}).data.access_token;
assert.equal(call('/submissions/'+submission.data.submission_id+'/attachment','GET',{},bToken).status,404);
props.set('HCL_ID_ONLY','false');assert.equal(call('/me/dashboard','GET',{},token).status,401);
props.set('HCL_ID_ONLY','true');assert.equal(call('/auth/logout','POST',{},token).ok,true);
assert.equal(call('/me/dashboard','GET',{},token).status,401);
// Refresh must preserve imported attendance IDs (including Python UUIDs), so
// repeated syncs cannot double attendance denominators or replace saved work.
const sourceSheets=Object.fromEntries(['GU','GCET'].map(campus=>{const s=sheet(campus);s.cells=[['Name','ID','07-12-2026'],[campus==='GU'?'Test Student A':'Test Student B',campus==='GU'?'HCLTFP9991001':'HCLTFP9991002','Present']];s.getSheetId=()=>campus==='GU'?1:2;s.getMaxColumns=()=>26;s.getDataRange=()=>({getDisplayValues:()=>s.cells.map(r=>r.map(v=>String(v)))});return [campus,s];}));
const registry=book, sourceBook={getSheetByName:campus=>sourceSheets[campus]};
sandbox.SpreadsheetApp.openById=id=>id==='test-registry'?registry:sourceBook;
const getFile=sandbox.DriveApp.getFileById;
sandbox.DriveApp.getFileById=id=>id==='1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs'?{getLastUpdated:()=>new Date()}:getFile(id);
const attendanceCount=sheets.get('attendance').cells.length;
assert.equal(sandbox.attendanceHeader_('12/7/2026 (2 Hrs.)').date,'2026-12-07');
assert.equal(sandbox.attendanceHeader_('12/11/2026 (1 Hr.)').duration_hours,1);
assert.equal(sandbox.attendanceHeader_('24-12-2026 (1.5 Hr.)').duration_hours,1.5);
for(const heading of ['24/11/2026 (1.5 Hr.)','Monday']) assert.throws(()=>sandbox.attendanceHeader_(heading),e=>e.status===409&&e.message.includes(heading),'A bad date heading is named, not reported as a storage outage');
assert.equal(sandbox.attendanceHeader_('07-12-2026').date,'2026-12-07');
assert.throws(()=>sandbox.attendanceHeader_('31-02-2026'));
sandbox.syncRoster_(sandbox.context_());sandbox.syncRoster_(sandbox.context_());
assert.equal(sheets.get('attendance').cells.length,attendanceCount);
assert.equal(sheets.get('submissions').cells.length,2);assert.equal(sheets.get('grades').cells.length,2);
// Milestones are planned until faculty publishes them; students cannot grade or
// access another student's work. Completion is based on a reviewed latest version.
props.set('FACULTY_KEY_HASH',sandbox.hash_('test-faculty-only-key'));
const faculty=call('/auth/admin','POST',{key:'test-faculty-only-key'}).data.access_token;
const journeyToken=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991001'}).data.access_token;
let journey=call('/me/journey','GET',{},journeyToken).data;
assert.equal(journey.items.length,19);assert.equal(journey.assigned,11);
assert.equal(journey.items.reduce((n,i)=>n+i.milestone.maximum,0),100);
assert.equal(journey.items[0].milestone.maximum,1);
for(const item of journey.items) sandbox.put_(sandbox.context_(),'milestones',item.milestone.id,{...item.milestone,published:false});
sandbox.setupJourney_(sandbox.context_());
assert.equal(sandbox.records_(sandbox.context_(),'milestones').filter(m=>m.published).length,0,'Setup preserves faculty changes in populated registries');
journey=call('/me/journey','GET',{},journeyToken).data;
assert.equal(call('/admin/learning/cohort','GET',{},journeyToken).status,403);
assert.equal(call('/me/journey/start','POST',{milestone_id:'m18-docker'},journeyToken).status,400);
const milestone={...journey.items[0].milestone,published:true,maximum:7,pass_score:4.5};
assert.equal(call('/admin/learning/milestones','POST',milestone,faculty).ok,true);
assert.equal(call('/me/journey/start','POST',{milestone_id:milestone.id},journeyToken).ok,true);
call('/me/journey/start','POST',{milestone_id:milestone.id},journeyToken);
assert.equal(sheets.get('journey_state').cells.length,2,'Start is idempotent');
assert.equal(call('/me/journey','GET',{},journeyToken).data.items[0].state,'IN_PROGRESS');
let tick=0; sandbox.now_=()=>new Date(Date.now()+ ++tick).toISOString();
const body={milestone_id:milestone.id,explanation:'I built and checked the container using the documented commands.',learned:'I learned how a container port maps to the host and verified the response.',challenge:'I corrected a mismatched port mapping.',next_step:'I will add a failing-path test and explain the result.',command_log:'Synthetic contract test: docker version shows Client and Server in the test scenario.',evidence_checks:milestone.submission_requirements.checklist.map(c=>c.id),file:{name:'proof.txt',content:Buffer.from('synthetic proof').toString('base64')}};
const entry=call('/me/journey/submit','POST',body,journeyToken);assert.equal(entry.ok,true);
assert.equal(call('/journey/entries/'+entry.data.entry_id+'/attachment','GET',{},bToken).status,404);
assert.equal(call('/journey/entries/'+entry.data.entry_id+'/attachment','GET',{},journeyToken).data.__blob,true);
assert.equal(call('/admin/learning/review','POST',{entry_id:entry.data.entry_id,score:6,state:'ACCEPTED',feedback:'Verified against the rubric.'},journeyToken).status,403);
assert.equal(call('/admin/learning/review','POST',{entry_id:entry.data.entry_id,score:11,state:'ACCEPTED',feedback:'Verified against the rubric.'},faculty).status,400);
assert.equal(call('/admin/learning/review','POST',{entry_id:entry.data.entry_id,score:3,state:'ACCEPTED',feedback:'Verified against the rubric.'},faculty).status,400);
assert.equal(call('/admin/learning/review','POST',{entry_id:entry.data.entry_id,score:6,state:'ACCEPTED',feedback:'Verified the build, commands and explanation.'},faculty).ok,true);
journey=call('/me/journey','GET',{},journeyToken).data;
assert.equal(journey.completed,1);assert.equal(journey.score,6);assert.equal(journey.assessed_maximum,7);
assert.equal(call('/me/journey','GET',{},bToken).data.completed,0);
assert.equal(call('/admin/learning/milestones','POST',{...milestone,maximum:20},faculty).status,409,'No mark-scale changes after submissions');
const improved=call('/me/journey/submit','POST',body,journeyToken);
assert.equal(call('/me/journey','GET',{},journeyToken).data.items[0].state,'SUBMITTED','A new version needs review');
assert.equal(call('/admin/learning/review','POST',{entry_id:improved.data.entry_id,score:7,state:'CHANGES_REQUESTED',feedback:'Please add the missing failure-path evidence.'},faculty).ok,true);
assert.equal(call('/me/journey','GET',{},journeyToken).data.items[0].state,'CHANGES_REQUESTED');
assert.equal(call('/admin/learning/review','POST',{entry_id:improved.data.entry_id,score:6.5,state:'ACCEPTED',feedback:'The improved evidence now meets the criteria.'},faculty).ok,true);
const privatePdf=folder(sandbox.PORTAL_FOLDERS_.learning).createFile(makeBlob('test PDF','application/pdf','guide.pdf'));
const resourceBody={module_id:'m19',drive_file:privatePdf.getId(),title:'Test cloud guide',description:'Synthetic guide for a resource registration check.',kind:'Guide',session_order:1,published:true};
assert.equal(call('/admin/learning/resources','POST',resourceBody,faculty).ok,true);
const foreignFile=folder('outside-course').createFile(makeBlob('private unrelated','application/pdf','foreign.pdf'));
assert.equal(call('/admin/learning/resources','POST',{...resourceBody,drive_file:foreignFile.getId()},faculty).status,400,'Only files in the course folder may be published');
const originalResource=sandbox.records_(sandbox.context_(),'resources').find(r=>r.id==='m18-docker-guide');
originalResource.published=false;sandbox.put_(sandbox.context_(),'resources',originalResource.id,originalResource);
sandbox.seedResources_(sandbox.context_());assert.equal(sandbox.table_(sandbox.context_(),'resources').data[originalResource.id].published,false,'Initialization preserves faculty publication settings');
const snapshot=call('/admin/learning/reports','POST',{},faculty);
assert.equal(snapshot.ok,true);assert.equal(snapshot.data.report.student_count,2);
assert.equal(sheets.get('reports').cells.length,2);assert.equal(files.has(snapshot.data.report.summary_file_id),true);
assert.ok([...files.values()].some(f=>f.getBlob().name==='Learning-report.html'&&f.getBlob().getDataAsString().includes('Evidence and reflection')));
assert.ok(sandbox.csv_([['=HYPERLINK("bad")']]).includes("'=HYPERLINK"),'CSV values cannot inject formulas');
assert.equal(sandbox.htmlEscape_('<script>'),'&lt;script&gt;');
const quiz={module_id:'m18',sequence:3,title:'Module 18 practice quiz',kind:'QUIZ',quiz_id:'taskboard-foundations',maximum:0,pass_score:0,instructions:'Complete the five-question TaskBoard foundations self-check using Practice & tests.',rubric:'Practice only. A saved attempt completes this activity without adding assessed marks.',published:true};
const savedQuiz=call('/admin/learning/milestones','POST',quiz,faculty);assert.equal(savedQuiz.ok,true);
let quizJourney=call('/me/journey','GET',{},journeyToken).data;
assert.equal(quizJourney.items.find(i=>i.milestone.id===savedQuiz.data.id).state,'COMPLETED');
assert.equal(quizJourney.assessed_maximum,7,'Practice activity cannot inflate assessed marks');
assert.equal(call('/me/journey','GET',{},bToken).data.items.find(i=>i.milestone.id===savedQuiz.data.id).state,'NOT_STARTED');
assert.equal(call('/me/journey/submit','POST',{...body,milestone_id:savedQuiz.data.id},journeyToken).status,400);
assert.equal(call('/admin/learning/milestones','POST',{...quiz,maximum:5},faculty).status,400);
// Faculty classes persist privately, protect imports and never write the source workbook.
assert.equal(call('/admin/attendance/classes','GET',{},journeyToken).status,403);
let classView=call('/admin/attendance/load','POST',{campus:'GU',date:'2026-12-07'},faculty).data;
const originalOtherCampus=JSON.stringify(sourceSheets.GCET.cells);
const originalSourceCampus=JSON.stringify(sourceSheets.GU.cells);
for(const duration of [1,1.5,2,2.5,3]){
  const saved=call('/admin/attendance/save','POST',{campus:'GU',date:'2026-12-07',duration_hours:duration,revision:classView.revision,students:classView.students},faculty);
  assert.equal(saved.ok,true);assert.equal(saved.data.class.duration_hours,duration);classView=saved.data.class;
  assert.equal(JSON.stringify(sourceSheets.GCET.cells),originalOtherCampus);
  assert.equal(JSON.stringify(sourceSheets.GU.cells),originalSourceCampus,'The read-only source must remain untouched');
  assert.equal(sourceSheets.GU.cells[1][0],'Test Student A');assert.equal(sourceSheets.GU.cells[1][1],'HCLTFP9991001');
}
assert.equal(call('/admin/attendance/save','POST',{campus:'GU',date:'2026-12-07',duration_hours:4,revision:classView.revision,students:classView.students},faculty).status,400);
const stale=classView.revision;sourceSheets.GU.cells[1][2]='Absent';const writesBeforeConflict=writes;
assert.equal(call('/admin/attendance/save','POST',{campus:'GU',date:'2026-12-07',duration_hours:2,revision:stale,students:classView.students},faculty).status,409);
assert.equal(writes,writesBeforeConflict,'A conflict must not write source or registry');
sandbox.syncRoster_(sandbox.context_());
assert.equal(sandbox.records_(sandbox.context_(),'attendance').find(r=>r.student_id==='a'&&r.date==='2026-12-07').status,'PRESENT','An import cannot erase faculty attendance');
assert.equal(sandbox.table_(sandbox.context_(),'class_sessions').data['GU:2026-12-07'].duration_hours,3,'An import cannot erase faculty class duration');
const previousColumn=JSON.stringify(sourceSheets.GU.cells.map(r=>r.slice(0,3)));
classView=call('/admin/attendance/load','POST',{campus:'GU',date:'2026-12-12'},faculty).data;
assert.equal(classView.exists,false);
assert.equal(call('/admin/attendance/save','POST',{campus:'GU',date:'2026-12-12',duration_hours:2,revision:classView.revision,students:classView.students},faculty).ok,true);
assert.equal(JSON.stringify(sourceSheets.GU.cells.map(r=>r.slice(0,3))),previousColumn,'New class preserves previous dates');
assert.equal(sandbox.table_(sandbox.context_(),'class_sessions').data['GU:2026-12-12'].duration_hours,2);
// Release corrections: late policy, definition snapshots, quiz isolation,
// version-specific views and durable receipts for lost responses.
assert.equal(sandbox.lateSubmission_('2026-12-12','2026-12-12T18:29:59.999Z'),false);
assert.equal(sandbox.lateSubmission_('2026-12-12','2026-12-12T18:30:00.000Z'),true);
assert.equal(sandbox.lateSubmission_('','2026-12-12T18:30:00.000Z'),false);
const pastDue={...milestone,due_date:'2020-01-01',rubric:'Original saved assessment rubric.'};
assert.equal(call('/admin/learning/milestones','POST',pastDue,faculty).ok,true);
const lateEntry=call('/me/journey/submit','POST',body,journeyToken);
assert.equal(lateEntry.data.late,true,'Late work is accepted and labelled, never blocked');
assert.equal(lateEntry.data.assessment_snapshot.rubric,pastDue.rubric);
call('/admin/learning/milestones','POST',{...pastDue,rubric:'Changed rubric for future submissions.'},faculty);
assert.equal(sandbox.table_(sandbox.context_(),'journey_entries').data[lateEntry.data.entry_id].assessment_snapshot.rubric,pastDue.rubric);
assert.equal(JSON.parse(files.get(sandbox.table_(sandbox.context_(),'journey_entries').data[lateEntry.data.entry_id].file_id).getBlob().getDataAsString()).late,true);
assert.equal(call('/admin/learning/milestones','POST',{...quiz,quiz_id:'unknown-quiz'},faculty).status,400);
const quizRow=sandbox.table_(sandbox.context_(),'milestones').data[savedQuiz.data.id];
sandbox.put_(sandbox.context_(),'milestones',quizRow.id,{...quizRow,quiz_version:'2'});
assert.equal(call('/me/journey','GET',{},journeyToken).data.items.find(i=>i.milestone.id===quizRow.id).state,'NOT_STARTED','A version-one attempt cannot complete a different quiz version');
sandbox.put_(sandbox.context_(),'milestones',quizRow.id,{...quizRow,quiz_id:'different-quiz'});
assert.equal(call('/me/journey','GET',{},journeyToken).data.items.find(i=>i.milestone.id===quizRow.id).state,'NOT_STARTED','A different quiz cannot complete this checkpoint');
assert.equal(call('/practice/submit','POST',{answers,quiz_id:'taskboard-foundations',quiz_version:'stale'},journeyToken).status,409);
const registered=call('/admin/learning/resources','POST',{...resourceBody,version:'1'},faculty).data;
assert.equal(call('/me/resources/'+registered.id+'/viewed','POST',{},journeyToken).ok,true);
assert.equal(call('/me/dashboard','GET',{},journeyToken).data.progress.find(p=>p.resource_id===registered.id).current_version,true);
call('/admin/learning/resources','POST',{...resourceBody,id:registered.id,version:'2'},faculty);
assert.equal(call('/me/dashboard','GET',{},journeyToken).data.progress.find(p=>p.resource_id===registered.id).current_version,false);
const request={path:'/me/practicals',method:'POST',token:journeyToken,body:{practical_id:'docker-reflection',explanation:'Synthetic lost-response recovery evidence.'},command_id:randomUUID()};
const firstSave=sandbox.portalApi(request);assert.equal(firstSave.ok,true);
const savedFiles=driveWrites,savedWrites=writes;
const repeated=sandbox.portalApi(request);
assert.equal(repeated.data.submission_id,firstSave.data.submission_id);
assert.equal(driveWrites,savedFiles);assert.equal(writes,savedWrites,'A replay creates no duplicate rows or evidence');
assert.equal(sandbox.portalApi({...request,body:{...request.body,explanation:'Conflicting replay body must fail.'}}).status,409);
assert.equal(sandbox.portalApi({...request,token:bToken}).status,409,'Another student cannot replay a save receipt');
const put=sandbox.put_;
sandbox.put_=(ctx,name,id,row)=>{if(name==='submissions')throw new Error('Injected failure after Drive evidence');return put(ctx,name,id,row);};
const interrupted={...request,command_id:randomUUID()};
assert.equal(sandbox.portalApi(interrupted).status,503);
sandbox.put_=put;
const interruptedFiles=driveWrites;
assert.equal(sandbox.portalApi(interrupted).status,409);
assert.equal(driveWrites,interruptedFiles,'An ambiguous interrupted save cannot create another artifact on retry');
assert.ok(call('/admin/learning/config','GET',{},faculty).data.save_receipts.some(r=>r.key==='command:'+interrupted.command_id));
assert.equal(call('/admin/learning/reports','POST',{},faculty).ok,true);
assert.ok([...files.values()].some(f=>f.getBlob().name==='Learning-report.html'&&f.getBlob().getDataAsString().includes('Late submission')&&f.getBlob().getDataAsString().includes('Original saved assessment rubric.')),'Reports preserve late status and the submitted rubric');
// Final-resource release: objective quiz grading and completeness checks never
// fabricate faculty marks, and both persistence stores survive fresh login.
const finalPlan=JSON.parse(readFileSync(new URL('../content/module18-final.json',import.meta.url),'utf8'));
assert.equal(finalPlan.milestones.length,7);
assert.equal(finalPlan.milestones.reduce((sum,m)=>sum+m.maximum,0),20);
assert.equal(new Set(finalPlan.quiz.questions.map(q=>q.id)).size,30);
assert.equal(finalPlan.quiz.version,'2');
assert.deepEqual([1,2,3,4].map(n=>finalPlan.quiz.questions.filter(q=>q.topic.startsWith('Part '+n+' -')).length),[5,7,12,6]);
for(const q of finalPlan.quiz.questions) {
  assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
  assert.ok(q.explanation&&q.source_refs.length);
}
for(const m of finalPlan.milestones) for(const rid of m.resource_ids) assert.ok(sandbox.PORTAL_CONTENT_.resources.some(r=>r.id===rid&&r.published));
const qaCtx=sandbox.context_();
sandbox.put_(qaCtx,'students','qa',{student_id:'qa',hcl_id:'HCLTFP9991003',name:'Synthetic Assessment QA',campus:'GU'});
sandbox.put_(qaCtx,'accounts','qa',{student_id:'qa',state:'ID_ONLY'});
const qaToken=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991003'}).data.access_token;
const quizConfig=finalPlan.milestones.find(m=>m.kind==='QUIZ');
sandbox.put_(sandbox.context_(),'milestones',quizConfig.id,quizConfig);
const finalQuiz=call('/practice/'+finalPlan.quiz.id,'GET',{},qaToken);
assert.equal(finalQuiz.data.questions.length,30);
assert.ok(finalQuiz.data.questions.every(q=>!('answer' in q)&&!('explanation' in q)));
assert.ok(finalQuiz.data.questions.some(q=>q.code?.includes('COPY --from=build')),'Serve readable code without answer keys');
assert.ok(finalQuiz.data.questions.every(q=>!('source_refs' in q)));
const finalAnswers=Object.fromEntries(finalPlan.quiz.questions.map(q=>[q.id,q.answer]));
const qaSubmit=(correct)=>call('/practice/submit','POST',{quiz_id:finalPlan.quiz.id,quiz_version:finalPlan.quiz.version,score:999,answers:Object.fromEntries(finalPlan.quiz.questions.map((q,i)=>[q.id,i<correct?q.answer:(q.answer+1)%q.options.length]))},qaToken);
assert.equal(qaSubmit(20).data.score,20);
assert.equal(call('/me/journey','GET',{},qaToken).data.items.find(i=>i.milestone.id===quizConfig.id).state,'IN_PROGRESS');
const passAttempt=qaSubmit(21);assert.equal(passAttempt.data.passed,true);assert.equal(passAttempt.data.official,false);
qaSubmit(0);
let qaJourney=call('/me/journey','GET',{},qaToken).data;
const quizItem=qaJourney.items.find(i=>i.milestone.id===quizConfig.id);
assert.equal(quizItem.state,'COMPLETED');assert.equal(quizItem.practice.best_score,21);assert.equal(quizItem.practice.score,0);
assert.equal(qaJourney.assessed_maximum,0,'Practice does not fabricate faculty marks');
assert.equal(call('/practice/submit','POST',{quiz_id:finalPlan.quiz.id,quiz_version:'stale',answers:finalAnswers},qaToken).status,409);
assert.equal(call('/practice/submit','POST',{quiz_id:finalPlan.quiz.id,answers:finalAnswers},qaToken).status,409);
const preStaleDriveWrites=driveWrites;
assert.equal(call('/practice/submit','POST',{quiz_id:finalPlan.quiz.id,quiz_version:'1',answers:finalAnswers},qaToken).status,409);
assert.equal(call('/practice/submit','POST',{quiz_id:finalPlan.quiz.id,quiz_version:'2',answers:{...finalAnswers,extra:0}},qaToken).status,400);
assert.equal(driveWrites,preStaleDriveWrites,'Reject old forms and unknown answers before evidence creation');
const qaGrade=sandbox.records_(sandbox.context_(),'grades').find(g=>g.grade_id===passAttempt.data.attempt_id);
const qaArtifact=JSON.parse(files.get(qaGrade.file_id).getBlob().getDataAsString());
assert.equal(qaArtifact.result.score,21);assert.equal(qaArtifact.quiz_snapshot.questions.length,30);assert.equal(qaArtifact.grading_method,'SERVER_ANSWER_KEY');
// Explicit old-version credit keeps an earned completion, never a new score.
const priorCredit={grade_id:'prior-credit',student_id:'b',kind:'PRACTICE',quiz_id:finalPlan.quiz.id,quiz_version:'1',score:14,maximum:20,submitted_at:'2026-12-10T00:00:00Z'};
sandbox.put_(sandbox.context_(),'grades',priorCredit.grade_id,priorCredit);
const creditItem=()=>call('/me/journey','GET',{},bToken).data.items.find(i=>i.milestone.id===quizConfig.id);
assert.equal(creditItem().state,'COMPLETED');assert.equal(creditItem().completion_credit.score,14);
assert.equal(creditItem().practice,null);assert.equal(creditItem().attempts,0,'Old attempts do not become current attempts');
sandbox.put_(sandbox.context_(),'grades','new-low-score',{...priorCredit,grade_id:'new-low-score',quiz_version:'2',score:0,maximum:30,submitted_at:'2026-12-18T00:00:00Z'});
assert.equal(creditItem().state,'COMPLETED');assert.equal(creditItem().practice.passed,false);assert.equal(creditItem().practice.best_score,0);
sandbox.put_(sandbox.context_(),'grades',priorCredit.grade_id,{...priorCredit,score:13});
assert.equal(creditItem().state,'IN_PROGRESS');assert.equal(creditItem().completion_credit,null,'An earlier failure cannot grant credit');
sandbox.put_(sandbox.context_(),'grades',priorCredit.grade_id,{...priorCredit,quiz_id:'unrelated-quiz'});
assert.equal(creditItem().state,'IN_PROGRESS','An unrelated quiz cannot grant credit');
sandbox.put_(sandbox.context_(),'grades',priorCredit.grade_id,priorCredit);
const evidenceMilestone={...finalPlan.milestones[0],id:'m18-evidence-contract'};
sandbox.put_(sandbox.context_(),'milestones',evidenceMilestone.id,evidenceMilestone);
const evidenceBody={...body,milestone_id:evidenceMilestone.id,evidence_checks:evidenceMilestone.submission_requirements.checklist.map(c=>c.id),command_log:'Synthetic verification: docker version returned Client and Server; output is test data.',auto_check:{passed:true,score:1}};
const noArtifact={...evidenceBody};delete noArtifact.file;
const beforeIncomplete=driveWrites;
assert.equal(call('/me/journey/submit','POST',noArtifact,qaToken).status,400);
assert.equal(call('/me/journey/submit','POST',{...evidenceBody,evidence_checks:[]},qaToken).status,400);
assert.equal(call('/me/journey/submit','POST',{...evidenceBody,evidence_checks:[...evidenceBody.evidence_checks,evidenceBody.evidence_checks[0]]},qaToken).status,400);
assert.equal(call('/me/journey/submit','POST',{...evidenceBody,command_log:'short'},qaToken).status,400);
assert.equal(call('/me/journey/submit','POST',{...evidenceBody,file:{name:'empty.txt',content:''}},qaToken).status,400);
assert.equal(driveWrites,beforeIncomplete,'Incomplete evidence creates no Drive files');
const evidenceRequest={path:'/me/journey/submit',method:'POST',body:evidenceBody,token:qaToken,command_id:randomUUID()};
const savedEvidence=sandbox.portalApi(evidenceRequest);assert.equal(savedEvidence.ok,true);assert.equal(savedEvidence.data.auto_check.policy,'SUBMISSION_COMPLETENESS');
assert.equal(savedEvidence.data.auto_check.faculty_review_required,true);assert.equal('score' in savedEvidence.data.auto_check,false);
const evidenceDriveWrites=driveWrites;
assert.equal(sandbox.portalApi(evidenceRequest).data.entry_id,savedEvidence.data.entry_id);assert.equal(driveWrites,evidenceDriveWrites);
const savedRow=sandbox.table_(sandbox.context_(),'journey_entries').data[savedEvidence.data.entry_id];
assert.equal(JSON.parse(files.get(savedRow.file_id).getBlob().getDataAsString()).auto_check.passed,true);
assert.equal(call('/admin/learning/review','POST',{entry_id:savedRow.entry_id,score:0.5,state:'ACCEPTED',feedback:'Synthetic below-threshold review.'},faculty).status,400);
assert.equal(call('/admin/learning/review','POST',{entry_id:savedRow.entry_id,score:0.8,state:'ACCEPTED',feedback:'Synthetic evidence met the test rubric.'},faculty).ok,true);
const refreshedQaToken=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991003'}).data.access_token;
const refreshedJourney=call('/me/journey','GET',{},refreshedQaToken).data;
assert.equal(refreshedJourney.items.find(i=>i.milestone.id===evidenceMilestone.id).state,'COMPLETED');
assert.equal(refreshedJourney.score,0.8);
const refreshedDashboard=call('/me/dashboard','GET',{},refreshedQaToken).data;
assert.equal(refreshedDashboard.journey.completed,2);assert.equal(refreshedDashboard.journey.submitted,1);
call('/me/journey/submit','POST',evidenceBody,refreshedQaToken);
assert.equal(call('/me/journey','GET',{},refreshedQaToken).data.items.find(i=>i.milestone.id===evidenceMilestone.id).state,'SUBMITTED','An improved version needs a new faculty review');
assert.equal(call('/me/journey','GET',{},refreshedQaToken).data.assessed_maximum,0);
assert.equal(call('/admin/learning/reports','POST',{},faculty).ok,true);
assert.ok([...files.values()].some(f=>f.getBlob().name==='Learning-report.html'&&f.getBlob().getDataAsString().includes('Automatic completeness check')));
// A retained verification profile stays reviewable without entering student reports.
const qaProfile=sandbox.table_(sandbox.context_(),'students').data.qa;
sandbox.put_(sandbox.context_(),'students','qa',{...qaProfile,synthetic:true,exclude_from_reports:true});
assert.equal(call('/admin/students','GET',{},faculty).data.students.some(s=>s.student_id==='qa'),false);
assert.equal(call('/admin/learning/cohort','GET',{},faculty).data.students.some(s=>s.student.student_id==='qa'),true);
assert.equal(call('/admin/learning/reports','POST',{},faculty).data.report.student_count,2);
// Short activities grade choices on the server while preserving faculty course marks.
const shortDef=sandbox.PORTAL_CONTENT_.short_activities.find(a=>a.milestone_id==='m18-part2');
const shortMilestone={...sandbox.table_(sandbox.context_(),'milestones').data['m18-part2'],...sandbox.shortActivityMilestone_(shortDef),published:true};
sandbox.put_(sandbox.context_(),'milestones',shortMilestone.id,shortMilestone);
const shortPublic=call('/me/journey','GET',{},refreshedQaToken).data.items.find(i=>i.milestone.id===shortMilestone.id).activity;
assert.equal(shortPublic.questions.length,3);assert.equal('answer' in shortPublic.questions[0],false);assert.equal('explanation' in shortPublic.questions[0],false);
const shortBody={milestone_id:shortMilestone.id,activity_id:shortDef.id,activity_version:shortDef.version,own_work:'yes',task_result:'BLOCKED',command_log:'docker ps\nCannot connect to the Docker daemon',answers:Object.fromEntries(shortDef.questions.map(q=>[q.id,q.answer])),score:999};
const beforeShort=driveWrites;
for(const bad of [{...shortBody,activity_version:'old'},{...shortBody,answers:{}},{...shortBody,answers:{...shortBody.answers,unknown:0}},{...shortBody,own_work:''},{...shortBody,command_log:''},{...shortBody,file:{name:'unneeded.txt',content:Buffer.from('x').toString('base64')}}]) assert.equal(call('/me/journey/submit','POST',bad,refreshedQaToken).ok,false);
assert.equal(driveWrites,beforeShort,'Rejected short forms create no evidence');
const shortRequest={path:'/me/journey/submit',method:'POST',body:shortBody,token:refreshedQaToken,command_id:randomUUID()};
const shortSaved=sandbox.portalApi(shortRequest);assert.equal(shortSaved.ok,true);assert.equal(shortSaved.data.short_activity.score,3,'Ignore a client-supplied score');
assert.equal(shortSaved.data.short_activity.task_result,'BLOCKED');assert.equal('private_activity_snapshot' in shortSaved.data,false);
assert.equal(call('/me/journey','GET',{},refreshedQaToken).data.items.find(i=>i.milestone.id===shortMilestone.id).state,'SUBMITTED','A quiz score does not certify laptop execution');
const shortRow=sandbox.table_(sandbox.context_(),'journey_entries').data[shortSaved.data.entry_id];
const shortFile=JSON.parse(files.get(shortRow.file_id).getBlob().getDataAsString());
assert.equal(shortFile.private_activity_snapshot.questions.length,3);assert.equal(shortFile.short_activity.score,3);
assert.equal(sandbox.table_(sandbox.context_(),'grades').data[shortSaved.data.entry_id].status,'PRACTICE_ONLY');
const onceDrive=driveWrites;assert.equal(sandbox.portalApi(shortRequest).data.entry_id,shortSaved.data.entry_id);assert.equal(driveWrites,onceDrive,'Replay adds no duplicate short evidence');
const shortWrong=call('/me/journey/submit','POST',{...shortBody,answers:Object.fromEntries(shortDef.questions.map(q=>[q.id,(q.answer+1)%q.options.length]))},refreshedQaToken);
assert.equal(shortWrong.data.short_activity.score,0);assert.equal(shortWrong.data.short_activity.checks[0].correct,false);assert.ok(shortWrong.data.short_activity.checks[0].explanation);
const reflectionDef=sandbox.PORTAL_CONTENT_.short_activities.find(a=>a.milestone_id==='m18-reflection');
sandbox.put_(sandbox.context_(),'milestones','m18-reflection',{...sandbox.table_(sandbox.context_(),'milestones').data['m18-reflection'],...sandbox.shortActivityMilestone_(reflectionDef),published:true});
const reflectionBody={milestone_id:'m18-reflection',activity_id:reflectionDef.id,activity_version:'1',own_work:'yes',answers:Object.fromEntries(reflectionDef.questions.map(q=>[q.id,q.answer]))};
assert.equal(call('/me/journey/submit','POST',reflectionBody,refreshedQaToken).status,400,'Reflection requires a real next-goal choice');
assert.equal(call('/me/journey/submit','POST',{...reflectionBody,next_goal:reflectionDef.next_goal_options[0]},refreshedQaToken).ok,true,'Reflection needs choices, not paragraphs');
const trackerDef=sandbox.PORTAL_CONTENT_.short_activities.find(a=>a.milestone_id==='m18-docker');
sandbox.put_(sandbox.context_(),'milestones','m18-docker',{...sandbox.table_(sandbox.context_(),'milestones').data['m18-docker'],...sandbox.shortActivityMilestone_(trackerDef),published:true});
const trackerBody={...shortBody,milestone_id:'m18-docker',activity_id:trackerDef.id,answers:Object.fromEntries(trackerDef.questions.map(q=>[q.id,q.answer]))};
assert.equal(call('/me/journey/submit','POST',trackerBody,refreshedQaToken).status,400,'The connected task still needs its source artifact');
assert.equal(call('/me/journey/submit','POST',{...trackerBody,repository_url:'https://github.com/example/synthetic-source'},refreshedQaToken).ok,true);
const trackerUpload=call('/me/journey/submit','POST',{...trackerBody,file:{name:'Dockerfile.txt',content:Buffer.from('SYNTHETIC SOURCE ONLY').toString('base64')}},refreshedQaToken);
assert.equal(trackerUpload.ok,true);assert.equal(trackerUpload.data.attachment_name,'Dockerfile.txt');
assert.equal(Buffer.from(call('/journey/entries/'+trackerUpload.data.entry_id+'/attachment','GET',{},faculty).data.content,'base64').toString(),'SYNTHETIC SOURCE ONLY');
assert.equal(call('/journey/entries/'+trackerUpload.data.entry_id+'/attachment','GET',{},bToken).status,404);
// Structured report rendering escapes student-facing values and includes quiz feedback.
assert.ok(sandbox.shortActivityReport_(shortFile).includes('Quick check'));
assert.equal(sandbox.shortActivityReport_({...shortFile,short_activity:{...shortFile.short_activity,next_goal:'<script>bad</script>'}}).includes('<script>bad'),false);
assert.equal(call('/me/journey/submit','POST',shortBody,bToken).ok,true,'Create reportable synthetic evidence for the report check');
assert.equal(call('/admin/learning/reports','POST',{},faculty).ok,true);
assert.ok([...files.values()].some(f=>f.getBlob().name==='Learning-report.html'&&f.getBlob().getDataAsString().includes('Quick check')));

// Project sign-up: seat saved before GitHub, capacity, one pod per student,
// username checks, invites with the private token, and faculty removal.
const github=[];let githubReply=()=>({code:201,body:{}});
sandbox.UrlFetchApp={fetch:(url,o)=>{github.push({url,method:o.method,auth:o.headers.Authorization,payload:o.payload});const r=githubReply(url,o);return {getResponseCode:()=>r.code,getContentText:()=>r.body===undefined?'':JSON.stringify(r.body)};}};
const pa=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991001'}).data.access_token, pb=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991002'}).data.access_token;
let view=call('/me/project','GET',{},pa).data;
assert.equal(view.projects.length,6);assert.equal(view.membership,null);assert.equal(view.projects[0].pods[0].repo,'gu-code-dev/kisanmandi-pod-a');
assert.equal(JSON.stringify(view).includes('ghp_'),false);
// No token yet: the seat is saved and the invite waits.
let joined=call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'a',github_username:'@student-a'},pa);
assert.equal(joined.ok,true);assert.equal(joined.data.membership.invite_status,'WAITING');assert.equal(github.length,0);
assert.equal(call('/me/dashboard','GET',{},pa).data.project.title,'ParkEasy');
assert.equal(call('/me/project/join','POST',{project_id:'greencycle',pod_id:'b',github_username:'other'},pa).status,409,'One pod per student');
props.set('POD_CAPACITY','1');
assert.equal(call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'a',github_username:'student-b'},pb).status,409,'Full pod');
assert.equal(call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'b',github_username:'Student-A'},pb).status,409,'Username used twice');
assert.equal(call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'b',github_username:'bad name!'},pb).status,400);
assert.equal(call('/me/project/join','POST',{project_id:'nope',pod_id:'b',github_username:'student-b'},pb).status,400);
props.set('GITHUB_TOKEN','test-token');
githubReply=url=>url.endsWith('/users/ghost')?{code:404,body:{}}:{code:200,body:{login:'Student-B'}};
assert.equal(call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'b',github_username:'ghost'},pb).status,400,'Unknown GitHub user');
githubReply=(url,o)=>o.method==='get'||o.method==='GET'?{code:200,body:{login:'Student-B'}}:{code:201,body:{}};
joined=call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'b',github_username:'student-b'},pb);
assert.equal(joined.data.membership.invite_status,'INVITED');assert.equal(joined.data.membership.github_username,'Student-B');
const invite=github.find(g=>g.method==='PUT');
assert.equal(invite.url,'https://api.github.com/repos/gu-code-dev/parkeasy-pod-b/collaborators/Student-B');assert.equal(invite.auth,'Bearer test-token');
assert.equal(JSON.parse(invite.payload).permission,'push');
assert.equal(JSON.stringify(joined).includes('test-token'),false,'The token never reaches the browser');
assert.equal(joined.data.team.length,1);
const podB=call('/me/project','GET',{},pa).data.projects.find(p=>p.id==='parkeasy').pods.find(p=>p.id==='b');
assert.deepEqual(podB.members,['Test Student B'],'Pod cards list member names');assert.equal(JSON.stringify(podB).includes('HCLTFP'),false);assert.equal(JSON.stringify(podB).includes('Student-B'),false,'No GitHub usernames on pod cards');assert.equal(JSON.stringify(call('/me/project','GET',{},pa).data.team).includes('Student-B'),false,'Only own pod team');
// Retry for the waiting student sends the invite; acceptance becomes ACTIVE.
githubReply=()=>({code:201,body:{}});
assert.equal(call('/me/project/refresh','POST',{},pa).data.membership.invite_status,'INVITED');
githubReply=()=>({code:204});
assert.equal(call('/me/project/refresh','POST',{},pa).data.membership.invite_status,'ACTIVE');
// PR list: server-owned identity/pod, GitHub checks and durable receipts.
let pullState = 'open', pullDraft = false, pullMerged = null, pullAuthor = 'student-a', pullBase = 'dev', pullFailure = false;
const prBody = {issue:'Issue 1',pr_url:'https://github.com/gu-code-dev/parkeasy-pod-a/pull/39',name:'Forged name',student_id:'b',project_id:'hireflow',pod_id:'b'};
githubReply=(url,o)=>url.includes('/pulls/') ? (pullFailure ? {code:503,body:{}} : {code:200,body:{number:39,state:pullState,draft:pullDraft,merged_at:pullMerged,user:{login:pullAuthor},base:{ref:pullBase,repo:{full_name:'gu-code-dev/parkeasy-pod-a'}}}}) : {code:204};
assert.equal(call('/me/project/reviews','POST',prBody,faculty).status,403);
assert.equal(call('/me/project/reviews','POST',{...prBody,pr_url:'https://github.com/gu-code-dev/parkeasy-pod-b/pull/39'},pa).status,400,'Reject another pod');
assert.equal(call('/me/project/reviews','POST',{...prBody,pr_url:'https://github.com.evil.test/gu-code-dev/parkeasy-pod-a/pull/39'},pa).status,400);
pullAuthor='student-b';assert.equal(call('/me/project/reviews','POST',prBody,pa).status,403,'Reject another author');pullAuthor='student-a';
pullBase='main';assert.equal(call('/me/project/reviews','POST',prBody,pa).status,400,'Require dev base');pullBase='dev';
pullDraft=true;assert.equal(call('/me/project/reviews','POST',prBody,pa).status,400);pullDraft=false;
pullState='closed';assert.equal(call('/me/project/reviews','POST',prBody,pa).status,400);pullState='open';
pullFailure=true;assert.equal(call('/me/project/reviews','POST',prBody,pa).status,503);pullFailure=false;
assert.equal(sandbox.records_(sandbox.context_(),'project_reviews').length,0);
const addedPr=call('/me/project/reviews','POST',prBody,pa);
assert.equal(addedPr.ok,true);assert.equal(addedPr.data.name,'Test Student A');assert.equal(addedPr.data.state,'OPEN');
assert.equal(JSON.stringify(addedPr).includes('Forged name'),false);
assert.equal(JSON.stringify(addedPr).includes('HCLTFP'),false);
const prStored=sandbox.records_(sandbox.context_(),'project_reviews')[0];
assert.equal(prStored.student_id,'a');assert.equal(prStored.project_id,'parkeasy');assert.equal(prStored.pod_id,'a');
assert.equal(files.has(prStored.file_id),true,'Drive snapshot saved');
assert.equal(createHash('sha256').update(files.get(prStored.file_id).getBlob().value).digest('hex'),prStored.artifact.sha256);
assert.equal(JSON.parse(files.get(prStored.file_id).getBlob().getDataAsString()).pr_url,prBody.pr_url);
const prWrites=driveWrites;
assert.equal(call('/me/project/reviews','POST',prBody,pa).status,409);assert.equal(driveWrites,prWrites);
assert.equal(call('/me/project','GET',{},pa).data.reviews.length,1);
assert.equal(call('/me/project','GET',{},pb).data.reviews.length,0,'Another pod cannot read it');
assert.equal(call('/me/project/reviews/refresh','POST',{review_id:prStored.review_id},pb).status,403);
assert.equal(call('/admin/projects/reviews/refresh','POST',{review_id:prStored.review_id},pa).status,403);
assert.equal(call('/admin/projects','GET',{},faculty).data.pods.find(p=>p.repo===prStored.repo).reviews[0].name,'Test Student A');
pullState='closed';pullMerged='2026-12-20T09:00:00Z';
assert.equal(call('/me/project/reviews/refresh','POST',{review_id:prStored.review_id},pa).data.state,'MERGED');
assert.equal(sandbox.records_(sandbox.context_(),'project_reviews')[0].state,'MERGED');
pullState='open';pullMerged=null;
props.set('PROJECT_LOCK_AT','2020-01-01T00:00:00+05:30');
assert.equal(call('/admin/projects/reviews/refresh','POST',{review_id:prStored.review_id},faculty).data.state,'OPEN');
props.set('PROJECT_LOCK_AT','2099-12-31T23:59:00+05:30');
githubReply=(url,o)=>o.headers.Authorization ? {code:403,body:{}} : {code:200,body:{number:39,state:'open',draft:false,user:{login:'student-a'},base:{ref:'dev',repo:{full_name:prStored.repo}}}};
assert.equal(call('/me/project/reviews/refresh','POST',{review_id:prStored.review_id},pa).ok,true);
assert.equal(JSON.stringify(call('/me/project','GET',{},pa)).includes('test-token'),false);

githubReply=()=>({code:422,body:{}});
props.set('PROJECT_SIGNUP','closed');
const pc=call('/admin/projects','GET',{},faculty).data;assert.equal(pc.pods.length,12);assert.equal(pc.token_set,true);assert.ok(Array.isArray(pc.not_joined));assert.equal(pc.joined_students+pc.not_joined.length,pc.total_students);assert.ok(pc.not_joined.every(n=>!pc.pods.some(p=>p.members.some(m=>m.student_id===n.student_id))),'not_joined excludes pod members');
assert.equal(pc.pods.find(p=>p.repo==='gu-code-dev/parkeasy-pod-a').members[0].hcl_id,'HCLTFP9991001');
assert.equal(call('/admin/projects','GET',{},pa).status,403);
githubReply=(url,o)=>url.includes('/invitations?')?{code:200,body:[{id:7,invitee:{login:'student-b'}}]}:{code:204};
github.length=0;
assert.equal(call('/admin/projects/remove','POST',{student_id:'b'},faculty).ok,true);
assert.ok(github.some(g=>g.method==='DELETE'&&g.url.endsWith('/invitations/7')),'Pending invite cancelled');
assert.equal(call('/me/project','GET',{},pb).data.membership,null);
assert.equal(call('/me/project/join','POST',{project_id:'parkeasy',pod_id:'b',github_username:'student-b'},pb).status,403,'Closed sign-up');
props.delete('PROJECT_SIGNUP');
// Students can leave and switch pods until the lock time; faculty can move after it.
githubReply=(url,o)=>o.method==='GET'?(url.includes('/invitations?')?{code:200,body:[]}:{code:200,body:{login:'Student-B'}}):{code:201,body:{}};
assert.equal(call('/me/project/join','POST',{project_id:'hireflow',pod_id:'a',github_username:'student-b'},pb).ok,true);
assert.equal(call('/me/project/join','POST',{project_id:'hireflow',pod_id:'b',github_username:'student-b'},pb).status,409,'One pod at a time');
github.length=0;
let left=call('/me/project/leave','POST',{},pb);
assert.equal(left.ok,true);assert.equal(left.data.membership,null);
assert.ok(github.some(g=>g.method==='DELETE'&&g.url.endsWith('/repos/gu-code-dev/hireflow-pod-a/collaborators/Student-B')),'Leaving removes repo access');
assert.equal(call('/me/project/join','POST',{project_id:'hireflow',pod_id:'b',github_username:'student-b'},pb).data.membership.pod_id,'b','Rejoin another pod');
assert.equal(call('/me/project','GET',{},pb).data.locked,false);
props.set('PROJECT_LOCK_AT','2020-01-01T00:00:00+05:30');
const lockedView=call('/me/project','GET',{},pb).data;assert.equal(lockedView.locked,true);assert.equal(lockedView.open,false);
assert.equal(call('/me/project/leave','POST',{},pb).status,403,'No leaving after the lock');
assert.equal(call('/me/project/join','POST',{project_id:'kisanmandi',pod_id:'a',github_username:'student-a'},pa).status,403,'No joining after the lock');
github.length=0;
const moved=call('/admin/projects/move','POST',{student_id:'b',project_id:'kisanmandi',pod_id:'b'},faculty);
assert.equal(moved.ok,true);
assert.ok(github.some(g=>g.method==='PUT'&&g.url.includes('/kisanmandi-pod-b/collaborators/Student-B')),'Move invites to the new pod');
assert.ok(github.some(g=>g.method==='DELETE'&&g.url.includes('/hireflow-pod-b/collaborators/')),'Move removes old access');
assert.equal(call('/me/project','GET',{},pb).data.membership.repo,'gu-code-dev/kisanmandi-pod-b');
assert.equal(call('/admin/projects/move','POST',{student_id:'b',project_id:'kisanmandi',pod_id:'b'},faculty).status,400);
assert.equal(call('/admin/projects/move','POST',{student_id:'b',project_id:'kisanmandi',pod_id:'a'},pb).status,403,'Students cannot use faculty move');
props.set('PROJECT_LOCK_AT','2099-12-31T23:59:00+05:30');
props.delete('POD_CAPACITY');props.delete('GITHUB_TOKEN');

// Passwords: hashed only, required once set, attempt limit, faculty reset.
const pwHcl='HCLTFP9991002', pwKnown=studentPasswords.get(pwHcl);
assert.ok(pwKnown);
const acct=sandbox.table_(sandbox.context_(),'accounts').data.b;
assert.ok(acct.password_hash&&acct.password_salt);assert.equal(JSON.stringify(sheets.get('accounts').cells).includes(pwKnown),false,'No plain password in Sheets');
assert.equal(JSON.stringify(sheets.get('settings').cells).includes(pwKnown),false,'No password in save receipts');
assert.equal(JSON.stringify(sheets.get('audit').cells).includes(pwKnown),false);
assert.equal(rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl}).status,401,'Password needed once set');
for(let i=0;i<5;i++)assert.equal(rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl,password:'wrong-pass-'+i}).status,401);
assert.equal(rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl,password:pwKnown}).status,429,'Locked after 5 wrong passwords');
[...cache.keys()].filter(k=>k.startsWith('password-fails:')||k.startsWith('student-login:')).forEach(k=>cache.delete(k));
const good=rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl,password:pwKnown});assert.equal(good.ok,true);assert.equal(good.data.must_set_password,false);
assert.equal(rawCall('/auth/set-password','POST',{password:'Another123',confirm_owner:true},good.data.access_token).status,403,'No silent change without reset');
let roster=rawCall('/admin/students','GET',{},faculty).data.students;
assert.equal(roster.find(r=>r.hcl_id===pwHcl).password_status,'SET');assert.equal(JSON.stringify(roster).includes('password_hash'),false);
assert.equal(rawCall('/admin/students/b/password-reset','POST',{allow:true},good.data.access_token).status,403);
assert.equal(rawCall('/admin/students/b/password-reset','POST',{allow:true},faculty).data.password_status,'RESET_ALLOWED');
const resetLogin=rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl});assert.equal(resetLogin.ok,true);assert.equal(resetLogin.data.must_set_password,true);
const rt=resetLogin.data.access_token;
assert.equal(rawCall('/auth/set-password','POST',{password:'short1',confirm_owner:true},rt).status,400);
assert.equal(rawCall('/auth/set-password','POST',{password:'onlyletters',confirm_owner:true},rt).status,400);
assert.equal(rawCall('/auth/set-password','POST',{password:'Newpass1234'},rt).status,400,'Ownership must be confirmed');
assert.equal(rawCall('/auth/set-password','POST',{password:'x'+pwHcl+'1',confirm_owner:true},rt).status,400,'No HCL ID in password');
assert.equal(rawCall('/auth/set-password','POST',{password:'Newpass1234',confirm_owner:true},rt).ok,true);
assert.equal(rawCall('/me/dashboard','GET',{},rt).ok,true,'Session works after setting the password');
assert.equal(rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl,password:pwKnown}).status,401,'Old password no longer works');
assert.equal(rawCall('/auth/hcl/id-login','POST',{hcl_id:pwHcl,password:'Newpass1234'}).ok,true);
studentPasswords.set(pwHcl,'Newpass1234');
// All internal helper functions must stay private to google.script.run.
// Google's string digest overload can replace Unicode; receipts hash blob bytes.
const originalDigest=sandbox.Utilities.computeDigest;
sandbox.Utilities.computeDigest=(_,value)=>[...createHash('sha256').update(typeof value==='string'?Buffer.from(value.replace(/[^\x00-\x7f]/g,'?')):Buffer.from(value)).digest()];
const unicodeReceipt=sandbox.jsonFile_(folder('unicode-receipt'),'submission.json',{text:'guide’s host port — correct ✓'});
const actualBytes=files.get(unicodeReceipt.file_id).getBlob().value;
assert.equal(unicodeReceipt.sha256,createHash('sha256').update(actualBytes).digest('hex'));
assert.equal(unicodeReceipt.byte_length,actualBytes.length);
sandbox.Utilities.computeDigest=originalDigest;
// Quiz 2: separate publication, grading boundary, receipts and progress isolation.
const quiz2Plan=JSON.parse(readFileSync(new URL('../content/quiz2-docker.json',import.meta.url),'utf8'));
const q2=quiz2Plan.quiz, q2m=quiz2Plan.milestone;
assert.equal(q2.questions.length,20);
assert.equal(new Set(q2.questions.map(q=>q.id)).size,20);
const oldPrompts=new Set(finalPlan.quiz.questions.map(q=>q.prompt.trim().toLowerCase()));
for(const q of q2.questions) {
  assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
  assert.ok(q.source_refs.length&&q.explanation);
  assert.equal(oldPrompts.has(q.prompt.trim().toLowerCase()),false,'No copied Quiz 1 prompts');
  assert.equal(finalPlan.quiz.questions.some(old=>old.id===q.id),false);
  assert.equal(/\bparts?\s*[1-4]\b/i.test([q.topic,q.prompt,q.code,...q.options].join(' ')),false,'No part labels in student questions');
}
assert.deepEqual([0,1,2,3].map(a=>q2.questions.filter(q=>q.answer===a).length),[5,5,5,5]);
sandbox.put_(sandbox.context_(),'milestones',q2m.id,q2m);
const catalog=()=>call('/me/dashboard','GET',{},qaToken).data.practice_quizzes;
assert.ok(catalog().some(q=>q.id===q2.id&&q.question_count===20));
assert.equal(JSON.stringify(catalog()).includes('explanation'),false);
sandbox.put_(sandbox.context_(),'milestones',q2m.id,{...q2m,published:false});
assert.equal(catalog().some(q=>q.id===q2.id),false,'Unpublished quizzes stay outside the selector');
sandbox.put_(sandbox.context_(),'milestones',q2m.id,q2m);
const publicQ2=call('/practice/'+q2.id,'GET',{},qaToken);
assert.equal(publicQ2.data.questions.length,20);
assert.ok(publicQ2.data.questions.every(q=>!('answer' in q)&&!('explanation' in q)&&!('source_refs' in q)));
const beforeQ2=call('/me/journey','GET',{},qaToken).data.items.find(i=>i.milestone.id===quizConfig.id);
const q2Submit=correct=>call('/practice/submit','POST',{quiz_id:q2.id,quiz_version:q2.version,score:999,answers:Object.fromEntries(q2.questions.map((q,i)=>[q.id,i<correct?q.answer:(q.answer+1)%4]))},qaToken);
assert.equal(q2Submit(13).data.passed,false);
const q2Passed=q2Submit(14);assert.equal(q2Passed.data.score,14);assert.equal(q2Passed.data.maximum,20);assert.equal(q2Passed.data.passed,true);assert.equal(q2Passed.data.official,false);
q2Submit(0);
const afterQ2=call('/me/journey','GET',{},qaToken).data;
assert.equal(afterQ2.items.find(i=>i.milestone.id===q2m.id).state,'COMPLETED');
assert.equal(afterQ2.items.find(i=>i.milestone.id===q2m.id).practice.best_score,14);
assert.equal(afterQ2.items.find(i=>i.milestone.id===quizConfig.id).practice.best_score,beforeQ2.practice.best_score,'Quiz 2 cannot rewrite Quiz 1');
const q2Grade=sandbox.records_(sandbox.context_(),'grades').find(g=>g.grade_id===q2Passed.data.attempt_id);
const q2Receipt=JSON.parse(files.get(q2Grade.file_id).getBlob().getDataAsString());
assert.equal(q2Grade.status,'PRACTICE_ONLY');assert.equal(q2Receipt.quiz_snapshot.id,q2.id);assert.equal(q2Receipt.quiz_snapshot.questions.length,20);assert.equal(q2Receipt.result.score,14);
const q2Writes=driveWrites;
assert.equal(call('/practice/submit','POST',{quiz_id:q2.id,quiz_version:'stale',answers:{}},qaToken).status,409);
assert.equal(call('/practice/submit','POST',{quiz_id:q2.id,quiz_version:q2.version,answers:{}},qaToken).status,400);
assert.equal(q2Writes,driveWrites,'Rejected forms create no evidence files');
// Quiz 3: new questions, separate publication, grading boundary and progress isolation.
const quiz3Plan=JSON.parse(readFileSync(new URL('../content/quiz3-docker.json',import.meta.url),'utf8'));
const q3=quiz3Plan.quiz, q3m=quiz3Plan.milestone;
const earlier=[...finalPlan.quiz.questions,...q2.questions], textKey=v=>String(v||'').replace(/\s+/g,' ').trim().toLowerCase();
assert.equal(q3.questions.length,20);
assert.equal(new Set(q3.questions.map(q=>q.id)).size,20);
for(const q of q3.questions) {
  assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
  assert.ok(q.code&&q.explanation&&q.source_refs.length,'Every Quiz 3 question shows a command, file or result');
  assert.equal(earlier.some(old=>old.id===q.id||textKey(old.prompt)===textKey(q.prompt)||textKey(old.code)===textKey(q.code)),false,'No repeated Quiz 1 or Quiz 2 question');
}
assert.deepEqual([0,1,2,3].map(a=>q3.questions.filter(q=>q.answer===a).length),[5,5,5,5]);
assert.equal(JSON.stringify(sandbox.PORTAL_CONTENT_.quizzes.find(q=>q.id===q3.id)),JSON.stringify(q3),'Backend bundle matches the Quiz 3 source');
assert.equal(new Set(sandbox.JOURNEY_SEED_.map(m=>m.sequence)).size,sandbox.JOURNEY_SEED_.length,'Checkpoint sequences stay unique');
sandbox.put_(sandbox.context_(),'milestones',q3m.id,{...q3m,published:false});
assert.equal(catalog().some(q=>q.id===q3.id),false,'Unpublished Quiz 3 stays outside the selector');
sandbox.put_(sandbox.context_(),'milestones',q3m.id,q3m);
assert.ok(catalog().some(q=>q.id===q3.id&&q.question_count===20));
const publicQ3=call('/practice/'+q3.id,'GET',{},qaToken);
assert.ok(publicQ3.data.questions.length===20&&publicQ3.data.questions.every(q=>!('answer' in q)&&!('explanation' in q)&&!('source_refs' in q)));
const q3Submit=correct=>call('/practice/submit','POST',{quiz_id:q3.id,quiz_version:q3.version,answers:Object.fromEntries(q3.questions.map((q,i)=>[q.id,i<correct?q.answer:(q.answer+1)%4]))},qaToken);
assert.equal(q3Submit(13).data.passed,false);
assert.equal(q3Submit(14).data.passed,true);
q3Submit(0);
const afterQ3=call('/me/journey','GET',{},qaToken).data;
assert.equal(afterQ3.items.find(i=>i.milestone.id===q3m.id).state,'COMPLETED');
assert.equal(afterQ3.items.find(i=>i.milestone.id===q3m.id).practice.best_score,14);
assert.equal(afterQ3.items.find(i=>i.milestone.id===q2m.id).practice.best_score,14,'Quiz 3 cannot rewrite Quiz 2');
// Quiz 4: practical checks. Answers are personal, come from the checker image and may be saved task by task.
const labPlans=['quiz4-docker.json','quiz4-reflection.json'].map(n=>JSON.parse(readFileSync(new URL('../content/'+n,import.meta.url),'utf8')));
const checkerSource=readFileSync(new URL('../docs/labs/q4.sh',import.meta.url),'utf8');
assert.equal(checkerSource.includes('\r'),false,'The checker keeps Linux line endings');
for(const plan of labPlans) {
  assert.equal(JSON.stringify(sandbox.PORTAL_CONTENT_.quizzes.find(q=>q.id===plan.quiz.id)),JSON.stringify(plan.quiz),'Backend bundle matches the Quiz 4 source');
  assert.equal(plan.milestone.quiz_id,plan.quiz.id);assert.equal(plan.milestone.practice_pass_percent,plan.quiz.pass_percent);
  assert.equal(new Set(plan.quiz.questions.map(q=>q.id)).size,plan.quiz.questions.length);
  for(const q of plan.quiz.questions) {
    if(q.kind==='CHECK') assert.ok(new RegExp('^[r0-9|]*\\b'+q.check+'\\b[r0-9|]*\\)','m').test(checkerSource)&&q.steps.length,'The checker knows check '+q.check);
    else assert.ok(new Set(q.options).size===4&&q.answer>=0&&q.answer<4);
  }
}
const q4=labPlans[0].quiz,q4r=labPlans[1].quiz,labKey='a'.repeat(64),armKey='b'.repeat(64);
for(const plan of labPlans) sandbox.put_(sandbox.context_(),'milestones',plan.milestone.id,plan.milestone);
assert.equal(call('/practice/'+q4.id,'GET',{},qaToken).status,503,'No answer check runs without the private key');
props.set('LAB_KEYS',labKey+', '+armKey);
const labView=call('/practice/'+q4.id,'GET',{},qaToken).data,labCode=labView.student_code;
assert.match(labView.starter.command,/labs\/q4-files\.zip/,"Quiz 4 offers the app files that tasks 5 to 10 need");
assert.match(labView.starter.note,/task 5/);
assert.match(labCode,/^Q4-[0-9A-F]{6}$/);assert.equal(JSON.stringify(labView).includes('{{CODE}}'),false);
assert.ok(labView.questions.every(q=>q.check&&!('answer' in q)&&!('explanation' in q)));assert.equal(labView.solved.length,0);
const otherStudent=call('/auth/hcl/id-login','POST',{hcl_id:'HCLTFP9991002'}).data.access_token;
assert.notEqual(call('/practice/'+q4.id,'GET',{},otherStudent).data.student_code,labCode,'Each student has a separate code');
const proof=(code,check,key=labKey)=>createHash('sha256').update(code+':'+check+':'+key).digest('hex').slice(0,8);
const labSave=(quiz,answers,token=qaToken)=>call('/practice/submit','POST',{quiz_id:quiz.id,quiz_version:quiz.version,answers},token);
const q4Answers=n=>Object.fromEntries(q4.questions.slice(0,n).map((q,i)=>[q.id,proof(labCode,q.check,i%2?armKey:labKey)]));
assert.equal(labSave(q4,{}).status,400);assert.equal(labSave(q4,[]).status,400);
let labResult=labSave(q4,{'q4-serve':' '+proof(labCode,'1').toUpperCase()+' ','q4-mount':'deadbeef'}).data;
assert.equal(labResult.score,1);assert.equal(labResult.passed,false);assert.equal(JSON.stringify(labResult).includes(proof(labCode,'2')),false,'A wrong answer never reveals the right one');
assert.equal(labSave(q4,{'q4-mount':proof(labCode,'3')}).data.score,1,'An answer for another task does not count, and passed tasks stay passed');
assert.equal(labSave(q4,q4Answers(3),otherStudent).data.score,0,'Another student cannot reuse the answers');
assert.equal(labSave(q4,q4Answers(6)).data.passed,false);
labResult=labSave(q4,{[q4.questions[6].id]:proof(labCode,q4.questions[6].check)}).data;
assert.equal(labResult.score,7);assert.equal(labResult.passed,true);
assert.equal(call('/practice/'+q4.id,'GET',{},qaToken).data.solved.length,7);
const reflect=(checks,choices)=>Object.fromEntries(q4r.questions.filter(q=>q.kind==='CHECK').slice(0,checks).map(q=>[q.id,proof(labCode,q.check)]).concat(q4r.questions.filter(q=>q.kind!=='CHECK').slice(0,choices).map(q=>[q.id,q.answer])));
assert.equal(labSave(q4r,{'r4-stop-why':9}).status,400);
assert.equal(labSave(q4r,reflect(2,4)).data.passed,false,'Choices alone cannot finish the reflection');
assert.equal(labSave(q4r,reflect(3,0)).data.passed,true);
const afterQ4=call('/me/journey','GET',{},qaToken).data;
for(const plan of labPlans) assert.equal(afterQ4.items.find(i=>i.milestone.id===plan.milestone.id).state,'COMPLETED');
assert.equal(JSON.stringify([...sheets.values()].map(s=>s.cells)).includes(labKey),false,'The key never enters the registry');
// Attendance exports preserve saved dates, source flags and unmarked values.
const exportBefore=writes;
sandbox.put_(sandbox.context_(),'attendance','export-holiday',{attendance_id:'export-holiday',student_id:'a',date:'2026-12-13',status:'EXCLUDED',source_status:'Holiday'});
sandbox.put_(sandbox.context_(),'class_sessions','GU:2026-12-14',{session_id:'GU:2026-12-14',campus:'GU',date:'2026-12-14',duration_hours:2});
const attendanceExport=call('/admin/attendance/export/GU','GET',{},faculty);
assert.equal(attendanceExport.ok,true);
assert.deepEqual([...attendanceExport.data.dates].sort(),attendanceExport.data.dates);
const exportStudent=attendanceExport.data.rows.find(r=>r.hcl_id==='HCLTFP9991001');
assert.equal(exportStudent.statuses[attendanceExport.data.dates.indexOf('2026-12-13')],'Holiday');
assert.equal(exportStudent.statuses[attendanceExport.data.dates.indexOf('2026-12-14')],'');
assert.equal(attendanceExport.data.rows.some(r=>r.hcl_id==='HCLTFP9991002'),false,'Campus exports cannot mix students');
assert.equal(call('/admin/attendance/export/GU','GET',{},qaToken).status,403);
assert.equal(writes,exportBefore+2,'Export reads create no data writes');

// Faculty accounts: established PBKDF2 interoperability, private codes, role
// boundaries, one-time activation, versioned sessions and owner recovery.
assert.equal(sandbox.FACULTY_PASSWORD_ROUNDS_,600000);
assert.equal(sandbox.FacultyKdf.derive([...Buffer.from('password')],[...Buffer.from('salt')],3),pbkdf2Sync('password','salt',3,32,'sha256').toString('hex'));
// Fast logical flow tests; production work factor is asserted above.
sandbox.FACULTY_PASSWORD_ROUNDS_=1000;
const staffProfiles=[{name:'Test Owner',email:'owner@example.test',role:'OWNER'},{name:'Test Faculty A',email:'faculty-a@example.test',role:'FACULTY'},{name:'Test Faculty B',email:'faculty-b@example.test',role:'FACULTY'}];
assert.equal(call('/auth/faculty/provision','POST',{profiles:staffProfiles},qaToken).status,403);
assert.equal(call('/auth/faculty/provision','POST',{profiles:[staffProfiles[0],staffProfiles[0],staffProfiles[2]]},faculty).status,400);
const provisioned=call('/auth/faculty/provision','POST',{profiles:staffProfiles},faculty);assert.equal(provisioned.ok,true);
assert.equal(provisioned.data.profiles.length,3);assert.equal(provisioned.data.invitations.length,3);
assert.ok(provisioned.data.invitations.every(i=>/^[A-HJ-NP-Z2-9]{7}$/.test(i.activation_code)),'Faculty access codes contain exactly seven clear letters/numbers');
assert.equal(call('/auth/faculty/provision','POST',{profiles:staffProfiles},faculty).status,409);
const inviteA=provisioned.data.invitations.find(i=>i.email==='faculty-a@example.test'),inviteOwner=provisioned.data.invitations.find(i=>i.email==='owner@example.test');
assert.equal(JSON.stringify([...sheets.values()].map(s=>s.cells)).includes(inviteA.activation_code),false,'Codes never enter registry receipts');
const activate=(invite,password)=>call('/auth/faculty/activate','POST',{email:invite.email,activation_code:invite.activation_code,password,confirm_password:password});
assert.equal(activate(inviteA,'short1').status,400);
const staffA=activate(inviteA,'Faculty-test-1234');assert.equal(staffA.ok,true);assert.equal(staffA.data.faculty_role,'FACULTY');
assert.equal(activate(inviteA,'Another-test-1234').status,401,'Activation codes cannot be reused');
assert.equal(call('/admin/faculty/accounts','GET',{},staffA.data.access_token).status,403);
assert.equal(call('/auth/faculty/reset-code','POST',{faculty_id:provisioned.data.profiles[0].faculty_id},staffA.data.access_token).status,403);
const ownerActivated=activate(inviteOwner,'Owner-test-1234');assert.equal(ownerActivated.ok,true);assert.ok(ownerActivated.data.recovery_code);
assert.equal(call('/auth/admin','POST',{key:'test-faculty-only-key'}).status,401,'Shared key stops after named owner activation');
assert.equal(call('/admin/students','GET',{},faculty).status,401,'Old shared-key sessions stop too');
assert.equal(call('/auth/faculty/login','POST',{email:'OWNER@EXAMPLE.TEST',password:'Owner-test-1234'}).ok,true);
assert.equal(call('/auth/faculty/login','POST',{email:'owner@example.test',password:'wrong-pass'}).status,401);
const ownerProfiles=call('/admin/faculty/accounts','GET',{},ownerActivated.data.access_token);
assert.equal(ownerProfiles.data.profiles.length,3);assert.equal(JSON.stringify(ownerProfiles).includes('password_hash'),false);
const resetA=call('/auth/faculty/reset-code','POST',{faculty_id:staffA.data.faculty_id},ownerActivated.data.access_token);assert.equal(resetA.ok,true);
assert.equal(call('/auth/faculty/login','POST',{email:inviteA.email,password:'Faculty-test-1234'}).ok,true,'Issuing a code does not invalidate the current password');
const staffReset=activate(resetA.data,'Updated-test-1234');assert.equal(staffReset.ok,true);
assert.equal(call('/admin/students','GET',{},staffA.data.access_token).status,401,'Password reset invalidates old named sessions');
assert.equal(call('/auth/faculty/login','POST',{email:inviteA.email,password:'Faculty-test-1234'}).status,401);
assert.equal(call('/auth/faculty/login','POST',{email:inviteA.email,password:'Updated-test-1234'}).ok,true);
const recoverOwner=activate({email:inviteOwner.email,activation_code:ownerActivated.data.recovery_code},'Recovered-test-1234');assert.equal(recoverOwner.ok,true);
assert.notEqual(recoverOwner.data.recovery_code,ownerActivated.data.recovery_code);
assert.equal(call('/admin/students','GET',{},ownerActivated.data.access_token).status,401);
const serializedRegistry=JSON.stringify([...sheets.values()].map(s=>s.cells));
assert.equal(serializedRegistry.includes('Faculty-test-1234'),false);assert.equal(serializedRegistry.includes('Owner-test-1234'),false);assert.equal(JSON.stringify(sheets.get('faculty_profiles').cells).includes('password_hash'),false);
assert.equal(serializedRegistry.includes(resetA.data.activation_code),false);assert.equal(serializedRegistry.includes(ownerActivated.data.recovery_code),false);
assert.equal(call('/me/dashboard','GET',{},qaToken).ok,true,'Faculty migration cannot disable student sessions');
// A one-time code only opens password setup, never the faculty dashboard.
const inviteB=provisioned.data.invitations.find(i=>i.email==='faculty-b@example.test');
const codeLogin=call('/auth/faculty/login','POST',{email:inviteB.email,password:inviteB.activation_code.toLowerCase()});
assert.equal(codeLogin.ok,true);assert.equal(codeLogin.data.must_set_password,true);
assert.equal(call('/admin/students','GET',{},codeLogin.data.access_token).status,403);
assert.equal(call('/admin/attendance/classes','GET',{},codeLogin.data.access_token).status,403);
assert.equal(call('/auth/faculty/login','POST',{email:inviteB.email,password:inviteB.activation_code}).status,401,'Code is consumed at first successful login');
assert.equal(call('/auth/faculty/set-password','POST',{password:'short1',confirm_password:'short1'},codeLogin.data.access_token).status,400);
assert.equal(call('/auth/faculty/set-password','POST',{password:'Faculty-B-1234',confirm_password:'Different1234'},codeLogin.data.access_token).status,400);
const staffB=call('/auth/faculty/set-password','POST',{password:'Faculty-B-1234',confirm_password:'Faculty-B-1234'},codeLogin.data.access_token);
assert.equal(staffB.ok,true);assert.equal(staffB.data.must_set_password,undefined);
assert.equal(call('/admin/students','GET',{},staffB.data.access_token).ok,true);
assert.equal(call('/auth/faculty/set-password','POST',{password:'Other-pass1234',confirm_password:'Other-pass1234'},codeLogin.data.access_token).status,401,'Pending session cannot reset twice');
// Same students/date, different faculty and modules: independent marks and exports.
const teacherA=staffReset.data.access_token,teacherB=staffB.data.access_token,ownerToken=recoverOwner.data.access_token;
const scopeA={campus:'GU',date:'2026-12-22',module_id:'m18'},scopeB={...scopeA,module_id:'m5'};
const namedLoad=(body,token)=>call('/admin/attendance/load','POST',body,token);
const a18=namedLoad(scopeA,teacherA);assert.equal(a18.ok,true);assert.equal(a18.data.exists,false);assert.ok(a18.data.students.every(s=>s.state==='UNMARKED'));
const b5=namedLoad(scopeB,teacherB);assert.equal(b5.ok,true);
const saveNamed=(scope,view,status,token)=>call('/admin/attendance/save','POST',{...scope,duration_hours:1,revision:view.revision,students:view.students.map(s=>({...s,state:status}))},token);
assert.equal(saveNamed(scopeA,a18.data,'PRESENT',teacherA).ok,true);
assert.equal(saveNamed(scopeB,b5.data,'ABSENT',teacherB).ok,true);
assert.ok(namedLoad(scopeA,teacherA).data.students.every(s=>s.state==='PRESENT'));
assert.ok(namedLoad(scopeB,teacherB).data.students.every(s=>s.state==='ABSENT'));
const scopeA19={...scopeA,module_id:'m19'},a19=namedLoad(scopeA19,teacherA).data;
assert.equal(saveNamed(scopeA19,a19,'ABSENT',teacherA).ok,true);
const namedBefore=writes;
assert.equal(namedLoad({...scopeA,faculty_id:staffB.data.faculty_id},teacherA).status,403);
assert.equal(call('/admin/attendance/export/GU/all','GET',{},teacherA).status,403);
assert.equal(namedLoad({...scopeA,module_id:'m99'},teacherA).status,400);
assert.equal(writes,namedBefore,'Rejected faculty/module scope makes no writes');
// Workbook date columns never block a faculty class; earlier classes stay readable and the roster refresh skips and names the bad heading.
const cleanCells=sourceSheets.GU.cells;
sourceSheets.GU.cells=cleanCells.map((r,i)=>[...r,i?'Someday':'24/11/2026 (1.5 Hr.)']);
const unreadable=namedLoad(scopeA19,teacherA);assert.equal(unreadable.ok,true,'A bad workbook heading does not block a faculty class');
sourceSheets.GU.cells=cleanCells.map((r,i)=>[...r,i?'':'Monday']);
assert.equal(saveNamed(scopeA19,unreadable.data,'ABSENT',teacherA).ok,true,'Editing a workbook date column does not force a reload');
const legacyLoad=namedLoad({campus:'GU',date:'2026-12-07',faculty_id:'legacy'},ownerToken);assert.equal(legacyLoad.ok,true,'A bad heading does not hide earlier classes');assert.equal(legacyLoad.data.exists,true);assert.ok(legacyLoad.data.students.every(s=>s.state!=='UNMARKED'));
sourceSheets.GU.cells=cleanCells.map((r,i)=>[...r,i?'Present':'Monday',i?'Absent':'22-12-2026',i?'Present':'23-12-2026']);
const plain=v=>JSON.parse(JSON.stringify(v)),partial=sandbox.syncRoster_(sandbox.context_()),imported=()=>call('/admin/attendance/classes','GET',{},ownerToken).data.classes.filter(c=>c.campus==='GU'&&c.faculty_id==='legacy').map(c=>c.date);
assert.deepEqual(plain(partial.skipped),[{campus:'GU',heading:'Monday',reason:'unreadable'},{campus:'GU',heading:'22-12-2026',reason:'saved'}]);
assert.ok(imported().includes('2026-12-23'),'Readable dates import despite a bad heading');
assert.equal(imported().includes('2026-12-22'),false,'A class already saved by faculty is not imported a second time');
sourceSheets.GU.cells=[...cleanCells.map(r=>[...r]),['New Student','HCLTFP9991003','Present']];
assert.equal(saveNamed(scopeA19,unreadable.data,'ABSENT',teacherA).status,409,'A changed student list still stops the save');
sourceSheets.GU.cells=cleanCells;
const earlierScope={campus:'GU',date:'2026-12-07',faculty_id:'legacy',module_id:''},earlierView=namedLoad(earlierScope,ownerToken).data;
assert.equal(earlierView.faculty_id,null);assert.equal(saveNamed(earlierScope,earlierView,'PRESENT',ownerToken).ok,true,'A named owner can update an earlier class');
assert.equal(call('/admin/attendance/classes','GET',{},ownerToken).data.classes.filter(c=>c.campus==='GU'&&c.date==='2026-12-07').length,1,'Updating an earlier class does not add a second one');
assert.equal(call('/admin/attendance/classes','GET',{},teacherA).data.classes.some(c=>c.faculty_id==='legacy'),false,'Other faculty never receive earlier classes');
const ownClasses=call('/admin/attendance/classes','GET',{},teacherA).data.classes;
assert.equal(ownClasses.length,2);assert.ok(ownClasses.every(c=>c.faculty_id===staffReset.data.faculty_id));
const aExport=call('/admin/attendance/export/GU','GET',{},teacherA).data;
assert.equal(aExport.dates.length,2);assert.ok(aExport.column_labels.some(s=>s.includes('Module 18')));assert.ok(aExport.column_labels.some(s=>s.includes('Module 19')));
assert.deepEqual(Array.from(aExport.rows.find(r=>r.hcl_id==='HCLTFP9991001').statuses),['Present','Absent']);
const bExport=call('/admin/attendance/export/GU','GET',{},teacherB).data;assert.equal(bExport.dates.length,1);assert.ok(bExport.column_labels[0].includes('Module 5'));
const combined=call('/admin/attendance/export/GU/all','GET',{},ownerToken);assert.equal(combined.ok,true);assert.ok(combined.data.column_labels.filter(s=>s.startsWith('22-12-2026')).length===3);
sandbox.syncRoster_(sandbox.context_());
assert.ok(namedLoad(scopeA,teacherA).data.students.every(s=>s.state==='PRESENT'),'Roster refresh preserves each faculty/module class');
const studentNamed=call('/me/dashboard','GET',{},qaToken);assert.equal(studentNamed.ok,true);
// Attendance requests: students ask, faculty verify, and marks change only on approval.
const asStudent=hcl=>call('/auth/hcl/id-login','POST',{hcl_id:hcl}).data.access_token;
const stuA=asStudent('HCLTFP9991001'),stuB=asStudent('HCLTFP9991002');
const REASON='I was in hospital with a fever. My father can confirm it.';
const reqCtx=()=>sandbox.context_(),mine=token=>call('/me/dashboard','GET',{},token).data;
// A workbook absence that no faculty has saved, and an absence in teacher B's class.
for(const d of ['2026-12-01','2026-12-02','2026-12-03'])sandbox.put_(reqCtx(),'attendance','a:'+d,{attendance_id:'a:'+d,student_id:'a',session_id:'GU:'+d,date:d,status:'ABSENT',source_status:'Absent'});
sandbox.put_(reqCtx(),'attendance','a:drop',{attendance_id:'a:drop',student_id:'a',date:'2026-12-04',status:'UNMARKED',source_status:'Drop'});
const hidden=sheets.get('attendance_requests');sheets.delete('attendance_requests');
assert.equal(mine(stuA).attendance_requests.requests.length,0,'The dashboard works before the request Sheet exists');sheets.set('attendance_requests',hidden);
const openA=mine(stuA).attendance_requests.available,idsA=openA.map(a=>a.attendance_id);
assert.ok(idsA.includes('a:2026-12-01'));assert.equal(idsA.includes('a:drop'),false);
assert.ok(openA.every(a=>a.status!=='PRESENT'&&a.status!=='EXCLUDED'),'Only missed classes can be requested');
const ask=(ids,token=stuA,extra={})=>call('/me/attendance/requests','POST',{attendance_ids:ids,reason:REASON,confirm_true:true,...extra},token);
const decide=(id,decision,ids,token=ownerToken,note='Checked with the family.')=>call('/admin/attendance/requests/review','POST',{request_id:id,decision,attendance_ids:ids,note},token);
const reqBefore=writes;
assert.equal(ask([]).status,400);assert.equal(ask(['a:2026-12-01'],stuA,{reason:'fever'}).status,400);assert.equal(ask(['a:2026-12-01'],stuA,{confirm_true:false}).status,400);
assert.equal(ask(['a:drop']).status,400);assert.equal(ask(['a:2026-12-01','a:2026-12-01']).status,400);
assert.equal(ask(['a:2026-12-01'],stuB).status,400,'A student cannot request a class for someone else');
assert.equal(ask(['a:2026-12-01'],ownerToken).status,403);assert.equal(call('/admin/attendance/requests','GET',{},stuA).status,403);
assert.equal(writes,reqBefore,'Rejected requests write nothing');
const asked=ask(['a:2026-12-02','a:2026-12-01']);assert.equal(asked.ok,true);
const req1=asked.data.requests[0];assert.equal(req1.state,'PENDING');assert.deepEqual(req1.classes.map(c=>c.date),['2026-12-01','2026-12-02']);
assert.equal(ask(['a:2026-12-01']).status,400,'One open request per class');
assert.equal(sandbox.table_(reqCtx(),'attendance').data['a:2026-12-01'].status,'ABSENT','Asking changes no marks');
assert.equal(mine(stuB).attendance_requests.requests.length,0,'Reasons stay private to the student and faculty');
assert.equal(decide(req1.request_id,'APPROVE',['a:2026-12-01'],stuA).status,403);
assert.equal(call('/admin/attendance/requests','GET',{},teacherA).data.requests.length,0);assert.equal(decide(req1.request_id,'APPROVE',['a:2026-12-01'],teacherA).status,403,'Other faculty cannot decide earlier classes');
assert.equal(call('/admin/attendance/requests','GET',{},ownerToken).data.requests[0].hcl_id,'HCLTFP9991001');
assert.equal(decide(req1.request_id,'APPROVE',[]).status,400);assert.equal(decide(req1.request_id,'APPROVE',['a:2026-12-03']).status,400,'Only requested classes can be approved');
const pBefore=mine(stuA).attendance;
assert.equal(decide(req1.request_id,'APPROVE',['a:2026-12-01']).ok,true);
let afterReq=mine(stuA);assert.equal(afterReq.attendance.present,pBefore.present+1);assert.equal(afterReq.attendance.eligible,pBefore.eligible);
assert.deepEqual(afterReq.attendance_requests.requests[0].classes.map(c=>c.granted),[true,false]);
assert.equal(decide(req1.request_id,'REJECT',[]).status,409,'A decided request cannot be decided twice');
// The workbook still says Absent for this imported class: the approval must survive both a refresh and opening the class.
sourceSheets.GU.cells=cleanCells.map((r,i)=>[...r,i?'Absent':'01-12-2026']);
sandbox.syncRoster_(reqCtx());assert.equal(sandbox.table_(reqCtx(),'attendance').data['a:2026-12-01'].status,'PRESENT','A roster refresh keeps an approved class');
const openedClass=namedLoad({campus:'GU',date:'2026-12-01',faculty_id:'legacy'},ownerToken).data;
assert.equal(openedClass.students.find(x=>x.hcl_id==='HCLTFP9991001').state,'PRESENT','Class attendance shows the approved mark');
sourceSheets.GU.cells=cleanCells;
assert.equal(call('/admin/attendance/requests/reopen','POST',{request_id:req1.request_id},teacherA).status,403);
assert.equal(call('/admin/attendance/requests/reopen','POST',{request_id:req1.request_id},ownerToken).ok,true);
assert.equal(sandbox.table_(reqCtx(),'attendance').data['a:2026-12-01'].status,'ABSENT','Undo restores the earlier mark');
assert.equal(decide(req1.request_id,'REJECT_WITH_PENALTY',[],ownerToken,'').status,400,'A rejection needs a note');
assert.equal(decide(req1.request_id,'REJECT_WITH_PENALTY',[]).ok,true);
afterReq=mine(stuA);assert.equal(afterReq.attendance.present,pBefore.present,'A penalty never rewrites marks');assert.equal(afterReq.attendance.penalty,2);
assert.equal(afterReq.attendance.counted,Math.max(0,pBefore.present-2));assert.ok(afterReq.attendance.percentage<pBefore.percentage);
assert.equal(call('/admin/attendance/export/GU/all','GET',{},ownerToken).data.rows.find(r=>r.hcl_id==='HCLTFP9991001').penalty,2);
assert.equal(call('/admin/students','GET',{},ownerToken).data.students.find(x=>x.hcl_id==='HCLTFP9991001').attendance.penalty,2);
assert.equal(ask(['a:2026-12-01']).status,400,'A rejected class cannot be requested again');
assert.equal(call('/admin/attendance/requests/reopen','POST',{request_id:req1.request_id},ownerToken).ok,true);assert.equal(mine(stuA).attendance.penalty,0,'Undo removes the penalty');
// Teacher B decides a request about teacher B's own class; a mixed request stays with the owner.
const bClass=mine(stuA).attendance_requests.available.find(a=>a.module_id==='m5').attendance_id;
const reqB=ask([bClass]).data.requests.find(r=>r.classes[0].attendance_id===bClass);
assert.equal(decide(reqB.request_id,'APPROVE',[bClass],teacherA).status,403);assert.equal(decide(reqB.request_id,'APPROVE',[bClass],teacherB).ok,true);
assert.equal(call('/me/attendance/requests/withdraw','POST',{request_id:req1.request_id},stuB).status,404);
assert.equal(call('/me/attendance/requests/withdraw','POST',{request_id:reqB.request_id},stuA).status,409);
assert.equal(call('/me/attendance/requests/withdraw','POST',{request_id:req1.request_id},stuA).ok,true);
assert.ok(mine(stuA).attendance_requests.available.some(a=>a.attendance_id==='a:2026-12-01'),'A withdrawn class can be requested again');
const resetB=call('/auth/faculty/reset-code','POST',{faculty_id:staffB.data.faculty_id},ownerToken);
const pendingB=call('/auth/faculty/login','POST',{email:inviteB.email,password:resetB.data.activation_code});assert.equal(pendingB.data.must_set_password,true);
const newerB=call('/auth/faculty/reset-code','POST',{faculty_id:staffB.data.faculty_id},ownerToken);
assert.equal(call('/auth/faculty/set-password','POST',{password:'No-longer-valid1234',confirm_password:'No-longer-valid1234'},pendingB.data.access_token).status,401,'A newer reset code invalidates an earlier pending session');
assert.equal(JSON.stringify([...sheets.values()].map(s=>s.cells)).includes(newerB.data.activation_code),false);
const functions=[...['Portal.js','Activities.js','Journey.js','Attendance.js','AttendanceRequests.js','Projects.js','Passwords.js','FacultyAccounts.js'].map(n=>readFileSync(new URL('../scripts/google/'+n,import.meta.url),'utf8')).join('\n').matchAll(/^function (\w+)\(/gm)].map(m=>m[1]);
assert.deepEqual(functions.filter(n=>!n.endsWith('_')).sort(),['doGet','portalApi']);
console.log('Apps Script contracts passed: identity, isolation, private helpers, Drive evidence, Sheets scores, submission ownership, logout and mode revocation.');
