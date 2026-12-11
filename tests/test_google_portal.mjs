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
function folder(id) {return {getFoldersByName:()=>({hasNext:()=>false}),createFolder:name=>folder(id+'/'+name),createFile:blob=>{
  driveWrites++;const key=randomUUID(), file={getId:()=>key,getMimeType:()=>blob.mime,getBlob:()=>blob};files.set(key,file);return file;
}};}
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
const registry=book, sourceBook={getSheetByName:campus=>({getSheetId:()=>campus==='GU'?1:2,getDataRange:()=>({getDisplayValues:()=>[['Name','ID','07-12-2026'],[campus==='GU'?'Test Student A':'Test Student B',campus==='GU'?'HCLTFP9991001':'HCLTFP9991002','Present']]})})};
sandbox.SpreadsheetApp.openById=id=>id==='test-registry'?registry:sourceBook;
const getFile=sandbox.DriveApp.getFileById;
sandbox.DriveApp.getFileById=id=>id==='1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs'?{getLastUpdated:()=>new Date()}:getFile(id);
const attendanceCount=sheets.get('attendance').cells.length;
sandbox.syncRoster_(sandbox.context_());sandbox.syncRoster_(sandbox.context_());
assert.equal(sheets.get('attendance').cells.length,attendanceCount);
assert.equal(sheets.get('submissions').cells.length,2);assert.equal(sheets.get('grades').cells.length,2);
// All internal helper functions must stay private to google.script.run.
const functions=[...readFileSync(new URL('../scripts/google/Portal.js',import.meta.url),'utf8').matchAll(/^function (\w+)\(/gm)].map(m=>m[1]);
assert.deepEqual(functions.filter(n=>!n.endsWith('_')).sort(),['doGet','portalApi']);
console.log('Apps Script contracts passed: identity, isolation, private helpers, Drive evidence, Sheets scores, submission ownership, logout and mode revocation.');
