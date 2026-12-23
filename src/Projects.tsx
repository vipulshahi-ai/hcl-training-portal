import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  LoaderCircle,
  RefreshCw,
  UserRound,
  Users,
} from 'lucide-react';
import { api, post } from './api';
import { PodReviews, type ProjectReview } from './ProjectReviews';
import './projects.css';

type Pod = {
  members?: string[];
  id: string;
  label: string;
  repo: string;
  taken: number;
  capacity: number;
  full: boolean;
};
type Project = { id: string; title: string; summary: string; pods: Pod[] };
type Membership = {
  project_id: string;
  pod_id: string;
  repo: string;
  github_username: string;
  invite_status: 'WAITING' | 'INVITED' | 'ACTIVE' | 'FAILED';
  invite_error: string;
  joined_at: string;
};
type Teammate = { name: string; github_username: string; invite_status: string; you: boolean };
type ProjectView = {
  open: boolean;
  locked?: boolean;
  lock_at?: string;
  capacity: number;
  org: string;
  projects: Project[];
  membership: Membership | null;
  team: Teammate[];
  reviews?: ProjectReview[];
};

const statusText: Record<string, [string, string]> = {
  ACTIVE: ['Access ready', 'teal'],
  INVITED: ['Invite sent', 'amber'],
  WAITING: ['Invite waiting', 'amber'],
  FAILED: ['Invite failed', 'red'],
};
const repoUrl = (repo: string) => `https://github.com/${repo}`;

const lockText = (at?: string) =>
  at
    ? new Date(at).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }) + ' IST'
    : '';

function Deadline({ locked, at }: { locked?: boolean; at?: string }) {
  if (!at) return null;
  return (
    <p className={`project-deadline ${locked ? 'locked' : ''}`}>
      {locked
        ? `Pod choices are locked since ${lockText(at)}. Only your instructor can change pods now.`
        : `You can join, leave or switch pods until ${lockText(at)}. After that, only your instructor can change pods.`}
    </p>
  );
}

function Status({ value }: { value: string }) {
  const [text, tone] = statusText[value] || [value, ''];
  return <span className={`pill ${tone}`}>{text}</span>;
}

const projectGuideUrl = 'https://vipulshahi-ai.github.io/hcl-training-portal/guides/Getting_started_with_your_project.pdf';

function ProjectGuide() {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  async function downloadGuide() {
    setDownloading(true);
    setError('');
    try {
      const response = await fetch(projectGuideUrl);
      if (!response.ok) throw new Error('Download failed');
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Getting_started_with_your_project.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      setError('The download did not finish. Please try Download PDF again.');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section className="panel project-guide" aria-labelledby="project-guide-title">
      <div>
        <h2 id="project-guide-title">Getting started with your project</h2>
        <p>Follow the steps from joining a pod to opening your first pull request.</p>
        <p>Use your own project and issue. NewsSnap is the example in this guide.</p>
      </div>
      <div className="project-guide-actions">
        <button className="button primary" onClick={() => void downloadGuide()} disabled={downloading}>
          {downloading ? <LoaderCircle size={16} className="spin" aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
          {downloading ? 'Downloading…' : 'Download PDF'}
        </button>
      </div>
      {error && <p role="alert" className="error-box">{error}</p>}
    </section>
  );
}

export function StudentProjects({ onChange }: { onChange: () => void }) {
  return <><ProjectGuide /><StudentProjectContent onChange={onChange} /></>;
}

function StudentProjectContent({ onChange }: { onChange: () => void }) {
  const [view, setView] = useState<ProjectView | null>(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [choice, setChoice] = useState<{ project: Project; pod: Pod } | null>(null),
    [username, setUsername] = useState(''),
    [leaving, setLeaving] = useState(false);
  const joinPanel = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (choice) joinPanel.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [choice]);
  useEffect(() => {
    api<ProjectView>('/me/project')
      .then(setView)
      .catch((e) => setError((e as Error).message));
  }, []);
  async function run(action: () => Promise<ProjectView>) {
    setBusy(true);
    setError('');
    try {
      setView(await action());
      setChoice(null);
      onChange();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function join(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!choice) return;
    void run(() =>
      post<ProjectView>('/me/project/join', {
        project_id: choice.project.id,
        pod_id: choice.pod.id,
        github_username: username.trim(),
      }),
    );
  }
  if (!view)
    return (
      <section className="panel">
        {error ? (
          <div className="error-box" role="alert">
            {error}
          </div>
        ) : (
          <div className="loading-state">
            <LoaderCircle className="spin" size={26} />
            <p>Loading projects…</p>
          </div>
        )}
      </section>
    );
  const m = view.membership;
  if (m) {
    const project = view.projects.find((p) => p.id === m.project_id);
    return (
      <section className="panel project-joined">
        <div className="panel-heading">
          <div>
            <h2>
              {project?.title} · Pod {m.pod_id.toUpperCase()}
            </h2>
            <p>{project?.summary}</p>
          </div>
          <Status value={m.invite_status} />
        </div>
        {error && (
          <div className="error-box" role="alert">
            {error}
          </div>
        )}
        <ol className="project-next">
          <li
            className={m.invite_status !== 'WAITING' && m.invite_status !== 'FAILED' ? 'done' : ''}
          >
            <strong>Get the invite.</strong>
            {m.invite_status === 'WAITING' || m.invite_status === 'FAILED' ? (
              <span>{m.invite_error || 'The invite has not been sent yet.'}</span>
            ) : (
              <span>
                GitHub sent an invite to <b>@{m.github_username}</b>. Check your GitHub email too.
              </span>
            )}
          </li>
          <li className={m.invite_status === 'ACTIVE' ? 'done' : ''}>
            <strong>Accept the invite.</strong>
            {m.invite_status === 'ACTIVE' ? (
              <span>Done. You can push branches to your pod repository.</span>
            ) : (
              <span>
                Open{' '}
                <a href={`${repoUrl(m.repo)}/invitations`} target="_blank" rel="noreferrer">
                  the invite page <ExternalLink size={13} />
                </a>{' '}
                while signed in as @{m.github_username}. Then click <b>Check access</b> below.
              </span>
            )}
          </li>
          <li>
            <strong>Start work.</strong>
            <span>
              Open{' '}
              <a href={repoUrl(m.repo)} target="_blank" rel="noreferrer">
                {m.repo} <ExternalLink size={13} />
              </a>
              . Read POD_GUIDE.md first.
            </span>
          </li>
        </ol>
        {m.invite_status !== 'ACTIVE' && (
          <button
            className="button small outline"
            disabled={busy}
            onClick={() => void run(() => post<ProjectView>('/me/project/refresh', {}))}
          >
            <RefreshCw size={15} />{' '}
            {m.invite_status === 'INVITED' ? 'Check access' : 'Send invite again'}
          </button>
        )}
        <h3 className="project-team-title">
          Your pod ({view.team.length}/{view.capacity})
        </h3>
        <ul className="project-team">
          {view.team.map((t) => (
            <li key={t.github_username}>
              <span>
                {t.name}
                {t.you ? ' (you)' : ''}
              </span>
              <a href={`https://github.com/${t.github_username}`} target="_blank" rel="noreferrer">
                @{t.github_username}
              </a>
              <Status value={t.invite_status} />
            </li>
          ))}
        </ul>
        <PodReviews key={m.repo} repo={m.repo} reviews={view.reviews} student />
        <Deadline locked={view.locked} at={view.lock_at} />
        {view.locked ? null : leaving ? (
          <div className="project-leave">
            <span>
              Leave {project?.title} Pod {m.pod_id.toUpperCase()}? You lose access to the repository
              and your seat goes to someone else.
            </span>
            <button
              className="button small primary"
              disabled={busy}
              onClick={() => {
                setLeaving(false);
                void run(() => post<ProjectView>('/me/project/leave', {}));
              }}
            >
              Yes, leave this pod
            </button>
            <button
              className="button small outline"
              disabled={busy}
              onClick={() => setLeaving(false)}
            >
              Stay
            </button>
          </div>
        ) : (
          <button className="text-btn" disabled={busy} onClick={() => setLeaving(true)}>
            Joined by mistake? Leave this pod and pick another
          </button>
        )}
      </section>
    );
  }
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>Choose your project</h2>
          <p>
            Pick one project and one pod. Each pod has up to {view.capacity} students. You get
            access to the pod's GitHub repository.
          </p>
        </div>
        <span className={`pill ${view.open ? 'teal' : ''}`}>
          {view.open ? 'Sign-up open' : 'Sign-up closed'}
        </span>
      </div>
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}
      <Deadline locked={view.locked} at={view.lock_at} />
      {!view.open && !view.locked && (
        <p className="muted">Sign-up is closed now. Your instructor will open it.</p>
      )}
      <div className="project-grid">
        {view.projects.map((p) => (
          <article key={p.id} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="project-pods">
              {p.pods.map((pod) => {
                const selected = choice?.project.id === p.id && choice.pod.id === pod.id;
                return (
                  <button
                    key={pod.id}
                    type="button"
                    className={`project-pod ${selected ? 'selected' : ''}`}
                    disabled={!view.open || pod.full || busy}
                    onClick={() => setChoice({ project: p, pod })}
                    aria-pressed={selected}
                  >
                    <strong>{pod.label}</strong>
                    <span>
                      {pod.full
                        ? 'Full'
                        : `${pod.capacity - pod.taken} of ${pod.capacity} seats left`}
                    </span>
                  </button>
                );
              })}
            </div>
            <a
              className="project-repo"
              href={repoUrl(`${view.org}/${p.id}-pod-a`)}
              target="_blank"
              rel="noreferrer"
            >
              Read the project brief <ExternalLink size={13} />
            </a>
          </article>
        ))}
      </div>
      {choice && (
        <form className="project-confirm" onSubmit={join} ref={joinPanel}>
          <h3>
            <Users size={18} /> Join {choice.project.title} · {choice.pod.label}
          </h3>
          <div className="project-existing">
            <strong>
              Existing members in this pod ({choice.pod.taken}/{choice.pod.capacity})
            </strong>
            {choice.pod.members && choice.pod.members.length > 0 ? (
              <ul>
                {choice.pod.members.map((name, i) => (
                  <li key={i}>
                    <UserRound size={15} /> {name}
                  </li>
                ))}
              </ul>
            ) : choice.pod.taken > 0 ? (
              <p className="muted">
                {choice.pod.taken === 1 ? '1 student has' : `${choice.pod.taken} students have`}{' '}
                joined.
              </p>
            ) : (
              <p className="muted">No one has joined yet. You will be the first member.</p>
            )}
          </div>
          <label>
            Your GitHub username
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="for example octocat"
              autoComplete="off"
              spellCheck={false}
              required
              maxLength={40}
            />
          </label>
          <p className="muted">
            No GitHub account yet?{' '}
            <a href="https://github.com/signup" target="_blank" rel="noreferrer">
              Create one
            </a>{' '}
            first. You can be in only one pod at a time. You can leave and switch before{' '}
            {lockText(view.lock_at)}.
          </p>
          <div className="project-confirm-actions">
            <button className="button primary" disabled={busy || !username.trim()}>
              {busy ? <LoaderCircle className="spin" size={16} /> : <CheckCircle2 size={16} />} Join
              and get access
            </button>
            <button
              type="button"
              className="button outline"
              disabled={busy}
              onClick={() => setChoice(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

type FacultyMember = Membership & {
  student_id: string;
  hcl_id: string;
  name: string;
  campus: string;
};
type FacultyPod = {
  project_id: string;
  title: string;
  pod_id: string;
  label: string;
  repo: string;
  members: FacultyMember[];
  reviews?: ProjectReview[];
};
type FacultyView = {
  open: boolean;
  locked?: boolean;
  lock_at?: string;
  capacity: number;
  org: string;
  token_set: boolean;
  total_students: number;
  joined_students?: number;
  not_joined?: { student_id: string; hcl_id: string; name: string; campus?: string }[];
  pods: FacultyPod[];
};

function csvCell(v: unknown) {
  const t = String(v ?? '').replace(/^[=+\-@]/, "'$&");
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function downloadEnrolment(view: FacultyView) {
  const rows: unknown[][] = [
    ['Status', 'Name', 'HCL ID', 'Campus', 'Project', 'Pod', 'GitHub', 'Access'],
  ];
  view.pods.forEach((p) =>
    p.members.forEach((m) =>
      rows.push([
        'Joined',
        m.name,
        m.hcl_id,
        m.campus,
        p.title,
        p.label,
        m.github_username,
        m.invite_status,
      ]),
    ),
  );
  (view.not_joined || []).forEach((s) => rows.push(['Not joined', s.name, s.hcl_id, s.campus]));
  const blob = new Blob([rows.map((r) => r.map(csvCell).join(',')).join('\r\n')], {
    type: 'text/csv',
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `project-enrolment-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function FacultyProjects() {
  const [view, setView] = useState<FacultyView | null>(null),
    [error, setError] = useState(''),
    [note, setNote] = useState(''),
    [busy, setBusy] = useState(false),
    [confirming, setConfirming] = useState('');
  const load = () =>
    api<FacultyView>('/admin/projects')
      .then(setView)
      .catch((e) => setError((e as Error).message));
  useEffect(() => {
    void load();
  }, []);
  async function act(path: string, body: object, done: string) {
    setBusy(true);
    setError('');
    setNote('');
    try {
      await post(path, body);
      await load();
      setNote(done);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (!view)
    return (
      <section className="panel">
        {error ? (
          <div className="error-box" role="alert">
            {error}
          </div>
        ) : (
          <div className="loading-state">
            <LoaderCircle className="spin" size={26} />
            <p>Loading pods…</p>
          </div>
        )}
      </section>
    );
  const joined = view.joined_students ?? view.pods.reduce((n, p) => n + p.members.length, 0);
  const notJoined = view.not_joined || [];
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>Project pods</h2>
          <p>
            {joined} of {view.total_students} students joined. Up to {view.capacity} per pod.
            Sign-up is {view.open ? 'open' : 'closed'}.
            {view.lock_at &&
              (view.locked
                ? ` Pods locked since ${lockText(view.lock_at)}.`
                : ` Students can switch pods until ${lockText(view.lock_at)}.`)}
            {!view.token_set && ' GITHUB_TOKEN is not set, so invites are waiting.'}
          </p>
        </div>
        <button
          className="button small outline"
          disabled={busy || !view.token_set}
          onClick={() =>
            void act('/admin/projects/refresh', {}, 'Invites sent and access checked.')
          }
        >
          <RefreshCw size={15} /> Send waiting invites and check access
        </button>
        <button className="button small outline" onClick={() => downloadEnrolment(view)}>
          Download list (CSV)
        </button>
      </div>
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}
      {note && <p className="muted">{note}</p>}
      {view.not_joined && (
        <details className="not-joined" open={notJoined.length > 0}>
          <summary>
            Not joined yet ({notJoined.length} of {view.total_students})
          </summary>
          {notJoined.length === 0 ? (
            <p className="muted">Every student has joined a pod.</p>
          ) : (
            <ul>
              {notJoined.map((s) => (
                <li key={s.student_id}>
                  {s.name}{' '}
                  <small>
                    {s.hcl_id}
                    {s.campus ? ` · ${s.campus}` : ''}
                  </small>
                </li>
              ))}
            </ul>
          )}
        </details>
      )}
      <div className="project-grid faculty">
        {view.pods.map((pod) => (
          <article key={pod.repo} className="project-card">
            <h3>
              {pod.title} · {pod.label}{' '}
              <small>
                ({pod.members.length}/{view.capacity})
              </small>
            </h3>
            <a className="project-repo" href={repoUrl(pod.repo)} target="_blank" rel="noreferrer">
              {pod.repo} <ExternalLink size={13} />
            </a>
            {pod.members.length === 0 ? (
              <p className="muted">No students yet.</p>
            ) : (
              <ul className="project-team">
                {pod.members.map((m) => (
                  <li key={m.student_id}>
                    <span>
                      {m.name}{' '}
                      <small>
                        {m.hcl_id} · {m.campus}
                      </small>
                    </span>
                    <a
                      href={`https://github.com/${m.github_username}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      @{m.github_username}
                    </a>
                    <Status value={m.invite_status} />
                    {m.invite_error && <small className="project-error">{m.invite_error}</small>}
                    <select
                      className="project-move"
                      aria-label={`Move ${m.name} to another pod`}
                      value=""
                      disabled={busy}
                      onChange={(e) => {
                        const [project_id, pod_id] = e.target.value.split(':');
                        if (project_id)
                          void act(
                            '/admin/projects/move',
                            { student_id: m.student_id, project_id, pod_id },
                            `${m.name} moved. A new invite was sent.`,
                          );
                      }}
                    >
                      <option value="">Move to…</option>
                      {view.pods
                        .filter((x) => x.repo !== pod.repo && x.members.length < view.capacity)
                        .map((x) => (
                          <option key={x.repo} value={`${x.project_id}:${x.pod_id}`}>
                            {x.title} · {x.label}
                          </option>
                        ))}
                    </select>
                    {confirming === m.student_id ? (
                      <span className="project-remove">
                        <button
                          className="text-btn danger"
                          disabled={busy}
                          onClick={() => {
                            setConfirming('');
                            void act(
                              '/admin/projects/remove',
                              { student_id: m.student_id },
                              `${m.name} removed. The seat is free and GitHub access is removed.`,
                            );
                          }}
                        >
                          Yes, remove
                        </button>
                        <button
                          className="text-btn"
                          disabled={busy}
                          onClick={() => setConfirming('')}
                        >
                          Keep
                        </button>
                      </span>
                    ) : (
                      <button
                        className="text-btn"
                        disabled={busy}
                        onClick={() => setConfirming(m.student_id)}
                      >
                        Remove
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <PodReviews repo={pod.repo} reviews={pod.reviews} />
          </article>
        ))}
      </div>
    </section>
  );
}
