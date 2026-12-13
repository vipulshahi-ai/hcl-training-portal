from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import time

from fastapi.testclient import TestClient
import pytest

from services.gateway.main import create_app, HASHER
from services.gateway.roster import import_roster, attendance_summary
from services.gateway.storage import FileStore, empty_state


def source():
    return {'spreadsheet_id': 'synthetic-source', 'spreadsheet_url': 'https://example.test/roster',
        'title': 'Synthetic test roster', 'sheets': [
        {'campus': 'GU', 'sheetId': 1, 'rows': [['Name','ID','07-12-2026','08-12-2026','09-12-2026'],
            ['Test Student A','HCLTFP9991001','Present','Absent','']]},
        {'campus': 'GCET', 'sheetId': 2, 'rows': [['Name','ID','07-12-2026','08-12-2026','09-12-2026'],
            ['Test Student B','HCLTFP9991002','Present','Holiday','No Class']]}]}


@pytest.fixture
def workspace(tmp_path):
    store = FileStore(tmp_path)
    store.transaction('import_roster', 'test', lambda s: import_roster(s, source()))
    app = create_app(store=store, private_dir=tmp_path, enable_demo=True)
    client = TestClient(app)
    faculty_token = client.post('/v1/auth/admin', json={'key': app.state.owner_key}).json()['access_token']
    owner = {'Authorization': 'Bearer ' + faculty_token}
    students = client.get('/v1/admin/students', headers=owner).json()['students']
    return client, store, owner, {s['hcl_id']: s['student_id'] for s in students}


def activate(workspace, hcl_id='HCLTFP9991001', password='A very long test password'):
    client, store, owner, ids = workspace
    code = client.post(f'/v1/admin/students/{ids[hcl_id]}/activation', headers=owner,
                       json={'identity_verified': True}).json()['activation_token']
    response = client.post('/v1/auth/hcl/activate', json={'hcl_id': hcl_id, 'activation_token': code, 'password': password})
    assert response.status_code == 200, response.text
    token = client.post('/v1/auth/hcl/login', json={'hcl_id': hcl_id, 'password': password}).json()['access_token']
    return {'Authorization': 'Bearer ' + token}, code


def test_pending_ids_cannot_login_and_do_not_leak_roster(workspace):
    c, _, _, _ = workspace
    assert c.get('/v1/admin/students').status_code == 401
    assert c.get('/v1/me/dashboard').status_code == 401
    pending = c.post('/v1/auth/hcl/login', json={'hcl_id':'HCLTFP9991001','password':'unknown'})
    unknown = c.post('/v1/auth/hcl/login', json={'hcl_id':'HCLTFP8888888','password':'unknown'})
    assert pending.status_code == unknown.status_code == 401
    assert pending.json() == unknown.json()


def test_id_only_access_is_opt_in_scoped_and_revocable(workspace, monkeypatch, tmp_path):
    c, store, _, ids = workspace
    assert c.post('/v1/auth/hcl/id-login', json={'hcl_id':'HCLTFP9991001'}).status_code == 404
    monkeypatch.setenv('ALLOW_HCL_ID_ONLY', 'true')
    pilot = TestClient(create_app(store=store, private_dir=tmp_path, enable_demo=False))
    assert pilot.get('/v1/health').json()['hcl_id_only'] is True
    assert pilot.post('/v1/auth/hcl/id-login', json={'hcl_id':'HCLTFP0000'}).status_code == 401
    result = pilot.post('/v1/auth/hcl/id-login', json={'hcl_id':' hcltfp9991001 '}).json()
    headers = {'Authorization':'Bearer '+result['access_token']}
    dashboard = pilot.get('/v1/me/dashboard?student_id='+ids['HCLTFP9991002'], headers=headers).json()
    assert dashboard['student']['hcl_id'] == 'HCLTFP9991001'
    assert dashboard['identity_verified'] is False
    assert pilot.get('/v1/admin/students', headers=headers).status_code == 403
    state = store.read()
    assert state['accounts'][ids['HCLTFP9991001']]['password_hash'] is None
    assert result['access_token'] not in json.dumps(state)
    store.transaction('test_suspend', 'test', lambda s:s['accounts'][ids['HCLTFP9991001']].update(state='SUSPENDED'))
    assert pilot.get('/v1/me/dashboard',headers=headers).status_code == 401
    assert pilot.post('/v1/auth/hcl/id-login',json={'hcl_id':'HCLTFP9991001'}).status_code == 401


def test_private_activation_strong_password_and_no_secret_persistence(workspace):
    c, store, owner, ids = workspace
    assert c.post(f'/v1/admin/students/{ids["HCLTFP9991001"]}/activation', headers=owner,
                  json={'identity_verified':False}).status_code == 400
    headers, code = activate(workspace)
    state = store.read()
    account = state['accounts'][ids['HCLTFP9991001']]
    assert account['password_hash'].startswith('$argon2id$')
    assert HASHER.verify(account['password_hash'], 'A very long test password')
    raw = json.dumps(state)
    assert code not in raw
    assert 'A very long test password' not in raw
    assert headers['Authorization'][7:] not in raw
    repeated = c.post('/v1/auth/hcl/activate', json={'hcl_id':'HCLTFP9991001','activation_token':code,'password':'A different long password'})
    assert repeated.status_code == 400


def test_dashboard_is_scoped_even_with_changed_query(workspace):
    c, _, _, ids = workspace
    headers, _ = activate(workspace)
    activate(workspace, 'HCLTFP9991002')
    response = c.get('/v1/me/dashboard?student_id=' + ids['HCLTFP9991002'], headers=headers)
    assert response.status_code == 200
    d = response.json()
    assert d['student']['hcl_id'] == 'HCLTFP9991001'
    assert 'Test Student B' not in response.text
    assert d['attendance']['present'] == 1 and d['attendance']['eligible'] == 3
    assert d['attendance']['provisional'] is True
    assert d['grades'] == [] and d['learning']['completed'] == 0
    assert c.get('/v1/admin/students', headers=headers).status_code == 403


def test_import_twice_preserves_account_credentials_and_work(workspace):
    c, store, _, ids = workspace
    headers, _ = activate(workspace)
    c.post('/v1/me/resources/m18-docker-guide/viewed', headers=headers, json={})
    before = store.read()['accounts'][ids['HCLTFP9991001']].copy()
    updated = source()
    updated['sheets'][0]['rows'][1][0] = 'Renamed Test Student'
    store.transaction('import_roster', 'test', lambda s: import_roster(s, updated))
    state = store.read()
    assert len(state['students']) == 2 and len(state['attendance']) == 6
    assert state['accounts'][ids['HCLTFP9991001']] == before
    assert len(state['progress']) == 1
    assert c.get('/v1/me/dashboard', headers=headers).json()['student']['name'] == 'Renamed Test Student'


@pytest.mark.parametrize('change', ['duplicate', 'missing', 'status'])
def test_invalid_roster_does_not_partially_import(workspace, change):
    _, store, _, _ = workspace
    updated = source()
    if change == 'duplicate': updated['sheets'][1]['rows'][1][1] = 'HCLTFP9991001'
    if change == 'missing': updated['sheets'][1]['rows'][1][1] = ''
    if change == 'status': updated['sheets'][1]['rows'][1][2] = 'Maybe'
    before = store.read()
    with pytest.raises(ValueError):
        store.transaction('import_roster', 'test', lambda s: import_roster(s, updated))
    assert store.read() == before


def test_holidays_blanks_and_empty_denominators():
    state = empty_state(); import_roster(state, source())
    b = next(s for s in state['students'].values() if s['hcl_id'] == 'HCLTFP9991002')
    records = [r for r in state['attendance'].values() if r['student_id'] == b['student_id']]
    summary = attendance_summary(records)
    assert summary['present'] == summary['eligible'] == 1
    assert summary['percentage'] == 100
    assert attendance_summary([])['percentage'] is None


def test_recovery_revokes_prior_sessions_and_activation_reuse(workspace):
    c, _, owner, ids = workspace
    old_headers, _ = activate(workspace)
    code = c.post(f'/v1/admin/students/{ids["HCLTFP9991001"]}/activation', headers=owner,
                  json={'identity_verified':True}).json()['activation_token']
    assert c.post('/v1/auth/hcl/activate', json={'hcl_id':'HCLTFP9991001','activation_token':code,
                    'password':'My entirely new password'}).status_code == 200
    assert c.get('/v1/me/dashboard', headers=old_headers).status_code == 401
    assert c.post('/v1/auth/hcl/login', json={'hcl_id':'HCLTFP9991001','password':'A very long test password'}).status_code == 401


def test_expired_activation_and_lockout(workspace):
    c, store, owner, ids = workspace
    code = c.post(f'/v1/admin/students/{ids["HCLTFP9991001"]}/activation', headers=owner,
                  json={'identity_verified':True}).json()['activation_token']
    key = hashlib.sha256(code.encode()).hexdigest()
    store.transaction('test_expiry','test',lambda s:s['activations'][key].update({'expires_at':time.time()-1}))
    assert c.post('/v1/auth/hcl/activate', json={'hcl_id':'HCLTFP9991001','activation_token':code,'password':'A very long test password'}).status_code == 400
    activate(workspace)
    for _ in range(5): assert c.post('/v1/auth/hcl/login',json={'hcl_id':'HCLTFP9991001','password':'Wrong password value'}).status_code == 401
    assert c.post('/v1/auth/hcl/login',json={'hcl_id':'HCLTFP9991001','password':'A very long test password'}).status_code == 401


def test_practical_evidence_review_and_completion(workspace):
    c, store, owner, _ = workspace
    a, _ = activate(workspace)
    b, _ = activate(workspace, 'HCLTFP9991002')
    r = c.post('/v1/me/practicals', headers=a,
        data={'practical_id':'ai-taskboard','explanation':'I fixed the pending filter and checked both task IDs.'},
        files={'file':('notes.txt', b'Test evidence content', 'text/plain')})
    assert r.status_code == 200, r.text
    submission = r.json()
    assert submission['artifact']['sha256']
    evidence = json.loads(store.get_blob(submission['artifact']['file_id']))
    assert evidence['attachment']['byte_length'] == 21
    assert c.get('/v1/me/dashboard',headers=b).json()['submissions'] == []
    sid=submission['submission_id']
    assert c.get(f'/v1/submissions/{sid}/attachment',headers=b).status_code == 404
    assert c.get(f'/v1/submissions/{sid}/attachment',headers=a).content == b'Test evidence content'
    assert c.get(f'/v1/submissions/{sid}/attachment',headers=owner).content == b'Test evidence content'
    assert c.post(f'/v1/admin/submissions/{sid}/review',headers=a,json={'state':'ACCEPTED'}).status_code == 403
    assert c.post(f'/v1/admin/submissions/{sid}/review',headers=owner,json={'state':'CHANGES_REQUESTED','feedback':''}).status_code == 400
    c.post(f'/v1/admin/submissions/{sid}/review',headers=owner,json={'state':'CHANGES_REQUESTED','feedback':'Please include a blank-title check.'})
    c.post(f'/v1/admin/submissions/{sid}/review',headers=owner,json={'state':'ACCEPTED','feedback':'Checked and accepted.'})
    d = c.get('/v1/me/dashboard',headers=a).json()
    assert d['learning']['completed'] == 1
    assert len(store.read()['submissions'][sid]['review_history']) == 2
    assert c.get('/v1/admin/submissions',headers=owner).json()['submissions'][0]['explanation'].startswith('I fixed')


def test_viewing_is_not_completing_and_download_is_protected(workspace):
    c, _, _, _ = workspace
    assert c.get('/v1/resources/m21-ai-guide/download').status_code == 401
    a, _ = activate(workspace)
    assert c.post('/v1/me/resources/m18-docker-guide/viewed',headers=a,json={}).status_code == 200
    assert c.get('/v1/me/dashboard',headers=a).json()['learning']['completed'] == 0
    assert c.get('/v1/resources/no-such-resource/download',headers=a).status_code == 404
    assert c.get('/.private/state.json').status_code == 404
    assert c.get('/v1/me/dashboard',headers=a).headers['cache-control'] == 'no-store'


def test_practice_keys_hidden_until_submit_and_not_official(workspace):
    c, store, _, _ = workspace
    a, _ = activate(workspace)
    q = c.get('/v1/practice',headers=a).json()['questions']
    assert all('answer' not in x and 'explanation' not in x for x in q)
    assert c.post('/v1/practice/submit',headers=a,json={'answers':{}}).status_code == 400
    result = c.post('/v1/practice/submit',headers=a,json={'answers':{'docker-1':0,'docker-2':1,'csharp-1':2,'csharp-2':1,'cicd-1':2}}).json()
    assert result['score'] == 5 and result['official'] is False and result['saved'] is True
    assert next(iter(store.read()['grades'].values()))['status'] == 'PRACTICE_ONLY'


def test_demo_does_not_reveal_or_modify_roster(workspace):
    c, store, _, _ = workspace
    count=len(store.read()['students'])
    token=c.post('/v1/auth/demo').json()['access_token']; h={'Authorization':'Bearer '+token}
    response=c.get('/v1/me/dashboard',headers=h)
    assert response.json()['demo'] is True and response.json()['student']['name']=='Alex Morgan'
    assert 'HCLTFP9991001' not in response.text
    assert c.post('/v1/me/resources/m18-docker-guide/viewed',headers=h,json={}).status_code==403
    c.post('/v1/auth/logout',headers=h)
    assert c.get('/v1/me/dashboard',headers=h).status_code==401
    assert len(store.read()['students'])==count


def test_session_logout_and_expiry(workspace):
    c, store, _, _ = workspace
    h,_=activate(workspace)
    c.post('/v1/auth/logout',headers=h)
    assert c.get('/v1/me/dashboard',headers=h).status_code==401
    token=c.post('/v1/auth/hcl/login',json={'hcl_id':'hcltfp9991001','password':'A very long test password'}).json()['access_token']
    key=hashlib.sha256(token.encode()).hexdigest()
    store.transaction('test_expiry','test',lambda s:s['sessions'][key].update({'expires_at':time.time()-1}))
    assert c.get('/v1/me/dashboard',headers={'Authorization':'Bearer '+token}).status_code==401


def test_local_transactions_serialize_and_command_replay_is_idempotent(tmp_path):
    store=FileStore(tmp_path)
    def increment(i):
        return store.transaction('increment','test',lambda s:s['metadata'].update({'count':s['metadata'].get('count',0)+1}),f'command-{i}')
    with ThreadPoolExecutor(max_workers=8) as pool: list(pool.map(increment,range(30)))
    increment(1)
    assert store.read()['metadata']['count']==30
    with pytest.raises(ValueError,match='another operation or actor'):
        store.transaction('different-operation','test',lambda s:None,'command-1')


def test_production_refuses_local_storage(monkeypatch,tmp_path):
    monkeypatch.setenv('PORTAL_ENV','production');monkeypatch.setenv('STORAGE_MODE','local')
    with pytest.raises(RuntimeError,match='Production requires Google'):
        create_app(private_dir=tmp_path)
