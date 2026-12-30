import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { api, post, setBearer, downloadAttachment } from './api';
import { StudentJourney, FacultyJourney } from './Journey';
import { FacultyAttendance } from './FacultyAttendance';
import { FacultyRequests, StudentRequests } from './AttendanceRequests';
import { FacultyAccounts, FacultySignIn } from './FacultyAccounts';
import { StudentProjects, FacultyProjects } from './Projects';
import { RESOURCE_FOLDERS, resourceFolder } from './resourceLibrary';
import { PdfCache } from './pdfCache';
import { LabQuiz, type LabQuizData } from './LabQuiz';
import type {
  Attendance,
  Auth,
  Dashboard,
  Page,
  PracticeResult,
  Question,
  Resource,
  Student,
  Submission,
} from './types';

const preloadPdfViewer = () => import('./PdfViewer');
const PdfViewer = lazy(preloadPdfViewer);

const fmtDate = (value: string, short = false) =>
  new Date(value.length === 10 ? `${value}T12:00:00+05:30` : value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: short ? 'short' : 'long',
    year: short ? undefined : 'numeric',
    timeZone: 'Asia/Kolkata',
  });
const bytes = (n: number) =>
  n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`;
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();
const label = (s: string) => s.replaceAll('_', ' ').toLowerCase();
const nav: { id: Page; title: string; icon: typeof BookOpen }[] = [
  { id: 'overview', title: 'My dashboard', icon: LayoutDashboard },
  { id: 'journey', title: 'My learning journey', icon: CheckCircle2 },
  { id: 'learning', title: 'Learning library', icon: BookOpen },
  { id: 'practice', title: 'Practice & tests', icon: Code2 },
  { id: 'attendance', title: 'My attendance', icon: CalendarDays },
  { id: 'submissions', title: 'My submissions', icon: FolderOpen },
  { id: 'projects', title: 'Project workspace', icon: Users },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`brand ${light ? 'brand-light' : ''}`}>
      <div className="brand-icon">
        <GraduationCap size={25} strokeWidth={1.7} />
      </div>
      <div>
        <strong>
          HCL<span>training</span>
        </strong>
        <small>GALGOTIAS UNIVERSITY</small>
      </div>
    </div>
  );
}
function Busy({ text = 'Opening your workspace…' }: { text?: string }) {
  return (
    <div className="loading-state">
      <LoaderCircle className="spin" size={26} />
      <p>{text}</p>
    </div>
  );
}
function ErrorBox({ message }: { message: string }) {
  return (
    <div className="error-box" role="alert">
      {message}
    </div>
  );
}
function Empty({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
function Pill({ children, tone = '' }: { children: ReactNode; tone?: string }) {
  return <span className={`pill ${tone}`}>{children}</span>;
}

function Login({ onLogin }: { onLogin: (a: Auth) => void }) {
  const [mode, setMode] = useState<'login' | 'activate' | 'faculty'>(document.querySelector('meta[name="portal-start-mode"]')?.getAttribute('content') === 'faculty' ? 'faculty' : 'login');
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [success, setSuccess] = useState('');
  const [show, setShow] = useState(false);
  const [health, setHealth] = useState<{
    demo_available: boolean;
    local_faculty_access: boolean;
    faculty_google_client_id: string;
    hcl_id_only: boolean;
    student_passwords?: boolean;
    faculty_accounts?: boolean;
    faculty_legacy_access?: boolean;
  } | null>(null);
  useEffect(() => {
    api<typeof health>('/health')
      .then(setHealth)
      .catch(() => setError('The workspace service is not reachable yet.'));
  }, []);
  const finish = (r: { access_token: string; role: Auth['role']; must_set_password?: boolean; name?: string; hcl_id?: string }) => {
    setBearer(r.access_token);
    onLogin({ token: r.access_token, role: r.role, mustSetPassword: r.must_set_password, name: r.name, hclId: r.hcl_id });
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      if (mode === 'activate') {
        const r = await post<{ message: string }>('/auth/hcl/activate', {
          hcl_id: form.get('hcl_id'),
          password: form.get('password'),
          activation_token: form.get('activation_token'),
        });
        setSuccess(r.message);
        setMode('login');
      } else
        finish(
          await post<{ access_token: string; role: Auth['role']; must_set_password?: boolean; name?: string; hcl_id?: string }>(
            mode === 'faculty' ? '/auth/admin' : health?.hcl_id_only ? '/auth/hcl/id-login' : '/auth/hcl/login',
            mode === 'faculty'
              ? { key: form.get('key') }
              : { hcl_id: form.get('hcl_id'), password: form.get('password') || '' },
          ),
        );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function preview() {
    setBusy(true);
    setError('');
    try {
      finish(await post('/auth/demo', {}));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if(mode==='faculty'&&health?.faculty_accounts) return <FacultySignIn onLogin={onLogin} onStudent={()=>setMode('login')} legacyAllowed={!!health.faculty_legacy_access}/>;
  return (
    <div className="login-page">
      <section className="login-story">
        <Logo light />
        <div className="login-story-body">
          <span className="eyebrow light">
            <span /> BUILT FOR YOUR NEXT STEP
          </span>
          <h1>
            Learn it.
            <br />
            Build it.
            <br />
            <em>Make it yours.</em>
          </h1>
          <p>
            Your guides, hands-on work and progress,
            <br className="desktop-only" /> connected in one learning workspace.
          </p>
          <div className="story-card">
            <div className="story-card-top">
              <span className="story-icon">
                <Code2 size={23} />
              </span>
              <div>
                <strong>From concepts to working code</strong>
                <span>.NET · DevOps · AI development</span>
              </div>
            </div>
            <div className="story-path">
              <span className="done">
                <Check size={14} />
              </span>
              <i />
              <span className="done">
                <Check size={14} />
              </span>
              <i />
              <span className="current">
                <Code2 size={15} />
              </span>
              <i />
              <span />
            </div>
            <div className="story-path-labels">
              <span>Understand</span>
              <span>Practise</span>
              <span>Build</span>
              <span>Improve</span>
            </div>
          </div>
        </div>
        <div className="login-story-footer">
          <ShieldCheck size={16} />
          <span>Your work. Your progress. Your workspace.</span>
        </div>
      </section>
      <section className="login-panel">
        <div className="login-mobile-brand">
          <Logo />
        </div>
        <div className="login-form-wrap">
          <div className="login-topline">
            <Pill tone="teal">GU & GCET · .NET training</Pill>
          </div>
          <h2>
            {mode === 'activate'
              ? 'Make it your workspace.'
              : mode === 'faculty'
                ? 'Faculty workspace.'
                : 'Welcome to your workspace.'}
          </h2>
          <p className="intro">
            {mode === 'activate'
              ? 'Use the private activation code from your instructor to set your password.'
              : mode === 'faculty'
                ? 'Manage attendance, resources, learning milestones, reviews and reports.'
                : 'Sign in with your HCL ID to pick up where you left off.'}
          </p>
          {error && <ErrorBox message={error} />}
          {success && (
            <div className="success-box" role="status">
              <CheckCircle2 size={18} />
              {success}
            </div>
          )}
          <form onSubmit={submit} key={mode}>
            {mode === 'faculty' ? (
              health?.local_faculty_access ? (
                <label>
                  Faculty access key
                  <input
                    name="key"
                    type="password"
                    required
                    autoComplete="off"
                    placeholder="Enter your private owner key"
                  />
                  <small>Use the private access key provided to the instructor.</small>
                </label>
              ) : (
                <GoogleFaculty
                  clientId={health?.faculty_google_client_id || ''}
                  onLogin={finish}
                  onError={setError}
                />
              )
            ) : (
              <>
                <label>
                  HCL ID
                  <input
                    name="hcl_id"
                    required
                    placeholder="HCLTFP…"
                    autoComplete="username"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={40}
                  />
                </label>
                {mode === 'activate' && (
                  <label>
                    Private activation code
                    <input
                      name="activation_token"
                      required
                      placeholder="Code given by your instructor"
                      autoComplete="off"
                    />
                  </label>
                )}
                {(!health?.hcl_id_only || mode === 'activate' || health?.student_passwords) && <label>
                  {mode === 'activate' ? 'Create your password' : 'Password'}
                  <div className="password-input">
                    <input
                      name="password"
                      type={show ? 'text' : 'password'}
                      required={!health?.hcl_id_only || mode === 'activate'}
                      minLength={mode === 'activate' ? 15 : 1}
                      maxLength={128}
                      placeholder={
                        mode === 'activate'
                          ? 'At least 15 characters'
                          : health?.hcl_id_only
                            ? 'Leave empty if you have not set one yet'
                            : 'Enter your password'
                      }
                      autoComplete={mode === 'activate' ? 'new-password' : 'current-password'}
                    />
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={show ? 'Hide password' : 'Show password'}
                      onClick={() => setShow(!show)}
                    >
                      {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </label>}
              </>
            )}
            {(mode !== 'faculty' || health?.local_faculty_access) && (
              <button className="button primary login-submit" disabled={busy}>
                {busy ? <LoaderCircle size={18} className="spin" /> : null}
                {mode === 'activate' ? 'Activate my account' : 'Sign in'}
              </button>
            )}
          </form>
          {mode !== 'faculty' && !health?.hcl_id_only && (
            <div className="activation-line">
              {mode === 'login' ? 'First time here?' : 'Already activated?'}{' '}
              <button
                className="text-btn"
                onClick={() => {
                  setMode(mode === 'login' ? 'activate' : 'login');
                  setError('');
                }}
              >
                {mode === 'login' ? 'Activate your account' : 'Sign in'}
              </button>
            </div>
          )}
          <div className="login-help">
            <ShieldCheck size={19} />
            <p>
              {mode === 'faculty' ? 'Faculty access uses a separate private key. Student HCL IDs do not grant access to these controls.' : health?.hcl_id_only ? (health?.student_passwords ? 'First time? Enter your HCL ID, leave the password empty, then set your password. Forgot it? Ask your instructor to allow a reset.' : 'Temporary access: enter only your HCL ID from the attendance roster. No password is required. Use only your own ID.') : 'Accounts are prepared from the approved attendance roster. For activation or password recovery, contact your instructor.'}
            </p>
          </div>
          {health?.demo_available && (
            <>
              <div className="divider">
                <span>TAKE A LOOK AROUND</span>
              </div>
              <button className="button outline preview-button" onClick={preview} disabled={busy}>
                <Eye size={18} />
                Explore a sample dashboard
              </button>
              <p className="preview-note">
                A sample student account. No real student records are shown.
              </p>
            </>
          )}
          <button
            className="faculty-link"
            onClick={() => {
              setMode(mode === 'faculty' ? 'login' : 'faculty');
              setError('');
            }}
          >
            {mode === 'faculty' ? 'Back to student sign-in' : 'Faculty access'}
          </button>
        </div>
        <footer className="login-footer">
          HCL Training Learning Workspace <span>·</span> Learn with purpose.
        </footer>
      </section>
    </div>
  );
}

function GoogleFaculty({
  clientId,
  onLogin,
  onError,
}: {
  clientId: string;
  onLogin: (r: { access_token: string; role: Auth['role'] }) => void;
  onError: (s: string) => void;
}) {
  useEffect(() => {
    if (!clientId) return;
    const initialize = () => {
      const google = (
        window as unknown as {
          google?: {
            accounts: {
              id: {
                initialize: (o: unknown) => void;
                renderButton: (e: HTMLElement, o: unknown) => void;
              };
            };
          };
        }
      ).google;
      const element = document.getElementById('google-faculty-login');
      if (!google || !element) return;
      google.accounts.id.initialize({
        client_id: clientId,
        callback: async (r: { credential: string }) => {
          try {
            onLogin(await post('/auth/google', r));
          } catch (e) {
            onError((e as Error).message);
          }
        },
      });
      google.accounts.id.renderButton(element, { theme: 'outline', size: 'large' });
    };
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = initialize;
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [clientId]);
  return clientId ? (
    <div id="google-faculty-login" />
  ) : (
    <p className="muted">Faculty Google sign-in must be configured before production access.</p>
  );
}

function Metric({
  title,
  value,
  detail,
  icon,
  tone = '',
}: {
  title: string;
  value: ReactNode;
  detail: ReactNode;
  icon: ReactNode;
  tone?: string;
}) {
  return (
    <article className={`metric ${tone}`}>
      <div className="metric-head">
        <span>{title}</span>
        <div className="metric-icon">{icon}</div>
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function App() {
  const [auth, setAuth] = useState<Auth | null>(null),
    [expired, setExpired] = useState(false);
  useEffect(() => {
    const listener = () => {
      setBearer('');
      setAuth(null);
      setExpired(true);
    };
    window.addEventListener('session-expired', listener);
    return () => window.removeEventListener('session-expired', listener);
  }, []);
  async function logout() {
    try {
      await post('/auth/logout', {});
    } finally {
      setBearer('');
      setAuth(null);
    }
  }
  if (!auth)
    return (
      <>
        {expired && (
          <div className="session-notice" role="status">
            Your sign-in ended after 30 minutes. Sign in again to continue. Quiz answers you typed but did not save are kept on this computer.
          </div>
        )}
        <Login
          onLogin={(a) => {
            setAuth(a);
            setExpired(false);
          }}
        />
      </>
    );
  if (auth.role === 'student' && auth.mustSetPassword)
    return <SetPassword auth={auth} onDone={() => setAuth({ ...auth, mustSetPassword: false })} onLogout={logout} />;
  return auth.role === 'faculty' ? (
    <Faculty auth={auth} onLogout={logout} />
  ) : (
    <StudentWorkspace auth={auth} onLogout={logout} />
  );
}

function SetPassword({ auth, onDone, onLogout }: { auth: Auth; onDone: () => void; onLogout: () => void }) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [show, setShow] = useState(false);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget),
      password = String(form.get('password') || ''),
      again = String(form.get('again') || '');
    setError('');
    if (password !== again) return setError('The two passwords do not match.');
    setBusy(true);
    try {
      await post('/auth/set-password', { password, confirm_owner: form.get('owner') === 'yes' });
      onDone();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="modal-backdrop">
      <section className="activation-modal set-password" role="dialog" aria-modal="true" aria-label="Set your password">
        <span className="success-icon">
          <ShieldCheck size={30} />
        </span>
        <h2>Set your password</h2>
        <p>
          Signed in as <strong>{auth.name}</strong> ({auth.hclId}). From now on you will sign in with your HCL ID
          and this password.
        </p>
        {error && <ErrorBox message={error} />}
        <form onSubmit={save}>
          <label>
            New password
            <div className="password-input">
              <input
                name="password"
                type={show ? 'text' : 'password'}
                required
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                placeholder="At least 8 characters, with a letter and a number"
              />
              <button
                type="button"
                className="icon-btn"
                aria-label={show ? 'Hide password' : 'Show password'}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          <label>
            Type it again
            <input name="again" type={show ? 'text' : 'password'} required minLength={8} maxLength={128} autoComplete="new-password" />
          </label>
          <label className="owner-check">
            <input type="checkbox" name="owner" value="yes" required />
            <span>
              I confirm that this account ({auth.hclId}, {auth.name}) belongs to me. I will not share my password.
            </span>
          </label>
          <button className="button primary login-submit" disabled={busy}>
            {busy ? <LoaderCircle size={18} className="spin" /> : null}
            Save password and continue
          </button>
        </form>
        <button className="text-btn" onClick={onLogout}>
          This is not my account. Sign out
        </button>
      </section>
    </div>
  );
}

// Where a student was when the sign-in ended, so that signing in again returns there.
let lastPlace: { hclId?: string; page: Page; practiceId: string } | null = null;
function StudentWorkspace({ auth, onLogout }: { auth: Auth; onLogout: () => void }) {
  const place = lastPlace?.hclId === auth.hclId && lastPlace?.page === 'practice' ? lastPlace : null;
  const [page, setPage] = useState<Page>(place?.page || 'overview'),
    [chosenPracticeId, setPracticeId] = useState(place?.practiceId || ''),
    [data, setData] = useState<Dashboard | null>(null),
    [error, setError] = useState('');
  const [mobile, setMobile] = useState(false),
    [toast, setToast] = useState(''),
    [search, setSearch] = useState('');
  const [viewer, setViewer] = useState<{ resource: Resource; url: string; error: string } | null>(null);
  // Open the newest published quiz until the student picks another one.
  const practiceId = chosenPracticeId || (['docker-quiz-4', 'docker-quiz-3'].find(id => data?.practice_quizzes?.some(q => q.id === id)) || 'docker-quiz-2');
  useEffect(() => { lastPlace = { hclId: auth.hclId, page, practiceId: chosenPracticeId }; }, [auth.hclId, page, chosenPracticeId]);
  const pdfCache = useRef(new PdfCache()), viewerRequest = useRef(0);
  const closeViewer = () => { viewerRequest.current++; setViewer(null); };
  const load = async () => {
    try {
      setData(await api('/me/dashboard'));
      setError('');
    } catch (e) {
      setError((e as Error).message);
    }
  };
  useEffect(() => {
    void load();
  }, [auth.token]);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(''), 5000);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(
    () => () => {
      if (viewer?.url) URL.revokeObjectURL(viewer.url);
    },
    [viewer?.url],
  );
  useEffect(() => () => { viewerRequest.current++; pdfCache.current.clear(); }, []);
  async function resource(r: Resource) {
    const request = ++viewerRequest.current, isPdf = r.format === 'PDF';
    if (isPdf) {
      setViewer({resource:r, url:'', error:''});
      void preloadPdfViewer().catch(() => {});
    }
    try {
      const fetchFile = () => api<Blob>(`/resources/${r.id}/download`);
      const blob = await (isPdf ? pdfCache.current.get(`${r.id}:${r.view_revision || `${r.version || ''}:${r.byte_length}`}`,fetchFile) : fetchFile());
      if (request !== viewerRequest.current) return;
      const url = URL.createObjectURL(blob);
      if (isPdf) setViewer({resource:r, url, error:''});
      else {
        const a = document.createElement('a');
        a.href = url;
        a.download = r.download_name || `${r.title}.${r.format.toLowerCase()}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 15000);
        setToast('Your resource is ready.');
      }
      if (!data?.demo) {
        // Recording the view must not block the reader or turn an open PDF into an error.
        void post(`/me/resources/${r.id}/viewed`, r.view_revision ? {view_revision:r.view_revision} : {})
          .then(() => { if (request === viewerRequest.current) return load(); })
          .catch(() => { if (request === viewerRequest.current) setToast('The file is open. The portal could not save this view. Reopen the file to try again.'); });
      }
    } catch (e) {
      if (request !== viewerRequest.current) return;
      if (isPdf) setViewer({resource:r,url:'',error:(e as Error).message});
      else setToast((e as Error).message);
    }
  }
  const go = (id: Page) => {
    setPage(id);
    setMobile(false);
    setSearch('');
  };
  return (
    <div className="workspace">
      <aside className={`sidebar ${mobile ? 'mobile-open' : ''}`}>
        <Logo />
        <div className="cohort-switch">
          <span className="cohort-icon">
            <GraduationCap size={19} />
          </span>
          <div>
            <strong>.NET Training</strong>
            <small>
              {data?.student.campus === 'Preview'
                ? 'Learning cohort'
                : `${data?.student.campus || '…'} campus`}
            </small>
          </div>
          <ChevronDown size={15} />
        </div>
        <p className="nav-label">YOUR WORKSPACE</p>
        <nav>
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={page === item.id ? 'nav-item active' : 'nav-item'}
            >
              <item.icon size={19} />
              <span>{item.title}</span>
              {page === item.id && <span className="nav-active-mark" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-note">
          <div className="note-icon">
            <MessageSquare size={20} />
          </div>
          <strong>A question is a good start.</strong>
          <p>Need help signing in or submitting your work? Talk to your instructor.</p>
        </div>
        <div className="sidebar-profile">
          <span className="avatar">{initials(data?.student.name || '…')}</span>
          <div>
            <strong>{data?.student.name || 'Loading…'}</strong>
            <small>{data?.student.hcl_id}</small>
          </div>
          <button className="icon-btn" onClick={onLogout} title="Sign out" aria-label="Sign out">
            <LogOut size={18} />
          </button>
        </div>
      </aside>
      {mobile && (
        <button
          className="sidebar-shade"
          aria-label="Close navigation"
          onClick={() => setMobile(false)}
        />
      )}
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-btn mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobile(true)}
            >
              <Menu size={22} />
            </button>
            <span>My workspace</span>
            <ChevronRight size={14} />
            <strong>{nav.find((n) => n.id === page)?.title}</strong>
          </div>
          <div className="topbar-right">
            <span className="today">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                timeZone: 'Asia/Kolkata',
              })}
            </span>
            <span className="avatar small">{initials(data?.student.name || '…')}</span>
          </div>
        </header>
        {data?.demo && (
          <div className="environment-banner">
            <Eye size={16} />
            <span>
              <strong>Sample workspace.</strong> This student and attendance are illustrative.
              Course guides and exercise packs are real.
            </span>
            <button onClick={onLogout}>Use my HCL ID</button>
          </div>
        )}
        {data && !data.demo && data.storage_mode === 'local-development' && (
          <div className="environment-banner local">
            <ShieldCheck size={16} />
            <span>
              Local development · Your profile uses the imported attendance snapshot. Google
              write-through is not connected yet.
            </span>
          </div>
        )}
        {data && !data.demo && data.identity_verified === false && (
          <div className="environment-banner local">
            <ShieldCheck size={16} />
            <span>Temporary HCL ID access · Identity is unverified. Use only your own ID. Practice scores are not official marks.</span>
          </div>
        )}
        <div className="page-content">
          {error ? (
            <>
              <ErrorBox message={error} />
              <button className="button outline" onClick={load}>
                Try again
              </button>
            </>
          ) : !data ? (
            <Busy />
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">
                    {page === 'overview'
                      ? 'A LITTLE PROGRESS, EVERY DAY'
                      : '.NET TRAINING WORKSPACE'}
                  </span>
                  <h1>
                    {page === 'overview'
                      ? `Hello, ${data.student.name.split(' ')[0]}.`
                      : nav.find((n) => n.id === page)?.title}
                  </h1>
                  <p>
                    {
                      {
                        overview: 'Your learning, your work and your next step — all in one place.',
                        journey: 'Follow each step. Build your skills.',
                        learning:
                          'Understand the concepts. Follow the guide. Build something that works.',
                        practice: 'Check your understanding before you take the next step.',
                        attendance: 'A clear record of the sessions you attended.',
                        submissions: 'Your practical work, instructor feedback and improvements.',
                        projects: 'Your team, your milestones and the work you build together.',
                      }[page]
                    }
                  </p>
                </div>
                {page === 'overview' && (
                  <div className="heading-chip">
                    <span className="dot" />
                    {data.student.training_batch}
                  </div>
                )}
              </div>
              {page === 'overview' && <Overview data={data} go={go} openResource={resource} />}
              {page === 'overview' && <button className="button outline" onClick={() => go('journey')}>View my learning milestones</button>}
              {page === 'journey' && <StudentJourney resources={data.resources} onResource={resource} onChange={load} onPractice={(id)=>{setPracticeId(id);go('practice');}} />}
              {page === 'learning' && (
                <Library
                  data={data}
                  search={search}
                  setSearch={setSearch}
                  openResource={resource}
                />
              )}
              {page === 'attendance' && <AttendancePage data={data} onChange={load} />}
              {page === 'submissions' && (
                data.journey ? <StudentJourney resources={data.resources} onResource={resource} onChange={load} onPractice={(id)=>{setPracticeId(id);go('practice');}} /> : <SubmissionsPage data={data} reload={load} notify={setToast} />
              )}
              {page === 'practice' && <PracticePage key={practiceId} quizId={practiceId} data={data} reload={load} onSelect={setPracticeId} />}
              {page === 'projects' && <StudentProjects onChange={load} />}
              <footer className="workspace-footer">
                <span>HCL Training · Learning Workspace</span>
                <span>
                  {data.demo
                    ? 'Preview account · no personal student data'
                    : `HCL ID ${data.student.hcl_id} · Personal view`}
                </span>
              </footer>
            </>
          )}
        </div>
      </main>
      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} />
          {toast}
          <button
            className="icon-btn"
            aria-label="Dismiss notification"
            onClick={() => setToast('')}
          >
            <X size={16} />
          </button>
        </div>
      )}
      {viewer && (
        <div className="modal-backdrop" onClick={closeViewer}>
          <section
            className="pdf-modal"
            role="dialog"
            aria-modal="true"
            aria-label={viewer.resource.title}
            onClick={(e) => e.stopPropagation()}
          >
            <header>
              <strong>{viewer.resource.title}</strong>
              <div>
                {viewer.url && <a
                  className="button small outline"
                  href={viewer.url}
                  download={viewer.resource.download_name || `${viewer.resource.title}.pdf`}
                >
                  <Download size={15} />
                  Download
                </a>}
                <button
                  className="icon-btn"
                  aria-label="Close guide"
                  onClick={closeViewer}
                >
                  <X size={21} />
                </button>
              </div>
            </header>
            {viewer.error ? <div className="pdf-fetch-status"><p role="alert">{viewer.error}</p><button className="button outline" onClick={()=>resource(viewer.resource)}>Try again</button></div> : viewer.url ?
              <Suspense fallback={<Busy text="Opening guide reader…" />}>
                <PdfViewer key={viewer.url} title={viewer.resource.title} url={viewer.url} />
              </Suspense> : <div className="pdf-fetch-status" role="status"><LoaderCircle className="spin" size={26}/><strong>Opening PDF…</strong><span>{bytes(viewer.resource.byte_length)}</span><ul><li>The first open can take longer for a large file.</li><li>Reopen it during this login to use the saved copy.</li><li>Keep this window open while the file loads.</li></ul></div>}
          </section>
        </div>
      )}
    </div>
  );
}

function Overview({
  data: d,
  go,
  openResource,
}: {
  data: Dashboard;
  go: (p: Page) => void;
  openResource: (r: Resource) => void;
}) {
  const attended = d.attendance.percentage;
  return (
    <>
      <section className="overview-hero">
        <div>
          <Pill tone="hero-pill">
            <Sparkles size={13} />
            LEARN BY DOING
          </Pill>
          <h2>
            Turn what you learn
            <br />
            into something that works.
          </h2>
          <p>
            Your final Docker guides and Parts 1–4 hands-on activities are ready.
            <br className="desktop-only" />
            Start with a guide, then put the idea into practice.
          </p>
          <button className="button hero-button" onClick={() => go('learning')}>
            <BookOpen size={17} />
            Explore my learning
          </button>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <div className="code-window">
            <div className="code-dots">
              <i />
              <i />
              <i />
              <span>your-next-step.cs</span>
            </div>
            <div className="code-lines">
              <p>
                <span>public</span> class <b>YourProgress</b>
              </p>
              <p>{'{'}</p>
              <p>&nbsp;&nbsp;Learn();</p>
              <p>&nbsp;&nbsp;Build();</p>
              <p>
                &nbsp;&nbsp;<em>KeepImproving();</em>
              </p>
              <p>{'}'}</p>
            </div>
          </div>
          <div className="hero-check">
            <CheckCircle2 size={20} />
            <div>
              <strong>Small steps. Real progress.</strong>
              <span>One working idea at a time.</span>
            </div>
          </div>
        </div>
      </section>
      <div className="metrics-grid">
        <Metric
          title="My attendance"
          value={attended === null ? '—' : `${attended.toFixed(0)}%`}
          detail={`${d.attendance.counted ?? d.attendance.present} of ${d.attendance.eligible} eligible sessions${d.attendance.provisional ? ' · provisional' : ''}`}
          icon={<CalendarDays size={20} />}
          tone="teal"
        />
        <Metric
          title={d.journey ? 'Milestone progress' : 'Practical progress'}
          value={
            <>
              {d.journey?.completed ?? d.learning.completed}
              <span> / {d.journey?.assigned ?? d.learning.required}</span>
            </>
          }
          detail={d.journey ? 'Accepted work and completed practice' : 'Instructor-accepted practicals'}
          icon={<ClipboardCheck size={20} />}
          tone="violet"
        />
        <Metric
          title="Learning resources"
          value={d.resources.length}
          detail={`${new Set(d.resources.map(r=>r.module_id)).size} published module(s) · final materials`}
          icon={<BookOpen size={20} />}
          tone="blue"
        />
        <Metric
          title="My submissions"
          value={d.submissions.length + (d.journey?.submitted || 0)}
          detail={
            d.submissions.some((s) => s.state === 'CHANGES_REQUESTED')
              ? 'Feedback is ready to review'
              : 'Every improvement starts with a first version'
          }
          icon={<FolderOpen size={20} />}
          tone="amber"
        />
      </div>
      <div className="overview-columns">
        <div>
          <section className="panel learning-panel">
            <div className="panel-heading">
              <div>
                <h2>Continue learning</h2>
                <p>Your current learning modules</p>
              </div>
              <button className="text-btn" onClick={() => go('learning')}>
                View library
              </button>
            </div>
            {d.modules.filter(m=>d.resources.some(r=>r.module_id===m.id)).map((m) => (
              <article className="module-row" key={m.id}>
                <span className={`module-icon ${m.color}`}>
                  <Code2 size={25} />
                </span>
                <div className="module-copy">
                  <small>MODULE {m.number}</small>
                  <h3>{m.title}</h3>
                  <p>{m.tag}</p>
                  <div className="module-meta">
                    <span>
                      <FileText size={13} />
                      {d.resources.filter((r) => r.module_id === m.id).length} resources
                    </span>
                    {d.resources.some(r=>r.module_id===m.id&&resourceFolder(r)==='Hands-on') && <span>
                      <ClipboardCheck size={13} />
                      Hands-on included
                    </span>}
                  </div>
                </div>
                <button
                  className="circle-button"
                  aria-label={`Open ${m.title}`}
                  onClick={() => {
                    const r = d.resources.find((r) => r.module_id === m.id && r.format === 'PDF');
                    if (r) openResource(r);
                  }}
                >
                  <BookOpen size={17} />
                </button>
              </article>
            ))}
          </section>
          <section className="panel next-step">
            <div className="next-step-icon">
              <ClipboardCheck size={25} />
            </div>
            <div>
              <h3>Your work deserves a first version.</h3>
              <p>Finished a hands-on exercise? Share your code and what you learned.</p>
            </div>
            <button className="button outline small" onClick={() => go('submissions')}>
              Submit practical
            </button>
          </section>
        </div>
        <div>
          <section className="panel attendance-card">
            <div className="panel-heading">
              <h2>Attendance at a glance</h2>
              <CalendarDays size={18} />
            </div>
            <div
              className="attendance-ring"
              style={{
                background: `conic-gradient(var(--teal) ${(attended || 0) * 3.6}deg, #e8efef 0deg)`,
              }}
            >
              <div>
                <strong>{attended === null ? '—' : `${Math.round(attended)}%`}</strong>
                <span>attendance</span>
              </div>
            </div>
            <div className="attendance-legend">
              <span>
                <i className="legend-dot present" />
                Present <strong>{d.attendance.present}</strong>
              </span>
              <span>
                <i className="legend-dot absent" />
                Absent <strong>{d.attendance.absent}</strong>
              </span>
            </div>
            <button className="subtle-link" onClick={() => go('attendance')}>
              See my session history
            </button>
          </section>
          <section className="panel timeline-card">
            <h2>Recent sessions</h2>
            {d.attendance.records
              .slice(-3)
              .reverse()
              .map((r) => (
                <div className="timeline-item" key={r.session_id||r.date}>
                  <span className={`timeline-dot ${r.status.toLowerCase()}`} />
                  <div>
                    <strong>{fmtDate(r.date, true)}</strong>
                    <small>Training session</small>
                  </div>
                  <Pill tone={r.status === 'PRESENT' ? 'teal' : r.status === 'ABSENT' ? 'red' : ''}>
                    {label(r.status)}
                  </Pill>
                </div>
              ))}
          </section>
        </div>
      </div>
    </>
  );
}

function Library({
  data,
  search,
  setSearch,
  openResource,
}: {
  data: Dashboard;
  search: string;
  setSearch: (s: string) => void;
  openResource: (r: Resource) => void;
}) {
  const [filter, setFilter] = useState('All resources');
  const resources = data.resources.filter(
    (r) =>
      (filter === 'All resources' || resourceFolder(r) === filter) &&
      `${r.title} ${r.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="library-toolbar">
        <div className="filter-tabs">
          {['All resources', ...RESOURCE_FOLDERS].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'selected' : ''}>
              {f !== 'All resources' && <FolderOpen size={14} aria-hidden="true" />} {f} ({f==='All resources'?data.resources.length:data.resources.filter(r=>resourceFolder(r)===f).length})
            </button>
          ))}
        </div>
        <label className="search-box">
          <Search size={18} />
          <input
            aria-label="Search learning resources"
            placeholder="Search resources…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      {data.modules.map((m) => {
        const rows = resources.filter((r) => r.module_id === m.id);
        return rows.length ? (
          <section className="library-module" key={m.id}>
            <div className="section-heading">
              <span className={`module-icon compact ${m.color}`}>
                <Code2 size={21} />
              </span>
              <div>
                <span className="eyebrow">MODULE {m.number}</span>
                <h2>{m.title}</h2>
              </div>
            </div>
            <div className="resource-grid">
              {rows.map((r) => (
                <article className="resource-card" key={r.id}>
                  <div className="resource-card-top">
                    <div className={`resource-icon ${r.format === 'ZIP' ? 'violet' : 'teal'}`}>
                      {r.format === 'ZIP' ? <Code2 size={25} /> : <FileText size={25} />}
                    </div>
                    <Pill>{resourceFolder(r)}</Pill>
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                  {(r.release_label || r.version) && <small>{r.release_label || `Version ${r.version}`}</small>}
                  {data.progress.some(p => p.resource_id === r.id) && (
                    <small>{data.progress.find(p => p.resource_id === r.id)?.current_version ? 'Viewed current version' : 'Earlier view recorded · open this version to update'}</small>
                  )}
                  <div className="resource-bottom">
                    <span>
                      {r.format} <i />
                      {bytes(r.byte_length)}
                    </span>
                    <button className="button outline small" onClick={() => openResource(r)}>
                      {r.format === 'PDF' ? <Eye size={15} /> : <Download size={15} />}
                      {r.format === 'PDF' ? 'Open guide' : 'Download'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null;
      })}
      {!resources.length && (
        <section className="panel">
          <Empty icon={<FolderOpen size={30} />} title={filter==='Books'&&!search?'No books published yet':'No matching resources'}>
            {filter==='Books'&&!search?'This directory is ready for finalized books when they are added.':'Try a different directory or clear your search.'}
          </Empty>
        </section>
      )}
    </>
  );
}

function AttendancePage({ data, onChange }: { data: Dashboard; onChange: () => Promise<void> }) {
  const a = data.attendance;
  function exportCsv() {
    const rows = [
      ['HCL ID', 'Date', 'Module', 'Faculty', 'Duration (hours)', 'Status'],
      ...a.records.map((r) => [data.student.hcl_id, r.date, r.module_id?`Module ${r.module_id.slice(1)}`:'Earlier attendance',r.faculty_name||'',r.duration_hours?String(r.duration_hours):'',r.status]),
    ];
    const csv = rows
      .map((row) => row.map((v) => `"${(/^[=+@-]/.test(v)?"'"+v:v).replaceAll('"', '""')}"`).join(','))
      .join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'my-attendance.csv';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <div className="metrics-grid attendance-metrics">
        <Metric
          title="Attendance"
          value={a.percentage === null ? '—' : `${a.percentage.toFixed(1)}%`}
          detail={`${a.counted ?? a.present} / ${a.eligible} eligible sessions${a.penalty ? ` · ${a.penalty} deducted as a penalty` : ''}`}
          icon={<CalendarDays size={20} />}
          tone="teal"
        />
        <Metric
          title="Present"
          value={a.present}
          detail="Sessions attended"
          icon={<CheckCircle2 size={20} />}
          tone="teal"
        />
        <Metric
          title="Absent"
          value={a.absent}
          detail="Marked absent in the source"
          icon={<CalendarDays size={20} />}
          tone="amber"
        />
        <Metric
          title="Unmarked"
          value={a.unmarked}
          detail={a.provisional ? 'Attendance is provisional' : 'No pending marks'}
          icon={<ClipboardCheck size={20} />}
          tone="violet"
        />
      </div>
      {data.attendance_requests && <StudentRequests initial={data.attendance_requests} onChange={onChange} />}
      <section className="panel" style={{ marginTop: 24 }}>
        <div className="panel-heading">
          <div>
            <h2>Session history</h2>
            <p>
              {data.demo
                ? 'Sample attendance for the preview account'
                : 'Imported from the approved attendance sheet'}
            </p>
          </div>
          <button className="button small outline" onClick={exportCsv}>
            <Download size={16} />
            Export my attendance
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Session date</th>
                <th>Campus</th>
                <th>Status</th>
                <th>Record</th>
              </tr>
            </thead>
            <tbody>
              {a.records.map((r) => (
                <tr key={r.session_id||r.date}>
                  <td>
                    <strong>{fmtDate(r.date)}</strong>
                  </td>
                  <td>{data.student.campus}</td>
                  <td>
                    <Pill
                      tone={r.status === 'PRESENT' ? 'teal' : r.status === 'ABSENT' ? 'red' : ''}
                    >
                      {label(r.status)}
                    </Pill>
                  </td>
                  <td className="muted">{r.module_id?`Module ${r.module_id.slice(1)} · ${r.faculty_name}${r.duration_hours?` · ${r.duration_hours} hr`:''}`:data.demo ? 'Sample record' : 'Earlier attendance'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footnote">
          Blank entries stay unmarked. Holidays and no-class records are excluded. Contact your
          instructor if a record needs correction.
        </div>
      </section>
    </>
  );
}

function SubmissionsPage({
  data,
  reload,
  notify,
}: {
  data: Dashboard;
  reload: () => Promise<void>;
  notify: (s: string) => void;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setError('');
    try {
      await api('/me/practicals', { method: 'POST', body: new FormData(form) });
      form.reset();
      await reload();
      notify('Your practical was submitted for instructor review.');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="submissions-layout">
      <section className="panel submission-form">
        <div className="panel-heading">
          <div>
            <h2>Share your practical work</h2>
            <p>Include what you built and how you checked it.</p>
          </div>
          <Upload size={20} />
        </div>
        {error && <ErrorBox message={error} />}
        <form onSubmit={submit}>
          <label>
            Practical
            <select name="practical_id" required defaultValue="">
              <option value="" disabled>
                Choose a practical
              </option>
              {data.practicals.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            What did you build and verify?
            <textarea
              name="explanation"
              required
              minLength={20}
              maxLength={10000}
              rows={5}
              placeholder="Describe your changes, checks, and anything you would improve…"
            />
          </label>
          <label>
            GitHub repository or commit link <span className="optional">optional</span>
            <input name="repository_url" type="url" placeholder="https://github.com/…" />
          </label>
          <label>
            Supporting file <span className="optional">optional · up to 2 MiB</span>
            <input name="file" type="file" />
          </label>
          {data.demo && (
            <p className="inline-note">
              Sign in with your activated HCL ID to submit your own work.
            </p>
          )}
          <button className="button primary" disabled={busy || data.demo}>
            {busy ? <LoaderCircle className="spin" size={17} /> : <Upload size={17} />}Submit for
            review
          </button>
        </form>
      </section>
      <section className="panel">
        <div className="panel-heading">
          <h2>My submission history</h2>
          <Pill>{data.submissions.length}</Pill>
        </div>
        {!data.submissions.length ? (
          <Empty icon={<FolderOpen size={30} />} title="Your work will appear here.">
            Submit a first version to start a conversation with your instructor.
          </Empty>
        ) : (
          <div className="submission-list">
            {[...data.submissions].reverse().map((s) => (
              <article key={s.submission_id}>
                <div>
                  <h3>{data.practicals.find((p) => p.id === s.practical_id)?.title}</h3>
                  <Pill tone={s.state === 'ACCEPTED' ? 'teal' : 'amber'}>{label(s.state)}</Pill>
                </div>
                <small>Submitted {fmtDate(s.submitted_at)}</small>
                {s.feedback && (
                  <blockquote>
                    <MessageSquare size={16} />
                    <span>{s.feedback}</span>
                  </blockquote>
                )}
                <span className="receipt-label">
                  <ShieldCheck size={13} />
                  Source evidence recorded
                </span>
                {s.attachment_name && (
                  <button
                    className="text-btn attachment-link"
                    type="button"
                    onClick={() =>
                      downloadAttachment(s.submission_id, s.attachment_name!).catch((e) =>
                        notify(e.message),
                      )
                    }
                  >
                    Download supporting file
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function PracticePage({ data, reload, quizId, onSelect }: { data: Dashboard; reload: () => Promise<void>; quizId: string; onSelect: (id: string) => void }) {
  const quizList = data.practice_quizzes || [];
  const selectedQuiz = quizList.find(q => q.id === quizId);
  const [questions, setQuestions] = useState<Question[] | null>(null),
    [lab, setLab] = useState<LabQuizData | null>(null),
    [quizVersion, setQuizVersion] = useState('1'),
    [quizTitle, setQuizTitle] = useState(selectedQuiz?.title || (quizId === 'docker-quiz-3' ? 'Quiz 3 - Docker command results' : quizId === 'docker-quiz-2' ? 'Quiz 2 - Docker in practice' : quizId === 'docker-module18-final' ? 'Quiz 1 - Docker Parts 1-4' : 'Module 18 Docker practice')),
    [answers, setAnswers] = useState<Record<string, number>>({}),
    [result, setResult] = useState<PracticeResult | null>(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function start() {
    setBusy(true);
    setError('');
    try {
      const r = await api<{ questions: Question[]; version?: string; title: string; lab?: boolean }>(quizId === 'taskboard-foundations' ? '/practice' : `/practice/${quizId}`);
      if (r.lab) { setLab(r as LabQuizData); setQuizTitle(r.title); return; }
      setQuestions(r.questions);
      setQuizVersion(r.version || '1');
      setQuizTitle(r.title);
      setAnswers({});
      setResult(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      setResult(await post('/practice/submit', { answers, quiz_id: quizId, quiz_version: quizVersion }));
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      {error && <ErrorBox message={error} />}
      {quizList.length > 1 && <label className="panel">Choose a quiz
        <select value={quizId} onChange={e => onSelect(e.target.value)}>
          {quizList.map(q => <option key={q.id} value={q.id}>{q.title} ({q.question_count} {q.intro ? 'tasks' : 'questions'})</option>)}
        </select>
      </label>}
      <section className="practice-intro panel">
        <span className="practice-icon">
          <Code2 size={29} />
        </span>
        <div>
          <Pill tone="teal">Ungraded practice</Pill>
          <h2>{quizTitle}</h2>
          <p>
            {selectedQuiz?.intro ? selectedQuiz.intro : quizId === 'docker-quiz-3' ? 'Answer 20 practical scenarios. Read each command and its result. Predict the output, find the fault or choose the next command. Reach 14/20. Submit to save your result and see the fixes. No files or written answers are needed.' : quizId === 'docker-quiz-2' ? 'Answer 20 practical scenarios. Read the commands, output and code. Reach 14/20. Submit to save your result and see the fixes. No files or written answers are needed.' : quizId === 'docker-module18-final' ? 'Answer 30 questions from Hands-on Parts 1-4. Read commands, Dockerfiles and error scenarios. Reach 21/30. Submit to see the answers and fixes.' : 'Practise from the course resources. Submit to see the answers and fixes.'}
          </p>
        </div>
        {!questions && !lab && (
          <button className="button primary" disabled={busy} onClick={start}>
            {selectedQuiz?.intro ? 'Open the tasks' : 'Start practising'}
          </button>
        )}
      </section>
      {lab && <LabQuiz quiz={lab} passPercent={selectedQuiz?.pass_percent || 70} onSaved={reload} />}
      {questions && (
        <form className="practice-form" onSubmit={submit}>
          {result && (
            <div className="result-banner">
              <CheckCircle2 size={27} />
              <div>
                <strong>
                  {result.score} / {result.maximum} correct
                </strong>
                {!!result.pass_percent && <p>{result.passed ? 'Completion target met.' : `Reach ${result.pass_percent}% to complete this checkpoint. You can retry.`} Your best attempt for this quiz/version determines completion.</p>}
                <p>
                  {result.saved
                    ? 'Practice result saved. This does not count towards official marks.'
                    : 'Sample result only. Sign in with your HCL ID to save your progress.'}
                </p>
              </div>
              <button type="button" className="button small outline" onClick={start}>
                Try again
              </button>
            </div>
          )}
          {questions.map((q, i) => {
            const check = result?.checks.find((c) => c.question_id === q.id);
            return (
              <section className="panel question-card" key={q.id}>
                <div className="question-meta">
                  <span>
                    QUESTION {i + 1} OF {questions.length}
                  </span>
                  <Pill>{q.topic}</Pill>
                </div>
                <h3>{q.prompt}</h3>
                {q.code && <pre className="practice-code"><code>{q.code}</code></pre>}
                <div className="answer-options">
                  {q.options.map((option, index) => (
                    <label
                      key={option}
                      className={`answer-option ${answers[q.id] === index ? 'chosen' : ''} ${check && check.answer === index ? 'correct' : ''}`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        required
                        checked={answers[q.id] === index}
                        disabled={!!result}
                        onChange={() => setAnswers({ ...answers, [q.id]: index })}
                        value={index}
                      />
                      <span>{option}</span>
                      {check && check.answer === index && <CheckCircle2 size={18} />}
                    </label>
                  ))}
                </div>
                {check && (
                  <div className={`answer-explanation ${check.correct ? 'right' : ''}`}>
                    <strong>{check.correct ? 'Correct.' : 'A useful one to revisit.'}</strong>{' '}
                    {check.explanation}
                  </div>
                )}
              </section>
            );
          })}
          {!result && (
            <button className="button primary" disabled={busy}>
              {busy && <LoaderCircle size={17} className="spin" />}Check my answers
            </button>
          )}
        </form>
      )}
      {!questions && !lab && (
        <section className="panel scheduled-tests">
          <div className="panel-heading">
            <h2>Scheduled tests</h2>
            <Pill>No tests published</Pill>
          </div>
          <Empty icon={<ShieldCheck size={29} />} title="Your scheduled tests will appear here.">
            Formal tests stay unpublished until the exam configuration and local coding runner are
            approved.
          </Empty>
        </section>
      )}
      {!!data.grades.length && (
        <section className="panel practice-history">
          <div className="panel-heading">
            <h2>Practice history</h2>
          </div>
          {[...data.grades].reverse().map((g) => (
            <div className="history-row" key={g.grade_id}>
              <div>
                <strong>{g.title}</strong>
                <small>{fmtDate(g.submitted_at)}</small>
              </div>
              <strong>
                {g.score} / {g.maximum}
              </strong>
              <Pill>Practice only</Pill>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function Faculty({ auth, onLogout }: { auth: Auth; onLogout: () => void }) {
  const [students, setStudents] = useState<Student[]>([]),
    [submissions, setSubmissions] = useState<Submission[]>([]),
    [page, setPage] = useState<'roster' | 'reviews' | 'learning' | 'attendance' | 'requests' | 'projects' | 'accounts'>('roster'),
    [search, setSearch] = useState(''),
    [campus, setCampus] = useState('All campuses'),
    [error, setError] = useState(''),
    [storage, setStorage] = useState(''),
    [notice, setNotice] = useState(''),
    [busy, setBusy] = useState(false),
    [activation, setActivation] = useState<{ student: Student; token: string } | null>(null);
  async function load() {
    try {
      const r = await api<{ students: Student[]; storage_mode: string }>('/admin/students');
      setStudents(r.students);
      setStorage(r.storage_mode);
      const s = await api<{ submissions: Submission[] }>('/admin/submissions');
      setSubmissions(s.submissions);
    } catch (e) {
      setError((e as Error).message);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  async function issue(student: Student) {
    setBusy(true);
    setError('');
    try {
      const r = await post<{ activation_token: string }>(
        `/admin/students/${student.student_id}/activation`,
        { identity_verified: true },
      );
      setActivation({ student, token: r.activation_token });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function setReset(student: Student, allow: boolean) {
    setBusy(true);
    setError('');
    try {
      await post(`/admin/students/${student.student_id}/password-reset`, { allow });
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function review(event: FormEvent<HTMLFormElement>, s: Submission) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      await post(`/admin/submissions/${s.submission_id}/review`, {
        state: form.get('state'),
        feedback: form.get('feedback'),
      });
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const filtered = students.filter(
    (s) =>
      (campus === 'All campuses' || s.campus === campus) &&
      `${s.name} ${s.hcl_id}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="faculty-workspace">
      <header className="faculty-header">
        <Logo />
        <Pill tone="teal">Faculty workspace</Pill>
        <button className="button small outline" onClick={onLogout}>
          <LogOut size={16} />
          Sign out
        </button>
      </header>
      <main className="faculty-content">
        <div className="page-heading">
          <div>
            <span className="eyebrow">SUPPORT EVERY NEXT STEP</span>
            <h1>Your training cohort.</h1>
            <p>Attendance, learning resources, milestones, evidence, marks and reports.</p>
          </div>
        </div>
        <div className="environment-banner local">
          <ShieldCheck size={16} />
          <span>
            {storage === 'google-sheets-drive'
              ? 'Google Sheets & Drive persistence is connected.'
              : 'Local development · Real attendance imported; Google write-through is not connected yet.'}
          </span>
        </div>
        {error && <ErrorBox message={error} />}
        <div className="metrics-grid faculty-metrics">
          <Metric
            title="Student profiles"
            value={students.length}
            detail="Unique HCL IDs from the attendance sheet"
            icon={<Users size={20} />}
            tone="teal"
          />
          <Metric
            title="GU campus"
            value={students.filter((s) => s.campus === 'GU').length}
            detail=".NET training roster"
            icon={<GraduationCap size={20} />}
            tone="blue"
          />
          <Metric
            title="GCET campus"
            value={students.filter((s) => s.campus === 'GCET').length}
            detail=".NET training roster"
            icon={<GraduationCap size={20} />}
            tone="violet"
          />
          <Metric
            title="Awaiting review"
            value={submissions.filter((s) => s.state === 'SUBMITTED').length}
            detail="Practical submissions"
            icon={<ClipboardCheck size={20} />}
            tone="amber"
          />
        </div>
        <div className="filter-tabs faculty-tabs">
          <button className={page === 'roster' ? 'selected' : ''} onClick={() => setPage('roster')}>
            Student roster
          </button>
          <button
            className={page === 'reviews' ? 'selected' : ''}
            onClick={() => setPage('reviews')}
          >
            Practical reviews
          </button>
          <button className={page === 'learning' ? 'selected' : ''} onClick={() => setPage('learning')}>Learning & reports</button>
          <button className={page === 'attendance' ? 'selected' : ''} onClick={() => setPage('attendance')}>Class attendance</button>
          <button className={page === 'requests' ? 'selected' : ''} onClick={() => setPage('requests')}>Attendance requests</button>
          <button className={page === 'projects' ? 'selected' : ''} onClick={() => setPage('projects')}>Project pods</button>
          <button className={page === 'accounts' ? 'selected' : ''} onClick={() => setPage('accounts')}>Faculty accounts</button>
        </div>
        {page === 'accounts' ? <FacultyAccounts auth={auth} onLogout={()=>void onLogout()}/> : page === 'roster' ? (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2>Student profiles</h2>
                <p>Use Class attendance to record dates, durations and marks. Refresh imports from the <a href="https://docs.google.com/spreadsheets/d/1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs/edit" target="_blank" rel="noreferrer">read-only roster source</a> while preserving portal-saved classes.</p>
              </div>
              {storage === 'google-sheets-drive' && (
                <button
                  className="button small outline"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    setError('');
                    setNotice('');
                    try {
                      const r = await post<{ skipped?: { campus: string; heading: string; reason: string }[] }>('/admin/roster/sync', {});
                      const list = (reason: string) => (r.skipped || []).filter((s) => s.reason === reason).map((s) => `${s.campus} ${s.heading}`).join(', ');
                      const bad = list('unreadable'), saved = list('saved');
                      setNotice('Attendance roster refreshed.' + (bad ? ` Not imported, because the date heading is unclear: ${bad}. Use day-month-year with dashes, for example 24-12-2026.` : '') + (saved ? ` Not imported, because the class is already saved in the portal: ${saved}.` : ''));
                      await load();
                    } catch (e) {
                      setError((e as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Refresh attendance roster
                </button>
              )}
            </div>
            {notice && <p role="status">{notice}</p>}
            <div className="faculty-roster-tools">
              <label className="search-box">
                <Search size={17} />
                <input
                  placeholder="Search name or HCL ID…"
                  aria-label="Search students"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              <select
                aria-label="Filter campus"
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
              >
                {['All campuses', 'GU', 'GCET'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>HCL ID</th>
                    <th>Campus</th>
                    <th>Attendance</th>
                    <th>Account</th>
                    <th>Password</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr key={s.student_id}>
                      <td>
                        <strong>{s.name}</strong>
                      </td>
                      <td className="mono">{s.hcl_id}</td>
                      <td>{s.campus}</td>
                      <td>
                        {s.attendance?.counted ?? s.attendance?.present} / {s.attendance?.eligible}
                        {!!s.attendance?.penalty && <small> ({s.attendance.penalty} deducted)</small>}
                      </td>
                      <td>
                        <Pill tone={s.account_state === 'ACTIVE' ? 'teal' : ''}>
                          {label(s.account_state || '')}
                        </Pill>
                      </td>
                      <td>
                        {s.account_state === 'ID_ONLY' ? (
                          <PasswordCell student={s} busy={busy} onChange={setReset} />
                        ) : (
                          <ActivationButton student={s} busy={busy} issue={issue} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : page === 'reviews' ? (
          <section className="panel">
            <div className="panel-heading">
              <h2>Practical reviews</h2>
              <Pill>{submissions.length}</Pill>
            </div>
            {!submissions.length ? (
              <Empty icon={<ClipboardCheck size={30} />} title="Ready for the first submission.">
                Students' practical evidence will appear here after they submit.
              </Empty>
            ) : (
              submissions.map((s) => (
                <article className="faculty-review" key={s.submission_id}>
                  <div className="panel-heading">
                    <div>
                      <h3>{s.student?.name}</h3>
                      <p>
                        {s.student?.hcl_id} · {s.practical_id}
                      </p>
                    </div>
                    <Pill tone={s.state === 'ACCEPTED' ? 'teal' : 'amber'}>{label(s.state)}</Pill>
                  </div>
                  <p className="submitted-explanation">{s.explanation}</p>
                  {s.attachment_name && (
                    <button
                      className="button small outline attachment-link"
                      type="button"
                      onClick={() =>
                        downloadAttachment(s.submission_id, s.attachment_name!).catch((e) =>
                          setError(e.message),
                        )
                      }
                    >
                      <Download size={15} />
                      Download supporting file
                    </button>
                  )}
                  {s.repository_url && (
                    <a href={s.repository_url} target="_blank" rel="noreferrer">
                      View repository
                    </a>
                  )}
                  <form onSubmit={(e) => review(e, s)}>
                    <label>
                      Feedback
                      <textarea
                        name="feedback"
                        defaultValue={s.feedback}
                        maxLength={3000}
                        rows={3}
                        placeholder="What worked? What should improve?"
                      />
                    </label>
                    <div className="review-actions">
                      <select name="state" defaultValue="ACCEPTED">
                        <option value="ACCEPTED">Accept practical</option>
                        <option value="CHANGES_REQUESTED">Request improvements</option>
                      </select>
                      <button className="button primary small" disabled={busy}>
                        Save review
                      </button>
                    </div>
                  </form>
                </article>
              ))
            )}
          </section>
        ) : page === 'attendance' ? <FacultyAttendance auth={auth} onSaved={load} /> : page === 'requests' ? <FacultyRequests onChange={load} /> : page === 'projects' ? <FacultyProjects /> : <FacultyJourney />}
        <footer className="workspace-footer">
          <span>HCL Training · Faculty workspace</span>
          <span>Roster records remain private.</span>
        </footer>
      </main>
      {activation && (
        <div className="modal-backdrop">
          <section
            className="activation-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Private activation code"
          >
            <span className="success-icon">
              <ShieldCheck size={30} />
            </span>
            <h2>Give this code privately.</h2>
            <p>
              For <strong>{activation.student.name}</strong>
              <br />
              <span className="mono">{activation.student.hcl_id}</span>
            </p>
            <div className="activation-code">{activation.token}</div>
            <p className="muted">
              Shown once. Expires in 24 hours. The student uses “Activate your account” to set an
              individual password. Do not share this code with the class.
            </p>
            <button className="button primary" onClick={() => setActivation(null)}>
              Done
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

function PasswordCell({
  student,
  busy,
  onChange,
}: {
  student: Student;
  busy: boolean;
  onChange: (s: Student, allow: boolean) => void;
}) {
  const status = student.password_status || 'NOT_SET';
  return (
    <div className="password-cell">
      <Pill tone={status === 'SET' ? 'teal' : status === 'RESET_ALLOWED' ? 'amber' : ''}>
        {status === 'SET' ? 'Password set' : status === 'RESET_ALLOWED' ? 'Reset allowed' : 'Not set'}
      </Pill>
      {status === 'SET' && (
        <button className="button small outline" disabled={busy} onClick={() => onChange(student, true)}>
          Allow reset
        </button>
      )}
      {status === 'RESET_ALLOWED' && (
        <button className="text-btn" disabled={busy} onClick={() => onChange(student, false)}>
          Cancel reset
        </button>
      )}
    </div>
  );
}

function ActivationButton({
  student,
  busy,
  issue,
}: {
  student: Student;
  busy: boolean;
  issue: (s: Student) => void;
}) {
  const [verified, setVerified] = useState(false);
  return (
    <div className="activation-action">
      <label>
        <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} />
        Identity verified
      </label>
      <button
        className="button small outline"
        disabled={!verified || busy}
        onClick={() => {
          setVerified(false);
          issue(student);
        }}
      >
        {student.account_state === 'ACTIVE' ? 'Issue recovery' : 'Issue code'}
      </button>
    </div>
  );
}

export default App;
