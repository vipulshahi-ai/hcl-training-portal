from __future__ import annotations

from datetime import datetime, timezone
import hashlib
import hmac
import json
import os
from pathlib import Path
import secrets
import time
import uuid
from urllib.parse import quote

from argon2 import PasswordHasher
from argon2.exceptions import VerificationError, InvalidHashError
from fastapi import FastAPI, Depends, HTTPException, Request, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from .storage import FileStore, GoogleStore
from .roster import normalize_hcl_id, attendance_summary
from .content import MODULES, PRACTICALS, PRACTICE, RESOURCES, WORKSPACE, published_resources

ROOT = Path(__file__).resolve().parents[2]
HASHER = PasswordHasher(time_cost=2, memory_cost=19456, parallelism=1)
DUMMY_HASH = HASHER.hash(secrets.token_urlsafe(24))


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def utc_stamp():
    return datetime.now(timezone.utc).isoformat()


class LoginBody(BaseModel):
    hcl_id: str = Field(min_length=4, max_length=40)
    password: str = Field(min_length=1, max_length=128)


class IdentifierBody(BaseModel):
    hcl_id: str = Field(min_length=4, max_length=40)


class ActivateBody(LoginBody):
    activation_token: str = Field(min_length=20, max_length=200)


class OwnerBody(BaseModel):
    key: str = Field(min_length=16, max_length=200)


class ActivationRequest(BaseModel):
    identity_verified: bool


class PracticeBody(BaseModel):
    answers: dict[str, int] = Field(max_length=20)


class ReviewBody(BaseModel):
    state: str
    feedback: str = Field(default='', max_length=3000)


def create_app(store=None, private_dir=None, enable_demo=None):
    folder = Path(private_dir or os.getenv('PORTAL_PRIVATE_DIR', str(ROOT / '.private')))
    production = os.getenv('PORTAL_ENV', 'development') == 'production'
    if store is None:
        mode = os.getenv('STORAGE_MODE', 'local')
        if production and mode != 'google':
            raise RuntimeError('Production requires Google Sheets/Drive storage. Local development mode is refused.')
        store = GoogleStore(os.getenv('GOOGLE_BRIDGE_URL'), os.getenv('GOOGLE_BRIDGE_SECRET')) if mode == 'google' else FileStore(folder)
    demo_enabled = (not production) if enable_demo is None else enable_demo
    id_only_enabled = os.getenv('ALLOW_HCL_ID_ONLY', 'false').lower() == 'true'
    folder.mkdir(parents=True, exist_ok=True)
    owner_path = folder / 'owner-key.txt'
    if not production and not owner_path.exists():
        owner_path.write_text(secrets.token_urlsafe(32), encoding='utf-8')
    owner_key = owner_path.read_text(encoding='utf-8').strip() if not production else None
    demo_tokens = {}
    app = FastAPI(title='HCL Learning Workspace', version='0.1.0')
    app.state.store = store
    app.state.private_dir = folder
    app.state.owner_key = owner_key
    app.add_middleware(CORSMiddleware,
        allow_origins=os.getenv('PORTAL_ORIGINS', 'http://127.0.0.1:5173,http://localhost:5173').split(','),
        allow_methods=['GET', 'POST'], allow_headers=['Authorization', 'Content-Type'], allow_credentials=False)

    @app.middleware('http')
    async def private_response_headers(request, call_next):
        response = await call_next(request)
        if request.url.path.startswith('/v1/'):
            response.headers['Cache-Control'] = 'no-store'
            response.headers['X-Content-Type-Options'] = 'nosniff'
            response.headers['Referrer-Policy'] = 'no-referrer'
        return response

    @app.exception_handler(ValueError)
    async def invalid_value(request, exc):
        return Response(json.dumps({'detail': str(exc)}), status_code=400, media_type='application/json')

    @app.exception_handler(RuntimeError)
    async def storage_error(request, exc):
        return Response(json.dumps({'detail': 'Storage is temporarily unavailable. Your last confirmed save is retained.'}),
                        status_code=503, media_type='application/json')

    def current(request: Request):
        auth = request.headers.get('authorization', '')
        if not auth.startswith('Bearer '):
            raise HTTPException(401, 'Please sign in to continue.')
        token_hash = digest(auth[7:])
        if token_hash in demo_tokens and demo_tokens[token_hash] > time.time():
            return {'role': 'demo', 'student_id': 'preview', 'subject': 'demo:preview', 'token_hash': token_hash}
        state = store.read()
        session = state['sessions'].get(token_hash)
        if not session or session.get('revoked_at') or session['expires_at'] <= time.time():
            raise HTTPException(401, 'Your session has expired. Please sign in again.')
        if session['role'] == 'faculty':
            return {**session, 'token_hash': token_hash, 'subject': session.get('subject', 'local-owner')}
        account = state['accounts'].get(session['student_id'])
        identifier_session = session.get('auth_method') == 'hcl-id-only' and id_only_enabled
        eligible = account and account['state'] not in ('SUSPENDED', 'ARCHIVED')
        if not eligible or (not identifier_session and account['state'] != 'ACTIVE') or account['credential_version'] != session['credential_version']:
            raise HTTPException(401, 'Your account session is no longer active.')
        return {**session, 'token_hash': token_hash, 'subject': f"student:{session['student_id']}"}

    def faculty(principal=Depends(current)):
        if principal['role'] != 'faculty':
            raise HTTPException(403, 'Faculty access is required.')
        return principal

    def real_student(principal=Depends(current)):
        if principal['role'] != 'student':
            raise HTTPException(403, 'Sign in with your own activated HCL account to save work.')
        return principal

    def student_for_id(state, hcl_id):
        normalized = normalize_hcl_id(hcl_id)
        return next((s for s in state['students'].values() if s['hcl_id'] == normalized), None)

    @app.get('/v1/health')
    def health():
        return {'status': 'ok', 'storage_mode': store.mode, 'demo_available': demo_enabled,
                'hcl_id_only': id_only_enabled,
                'local_faculty_access': not production, 'strict_exams_enabled': False,
                'faculty_google_client_id': os.getenv('FACULTY_GOOGLE_CLIENT_ID', '')}

    @app.post('/v1/auth/hcl/id-login')
    def identifier_login(body: IdentifierBody):
        if not id_only_enabled:
            raise HTTPException(404, 'HCL ID-only access is unavailable.')
        token = secrets.token_urlsafe(32)
        def apply(s):
            student = student_for_id(s, body.hcl_id)
            account = s['accounts'].get(student['student_id']) if student else None
            if not account or account['state'] in ('SUSPENDED', 'ARCHIVED'):
                return {'ok': False}
            now = time.time()
            s['sessions'][digest(token)] = {'session_id': str(uuid.uuid4()),
                'student_id': student['student_id'], 'role': 'student', 'auth_method': 'hcl-id-only',
                'identity_verified': False, 'credential_version': account['credential_version'],
                'issued_at': now, 'expires_at': now + 1800, 'revoked_at': None}
            return {'ok': True}
        if not store.transaction('student_login', 'identifier-login', apply)['ok']:
            raise HTTPException(401, 'This HCL ID is not available. Check your ID or contact your instructor.')
        return {'access_token': token, 'role': 'student', 'identity_verified': False}

    @app.post('/v1/auth/admin')
    def owner_login(body: OwnerBody):
        if production or not owner_key or not hmac.compare_digest(body.key, owner_key):
            raise HTTPException(401, 'Unable to sign in with those credentials.')
        token = secrets.token_urlsafe(32)
        def apply(s):
            s['sessions'][digest(token)] = {'session_id': str(uuid.uuid4()), 'student_id': None,
                'role': 'faculty', 'subject': 'local-owner', 'credential_version': 0,
                'issued_at': time.time(), 'expires_at': time.time() + 1800, 'revoked_at': None}
            return {'created': True}
        store.transaction('owner_login', 'local-owner', apply)
        return {'access_token': token, 'role': 'faculty'}

    @app.post('/v1/auth/google')
    def google_login(body: dict):
        client_id = os.getenv('FACULTY_GOOGLE_CLIENT_ID', '')
        allowed = {x.strip().lower() for x in os.getenv('FACULTY_EMAILS', '').split(',') if x.strip()}
        if not client_id or not allowed:
            raise HTTPException(503, 'Faculty Google sign-in has not been configured.')
        try:
            from google.oauth2 import id_token
            from google.auth.transport.requests import Request as GoogleRequest
            info = id_token.verify_oauth2_token(body.get('credential', ''), GoogleRequest(), client_id)
            if not info.get('email_verified') or info.get('email', '').lower() not in allowed:
                raise ValueError()
        except Exception:
            raise HTTPException(401, 'This Google account is not approved for faculty access.')
        token = secrets.token_urlsafe(32)
        def apply(s):
            s['sessions'][digest(token)] = {'session_id': str(uuid.uuid4()), 'student_id': None,
                'role': 'faculty', 'subject': 'google:' + info['sub'], 'credential_version': 0,
                'issued_at': time.time(), 'expires_at': time.time() + 1800, 'revoked_at': None}
            return {'created': True}
        store.transaction('faculty_login', 'google:' + info['sub'], apply)
        return {'access_token': token, 'role': 'faculty'}

    @app.post('/v1/auth/demo')
    def demo_login():
        if not demo_enabled:
            raise HTTPException(404, 'Preview access is unavailable.')
        token = secrets.token_urlsafe(32)
        demo_tokens[digest(token)] = time.time() + 1800
        return {'access_token': token, 'role': 'demo'}

    @app.post('/v1/auth/hcl/login')
    def login(body: LoginBody):
        observed = store.read()
        student = student_for_id(observed, body.hcl_id)
        account = observed['accounts'].get(student['student_id']) if student else None
        verified_hash = account.get('password_hash') if account else None
        valid = False
        try:
            valid = HASHER.verify(verified_hash or DUMMY_HASH, body.password) and bool(verified_hash)
        except (VerificationError, InvalidHashError):
            pass
        token = secrets.token_urlsafe(32)
        def apply(s):
            row = student_for_id(s, body.hcl_id)
            a = s['accounts'].get(row['student_id']) if row else None
            now = time.time()
            if not a:
                return {'ok': False}
            if a['locked_until'] > now:
                return {'ok': False}
            if not valid or a.get('password_hash') != verified_hash or a['state'] != 'ACTIVE':
                if now - a.get('failed_window_started_at', 0) > 900:
                    a['failed_count'], a['failed_window_started_at'] = 0, now
                a['failed_count'] += 1
                if a['failed_count'] >= 5:
                    a['locked_until'] = now + 900
                return {'ok': False}
            a['failed_count'], a['locked_until'] = 0, 0
            s['sessions'][digest(token)] = {'session_id': str(uuid.uuid4()), 'student_id': row['student_id'],
                'role': 'student', 'credential_version': a['credential_version'],
                'issued_at': now, 'expires_at': now + 1800, 'revoked_at': None}
            return {'ok': True}
        result = store.transaction('student_login', 'login:' + normalize_hcl_id(body.hcl_id), apply)
        if not result['ok']:
            raise HTTPException(401, 'Unable to sign in. Check your HCL ID/password or contact your instructor for activation or recovery.')
        return {'access_token': token, 'role': 'student'}

    @app.post('/v1/auth/hcl/activate')
    def activate(body: ActivateBody):
        if len(body.password) < 15:
            raise HTTPException(400, 'Choose a password with at least 15 characters.')
        password_hash = HASHER.hash(body.password)
        token_hash = digest(body.activation_token)
        def apply(s):
            student = student_for_id(s, body.hcl_id)
            activation = s['activations'].get(token_hash)
            if not student or not activation or activation['student_id'] != student['student_id'] or activation['consumed_at'] or activation['expires_at'] <= time.time():
                return {'ok': False}
            a = s['accounts'][student['student_id']]
            if a['state'] in ('SUSPENDED', 'ARCHIVED'):
                return {'ok': False}
            a.update({'state': 'ACTIVE', 'password_hash': password_hash,
                      'credential_version': a['credential_version'] + 1,
                      'failed_count': 0, 'locked_until': 0})
            activation['consumed_at'] = time.time()
            for session in s['sessions'].values():
                if session.get('student_id') == student['student_id']:
                    session['revoked_at'] = time.time()
            return {'ok': True}
        if not store.transaction('activate_account', 'activation', apply)['ok']:
            raise HTTPException(400, 'Activation is invalid or expired. Ask your instructor for a new code.')
        return {'message': 'Your account is ready. Sign in with your HCL ID and new password.'}

    @app.post('/v1/auth/logout')
    def logout(principal=Depends(current)):
        if principal['role'] != 'demo':
            store.transaction('logout', principal['subject'], lambda s: s['sessions'][principal['token_hash']].update({'revoked_at': time.time()}))
        else:
            demo_tokens.pop(principal['token_hash'], None)
        return {'message': 'Signed out.'}

    @app.get('/v1/me/dashboard')
    def dashboard(principal=Depends(current)):
        if principal['role'] == 'faculty':
            raise HTTPException(403, 'Use the faculty workspace.')
        if principal['role'] == 'demo':
            student = {'student_id': 'preview', 'hcl_id': 'PREVIEW ACCOUNT', 'name': 'Alex Morgan',
                       'campus': 'Preview', 'training_batch': 'Sample .NET cohort'}
            records = [{'date': d, 'status': x, 'source_status': x.title()} for d, x in
                       [('2026-12-07', 'PRESENT'), ('2026-12-08', 'PRESENT'), ('2026-12-09', 'ABSENT')]]
            submissions, grades, progress = [], [], []
            meta = {'roster_imported_at': None, 'source_modified_at': None}
        else:
            state = store.read()
            student = state['students'][principal['student_id']]
            records = [r for r in state['attendance'].values() if r['student_id'] == principal['student_id']]
            submissions = [v for v in state['submissions'].values() if v['student_id'] == principal['student_id']]
            grades = [v for v in state['grades'].values() if v['student_id'] == principal['student_id']]
            progress = [v for v in state['progress'].values() if v['student_id'] == principal['student_id']]
            meta = state['metadata']
        accepted = {s['practical_id'] for s in submissions if s['state'] == 'ACCEPTED'}
        return {'schema_version': 1, 'generated_at': utc_stamp(), 'student': student,
            'attendance': attendance_summary(records), 'modules': MODULES,
            'resources': published_resources(meta.get('resource_artifacts'), store.mode == 'google-sheets-drive'),
            'practicals': PRACTICALS, 'submissions': submissions,
            'grades': grades, 'progress': progress, 'project': None, 'upcoming_tests': [],
            'learning': {'completed': len(accepted), 'required': len(PRACTICALS)},
            'demo': principal['role'] == 'demo', 'storage_mode': store.mode,
            'identity_verified': principal.get('auth_method') != 'hcl-id-only',
            'source_updated_at': meta.get('source_modified_at'), 'imported_at': meta.get('roster_imported_at')}

    @app.get('/v1/resources/{resource_id}/download')
    def resource_download(resource_id: str, principal=Depends(current)):
        resource = next((r for r in RESOURCES if r['id'] == resource_id), None)
        if not resource:
            raise HTTPException(404, 'Resource not found.')
        if store.mode == 'google-sheets-drive':
            ref = store.read()['metadata'].get('resource_artifacts', {}).get(resource_id)
            if not ref:
                raise HTTPException(503, 'This resource has not been published to Drive yet.')
            return Response(store.get_blob(ref['file_id']), media_type=ref['mime'],
                            headers={'Content-Disposition': f'attachment; filename="{Path(resource["path"]).name}"'})
        path = (WORKSPACE / resource['path']).resolve()
        if not path.is_relative_to(WORKSPACE.resolve()) or not path.is_file():
            raise HTTPException(404, 'This resource has not been published yet.')
        return FileResponse(path, filename=path.name)

    @app.post('/v1/me/resources/{resource_id}/viewed')
    def viewed(resource_id: str, principal=Depends(real_student)):
        if resource_id not in {r['id'] for r in RESOURCES}:
            raise HTTPException(404, 'Resource not found.')
        key = f"{principal['student_id']}:{resource_id}"
        def apply(s):
            s['progress'][key] = {'student_id': principal['student_id'], 'resource_id': resource_id,
                                  'state': 'VIEWED', 'viewed_at': utc_stamp()}
            return {'state': 'VIEWED'}
        return store.transaction('view_resource', principal['subject'], apply)

    @app.post('/v1/me/practicals')
    async def submit_practical(practical_id: str = Form(...), explanation: str = Form(...),
                               repository_url: str = Form(''), file: UploadFile | None = File(None),
                               principal=Depends(real_student)):
        if practical_id not in {p['id'] for p in PRACTICALS} or not 20 <= len(explanation.strip()) <= 10000:
            raise HTTPException(400, 'Select a published practical and explain your work in at least 20 characters.')
        if repository_url and not repository_url.startswith('https://github.com/'):
            raise HTTPException(400, 'Use an HTTPS GitHub repository or commit link.')
        submission_id = str(uuid.uuid4())
        attachment = None
        if file and file.filename:
            data = await file.read(2 * 1024 * 1024 + 1)
            if len(data) > 2 * 1024 * 1024:
                raise HTTPException(413, 'The first release accepts attachments up to 2 MiB.')
            attachment = store.put_blob(str(uuid.uuid4()), data, file.content_type or 'application/octet-stream')
            attachment['name'] = Path(file.filename or 'submission').name
        payload = {'practical_id': practical_id, 'explanation': explanation.strip(),
                   'repository_url': repository_url, 'attachment': attachment}
        receipt = store.put_blob(submission_id, json.dumps(payload).encode(), 'application/json')
        def apply(s):
            row = {'submission_id': submission_id, 'student_id': principal['student_id'],
                   'practical_id': practical_id, 'state': 'SUBMITTED', 'submitted_at': utc_stamp(),
                   'artifact': receipt, 'attachment_name': attachment['name'] if attachment else None,
                   'feedback': '', 'reviewed_at': None}
            s['submissions'][submission_id] = row
            return row
        return store.transaction('submit_practical', principal['subject'], apply, submission_id)

    @app.get('/v1/submissions/{submission_id}/attachment')
    def submission_attachment(submission_id: str, principal=Depends(current)):
        row = store.read()['submissions'].get(submission_id)
        if not row or (principal['role'] != 'faculty' and row['student_id'] != principal.get('student_id')):
            raise HTTPException(404, 'Submission not found.')
        payload = json.loads(store.get_blob(row['artifact']['file_id']))
        attachment = payload.get('attachment')
        if not attachment:
            raise HTTPException(404, 'This submission has no attachment.')
        filename = attachment['name'].replace('\\', '/').split('/')[-1]
        return Response(store.get_blob(attachment['file_id']), media_type='application/octet-stream',
            headers={'Content-Disposition': "attachment; filename*=UTF-8''" + quote(filename, safe='')})

    @app.get('/v1/practice')
    def practice(principal=Depends(current)):
        return {'title': 'TaskBoard foundations', 'graded': False,
                'questions': [{k: v for k, v in q.items() if k not in ('answer', 'explanation')} for q in PRACTICE]}

    @app.post('/v1/practice/submit')
    def score_practice(body: PracticeBody, principal=Depends(current)):
        if principal['role'] == 'faculty':
            raise HTTPException(403, 'Use a student account to submit practice.')
        if set(body.answers) != {q['id'] for q in PRACTICE} or any(v < 0 or v >= 3 for v in body.answers.values()):
            raise HTTPException(400, 'Answer all practice questions before submitting.')
        checks = [{'question_id': q['id'], 'correct': body.answers[q['id']] == q['answer'],
                   'answer': q['answer'], 'explanation': q['explanation']} for q in PRACTICE]
        result = {'score': sum(c['correct'] for c in checks), 'maximum': len(checks),
                  'official': False, 'checks': checks, 'submitted_at': utc_stamp()}
        if principal['role'] == 'demo':
            return {**result, 'saved': False}
        evidence_id = str(uuid.uuid4())
        artifact = store.put_blob(evidence_id, json.dumps({'answers': body.answers, **result}).encode(), 'application/json')
        def apply(s):
            s['grades'][evidence_id] = {'grade_id': evidence_id, 'student_id': principal['student_id'],
                'title': 'TaskBoard foundations', 'kind': 'PRACTICE', 'score': result['score'],
                'maximum': result['maximum'], 'status': 'PRACTICE_ONLY', 'artifact': artifact,
                'submitted_at': result['submitted_at']}
            return {'saved': True}
        store.transaction('practice_submission', principal['subject'], apply, evidence_id)
        return {**result, 'saved': True}

    @app.get('/v1/admin/students')
    def roster(principal=Depends(faculty)):
        state = store.read()
        students = []
        for student in state['students'].values():
            account = state['accounts'][student['student_id']]
            records = [r for r in state['attendance'].values() if r['student_id'] == student['student_id']]
            students.append({**student, 'account_state': 'ID_ONLY' if id_only_enabled and account['state'] not in ('SUSPENDED','ARCHIVED') else account['state'],
                             'attendance': attendance_summary(records)})
        return {'students': sorted(students, key=lambda s: (s['campus'], s['name'].lower())),
                'metadata': state['metadata'], 'storage_mode': store.mode}

    @app.post('/v1/admin/roster/sync')
    def sync_roster(principal=Depends(faculty)):
        if store.mode != 'google-sheets-drive':
            raise HTTPException(503, 'Live refresh requires the configured Google Sheets bridge.')
        from .roster import import_roster
        source = store.source_roster()
        return store.transaction('import_roster', principal['subject'], lambda s: import_roster(s, source))

    @app.post('/v1/admin/students/{student_id}/activation')
    def issue_activation(student_id: str, body: ActivationRequest, principal=Depends(faculty)):
        if not body.identity_verified:
            raise HTTPException(400, 'Verify the student identity before issuing activation or recovery.')
        raw = secrets.token_urlsafe(24)
        expiry = time.time() + 86400
        def apply(s):
            if student_id not in s['students']:
                raise HTTPException(404, 'Student not found.')
            if s['accounts'][student_id]['state'] in ('SUSPENDED', 'ARCHIVED'):
                raise HTTPException(409, 'This account is not eligible for activation.')
            for activation in s['activations'].values():
                if activation['student_id'] == student_id and not activation['consumed_at']:
                    activation['consumed_at'] = time.time()
            s['activations'][digest(raw)] = {'student_id': student_id, 'expires_at': expiry,
                'consumed_at': None, 'issued_by': principal['subject']}
            return {'issued': True}
        store.transaction('issue_activation', principal['subject'], apply)
        return {'activation_token': raw, 'expires_at': expiry,
                'message': 'Shown once. Give this code privately to the verified student.'}

    @app.get('/v1/admin/submissions')
    def list_submissions(principal=Depends(faculty)):
        state = store.read()
        rows = []
        for row in state['submissions'].values():
            evidence = json.loads(store.get_blob(row['artifact']['file_id']))
            student = state['students'][row['student_id']]
            rows.append({**row, 'student': {'name': student['name'], 'hcl_id': student['hcl_id']}, **evidence})
        return {'submissions': sorted(rows, key=lambda r: r['submitted_at'], reverse=True)}

    @app.post('/v1/admin/submissions/{submission_id}/review')
    def review(submission_id: str, body: ReviewBody, principal=Depends(faculty)):
        if body.state not in ('ACCEPTED', 'CHANGES_REQUESTED'):
            raise HTTPException(400, 'Choose accepted or changes requested.')
        if body.state == 'CHANGES_REQUESTED' and not body.feedback.strip():
            raise HTTPException(400, 'Explain the requested improvement.')
        def apply(s):
            row = s['submissions'].get(submission_id)
            if not row:
                raise HTTPException(404, 'Submission not found.')
            row.setdefault('review_history', []).append({'state': body.state, 'feedback': body.feedback.strip(),
                'reviewed_at': utc_stamp(), 'reviewer': principal['subject']})
            row.update({'state': body.state, 'feedback': body.feedback.strip(), 'reviewed_at': utc_stamp()})
            return row
        return store.transaction('review_practical', principal['subject'], apply)

    dist = ROOT / 'dist'
    if dist.is_dir():
        app.mount('/', StaticFiles(directory=dist, html=True), name='portal')
    return app


app = create_app()
