import { useEffect, useState, type FormEvent } from 'react';
import { post } from './api';
import { draftKey, readDraft, writeDraft, type DraftAnswers } from './quizDraft';
import type { PracticeResult, Question } from './types';
import './lab-quiz.css';

export type LabQuizData = {
  id: string; version: string; title: string; lab: true; student_code: string; setup: string[]; starter?: { url: string; command: string; note: string } | null; solved: string[]; questions: Question[];
};
const CHECKER = 'https://vipulshahi-ai.github.io/hcl-training-portal/labs/q4.sh';
export const checkCommand = (code: string, check: string) =>
  `docker run --rm -v /var/run/docker.sock:/var/run/docker.sock docker:28.5.2-cli sh -c 'wget -qO- ${CHECKER} | sh -s ${code} ${check}'`;

function CopyCommand({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    // The portal runs in a frame where the clipboard API can be blocked.
    const box = document.createElement('textarea');
    box.value = text; box.style.position = 'fixed'; box.style.opacity = '0';
    document.body.append(box); box.select();
    const done = document.execCommand('copy');
    box.remove(); setCopied(done);
    if (done) window.setTimeout(() => setCopied(false), 2500);
  }
  return <div className="lab-command">
    <pre className="practice-code"><code>{text}</code></pre>
    <button type="button" className="button small outline" onClick={copy}>{copied ? 'Copied' : 'Copy command'}</button>
  </div>;
}

export function LabQuiz({ quiz, passPercent, onSaved }: { quiz: LabQuizData; passPercent: number; onSaved: () => Promise<void> }) {
  const [solved, setSolved] = useState(quiz.solved),
    draft = draftKey(quiz.id, quiz.version, quiz.student_code),
    [answers, setAnswers] = useState<DraftAnswers>(() => readDraft(draft)),
    [savedFrom, setSavedFrom] = useState(''),
    [result, setResult] = useState<PracticeResult | null>(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const total = quiz.questions.length, target = Math.ceil(total * passPercent / 100);
  const given = Object.fromEntries(Object.entries(answers).filter(([id, value]) => !solved.includes(id) && String(value).trim() !== ''));
  useEffect(() => { writeDraft(draft, given); }, [draft, JSON.stringify(given)]);
  const set = (id: string, value: string | number) => setAnswers(current => ({ ...current, [id]: value }));
  async function save(event: FormEvent) {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    setSavedFrom(button?.value || '');
    if (!Object.keys(given).length) { setError('Type or choose at least one new answer, then save.'); return; }
    setBusy(true); setError('');
    try {
      const saved = await post<PracticeResult>('/practice/submit', { answers: given, quiz_id: quiz.id, quiz_version: quiz.version });
      setResult(saved);
      setSolved(saved.checks.filter(c => c.correct).map(c => c.question_id));
      await onSaved().catch(() => undefined);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  const progress = <p role="status"><strong>{solved.length} of {total} passed.</strong> {solved.length >= target ? 'You have finished this step.' : `Pass ${target} to finish this step.`}</p>;
  return <form className="practice-form lab-quiz" onSubmit={save}>
    <section className="panel lab-start">
      <h3>Before you start</h3>
      <ol>{quiz.setup.map(line => <li key={line}>{line}</li>)}</ol>
      {quiz.starter && <div className="lab-starter">
        <h4>Get the app files</h4>
        <CopyCommand text={quiz.starter.command} />
        <p>Or <a href={quiz.starter.url} target="_blank" rel="noreferrer">download the ZIP</a> and extract it into Q4.</p>
        <p>{quiz.starter.note}</p>
      </div>}
      <p>Your personal code is <strong className="lab-code">{quiz.student_code}</strong>. Use it wherever a task shows it. Another student's code or answers will not work for you.</p>
      <p>Run each check command in PowerShell. The first run downloads a small Docker image. The check reads your Docker containers and images, and never changes the ones you made.</p>
      <p>Save after each task, and the portal keeps the tasks you passed.</p>
      <p>A sign-in lasts 30 minutes. If you are asked to sign in again, sign in and open this quiz. The answers you typed on this computer will still be here. Then save.</p>
      {progress}
    </section>
    {quiz.questions.map((q, i) => {
      const done = solved.includes(q.id), check = result?.checks.find(c => c.question_id === q.id);
      return <section className={`panel question-card lab-task ${done ? 'lab-done' : ''}`} key={q.id}>
        <div className="question-meta"><span>{quiz.id === 'docker-quiz-4' ? 'TASK' : 'PART'} {i + 1} OF {total}</span><span className="lab-topic">{q.topic}</span></div>
        <h3>{q.prompt}</h3>
        {!!q.steps?.length && <ol>{q.steps.map(step => <li key={step}>{step}</li>)}</ol>}
        {q.code && <pre className="practice-code"><code>{q.code}</code></pre>}
        {q.help && <p className="lab-help">Need help? See {q.help}.</p>}
        {q.check && !done && <>
          <h4>Check your work</h4>
          <CopyCommand text={checkCommand(quiz.student_code, q.check)} />
          <label className="lab-answer">Answer shown after PASSED
            <input name={q.id} value={String(answers[q.id] ?? '')} maxLength={64} autoComplete="off" spellCheck={false} placeholder="8 characters" onChange={e => set(q.id, e.target.value)} />
          </label>
        </>}
        {!q.check && !done && <div className="answer-options">{q.options.map((option, index) =>
          <label key={option} className={`answer-option ${answers[q.id] === index ? 'chosen' : ''}`}>
            <input type="radio" name={q.id} checked={answers[q.id] === index} onChange={() => set(q.id, index)} /><span>{option}</span>
          </label>)}</div>}
        {!done && <div className="lab-task-save">
          <button className="button small primary" name="save-from" value={q.id} disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
          {error && savedFrom === q.id && <p role="alert" className="lab-retry">{error}</p>}
        </div>}
        {done && <p className="lab-passed"><strong>Passed.</strong> {check?.explanation}</p>}
        {!done && check?.answered && <p className="lab-retry"><strong>Not passed yet.</strong> {check.explanation}{q.check && <> The command must contain your own code, <strong className="lab-code">{quiz.student_code}</strong>. An answer from another student's command does not count.</>}</p>}
      </section>;
    })}
    <div className="panel lab-save">
      {progress}
      {error && !savedFrom && <p role="alert" className="lab-retry">{error}</p>}
      <button className="button primary" disabled={busy}>{busy ? 'Checking…' : 'Save my answers'}</button>
    </div>
  </form>;
}
