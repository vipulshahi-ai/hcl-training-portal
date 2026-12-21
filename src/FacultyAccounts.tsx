import {useEffect, useState, type FormEvent} from 'react';
import {api, post, setBearer} from './api';
import type {Auth} from './types';

type Profile = {faculty_id: string; name: string; email: string; role: 'OWNER'|'FACULTY'; state: string};
type Invitation = {name?: string; email: string; role?: string; activation_code: string};
type FacultySession = {access_token: string; name: string; email: string; faculty_role: 'OWNER'|'FACULTY'; faculty_id: string; recovery_code?: string};

export function FacultySignIn({onLogin, onStudent, legacyAllowed}: {onLogin: (a: Auth) => void; onStudent: () => void; legacyAllowed: boolean}) {
  const [mode,setMode]=useState<'login'|'activate'|'legacy'>('login');
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[ready,setReady]=useState<FacultySession|null>(null);
  function finish(r: FacultySession) {
    setBearer(r.access_token);
    onLogin({token:r.access_token,role:'faculty',name:r.name,email:r.email,facultyRole:r.faculty_role,facultyId:r.faculty_id});
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();setBusy(true);setError('');
    const data=new FormData(event.currentTarget);
    try {
      const response=await post<FacultySession>(mode==='legacy'?'/auth/admin':mode==='activate'?'/auth/faculty/activate':'/auth/faculty/login',
        mode==='legacy'?{key:data.get('key')}:{email:data.get('email'),password:data.get('password'),confirm_password:data.get('confirm_password'),activation_code:data.get('activation_code')});
      if(response.recovery_code)setReady(response);else finish(response);
    } catch(e){setError((e as Error).message);} finally {setBusy(false);}
  }
  return <main className="faculty-auth-page"><section className="panel faculty-auth-card">
    <p className="eyebrow">HCL Training · Faculty workspace</p>
    <h1>{ready?'Your password is saved':mode==='activate'?'Set or reset your password':mode==='legacy'?'Owner setup':'Faculty sign in'}</h1>
    {error&&<p className="error-box" role="alert">{error}</p>}
    {ready?<>
      <p>Save this recovery code privately. It lets you reset your owner password if you forget it. Each new password replaces the earlier recovery code.</p>
      <label>Owner recovery code<input readOnly value={ready.recovery_code} onFocus={e=>e.currentTarget.select()}/></label>
      <button className="button primary" onClick={()=>finish(ready)}>I saved the code. Continue</button>
    </>:<>
      <p>{mode==='legacy'?'Use the existing owner key to prepare the named faculty accounts.':mode==='activate'?'Enter your email and the private code from the portal owner. Choose your own password.':'Use your own faculty email and password.'}</p>
      <form className="journey-form" key={mode} onSubmit={submit}>
        {mode==='legacy'?<label>Owner setup key<input name="key" type="password" autoComplete="off" required/></label>:<>
          <label>Faculty email<input name="email" type="email" autoComplete="username" required/></label>
          {mode==='activate'&&<label>One-time code or owner recovery code<input name="activation_code" autoComplete="off" required/></label>}
          <label>{mode==='activate'?'New password':'Password'}<input name="password" type="password" autoComplete={mode==='activate'?'new-password':'current-password'} minLength={mode==='activate'?12:undefined} maxLength={128} required/></label>
          {mode==='activate'&&<><label>Confirm new password<input name="confirm_password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required/></label><small>Use 12–128 characters, with at least one letter and one number.</small></>}
        </>}
        <button className="button primary" disabled={busy}>{busy?'Please wait…':mode==='activate'?'Save my password':'Sign in'}</button>
      </form>
      <div className="faculty-account-actions">
        <button type="button" className="text-btn" disabled={busy} onClick={()=>{setMode(mode==='activate'?'login':'activate');setError('');}}>{mode==='activate'?'Back to faculty sign in':'Set or reset password'}</button>
        {legacyAllowed&&mode!=='legacy'&&<button type="button" className="text-btn" disabled={busy} onClick={()=>{setMode('legacy');setError('');}}>Owner setup</button>}
        {mode==='legacy'&&<button type="button" className="text-btn" onClick={()=>setMode('login')}>Use faculty email</button>}
        <button type="button" className="text-btn" disabled={busy} onClick={onStudent}>Student sign in</button>
      </div>
    </>}
  </section></main>;
}

export function FacultyAccounts({auth,onLogout}: {auth: Auth; onLogout: () => void}) {
  const owner=!auth.facultyId||auth.facultyRole==='OWNER';
  const [profiles,setProfiles]=useState<Profile[]>([]),[loaded,setLoaded]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const [invitations,setInvitations]=useState<Invitation[]>([]);
  async function load(){if(owner){const r=await api<{profiles:Profile[]}>('/admin/faculty/accounts');setProfiles(r.profiles);}setLoaded(true);}
  useEffect(()=>{void load().catch(e=>setError(e.message));},[]);
  async function provision(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();setBusy(true);setError('');
    const data=new FormData(event.currentTarget);
    try {
      const r=await post<{profiles:Profile[];invitations:Invitation[]}>('/auth/faculty/provision',{profiles:[0,1,2].map(i=>({name:data.get(`name-${i}`),email:data.get(`email-${i}`),role:i===0?'OWNER':'FACULTY'}))});
      setProfiles(r.profiles);setInvitations(r.invitations);
    } catch(e){setError((e as Error).message);} finally {setBusy(false);}
  }
  async function reset(p: Profile){setBusy(true);setError('');try{const r=await post<Invitation>('/auth/faculty/reset-code',{faculty_id:p.faculty_id});setInvitations([{...r,name:p.name}]);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
  return <section className="panel journey-admin">
    <h2>Faculty accounts</h2>
    <p>{auth.name?`${auth.name}${auth.email?' · '+auth.email:''}`:'Owner setup session'}</p>
    {error&&<p role="alert" className="error-box">{error}</p>}
    {!loaded&&<p>Loading faculty accounts…</p>}
    {loaded&&owner&&profiles.length===0&&<>
      <p>Create one owner account and two faculty accounts. Each person will choose their own password. Faculty can manage attendance, resources, reviews and marks. The owner also manages faculty access.</p>
      <form className="journey-form" onSubmit={provision}>
        {[0,1,2].map(i=><fieldset key={i}><legend>{i===0?'Portal owner':`Faculty ${i+1}`}</legend>
          <label>{i===0?'Owner name':`Faculty ${i+1} name`}<input name={`name-${i}`} minLength={2} maxLength={100} required/></label>
          <label>{i===0?'Owner email':`Faculty ${i+1} email`}<input name={`email-${i}`} type="email" required/></label>
        </fieldset>)}
        <button className="button primary" disabled={busy}>{busy?'Creating…':'Create three faculty accounts'}</button>
      </form>
    </>}
    {owner&&profiles.length>0&&<div className="table-scroll"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Account</th><th>Reset</th></tr></thead><tbody>
      {profiles.map(p=><tr key={p.faculty_id}><td>{p.name}</td><td>{p.email}</td><td>{p.role==='OWNER'?'Owner':'Faculty'}</td><td>{p.state==='ACTIVE'?'Ready':'Password not set'}</td><td><button className="button small outline" disabled={busy} onClick={()=>void reset(p)}>New private code</button></td></tr>)}
    </tbody></table></div>}
    {!!invitations.length&&<div className="faculty-private-codes"><h3>Private one-time codes</h3><p>Share each code only with its account owner. Codes expire in 72 hours. They disappear from this page when you leave.</p>
      {invitations.map(i=><label key={i.email}>{i.name||i.email} · {i.email}<input readOnly value={i.activation_code} onFocus={e=>e.currentTarget.select()}/></label>)}
    </div>}
    {loaded&&(!owner||profiles.length>0)&&<><p>To set or reset your password, sign out. Choose Set or reset password and use your private code. Ask the portal owner for a fresh code if needed.</p><button className="button outline" onClick={onLogout}>Sign out to set my password</button></>}
  </section>;
}
