import fs from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
const require=createRequire(import.meta.url);
const base='https://vipulshahi-ai.github.io/hcl-training-portal/';
for(const [module,args] of [['typescript/bin/tsc',['-b']],['vite/bin/vite.js',['build']]]) {
  const command=module.startsWith('vite') ? fileURLToPath(new URL('../node_modules/vite/bin/vite.js',import.meta.url)) : require.resolve(module);
  const result=spawnSync(process.execPath,[command,...args],{stdio:'inherit',env:{...process.env,GITHUB_PAGES_BASE:base}});
  if(result.status!==0)process.exit(result.status||1);
}
const html=await fs.readFile('dist/index.html','utf8');
await fs.writeFile('scripts/google/Portal.html',html.replace('<head>','<head><base target="_top">'));
await fs.mkdir('docs/assets',{recursive:true});
await fs.cp('dist/assets','docs/assets',{recursive:true});
await fs.writeFile('docs/.nojekyll','');
const packageInfo=JSON.parse(await fs.readFile('package.json','utf8'));
let config={web_app_url:null};
try {config=JSON.parse(await fs.readFile('docs/portal-config.json','utf8'));}catch{}
config.release=packageInfo.version;
await fs.writeFile('docs/portal-config.json',JSON.stringify(config,null,2)+'\n');
await fs.writeFile('docs/release.json',JSON.stringify({application_version:packageInfo.version,backend:'google-apps-script',registry_schema:1,journey_seed:'2026-12-14.2',deployment_ledger:'RELEASE_LEDGER.md'},null,2)+'\n');
await build({entryPoints:['scripts/faculty_crypto_entry.mjs'],outfile:'scripts/google/FacultyCrypto.js',bundle:true,format:'iife',globalName:'FacultyKdf',platform:'neutral',target:'es2020',minify:true,legalComments:'eof'});
const combined='var PORTAL_RELEASE_ = '+JSON.stringify(packageInfo.version)+';\n'+(await fs.readFile('scripts/google/FacultyCrypto.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Content.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Portal.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Activities.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Journey.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Attendance.js','utf8'))+'\n'+(await fs.readFile('scripts/google/AttendanceRequests.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Projects.js','utf8'))+'\n'+(await fs.readFile('scripts/google/Passwords.js','utf8'))+'\n'+(await fs.readFile('scripts/google/FacultyAccounts.js','utf8'));
await fs.writeFile('scripts/google/Code.gs',combined);
// A local, read-only editor staging page supports pasting the exact reviewed
// bundle into Apps Script without copying credentials or private roster rows.
const escaped=combined.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
await fs.writeFile('scripts/google/editor-source.html','<!doctype html><meta charset="utf-8"><title>Portal backend source</title><h1>Reviewed Apps Script source</h1><details><summary>Review backend source</summary><textarea aria-label="Portal backend source" style="width:95vw;height:80vh">'+escaped+'</textarea></details>');
await fs.writeFile('scripts/google/editor-html.html','<!doctype html><meta charset="utf-8"><title>Portal HTML source</title><textarea aria-label="Portal HTML source" style="width:95vw;height:80vh">'+html.replace('<head>','<head><base target="_top">').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</textarea>');
console.log('Prepared GitHub Pages assets, Apps Script HTML and reviewed backend source.');
