import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { Workbook, SpreadsheetFile } from '@oai/artifact-tool';

const root=process.cwd(), output=path.join(root,'.private','registry-build');
const scope={};vm.createContext(scope);
vm.runInContext(await fs.readFile(path.join(root,'scripts/google/Portal.js'),'utf8'),scope);
vm.runInContext(await fs.readFile(path.join(root,'scripts/google/Content.js'),'utf8'),scope);
const state=JSON.parse(await fs.readFile(path.join(root,'.private/state.json'),'utf8'));
const tables=Object.fromEntries(Object.keys(scope.PORTAL_SCHEMA_).map(n=>[n,{}]));
tables.students=state.students;tables.attendance=state.attendance;
for(const student of Object.values(tables.students)) tables.accounts[student.student_id]={student_id:student.student_id,state:'ID_ONLY',identity_verified:false};
for(const name of ['modules','practicals','resources']) for(const r of scope.PORTAL_CONTENT_[name]) tables[name][r.id]=r;
const lessons=[['m18-foundations','m18','Web foundations and Docker setup'],['m18-containers','m18','First Docker container'],['m18-images-api','m18','Custom images and C# API'],['m18-cicd','m18','CI/CD and Kubernetes'],['m21-ai','m21','AI-augmented development']];
lessons.forEach(([id,module_id,title],i)=>tables.lessons[id]={id,module_id,title,session_order:i+1});
tables.settings.roster={key:'roster',value:state.metadata.roster_imported_at,roster_imported_at:state.metadata.roster_imported_at,source_modified_at:state.metadata.source_modified_at,imported_students:Object.keys(tables.students).length,source_mode:'IMPORTED_SNAPSHOT'};
tables.settings.source={key:'attendance_source',value:state.metadata.roster_source};
assert.equal(Object.keys(tables.students).length,52);assert.equal(Object.keys(tables.attendance).length,156);
assert.equal(new Set(Object.values(tables.students).map(r=>r.hcl_id)).size,52);
const workbook=Workbook.create();
for(const [name,fields] of Object.entries(scope.PORTAL_SCHEMA_)) {
  const sheet=workbook.worksheets.add(name),headers=['record_id',...fields,'record_json'];
  const matrix=[headers,...Object.entries(tables[name]).map(([id,r])=>[id,...fields.map(k=>r[k]??null),JSON.stringify(r)])];
  const range=sheet.getRangeByIndexes(0,0,matrix.length,headers.length);range.values=matrix;
  range.format.font={name:'Open Sans',size:10,color:'#223039'};range.format.verticalAlignment='center';range.format.rowHeight=18;
  sheet.getRangeByIndexes(0,0,1,headers.length).format={fill:'#B0322C',font:{name:'Open Sans',size:10,bold:true,color:'#FFFFFF'},rowHeight:32,wrapText:true};
  sheet.getRangeByIndexes(0,0,Math.max(2,matrix.length),headers.length).format.columnWidth=23;
  sheet.getRangeByIndexes(0,0,Math.max(2,matrix.length),1).format.columnWidth=34;
  sheet.getRangeByIndexes(0,headers.length-1,Math.max(2,matrix.length),1).format.columnWidth=45;
  if(name==='students')sheet.getRange('D1:D53').format.columnWidth=30;
  if(name==='resources')sheet.getRange('F1:F20').format.columnWidth=60;
  sheet.freezePanes.freezeRows(1);sheet.freezePanes.freezeColumns(2);sheet.showGridLines=false;
  // These are service database ranges. No presentation titles, merged cells,
  // extra subtotal rows or native table objects may alter the row-1 schema.
}
workbook.recalculate();
await fs.mkdir(output,{recursive:true});
const errors=await workbook.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?',options:{useRegex:true,maxResults:10},maxChars:1000});
console.log(errors.ndjson);
for(const name of Object.keys(tables)) {
  const preview=await workbook.render({sheetName:name,range:'A1:F5',scale:1,format:'png'});
  await fs.writeFile(path.join(output,name+'.png'),new Uint8Array(await preview.arrayBuffer()));
}
const file=await SpreadsheetFile.exportXlsx(workbook);await file.save(path.join(output,'HCL Portal Private Registry.xlsx'));
await fs.writeFile(path.join(output,'counts.json'),JSON.stringify(Object.fromEntries(Object.entries(tables).map(([k,v])=>[k,Object.keys(v).length])),null,2));
console.log(JSON.stringify({file:path.join(output,'HCL Portal Private Registry.xlsx'),counts:Object.fromEntries(Object.entries(tables).map(([k,v])=>[k,Object.keys(v).length]))}));
