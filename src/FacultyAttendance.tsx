import { useEffect, useState } from 'react';
import { api, post } from './api';
import { downloadAttendanceWorkbook, type AttendanceExport } from './attendanceExport';

type ClassInfo = { campus: string; date: string; duration_hours: number | null };
type Mark = { hcl_id: string; name: string; state: string; source_status: string };
type ClassView = ClassInfo & { exists: boolean; revision: string; students: Mark[] };
export function FacultyAttendance({ onSaved }: { onSaved: () => Promise<void> }) {
  const [classes, setClasses] = useState<ClassInfo[]>([]),
    [campus, setCampus] = useState('GU'),
    [date, setDate] = useState(new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)),
    [hours, setHours] = useState(''),
    [view, setView] = useState<ClassView | null>(null),
    [marks, setMarks] = useState<Mark[]>([]),
    [busy, setBusy] = useState(false),
    [exporting, setExporting] = useState(false),
    [error, setError] = useState(''),
    [message, setMessage] = useState('');
  const list = async () =>
    setClasses((await api<{ classes: ClassInfo[] }>('/admin/attendance/classes')).classes);
  useEffect(() => {
    list().catch((e) => setError(e.message));
  }, []);
  function change(nextCampus: string, nextDate: string) {
    setCampus(nextCampus);
    setDate(nextDate);
    setView(null);
    setMarks([]);
    setMessage('');
    setError('');
    setHours('');
  }
  async function load() {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const data = await post<ClassView>('/admin/attendance/load', { campus, date });
      setView(data);
      setMarks(data.students);
      setHours(data.duration_hours ? String(data.duration_hours) : '');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function save() {
    if (!view) return;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const result = await post<{ class: ClassView; message: string }>('/admin/attendance/save', {
        campus: view.campus,
        date: view.date,
        duration_hours: Number(hours),
        revision: view.revision,
        students: marks.map((s) => ({ hcl_id: s.hcl_id, state: s.state })),
      });
      setView(result.class);
      setMarks(result.class.students);
      setMessage(result.message);
      await list();
      await onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function exportAttendance() {
    setExporting(true);
    setError('');
    try {
      const data = await api<AttendanceExport>(`/admin/attendance/export/${campus}`);
      await downloadAttendanceWorkbook(data);
    } catch (e) {
      setError((e as Error).message || 'The Excel download did not finish. Please try again.');
    } finally {
      setExporting(false);
    }
  }
  function mark(hclId: string, state: 'PRESENT' | 'ABSENT') {
    setMarks(rows => rows.map(row => row.hcl_id === hclId
      ? {...row, state: row.state === state ? 'UNMARKED' : state} : row));
  }
  return (
    <section className="panel journey-admin">
      <h2>Class attendance</h2>
      <p>
        Select a campus and date. Load the class and choose 1, 2 or 3 hours. Click Present or Absent for each student. Save
        saves the class in the private portal Sheet and Drive, and updates student dashboards. The
        original attendance workbook is a read-only roster source. Portal-saved classes are
        preserved when that source is refreshed.
      </p>
      {error && (
        <p role="alert" className="journey-error">
          {error}
        </p>
      )}
      {message && <p role="status">{message}</p>}
      <div className="journey-form-row journey-form">
        <label>
          Campus
          <select value={campus} disabled={busy} onChange={(e) => change(e.target.value, date)}>
            <option>GU</option>
            <option>GCET</option>
          </select>
        </label>
        <label>
          Class date
          <input
            type="date"
            value={date}
            disabled={busy}
            onChange={(e) => change(campus, e.target.value)}
          />
        </label>
        <label>
          Existing class
          <select
            value={classes.some((c) => c.campus === campus && c.date === date) ? date : ''}
            disabled={busy}
            onChange={(e) => {
              if (e.target.value) change(campus, e.target.value);
            }}
          >
            <option value="">Choose an existing date or enter a new date</option>
            {classes
              .filter((c) => c.campus === campus)
              .map((c) => (
                <option key={c.date} value={c.date}>
                  {c.date} ·{' '}
                  {c.duration_hours ? `${c.duration_hours} hour(s)` : 'duration not recorded'}
                </option>
              ))}
          </select>
        </label>
      </div>
      <button className="button outline" disabled={busy || !date} onClick={() => void load()}>
        {busy ? 'Working…' : 'Load class'}
      </button>
      <button className="button outline" style={{marginLeft: 10}} disabled={busy || exporting} onClick={() => void exportAttendance()}>
        {exporting ? 'Preparing Excel…' : `Download ${campus} attendance Excel`}
      </button>
      <p className="journey-note">The Excel file includes saved attendance: Name, HCL ID, then one column per date. Save your class before downloading.</p>
      {view && (
        <>
          <div className="journey-form">
            <label>
              Class duration
              <select
                aria-label="Class duration"
                value={hours}
                disabled={busy}
                onChange={(e) => setHours(e.target.value)}
              >
                <option value="">Select duration</option>
                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="3">3 hours</option>
              </select>
            </label>
          </div>
          <p>
            <strong>
              {view.campus} · {view.date}
            </strong>{' '}
            · {view.exists ? 'Existing class' : 'New class'} ·{' '}
            {marks.filter((s) => s.state === 'PRESENT').length} present ·{' '}
            {marks.filter((s) => s.state === 'ABSENT').length} absent ·{' '}
            {marks.filter((s) => s.state === 'UNMARKED').length} unmarked
          </p>
          <button
            className="button small outline"
            disabled={busy}
            onClick={() => setMarks(marks.map((s) => ({ ...s, state: 'PRESENT' })))}
          >
            Mark all present
          </button>
          <div
            className="table-scroll"
            style={{ maxHeight: 520, overflow: 'auto', margin: '20px 0' }}
          >
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>HCL ID</th>
                  <th>Attendance</th>
                </tr>
              </thead>
              <tbody>
                {marks.map((s) => (
                  <tr key={s.hcl_id}>
                    <td>{s.name}</td>
                    <td>{s.hcl_id}</td>
                    <td>
                      <div className="attendance-choices" role="group"
                        aria-label={`Attendance for ${s.name}`}
                      >
                        <button type="button" className={`button small attendance-present ${s.state === 'PRESENT' ? 'selected' : ''}`}
                          aria-pressed={s.state === 'PRESENT'} disabled={busy} onClick={() => mark(s.hcl_id, 'PRESENT')}>Present</button>
                        <button type="button" className={`button small attendance-absent ${s.state === 'ABSENT' ? 'selected' : ''}`}
                          aria-pressed={s.state === 'ABSENT'} disabled={busy} onClick={() => mark(s.hcl_id, 'ABSENT')}>Absent</button>
                        {!['PRESENT','ABSENT'].includes(s.state) && <small>{s.state === 'EXCLUDED' ? 'No class / excluded' : s.state === 'DROP' ? 'Drop (source flag)' : 'Unmarked'}</small>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="journey-note">
            Review the marks before saving. If the roster or class changed since loading, reload the
            class. Click a selected button again to leave that student unmarked. Changes save when you click Save class attendance.
          </p>
          <button
            className="button primary"
            disabled={busy || !['1', '2', '3'].includes(hours)}
            onClick={() => void save()}
          >
            {busy ? 'Saving…' : 'Save class attendance'}
          </button>
        </>
      )}
    </section>
  );
}
