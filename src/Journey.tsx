import { useEffect, useState, type FormEvent } from 'react';
import { api, post } from './api';
import { changeAssessmentType } from './assessmentForm';
import type { Resource, Student } from './types';
import './journey.css';

type Module = { id: string; number: string; title: string };
type Milestone = {
  id: string;
  module_id: string;
  sequence: number;
  title: string;
  kind: string;
  maximum: number;
  pass_score: number;
  instructions: string;
  rubric: string;
  published: boolean;
  due_date: string;
  quiz_id?: string;
  quiz_version?: string;
  practice_pass_percent?: number;
  resource_ids?: string[];
  submission_requirements?: { require_artifact: boolean; require_command_log: boolean; checklist: {id:string;label:string}[] };
};
type Entry = {
  entry_id: string;
  submitted_at: string;
  explanation: string;
  learned: string;
  challenge: string;
  next_step: string;
  repository_url: string;
  attachment_name: string | null;
  late?: boolean;
  assessment_snapshot?: Milestone;
  command_log?: string;
  auto_check?: {passed:boolean;checked_at:string;message:string;faculty_review_required:boolean;confirmed_items:{id:string;label:string}[]};
};
type Review = {
  review_id: string;
  state: string;
  score: number;
  maximum: number;
  feedback: string;
  reviewed_at: string;
};
type Item = {
  milestone: Milestone;
  state: string;
  latest: Entry | null;
  review: Review | null;
  attempts: number;
  practice?: { score: number; maximum: number; submitted_at: string; best_score?:number; best_maximum?:number; pass_percent?:number; passed?:boolean } | null;
};
type Journey = {
  items: Item[];
  completed: number;
  assigned: number;
  score: number;
  assessed_maximum: number;
  assigned_maximum: number;
};
type ManagedResource = Resource & {
  session_order: number;
  file_id: string;
  version: string;
  published: boolean;
};
type Config = {
  modules: Module[];
  milestones: Milestone[];
  resources: ManagedResource[];
  reports: { report_id: string; generated_at: string; folder_id: string }[];
  reports_url: string;
  materials_url: string;
  source_url: string;
  save_receipts?: { key: string; state: string; path: string; started_at: string }[];
  quizzes: { id: string; version: string; title: string }[];
};
type Cohort = {
  students: { student: Student; journey: Journey }[];
  practice: {
    grade_id: string;
    student_id: string;
    title: string;
    score: number;
    maximum: number;
    submitted_at: string;
  }[];
};
const stateLabel: Record<string, string> = {
  PLANNED: 'Planned',
  NOT_STARTED: 'Not started',
  IN_PROGRESS: 'In progress',
  SUBMITTED: 'Awaiting review',
  CHANGES_REQUESTED: 'Improvements requested',
  COMPLETED: 'Completed',
};
const date = (value: string) =>
  new Date(value.length === 10 ? value + 'T12:00:00+05:30' : value).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
const formValues = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries());
const status = (item: Item) => (
  <span className={`journey-status state-${item.state.toLowerCase()}`}>
    {stateLabel[item.state]}
  </span>
);
const external = (url: string, title: string) => (
  <a href={url} target="_blank" rel="noreferrer">
    {title}
  </a>
);
async function attachment(entry: Entry) {
  const blob = await api<Blob>(`/journey/entries/${entry.entry_id}/attachment`),
    url = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = url;
  a.download = entry.attachment_name || 'evidence';
  a.target = '_self';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}
function Evidence({ item }: { item: Item }) {
  const e = item.latest;
  return (
    <>
      {e && (
        <div className="journey-evidence">
          <p>
            <strong>Latest submission:</strong> {date(e.submitted_at)} · {item.attempts} version(s)
            {e.late && <strong> · Late</strong>}
          </p>
          <p>{e.explanation}</p>
          {e.auto_check && <div role="status" className="journey-note"><strong>Automatic completeness check passed</strong><p>{e.auto_check.message}</p><small>{date(e.auto_check.checked_at)}</small></div>}
          {e.command_log && <details><summary>Commands and observed output</summary><pre className="journey-command-log">{e.command_log}</pre></details>}
          <dl>
            <dt>What I learned</dt>
            <dd>{e.learned}</dd>
            <dt>Challenge</dt>
            <dd>{e.challenge}</dd>
            <dt>Next step</dt>
            <dd>{e.next_step}</dd>
          </dl>
          {e.assessment_snapshot && (
            <details>
              <summary>Instructions and rubric when submitted</summary>
              <p>{e.assessment_snapshot.instructions}</p>
              <p>Rubric: {e.assessment_snapshot.rubric}</p>
              <p>Maximum {e.assessment_snapshot.maximum} · Completion threshold {e.assessment_snapshot.pass_score}</p>
            </details>
          )}
          {e.repository_url && external(e.repository_url, 'Open repository / commit')}{' '}
          {e.attachment_name && (
            <button
              className="button small outline"
              onClick={() => attachment(e).catch((err) => alert(err.message))}
            >
              Download evidence
            </button>
          )}
        </div>
      )}
      {item.review && (
        <div className="journey-feedback">
          <strong>
            Faculty review: {item.review.score} / {item.review.maximum}
          </strong>
          <p>{item.review.feedback}</p>
          <small>{date(item.review.reviewed_at)}</small>
        </div>
      )}
    </>
  );
}
function Summary({ data }: { data: Journey }) {
  return (
    <div className="journey-summary">
      <div>
        <strong>
          {data.completed} / {data.assigned}
        </strong>
        <span>Assigned milestones completed</span>
      </div>
      <div>
        <strong>
          {data.assessed_maximum ? `${data.score} / ${data.assessed_maximum}` : 'Not assessed'}
        </strong>
        <span>Faculty reviewed marks</span>
      </div>
      <div>
        <strong>{data.assigned_maximum}</strong>
        <span>Maximum marks currently assigned</span>
      </div>
      <progress
        aria-label="Milestone completion"
        max={Math.max(data.assigned, 1)}
        value={data.completed}
      />
    </div>
  );
}
export function StudentJourney({ onPractice, resources = [], onResource, onChange }: { onPractice: (quizId: string) => void; resources?:Resource[]; onResource?:(resource:Resource)=>void; onChange?:()=>Promise<void> }) {
  const [data, setData] = useState<Journey | null>(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState('');
  const load = async () => setData(await api<Journey>('/me/journey'));
  useEffect(() => {
    load().catch((e) => setError(e.message));
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>, m: Milestone) {
    event.preventDefault();
    const form = event.currentTarget,
      body = new FormData(form);
    body.set('milestone_id', m.id);
    body.set('evidence_checks',JSON.stringify(body.getAll('evidence_check')));
    body.delete('evidence_check');
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await api('/me/journey/submit', { method: 'POST', body });
      form.reset();
      setMessage('Evidence and reflection saved. Your instructor will review this version.');
      try { await load(); await onChange?.(); }
      catch { setError('Your submission was saved, but the status could not refresh. Reopen the journey to see it; do not submit again.'); }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="journey-workspace">
      {error && (
        <p role="alert" className="journey-error">
          {error}
        </p>
      )}
      {message && <p role="status">{message}</p>}
      {!data ? (
        <p>Loading your learning journey…</p>
      ) : (
        <>
          <Summary data={data} />
          <p className="journey-note">
            Your roadmap covers Modules 18–23. Planned checkpoints open when your instructor assigns
            them. Opening a guide records a view; completion requires submitted evidence and a
            faculty review. Practice quiz completion requires its stated score; quiz answers are graded automatically.
          </p>
          {data.items.map((item) => (
            <article className="panel journey-card" key={item.milestone.id}>
              <div className="journey-card-heading">
                <div>
                  <small>
                    MODULE {item.milestone.module_id.replace('m', '')} · {item.milestone.kind}
                  </small>
                  <h2>{item.milestone.title}</h2>
                </div>
                {status(item)}
              </div>
              <p className="journey-instructions">{item.milestone.instructions}</p>
              {!!item.milestone.resource_ids?.length && <div className="journey-resource-links"><strong>Use these final resources:</strong>{item.milestone.resource_ids.map(id=>{const r=resources.find(resource=>resource.id===id);return r&&onResource?<button type="button" className="button small outline" key={id} onClick={()=>onResource(r)}>{r.title}</button>:null;})}</div>}
              <p>
                <strong>Rubric:</strong> {item.milestone.rubric}
              </p>
              {item.milestone.kind === 'QUIZ' ? (
                <p>Practice activity · no marks towards the reviewed milestone total. Completion target: {item.milestone.practice_pass_percent || 0}%.</p>
              ) : (
                <p>
                  Maximum {item.milestone.maximum} · Completion threshold{' '}
                  {item.milestone.pass_score}
                  {item.milestone.due_date ? ` · Due ${date(item.milestone.due_date)}` : ''}
                </p>
              )}
              {item.milestone.kind === 'QUIZ' && (
                <>
                  <p>
                    {item.practice
                      ? `Latest: ${item.practice.score}/${item.practice.maximum}. Best: ${item.practice.best_score ?? item.practice.score}/${item.practice.best_maximum ?? item.practice.maximum}. ${item.practice.passed ? 'Completion target met.' : `Keep practising to reach ${item.milestone.practice_pass_percent || 0}%.`} Practice scores are not faculty-reviewed marks.`
                      : `Complete this self-check. ${item.milestone.practice_pass_percent ? `Reach ${item.milestone.practice_pass_percent}% to complete it.` : 'A saved attempt completes this activity.'} Your result is saved automatically.`}
                  </p>
                  <button className="button primary" onClick={() => onPractice(item.milestone.quiz_id || 'taskboard-foundations')}>
                    {item.practice ? 'Practise again' : 'Open practice quiz'}
                  </button>
                </>
              )}
              <Evidence item={item} />
              {item.state === 'NOT_STARTED' && item.milestone.kind !== 'QUIZ' && (
                <button
                  className="button outline"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await post('/me/journey/start', { milestone_id: item.milestone.id });
                      await load();
                      await onChange?.();
                    } catch (e) {
                      setError((e as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Start milestone
                </button>
              )}
              {item.milestone.published && item.milestone.kind !== 'QUIZ' && (
                <details>
                  <summary>
                    {item.latest ? 'Submit an improved version' : 'Submit evidence and reflection'}
                  </summary>
                  <form className="journey-form" onSubmit={(e) => submit(e, item.milestone)}>
                    <label>
                      What did you build or verify?
                      <textarea
                        name="explanation"
                        required
                        minLength={20}
                        maxLength={10000}
                        rows={4}
                      />
                    </label>
                    <label>
                      What did you learn?
                      <textarea name="learned" required minLength={20} maxLength={3000} rows={3} />
                    </label>
                    <label>
                      What challenge did you face?
                      <textarea
                        name="challenge"
                        required
                        minLength={10}
                        maxLength={2000}
                        rows={2}
                      />
                    </label>
                    <label>
                      What will you improve next?
                      <textarea
                        name="next_step"
                        required
                        minLength={10}
                        maxLength={2000}
                        rows={2}
                      />
                    </label>
                    <label>
                      GitHub repository or commit link {item.milestone.submission_requirements?.require_artifact ? '(or attach an evidence file)' : '(optional)'}
                      <input type="url" name="repository_url" placeholder="https://github.com/…" />
                    </label>
                    <label>
                      Evidence file {item.milestone.submission_requirements?.require_artifact ? '(required if no repository link, up to 2 MiB)' : '(optional, up to 2 MiB)'}
                      <input name="file" type="file" />
                    </label>
                    {item.milestone.submission_requirements?.require_command_log && <label>Commands and observed output<textarea name="command_log" required minLength={30} maxLength={6000} rows={6} placeholder="Paste your exact commands and actual output. Clearly label failed checks or setup blockers." /></label>}
                    {!!item.milestone.submission_requirements?.checklist.length && <fieldset><legend>Evidence completeness checklist</legend>{item.milestone.submission_requirements.checklist.map(c=><label className="journey-checkbox" key={c.id}><input type="checkbox" name="evidence_check" value={c.id} required />{c.label}</label>)}</fieldset>}
                    <p className="journey-note">
                      Run coding exercises on your own laptop. Submit the source/commit and test
                      output. Automatic checks confirm required fields and evidence are present; faculty checks correctness and awards marks. A new version awaits a new review.
                    </p>
                    <button className="button primary" disabled={busy}>
                      Save submission
                    </button>
                  </form>
                </details>
              )}
            </article>
          ))}
        </>
      )}
    </div>
  );
}
export function FacultyJourney() {
  const [config, setConfig] = useState<Config | null>(null),
    [cohort, setCohort] = useState<Cohort | null>(null),
    [section, setSection] = useState('milestones'),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false),
    [selected, setSelected] = useState(''),
    [search, setSearch] = useState(''),
    [editMilestone, setEditMilestone] = useState<Milestone | null>(null),
    [editResource, setEditResource] = useState<ManagedResource | null>(null);
  async function load() {
    const [c, people] = await Promise.all([
      api<Config>('/admin/learning/config'),
      api<Cohort>('/admin/learning/cohort'),
    ]);
    setConfig(c);
    setCohort(people);
  }
  useEffect(() => {
    load().catch((e) => setError(e.message));
  }, []);
  async function action(path: string, body: unknown, text: string) {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await post(path, body);
      await load();
      setMessage(text);
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  async function milestone(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = event.currentTarget,
      values = formValues(f);
    if (
      await action(
        '/admin/learning/milestones',
        { ...values, id: editMilestone?.id, published: values.published === 'on' },
        'Milestone saved.',
      )
    ) {
      setEditMilestone(null);
      f.reset();
    }
  }
  async function resource(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = event.currentTarget,
      values = formValues(f);
    if (
      await action(
        '/admin/learning/resources',
        { ...values, id: editResource?.id, published: values.published === 'on' },
        'Learning resource saved.',
      )
    ) {
      setEditResource(null);
      f.reset();
    }
  }
  const person = cohort?.students.find((s) => s.student.student_id === selected);
  return (
    <section className="panel journey-admin">
      <h2>Learning, assessment and reports</h2>
      <div className="filter-tabs">
        {[
          ['milestones', 'Milestones & assignments'],
          ['marks', 'Marks & evidence'],
          ['resources', 'Learning resources'],
          ['reports', 'Reports & storage'],
        ].map(([id, title]) => (
          <button
            key={id}
            className={section === id ? 'selected' : ''}
            onClick={() => setSection(id)}
          >
            {title}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="journey-error">
          {error}
        </p>
      )}
      {message && <p role="status">{message}</p>}
      {!config || !cohort ? (
        <p>Loading learning controls…</p>
      ) : (
        <>
          {section === 'milestones' && (
            <>
              <p>
                Suggested Module 18–23 checkpoints total 100 marks when all are assigned. Review the
                instructions and rubric, set dates if needed, then open each checkpoint. Planned
                work is visible as a roadmap but cannot be submitted.
              </p>
              <div className="journey-list">
                {config.milestones.map((m) => (
                  <div key={m.id}>
                    <span>
                      Module {m.module_id.replace('m', '')} · {m.title} · {m.maximum} marks ·{' '}
                      {m.published ? 'Open' : 'Planned'}
                    </span>
                    <button className="button small outline" onClick={() => setEditMilestone(m)}>
                      Edit {m.title}
                    </button>
                  </div>
                ))}
              </div>
              <h3>{editMilestone ? 'Edit checkpoint' : 'Add a checkpoint'}</h3>
              <form
                key={editMilestone?.id || 'new-milestone'}
                className="journey-form"
                onSubmit={milestone}
              >
                <label>
                  Module
                  <select name="module_id" defaultValue={editMilestone?.module_id || 'm18'}>
                    {config.modules.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.number}. {m.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Title
                  <input
                    name="title"
                    required
                    minLength={3}
                    maxLength={160}
                    defaultValue={editMilestone?.title}
                  />
                </label>
                <label>
                  Type
                  <select
                    name="kind"
                    defaultValue={editMilestone?.kind || 'ASSIGNMENT'}
                    onChange={(event) => changeAssessmentType(event.currentTarget.form!, event.currentTarget.value)}
                  >
                    {['ASSIGNMENT', 'ASSESSMENT', 'PROJECT', 'REFLECTION', 'QUIZ'].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <div className="journey-form-row">
                  <label>
                    Sequence
                    <input
                      name="sequence"
                      type="number"
                      min="1"
                      max="1000"
                      required
                      defaultValue={editMilestone?.sequence || config.milestones.length + 1}
                    />
                  </label>
                  <label>
                    Maximum marks
                    <input
                      name="maximum"
                      type="number"
                      min="0"
                      max="1000"
                      step="0.5"
                      required
                      defaultValue={editMilestone?.maximum ?? 10}
                      readOnly={editMilestone?.kind === 'QUIZ'}
                    />
                  </label>
                  <label>
                    Completion threshold
                    <input
                      name="pass_score"
                      type="number"
                      min="0"
                      max="1000"
                      step="0.5"
                      required
                      defaultValue={editMilestone?.pass_score ?? 6}
                      readOnly={editMilestone?.kind === 'QUIZ'}
                    />
                  </label>
                </div>
                <label>
                  Instructions
                  <textarea
                    name="instructions"
                    minLength={20}
                    maxLength={6000}
                    required
                    rows={5}
                    defaultValue={editMilestone?.instructions}
                  />
                </label>
                <label>
                  Marking rubric
                  <textarea
                    name="rubric"
                    minLength={10}
                    maxLength={2000}
                    required
                    rows={3}
                    defaultValue={editMilestone?.rubric}
                  />
                </label>
                <label>
                  Due date (optional)
                  <input name="due_date" type="date" defaultValue={editMilestone?.due_date} />
                </label>
                <p className="journey-note">Late submissions are allowed. Work saved after the due date ends in India time is labelled Late.</p>
                <label>
                  Practice quiz (used for QUIZ checkpoints only)
                  <select name="quiz_id" defaultValue={editMilestone?.quiz_id || 'taskboard-foundations'}>
                    {(config.quizzes || [{ id: 'taskboard-foundations', version: '1', title: 'TaskBoard foundations' }]).map(q => (
                      <option key={q.id} value={q.id}>{q.title} · version {q.version}</option>
                    ))}
                  </select>
                </label>
                <label className="journey-checkbox">
                  <input
                    type="checkbox"
                    name="published"
                    defaultChecked={editMilestone?.published}
                  />
                  Open for submissions
                </label>
                <label>Practice completion percentage (QUIZ only)<input type="number" name="practice_pass_percent" min={0} max={100} step={1} defaultValue={editMilestone?.practice_pass_percent ?? 0} /></label>
                {editMilestone?.submission_requirements && <p className="journey-note">This checkpoint's evidence checklist, artifact requirement and command/output checks are retained when you edit its instructions. Completeness checks do not award marks.</p>}
                <p className="journey-note">
                  After submissions begin, the module, type and mark scale are locked. Create a
                  separate checkpoint to change the assessment.
                </p>
                <button className="button primary" disabled={busy}>
                  Save checkpoint
                </button>
                {editMilestone && (
                  <button
                    type="button"
                    className="button outline"
                    onClick={() => setEditMilestone(null)}
                  >
                    Cancel edit
                  </button>
                )}
              </form>
            </>
          )}
          {section === 'marks' && (
            <>
              <p>
                Faculty reviewed milestones and practice attempts are shown separately. A guide view
                is not proof of mastery.
              </p>
              <label className="journey-search">
                Find a student
                <input
                  placeholder="Name or HCL ID"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>HCL ID</th>
                      <th>Completed / assigned</th>
                      <th>Assessed marks</th>
                      <th>Review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cohort.students
                      .filter((s) =>
                        `${s.student.name} ${s.student.hcl_id}`
                          .toLowerCase()
                          .includes(search.toLowerCase()),
                      )
                      .map((s) => (
                        <tr key={s.student.student_id}>
                          <td>{s.student.name}</td>
                          <td>{s.student.hcl_id}</td>
                          <td>
                            {s.journey.completed} / {s.journey.assigned}
                          </td>
                          <td>
                            {s.journey.assessed_maximum
                              ? `${s.journey.score} / ${s.journey.assessed_maximum}`
                              : 'Not assessed'}
                          </td>
                          <td>
                            <button
                              className="button small outline"
                              onClick={() => setSelected(s.student.student_id)}
                            >
                              View {s.student.name}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              {person && (
                <div className="journey-person">
                  <h3>
                    {person.student.name} · {person.student.hcl_id}
                  </h3>
                  <Summary data={person.journey} />
                  {person.journey.items.map((item) => (
                    <article className="journey-card" key={item.milestone.id}>
                      <div className="journey-card-heading">
                        <h3>{item.milestone.title}</h3>
                        {status(item)}
                      </div>
                      <p>
                        <strong>Rubric:</strong> {item.milestone.rubric}
                      </p>
                      <Evidence item={item} />
                      {item.latest && (
                        <form
                          className="journey-form"
                          key={item.latest.entry_id + (item.review?.review_id || '')}
                          onSubmit={(e) => {
                            e.preventDefault();
                            void action(
                              '/admin/learning/review',
                              { ...formValues(e.currentTarget), entry_id: item.latest!.entry_id },
                              'Review and marks saved.',
                            );
                          }}
                        >
                          <label>
                            Marks out of {item.milestone.maximum}
                            <input
                              type="number"
                              name="score"
                              min="0"
                              max={item.milestone.maximum}
                              step="0.5"
                              required
                              defaultValue={item.review?.score}
                            />
                          </label>
                          <label>
                            Outcome
                            <select
                              name="state"
                              defaultValue={item.review?.state || 'CHANGES_REQUESTED'}
                            >
                              <option value="CHANGES_REQUESTED">Request improvements</option>
                              <option value="ACCEPTED">Verify completion</option>
                            </select>
                          </label>
                          <label>
                            Feedback
                            <textarea
                              name="feedback"
                              minLength={10}
                              maxLength={3000}
                              required
                              rows={3}
                              defaultValue={item.review?.feedback}
                            />
                          </label>
                          <button className="button primary" disabled={busy}>
                            Save marks and review
                          </button>
                        </form>
                      )}
                    </article>
                  ))}
                  <h3>Practice history (unofficial)</h3>
                  {cohort.practice
                    .filter((g) => g.student_id === selected)
                    .map((g) => (
                      <p key={g.grade_id}>
                        {g.title} · {g.score}/{g.maximum} · {date(g.submitted_at)}
                      </p>
                    ))}
                </div>
              )}
            </>
          )}
          {section === 'resources' && (
            <>
              <p>
                Upload a final PDF, PPTX or ZIP into{' '}
                {external(config.materials_url, 'Learning resources in Drive')}, then register its
                link here. The file remains private; published files are delivered through the
                portal.
              </p>
              <div className="journey-list">
                {config.resources.map((r) => (
                  <div key={r.id}>
                    <span>
                      {r.title} · {r.format} · {r.published ? 'Published' : 'Hidden'}
                    </span>
                    <button className="button small outline" onClick={() => setEditResource(r)}>
                      Edit {r.title}
                    </button>
                  </div>
                ))}
              </div>
              <h3>{editResource ? 'Edit resource' : 'Add learning resource'}</h3>
              <form
                className="journey-form"
                key={editResource?.id || 'new-resource'}
                onSubmit={resource}
              >
                <label>
                  Module
                  <select name="module_id" defaultValue={editResource?.module_id || 'm18'}>
                    {config.modules.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.number}. {m.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Title
                  <input
                    name="title"
                    required
                    minLength={3}
                    maxLength={180}
                    defaultValue={editResource?.title}
                  />
                </label>
                <label>
                  Drive file link or ID
                  <input name="drive_file" required defaultValue={editResource?.file_id} />
                </label>
                <label>
                  Description
                  <textarea
                    name="description"
                    required
                    minLength={10}
                    maxLength={2000}
                    defaultValue={editResource?.description}
                  />
                </label>
                <div className="journey-form-row">
                  <label>
                    Kind
                    <input name="kind" required defaultValue={editResource?.kind || 'Guide'} />
                  </label>
                  <label>
                    Session order
                    <input
                      name="session_order"
                      type="number"
                      min="1"
                      max="1000"
                      required
                      defaultValue={editResource?.session_order || 1}
                    />
                  </label>
                  <label>
                    Version
                    <input
                      name="version"
                      maxLength={40}
                      defaultValue={editResource?.version || 'v1'}
                    />
                  </label>
                </div>
                <label className="journey-checkbox">
                  <input
                    name="published"
                    type="checkbox"
                    defaultChecked={editResource?.published ?? true}
                  />
                  Published to students
                </label>
                <button className="button primary" disabled={busy}>
                  Save learning resource
                </button>
                {editResource && (
                  <button
                    type="button"
                    className="button outline"
                    onClick={() => setEditResource(null)}
                  >
                    Cancel edit
                  </button>
                )}
              </form>
            </>
          )}
          {section === 'reports' && (
            <>
              <h3>Learning reports</h3>
              <p>
                {external(config.reports_url, 'Open Learning reports folder')} ·{' '}
                {external(config.materials_url, 'Open course materials')} ·{' '}
                {external(config.source_url, 'Open attendance source')}
              </p>
              <p>
                Each snapshot contains a cohort summary, milestone marks and one folder per student
                with a printable learning report and copies of submitted evidence and reviews.
                Reports include reflection, feedback and practice history. Snapshots show the
                records available at generation time.
              </p>
              <p>
                Keep the master registry private. Review a snapshot before sharing that snapshot
                folder or an individual student folder. Generating reports does not change sharing
                permissions.
              </p>
              <button
                className="button primary"
                disabled={busy}
                onClick={() =>
                  void action(
                    '/admin/learning/reports',
                    {},
                    'Report snapshot saved in Learning reports.',
                  )
                }
              >
                {busy ? 'Generating reports…' : 'Generate report snapshot'}
              </button>
              {!!config.save_receipts?.length && (
                <div role="alert" className="journey-error">
                  <h3>Saves requiring review</h3>
                  <p>Check the saved records and Drive evidence before repeating an interrupted operation. Ask the portal maintainer to reconcile the receipt.</p>
                  {config.save_receipts.map(r => <p key={r.key}>{r.state} · {r.path} · {date(r.started_at)} · Receipt {r.key.replace('command:', '')}</p>)}
                </div>
              )}
              <div className="journey-list">
                {[...config.reports]
                  .sort((a, b) => b.generated_at.localeCompare(a.generated_at))
                  .map((r) => (
                    <p key={r.report_id}>
                      {external(
                        `https://drive.google.com/drive/folders/${r.folder_id}`,
                        `Snapshot ${date(r.generated_at)}`,
                      )}
                    </p>
                  ))}
              </div>
              <h3>Assessment routine</h3>
              <ol>
                <li>Before the module: a short diagnostic explanation or practice quiz.</li>
                <li>During hands-on work: one evidence-backed assignment and a reflection.</li>
                <li>
                  At the checkpoint: inspect the code, run or witness tests, and ask the student to
                  explain a change.
                </li>
                <li>Give rubric-based marks, request improvements, then review the new version.</li>
                <li>
                  At the capstone: assess individual contribution, demo, code walkthrough and final
                  reflection.
                </li>
              </ol>
            </>
          )}
        </>
      )}
    </section>
  );
}
