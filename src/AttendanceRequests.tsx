import { useEffect, useState, type FormEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import { api, post } from './api';
import type { AttendanceRequest, StudentAttendanceRequests } from './types';

const day = (date: string) =>
  new Date(`${date}T12:00:00+05:30`).toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
  });
const when = (stamp: string) =>
  new Date(stamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
const detail = (c: { module_id: string; faculty_name: string }) =>
  c.module_id ? ` · Module ${c.module_id.slice(1)}${c.faculty_name ? ` · ${c.faculty_name}` : ''}` : '';
const plural = (n: number) => `${n} class${n === 1 ? '' : 'es'}`;

function RequestState({ r }: { r: AttendanceRequest }) {
  const text = { PENDING: 'Waiting for verification', APPROVED: 'Approved', REJECTED: 'Rejected', WITHDRAWN: 'Withdrawn' }[r.state];
  const tone = { PENDING: 'amber', APPROVED: 'teal', REJECTED: 'red', WITHDRAWN: '' }[r.state];
  return <span className={`pill ${tone}`}>{text}</span>;
}
function RequestClasses({ r }: { r: AttendanceRequest }) {
  return (
    <ul className="request-classes">
      {r.classes.map((c) => (
        <li key={c.attendance_id}>
          {day(c.date)}{detail(c)}
          {r.state === 'APPROVED' && <strong>{c.granted ? ' · marked present' : ' · not approved'}</strong>}
        </li>
      ))}
    </ul>
  );
}

export function StudentRequests({ initial, onChange }: { initial: StudentAttendanceRequests; onChange: () => Promise<void> }) {
  const [data, setData] = useState(initial),
    [open, setOpen] = useState(false),
    [selected, setSelected] = useState<string[]>([]),
    [reason, setReason] = useState(''),
    [confirmed, setConfirmed] = useState(false),
    [busy, setBusy] = useState(''),
    [error, setError] = useState(''),
    [message, setMessage] = useState('');
  useEffect(() => { setData(initial); }, [initial]);
  async function run(key: string, path: string, body: unknown, done: string) {
    setBusy(key); setError(''); setMessage('');
    try {
      setData(await post<StudentAttendanceRequests>(path, body));
      setMessage(done);
      if (key === 'send') { setOpen(false); setSelected([]); setReason(''); setConfirmed(false); }
      void onChange();
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(''); }
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!selected.length) return setError('Select at least one class you missed.');
    void run('send', '/me/attendance/requests', { attendance_ids: selected, reason, confirm_true: confirmed }, 'Request sent. Faculty will verify your reason.');
  }
  return (
    <section className="panel journey-admin attendance-requests" aria-label="Attendance requests">
      <div className="panel-heading">
        <div>
          <h2>Attendance requests</h2>
          <p>Missed a class for a genuine reason? Select the dates and explain why.</p>
        </div>
        {!open && data.available.length > 0 && (
          <button className="button small primary" onClick={() => { setOpen(true); setError(''); setMessage(''); }}>Request attendance</button>
        )}
      </div>
      {error && <p role="alert" className="journey-error">{error}</p>}
      {message && <p role="status">{message}</p>}
      {open && (
        <form className="journey-form" onSubmit={submit}>
          <div className="request-rules">
            <strong>Read this before you send a request</strong>
            <ul>
              <li>Faculty will cross-verify every reason.</li>
              <li>You will not get attendance if the reason is incorrect or the activity was not necessary.</li>
              <li>An incorrect or false reason can lead to an attendance penalty of {plural(data.penalty_per_request)}.</li>
            </ul>
          </div>
          <fieldset>
            <legend>Classes you missed</legend>
            {data.available.map((c) => (
              <label className="journey-choice" key={c.attendance_id}>
                <input type="checkbox" checked={selected.includes(c.attendance_id)} disabled={!!busy}
                  onChange={(e) => setSelected((ids) => e.target.checked ? [...ids, c.attendance_id] : ids.filter((id) => id !== c.attendance_id))} />
                <span>{day(c.date)}{detail(c)} · {c.status === 'ABSENT' ? 'Absent' : 'Not marked'}</span>
              </label>
            ))}
          </fieldset>
          <label>
            Reason
            <textarea rows={4} required minLength={20} maxLength={1500} value={reason} disabled={!!busy} onChange={(e) => setReason(e.target.value)}
              placeholder="What happened, and who can confirm it?" />
            <small>Write at least 20 characters. If the dates have different reasons, send separate requests.</small>
          </label>
          <label className="journey-choice">
            <input type="checkbox" required checked={confirmed} disabled={!!busy} onChange={(e) => setConfirmed(e.target.checked)} />
            <span>My reason is true. I understand that it will be cross-verified and that an incorrect reason can cost me {plural(data.penalty_per_request)} of attendance.</span>
          </label>
          <div className="review-actions">
            <button className="button primary" disabled={!!busy}>{busy === 'send' && <LoaderCircle className="spin" size={16} />}Send request</button>
            <button type="button" className="button outline" disabled={!!busy} onClick={() => { setOpen(false); setError(''); }}>Cancel</button>
          </div>
        </form>
      )}
      {!data.available.length && !data.requests.length && <p>You have no missed classes to request.</p>}
      {data.requests.map((r) => (
        <article className="request-card" key={r.request_id}>
          <div className="request-head"><strong>{plural(r.classes.length)}</strong><RequestState r={r} /><small>Sent {when(r.submitted_at)}</small></div>
          <RequestClasses r={r} />
          <p className="request-reason">{r.reason}</p>
          {r.note && <p><strong>Faculty note:</strong> {r.note}</p>}
          {r.penalty_classes > 0 && <p className="request-penalty">Penalty: {plural(r.penalty_classes)} deducted from your attendance.</p>}
          {r.state === 'PENDING' && (
            <button className="button small outline" disabled={!!busy} onClick={() => void run(r.request_id, '/me/attendance/requests/withdraw', { request_id: r.request_id }, 'Request withdrawn.')}>Withdraw request</button>
          )}
        </article>
      ))}
    </section>
  );
}

type FacultyRequest = AttendanceRequest & { name: string; hcl_id: string; campus: string; reviewer: string };
type Decision = 'APPROVE' | 'REJECT' | 'REJECT_WITH_PENALTY';

export function FacultyRequests({ onChange }: { onChange: () => Promise<void> }) {
  const [rows, setRows] = useState<FacultyRequest[] | null>(null),
    [penalty, setPenalty] = useState(2),
    [show, setShow] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING'),
    [campus, setCampus] = useState('All campuses'),
    [busy, setBusy] = useState(''),
    [error, setError] = useState(''),
    [message, setMessage] = useState('');
  const load = async () => {
    const r = await api<{ requests: FacultyRequest[]; penalty_per_request: number }>('/admin/attendance/requests');
    setRows(r.requests); setPenalty(r.penalty_per_request);
  };
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);
  async function send(r: FacultyRequest, path: string, body: object, done: string) {
    setBusy(r.request_id); setError(''); setMessage('');
    try {
      await post(path, { request_id: r.request_id, ...body });
      setMessage(done);
      await load();
      void onChange();
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(''); }
  }
  const inCampus = (rows || []).filter((r) => campus === 'All campuses' || r.campus === campus),
    count = (state: string) => inCampus.filter((r) => r.state === state).length,
    visible = inCampus.filter((r) => r.state === show);
  return (
    <section className="panel journey-admin attendance-requests">
      <div className="panel-heading">
        <div>
          <h2>Attendance requests</h2>
          <p>Verify the reason first. Approving marks the ticked classes present. Rejecting leaves the marks unchanged.</p>
        </div>
        <button className="button small outline" onClick={() => { setError(''); load().catch((e) => setError(e.message)); }}>Refresh</button>
      </div>
      {error && <p role="alert" className="journey-error">{error}</p>}
      {message && <p role="status">{message}</p>}
      <div className="request-filters">
        <div className="filter-tabs">
          {(['PENDING', 'APPROVED', 'REJECTED'] as const).map((s) => (
            <button key={s} className={show === s ? 'selected' : ''} onClick={() => setShow(s)}>
              {{ PENDING: 'To verify', APPROVED: 'Approved', REJECTED: 'Rejected' }[s]} ({count(s)})
            </button>
          ))}
        </div>
        <select aria-label="Filter campus" value={campus} onChange={(e) => setCampus(e.target.value)}>
          {['All campuses', 'GU', 'GCET'].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {!rows && !error && <p role="status">Loading requests…</p>}
      {rows && !visible.length && <p>{show === 'PENDING' ? 'No requests are waiting for you.' : 'Nothing here yet.'}</p>}
      {visible.map((r) => (
        <article className="request-card" key={r.request_id}>
          <div className="request-head"><strong>{r.name}</strong><span className="mono">{r.hcl_id}</span><span>{r.campus}</span><RequestState r={r} /><small>Sent {when(r.submitted_at)}</small></div>
          <p className="request-reason">{r.reason}</p>
          {r.state === 'PENDING' ? (
            <Review r={r} penalty={penalty} busy={!!busy}
              onDecide={(decision, ids, note) => void send(r, '/admin/attendance/requests/review', { decision, attendance_ids: ids, note },
                decision === 'APPROVE' ? `${r.name}: ${plural(ids.length)} marked present.` : decision === 'REJECT' ? `${r.name}: request rejected.` : `${r.name}: request rejected and ${plural(penalty)} deducted.`)} />
          ) : (
            <>
              <RequestClasses r={r} />
              {r.note && <p><strong>Note:</strong> {r.note}</p>}
              {r.penalty_classes > 0 && <p className="request-penalty">Penalty: {plural(r.penalty_classes)} deducted.</p>}
              <div className="request-head">
                {r.reviewed_at && <small>Decided by {r.reviewer} on {when(r.reviewed_at)}</small>}
                <button className="button small outline" disabled={!!busy} onClick={() => void send(r, '/admin/attendance/requests/reopen', {}, `${r.name}: decision undone. The request is back under To verify.`)}>Undo this decision</button>
              </div>
            </>
          )}
        </article>
      ))}
    </section>
  );
}

function Review({ r, penalty, busy, onDecide }: { r: FacultyRequest; penalty: number; busy: boolean; onDecide: (d: Decision, ids: string[], note: string) => void }) {
  const [ids, setIds] = useState(r.classes.map((c) => c.attendance_id)),
    [note, setNote] = useState(''),
    [armed, setArmed] = useState(false);
  const noNote = !note.trim();
  return (
    <div className="journey-form">
      <fieldset>
        <legend>Classes to mark present</legend>
        {r.classes.map((c) => (
          <label className="journey-choice" key={c.attendance_id}>
            <input type="checkbox" checked={ids.includes(c.attendance_id)} disabled={busy}
              onChange={(e) => setIds((old) => e.target.checked ? [...old, c.attendance_id] : old.filter((id) => id !== c.attendance_id))} />
            <span>{day(c.date)}{detail(c)}</span>
          </label>
        ))}
      </fieldset>
      <label>
        Note to the student
        <textarea rows={2} maxLength={1000} value={note} disabled={busy} onChange={(e) => setNote(e.target.value)} placeholder="How you verified it, or why it is rejected" />
        <small>Needed when you reject. The student can read it.</small>
      </label>
      {armed ? (
        <div className="request-rules" role="group" aria-label="Confirm penalty">
          <strong>Reject and deduct {plural(penalty)} from {r.name}?</strong>
          <div className="review-actions">
            <button className="button small primary" disabled={busy || noNote} onClick={() => onDecide('REJECT_WITH_PENALTY', [], note)}>Yes, apply the penalty</button>
            <button className="button small outline" disabled={busy} onClick={() => setArmed(false)}>Go back</button>
          </div>
        </div>
      ) : (
        <div className="review-actions">
          <button className="button small primary" disabled={busy || !ids.length} onClick={() => onDecide('APPROVE', ids, note)}>Approve {plural(ids.length)}</button>
          <button className="button small outline" disabled={busy || noNote} onClick={() => onDecide('REJECT', [], note)}>Reject</button>
          <button className="button small outline request-danger" disabled={busy || noNote} onClick={() => setArmed(true)}>Reject with {penalty}-class penalty</button>
        </div>
      )}
    </div>
  );
}
