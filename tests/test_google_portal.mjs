import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';

// Contract tests exercise the deployable Apps Script entry point with in-memory
// Google service fakes. Production persistence is verified separately in Google.
const props = new Map([['DATA_SPREADSHEET_ID','test-registry'],['HCL_ID_ONLY','true']]);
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
const sandbox={console,PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k)})},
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
vm.runInContext(readFileSync(new URL('../scripts/google/Journey.js',import.meta.url),'utf8'),sandbox);
vm.runInContext(readFileSync(new URL('../scripts/google/Attendance.js',import.meta.url),'utf8'),sandbox);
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
const call=(path,method='GET',body={},token='')=>JSON.parse(JSON.stringify(sandbox.portalApi({path,method,body,token})));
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
assert.equal(journey.items.length,12);assert.equal(journey.assigned,4);
assert.equal(journey.items.reduce((n,i)=>n+i.milestone.maximum,0),100);
assert.equal(journey.items[0].milestone.maximum,7);
for(const item of journey.items) sandbox.put_(sandbox.context_(),'milestones',item.milestone.id,{...item.milestone,published:false});
sandbox.setupJourney_(sandbox.context_());
assert.equal(sandbox.records_(sandbox.context_(),'milestones').filter(m=>m.published).length,0,'Setup preserves faculty changes in populated registries');
journey=call('/me/journey','GET',{},journeyToken).data;
assert.equal(call('/admin/learning/cohort','GET',{},journeyToken).status,403);
assert.equal(call('/me/journey/start','POST',{milestone_id:'m18-docker'},journeyToken).status,400);
const milestone={...journey.items[0].milestone,published:true};
assert.equal(call('/admin/learning/milestones','POST',milestone,faculty).ok,true);
assert.equal(call('/me/journey/start','POST',{milestone_id:milestone.id},journeyToken).ok,true);
call('/me/journey/start','POST',{milestone_id:milestone.id},journeyToken);
assert.equal(sheets.get('journey_state').cells.length,2,'Start is idempotent');
assert.equal(call('/me/journey','GET',{},journeyToken).data.items[0].state,'IN_PROGRESS');
let tick=0; sandbox.now_=()=>new Date(Date.now()+ ++tick).toISOString();
const body={milestone_id:milestone.id,explanation:'I built and checked the container using the documented commands.',learned:'I learned how a container port maps to the host and verified the response.',challenge:'I corrected a mismatched port mapping.',next_step:'I will add a failing-path test and explain the result.',file:{name:'proof.txt',content:Buffer.from('synthetic proof').toString('base64')}};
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
for(const duration of [1,2,3]){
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
// All internal helper functions must stay private to google.script.run.
const functions=[...['Portal.js','Journey.js','Attendance.js'].map(n=>readFileSync(new URL('../scripts/google/'+n,import.meta.url),'utf8')).join('\n').matchAll(/^function (\w+)\(/gm)].map(m=>m[1]);
assert.deepEqual(functions.filter(n=>!n.endsWith('_')).sort(),['doGet','portalApi']);
console.log('Apps Script contracts passed: identity, isolation, private helpers, Drive evidence, Sheets scores, submission ownership, logout and mode revocation.');
