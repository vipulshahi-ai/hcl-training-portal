import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, LoaderCircle, Plus, RefreshCw } from 'lucide-react';
import { post } from './api';

export type ProjectReview = {
  review_id: string;
  issue: string;
  pr_number: number;
  pr_url: string;
  name: string;
  github_username: string;
  state: 'OPEN' | 'DRAFT' | 'MERGED' | 'CLOSED';
  submitted_at: string;
  checked_at: string;
};

const EMPTY_REVIEWS: ProjectReview[] = [];

export function PodReviews({
  repo, reviews = EMPTY_REVIEWS, student = false,
}: { repo: string; reviews?: ProjectReview[]; student?: boolean }) {
  const [rows, setRows] = useState(reviews);
  const [adding, setAdding] = useState(false);
  const [issue, setIssue] = useState('');
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  useEffect(() => { setRows(reviews); }, [reviews]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy('save'); setError(''); setMessage('');
    try {
      const row = await post<ProjectReview>('/me/project/reviews', { issue, pr_url: url });
      setRows((old) => [row, ...old.filter((r) => r.review_id !== row.review_id)]);
      setIssue(''); setUrl(''); setAdding(false);
      setMessage('PR saved. Your pod and faculty can see it here.');
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(''); }
  }
  async function refresh(row: ProjectReview) {
    setBusy(row.review_id); setError(''); setMessage('');
    try {
      const next = await post<ProjectReview>(student ? '/me/project/reviews/refresh' : '/admin/projects/reviews/refresh', { review_id: row.review_id });
      setRows((old) => old.map((r) => r.review_id === next.review_id ? next : r));
      setMessage(`PR #${next.pr_number}: ${next.state === 'OPEN' ? 'still open for review' : next.state.toLowerCase()}.`);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(''); }
  }
  function list(items: ProjectReview[]) {
    return <ul className="pod-pr-list">{items.map((row) => <li key={row.review_id}>
      <div className="pod-pr-main">
        <strong>{row.issue}</strong>
        <a href={row.pr_url} target="_blank" rel="noreferrer">PR #{row.pr_number} <ExternalLink size={14} /></a>
        <span className={`pill ${row.state === 'OPEN' ? 'amber' : row.state === 'MERGED' ? 'teal' : ''}`}>
          {row.state === 'OPEN' ? 'Open for review' : row.state === 'DRAFT' ? 'Draft' : row.state === 'MERGED' ? 'Merged' : 'Closed'}
        </span>
      </div>
      <span className="pod-pr-author">{row.name} · @{row.github_username}</span>
      <div className="pod-pr-footer">
        <span>Checked {new Date(row.checked_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST</span>
        <button type="button" className="button small outline" disabled={!!busy} onClick={() => void refresh(row)}>
          {busy === row.review_id ? <LoaderCircle className="spin" size={14} /> : <RefreshCw size={14} />} Check status
        </button>
      </div>
    </li>)}</ul>;
  }
  const open = rows.filter((r) => r.state === 'OPEN');
  const other = rows.filter((r) => r.state !== 'OPEN');
  return <section className="pod-prs" aria-label={`PRs for ${repo}`}>
    <div className="pod-pr-heading">
      <h3>Open PRs for review ({open.length})</h3>
      {student && <button type="button" className="button small outline" disabled={!!busy} onClick={() => { setAdding(!adding); setError(''); setMessage(''); }} aria-expanded={adding}>
        <Plus size={17} aria-hidden="true" /> Add PR
      </button>}
    </div>
    <p>Add your issue and open GitHub PR link. Use Check status after a review or merge.</p>
    {error && <div className="error-box" role="alert">{error}</div>}
    {message && <p className="pod-pr-message" role="status">{message}</p>}
    {adding && <form className="pod-pr-form" onSubmit={save}>
      <label>Issue<input autoFocus value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="Issue 1" required minLength={2} maxLength={120} /></label>
      <label>PR link<input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={`https://github.com/${repo}/pull/39`} required maxLength={512} spellCheck={false} /></label>
      <p>Your name comes from your student profile. Use a PR you opened for this pod.</p>
      <div className="project-confirm-actions">
        <button className="button small primary" disabled={!!busy}>{busy === 'save' && <LoaderCircle className="spin" size={15} />}Save PR</button>
        <button type="button" className="button small outline" disabled={!!busy} onClick={() => setAdding(false)}>Cancel</button>
      </div>
    </form>}
    {open.length ? list(open) : <p>No open PRs listed yet.</p>}
    {other.length > 0 && <details className="pod-pr-history"><summary>Other PRs ({other.length})</summary>{list(other)}</details>}
  </section>;
}
