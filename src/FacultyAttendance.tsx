import { useEffect, useState } from 'react';
import { api, post } from './api';
import { downloadAttendanceWorkbook, type AttendanceExport } from './attendanceExport';
import type {Auth} from './types';
import { AttendanceHistory } from './AttendanceHistory';

const DURATIONS = ['1', '1.5', '2', '2.5', '3'];

type ClassInfo = { campus: string; date: string; duration_hours: number | null;session_id:string;faculty_id:string;faculty_name:string;module_id:string;module_title:string };
type Mark = { hcl_id: string; name: string; state: string; source_status: string };
type ClassView = ClassInfo & { exists: boolean; revision: string; students: Mark[] };
export function FacultyAttendance({ auth,onSaved }: { auth:Auth;onSaved: () => Promise<void> }) {
  const owner=!auth.facultyId||auth.facultyRole==='OWNER';
  const [faculty,setFaculty]=useState(auth.facultyId||'legacy'),[moduleId,setModuleId]=useState('m18');
  const [facultyOptions,setFacultyOptions]=useState<{faculty_id:string;name:string}[]>([]),[modules,setModules]=useState<{id:string;title:string}[]>([]);
  const [classes, setClasses] = useState<ClassInfo[]>([]),
    [campus, setCampus] = useState('GU'),
    [date, setDate] = useState(new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)),
    [hours, setHours] = useState(''),
    [view, setView] = useState<ClassView | null>(null),
    [marks, setMarks] = useState<Mark[]>([]),
    [busy, setBusy] = useState(false),
    [exporting, setExporting] = useState(false),
    [saves, setSaves] = useState(0),
    [earlier, setEarlier] = useState(false),
    [ready, setReady] = useState(false),
    [error, setError] = useState(''),
    [message, setMessage] = useState('');
  const list = async () => {
    const r=await api<{classes:ClassInfo[];faculty:{faculty_id:string;name:string}[];modules:{id:string;title:string}[]}>('/admin/attendance/classes');
    setClasses(r.classes);setFacultyOptions(r.faculty);setModules(r.modules);setReady(true);
  };
  useEffect(() => {
    list().catch((e) => setError(e.message));
  }, []);
  const ownClass = (c: ClassInfo) => c.faculty_id === faculty && (faculty === 'legacy' || c.module_id === moduleId);
  // Classes saved before faculty accounts existed sit under Earlier attendance. Only the owner receives them.
  const savedClass = classes.find((c) => c.campus === campus && c.date === date && ownClass(c)) ||
    (faculty === 'all' ? undefined : classes.find((c) => c.campus === campus && c.date === date && c.faculty_id === 'legacy'));
  function change(nextCampus: string, nextDate: string) {
    setCampus(nextCampus);
    setDate(nextDate);
    setView(null);
    setMarks([]);
    setMessage('');
    setError('');
    setHours('');
    setEarlier(false);
  }
  async function load(separate = false) {
    setBusy(true);
    setError('');
    setMessage('');
    const useEarlier = !separate && faculty !== 'legacy' && savedClass?.faculty_id === 'legacy';
    try {
      const data = await post<ClassView>('/admin/attendance/load', { campus, date,faculty_id:useEarlier?'legacy':faculty,module_id:moduleId });
      setEarlier(useEarlier);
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
        faculty_id:view.faculty_id||'legacy',module_id:view.module_id,
        duration_hours: Number(hours),
        revision: view.revision,
        students: marks.map((s) => ({ hcl_id: s.hcl_id, state: s.state })),
      });
      setView(result.class);
      setMarks(result.class.students);
      setMessage(result.message);
      setSaves((n) => n + 1);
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
      const data = await api<AttendanceExport>(`/admin/attendance/export/${campus}/${faculty}`);
      await downloadAttendanceWorkbook(data);
      setMessage(`Excel prepared: ${data.rows.length} students and ${data.dates.length} class columns. Check your browser downloads.`);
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
    <>
    <section className="panel journey-admin">
      <h2>Class attendance</h2>
      <p>
        Select your module, campus and date. Each faculty member keeps separate class attendance.
        Choose 1, 1.5, 2, 2.5 or 3 hours. Click Present or Absent. Click Save class attendance to save your marks.
        Earlier attendance stays separate. The source workbook stays unchanged.
      </p>
      {error && (
        <p role="alert" className="journey-error">
          {error}
        </p>
      )}
      {message && <p role="status">{message}</p>}
      <div className="journey-form-row journey-form">
        {owner&&<label>Faculty<select value={faculty} disabled={busy} onChange={e=>{setFaculty(e.target.value);change(campus,date);}}>
          {facultyOptions.map(p=><option key={p.faculty_id} value={p.faculty_id}>{p.name}</option>)}
          <option value="all">All faculty · download only</option>
        </select></label>}
        {faculty!=='legacy'&&faculty!=='all'&&<label>Course module<select value={moduleId} disabled={busy} onChange={e=>{setModuleId(e.target.value);change(campus,date);}}>
          {modules.map(m=><option key={m.id} value={m.id}>{m.title}</option>)}
        </select></label>}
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
            value={savedClass?.session_id||''}
            disabled={busy}
            onChange={(e) => {
              const c=classes.find(c=>c.session_id===e.target.value);if(c){if(c.module_id)setModuleId(c.module_id);change(campus,c.date);}
            }}
          >
            <option value="">Choose an existing date or enter a new date</option>
            {classes
              .filter((c) => c.campus === campus&&(c.faculty_id===faculty||(c.faculty_id==='legacy'&&faculty!=='all')))
              .map((c) => (
                <option key={c.session_id} value={c.session_id}>
                  {c.date} ·{' '}
                  {c.duration_hours ? `${c.duration_hours} hour(s)` : 'duration not recorded'}
                  {c.module_id?` · Module ${c.module_id.slice(1)}`:faculty==='legacy'?'':' · Earlier attendance'}
                </option>
              ))}
          </select>
        </label>
      </div>
      <button className="button outline" disabled={busy || !ready || !date||faculty==='all'} onClick={() => void load()}>
        {busy ? 'Working…' : 'Load class'}
      </button>
      <button className="button outline" style={{marginLeft: 10}} disabled={busy || exporting} onClick={() => void exportAttendance()}>
        {exporting ? 'Preparing Excel…' : `Download ${campus} attendance Excel`}
      </button>
      <p className="journey-note">The Excel file includes Name, HCL ID and separate class columns. New class headings show date, module and faculty. Save your class before downloading.</p>
      {view && (
        <>
          {earlier && (
            <p role="status" className="journey-intro">
              These are the saved marks for this date. The class was recorded under Earlier attendance, before classes had a faculty name and module. Any change you save updates that class.{' '}
              <button className="button small outline" disabled={busy} onClick={() => void load(true)}>Start a separate Module {moduleId.slice(1)} class</button>
            </p>
          )}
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
                {DURATIONS.map((h) => <option key={h} value={h}>{h === '1' ? '1 hour' : `${h} hours`}</option>)}
              </select>
            </label>
          </div>
          <p>
            <strong>
              {view.campus} · {view.date}{view.module_id?` · Module ${view.module_id.slice(1)} · ${view.faculty_name}`:' · Earlier attendance'}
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
            disabled={busy || !DURATIONS.includes(hours)}
            onClick={() => void save()}
          >
            {busy ? 'Saving…' : 'Save class attendance'}
          </button>
        </>
      )}
    </section>
    <AttendanceHistory campus={campus} scope={owner ? 'all' : auth.facultyId!} refresh={saves} />
    </>
  );
}
