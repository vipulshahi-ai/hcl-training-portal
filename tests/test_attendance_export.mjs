import {build} from 'esbuild';
import {mkdirSync,writeFileSync,unlinkSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

const dir=resolve('.private/attendance-export-test');mkdirSync(dir,{recursive:true});
const modulePath=resolve(dir,'export.mjs'),xlsxPath=resolve(dir,'attendance.xlsx');
const compiled=await build({entryPoints:['src/attendanceExport.ts'],bundle:true,platform:'node',format:'esm',packages:'external',write:false});
writeFileSync(modulePath,compiled.outputFiles[0].text);
try {
  const {attendanceWorkbook}=await import(pathToFileURL(modulePath).href);
  const file=await attendanceWorkbook({campus:'GU',dates:['2026-12-07','2026-12-21'],rows:[
    {name:'Example Student',hcl_id:'HCLTFP0012345',statuses:['Present','Absent']},
    {name:'=SUM(1,2)',hcl_id:'HCLTFP0012346',statuses:['','Holiday']},
  ]});
  writeFileSync(xlsxPath,Buffer.from(await file.arrayBuffer()));
  const checked=spawnSync('python',['-c',`import sys,zipfile,xml.etree.ElementTree as E
z=zipfile.ZipFile(sys.argv[1]); n={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
strings=[]
if 'xl/sharedStrings.xml' in z.namelist():
 shared=E.fromstring(z.read('xl/sharedStrings.xml')); strings=[''.join(e.itertext()) for e in shared.findall('s:si',n)]
sheet=E.fromstring(z.read('xl/worksheets/sheet1.xml')); cells={c.attrib['r']:c for c in sheet.findall('.//s:c',n)}
def value(k):
 c=cells.get(k)
 if c is None:return ''
 if c.attrib.get('t')=='inlineStr':return ''.join(c.find('s:is',n).itertext())
 v=c.find('s:v',n)
 return strings[int(v.text)] if c.attrib.get('t')=='s' else (v.text if v is not None else '')
assert [value(k) for k in ['A1','B1','C1','D1']]==['Name','HCL ID','07-12-2026','21-12-2026']
assert value('B2')=='HCLTFP0012345' and value('C2')=='Present' and value('D2')=='Absent'
assert value('A3')=='=SUM(1,2)' and value('C3')=='' and value('D3')=='Holiday'
assert not sheet.findall('.//s:f',n), 'Roster text must never become an Excel formula'
pane=sheet.find('.//s:pane',n); assert pane.attrib['xSplit']=='2' and pane.attrib['ySplit']=='1'
book=E.fromstring(z.read('xl/workbook.xml')); assert book.find('s:sheets/s:sheet',n).attrib['name']=='GU Attendance'
print('Attendance XLSX: correct axes, literal IDs/names, status cells, blanks and frozen headings.')`,xlsxPath],{encoding:'utf8'});
  assert.equal(checked.status,0,checked.stderr);console.log(checked.stdout.trim());
  const scoped=await attendanceWorkbook({campus:'GU',dates:['2026-12-21','2026-12-21'],column_labels:['21-12-2026 | Module 18 | Faculty A','21-12-2026 | Module 5 | Faculty B'],rows:[{name:'Example Student',hcl_id:'HCLTFP0012345',statuses:['Present','Absent']}]});
  writeFileSync(xlsxPath,Buffer.from(await scoped.arrayBuffer()));
  const scopedCheck=spawnSync('python',['-c',`import sys,zipfile
z=zipfile.ZipFile(sys.argv[1]);text=''.join(z.read(n).decode('utf-8') for n in z.namelist() if n in ['xl/sharedStrings.xml','xl/worksheets/sheet1.xml'])
assert '21-12-2026 | Module 18 | Faculty A' in text and '21-12-2026 | Module 5 | Faculty B' in text
print('Same-day classes retain separate faculty/module headings in Excel.')`,xlsxPath],{encoding:'utf8'});
  assert.equal(scopedCheck.status,0,scopedCheck.stderr);console.log(scopedCheck.stdout.trim());
} finally {for(const path of [modulePath,xlsxPath])try{unlinkSync(path);}catch{}}
