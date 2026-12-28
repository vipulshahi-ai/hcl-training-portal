import { useEffect, useState } from 'react';
import { api } from './api';
import type { AttendanceExport } from './attendanceExport';

const tone: Record<string, string> = { Present: 'history-present', Absent: 'history-absent' };

/** Every saved class for one campus: one row per student, one column per class. */
export function AttendanceHistory({ campus, scope, refresh }: { campus: string; scope: string; refresh: number }) {
  const [data, setData] = useState<AttendanceExport | null>(null),
    [error, setError] = useState(''),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let current = true;
    setError('');
    setData((d) => (d?.campus === campus ? d : null));
    api<AttendanceExport>(`/admin/attendance/export/${campus}/${scope}`)
      .then((d) => current && setData(d))
      .catch((e) => current && setError((e as Error).message));
    return () => { current = false; };
  }, [campus, scope, refresh, attempt]);
  const labels = data ? data.column_labels || data.dates.map((d) => d.split('-').reverse().join('-')) : [];
  return (
    <section className="panel journey-admin history-panel">
      <h2>{campus} attendance till date</h2>
      <p>Every saved class for {campus}, oldest first. Choose the campus above to switch. A dash means the student is not marked for that class.</p>
      {error && <p role="alert" className="journey-error">{error} <button className="button small outline" onClick={() => setAttempt((n) => n + 1)}>Try again</button></p>}
      {!data && !error && <p role="status">Loading attendance…</p>}
      {data && !data.dates.length && <p>No saved classes yet.</p>}
      {data && data.dates.length > 0 && (
        <div className="table-scroll history-scroll" role="region" aria-label={`${campus} attendance till date`} tabIndex={0}>
          <table className="attendance-history">
            <thead>
              <tr>
                <th scope="col">Student</th>
                <th scope="col">Present</th>
                {labels.map((label, i) => {
                  const [date, ...rest] = label.split(' · '), detail = rest.filter((t) => t !== 'Earlier attendance');
                  return <th scope="col" key={i}>{date}{detail.length > 0 && <small>{detail.join(' · ')}</small>}</th>;
                })}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => {
                const present = row.statuses.filter((s) => s === 'Present').length,
                  marked = present + row.statuses.filter((s) => s === 'Absent').length;
                return (
                  <tr key={row.hcl_id}>
                    <th scope="row">{row.name}<small>{row.hcl_id}</small></th>
                    <td><strong>{Math.max(0, present - (row.penalty || 0))} of {marked}</strong>{!!row.penalty && <small>{row.penalty} deducted</small>}</td>
                    {row.statuses.map((s, i) => <td key={i}><span className={tone[s] || 'history-other'}>{s || '–'}</span></td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
