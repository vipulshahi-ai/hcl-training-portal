import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const exports={};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/assessmentForm.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,{exports});
const fields={maximum:{value:'7'},pass_score:{value:'4.5'}};
const form={elements:{namedItem:k=>fields[k]},dataset:{}};
exports.changeAssessmentType(form,'QUIZ');
assert.equal(fields.maximum.value,'0');assert.equal(fields.maximum.readOnly,true);
exports.changeAssessmentType(form,'QUIZ');
exports.changeAssessmentType(form,'ASSIGNMENT');
assert.equal(fields.maximum.value,'7');assert.equal(fields.pass_score.value,'4.5');
assert.equal(fields.maximum.readOnly,false);
fields.maximum.value='0';form.dataset={};
exports.changeAssessmentType(form,'REFLECTION');
assert.equal(fields.maximum.value,'10');assert.equal(fields.pass_score.value,'6');
console.log('Assessment type transitions preserve valid graded scales through practice mode.');

// A sign-in can end while a practical is still running. Typed answers must survive it.
{
  const { readFileSync } = await import('node:fs');
  const vm = await import('node:vm');
  const { default: ts } = await import('typescript');
  const { default: check } = await import('node:assert/strict');
  const code = ts.transpileModule(readFileSync('src/quizDraft.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const store = new Map(), localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) };
  const load = window => { const exports = {}; vm.runInNewContext(code, { exports, window }); return exports; };
  const plain = value => JSON.parse(JSON.stringify(value));
  const first = load({ localStorage }), mine = first.draftKey('docker-quiz-4', '1', 'Q4-AAAAAA'), other = first.draftKey('docker-quiz-4', '1', 'Q4-BBBBBB');
  first.writeDraft(mine, { 'q4-api-code': '0123abcd', part: 2 });
  check.deepEqual(plain(load({ localStorage }).readDraft(mine)), { 'q4-api-code': '0123abcd', part: 2 }, 'A reload keeps the draft');
  check.deepEqual(plain(first.readDraft(other)), {}, 'A draft belongs to one student code');
  first.writeDraft(mine, {});
  check.equal(store.size, 0, 'Passed answers leave no draft behind');
  store.set(mine, 'not json');
  check.deepEqual(plain(load({ localStorage }).readDraft(mine)), {});
  const blocked = load({ get localStorage() { throw new Error('blocked'); } });
  blocked.writeDraft(mine, { a: 'x' });
  check.deepEqual(plain(blocked.readDraft(mine)), { a: 'x' }, 'Blocked storage still keeps the draft until the page closes');
  console.log('Quiz drafts survive a new sign-in, stay with one student and clear when passed.');
}
