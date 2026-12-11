"""Development files and a signed Google Sheets/Drive bridge.

The file adapter is deliberately unavailable in production. Google commits use a
global revision compare-and-swap inside an Apps Script lock, so a stale gateway
snapshot cannot overwrite another writer's command.
"""
from __future__ import annotations

import base64
import copy
import hashlib
import hmac
import json
import os
from pathlib import Path
import secrets
import time
from contextlib import contextmanager
from typing import Callable
from urllib.request import Request, urlopen

TABLES = ['students', 'attendance', 'accounts', 'activations', 'sessions',
          'submissions', 'progress', 'grades', 'teams', 'memberships',
          'invitations', 'comments', 'tasks', 'commands', 'audit']


def empty_state():
    return {'revision': 0, 'metadata': {}, **{name: {} for name in TABLES}}


def commit_change(state, operation, actor, command_id, mutate):
    if command_id in state['commands']:
        prior = state['commands'][command_id]
        if prior['operation'] != operation or prior['actor'] != actor:
            raise ValueError('A command ID cannot be reused by another operation or actor.')
        return copy.deepcopy(state['commands'][command_id]['result'])
    result = mutate(state)
    stamp = time.time()
    state['commands'][command_id] = {'operation': operation, 'actor': actor,
                                    'result': result, 'committed_at': stamp}
    state['audit'][command_id] = {'event_id': command_id, 'operation': operation,
                                  'actor_subject': actor, 'server_at': stamp}
    return result


class FileStore:
    mode = 'local-development'

    def __init__(self, folder: Path):
        self.folder = folder
        folder.mkdir(parents=True, exist_ok=True)
        self.path = folder / 'state.json'
        self.blobs = folder / 'artifacts'
        self.blobs.mkdir(exist_ok=True)

    @contextmanager
    def lock(self):
        path = self.folder / '.write.lock'
        deadline = time.monotonic() + 8
        while True:
            try:
                fd = os.open(path, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                break
            except (FileExistsError, PermissionError):
                # Windows can briefly return ACCESS_DENIED while another
                # process's removed lock file is still pending deletion.
                if time.monotonic() >= deadline:
                    raise RuntimeError('Storage is busy; retry the same request.')
                time.sleep(.03)
        try:
            yield
        finally:
            os.close(fd)
            path.unlink(missing_ok=True)

    def read(self):
        if not self.path.exists():
            return empty_state()
        return json.loads(self.path.read_text(encoding='utf-8'))

    def transaction(self, operation: str, actor: str, mutate: Callable, command_id=None):
        command_id = command_id or secrets.token_hex(16)
        with self.lock():
            state = self.read()
            result = commit_change(state, operation, actor, command_id, mutate)
            state['revision'] += 1
            temporary = self.folder / f'.state-{secrets.token_hex(8)}.tmp'
            temporary.write_text(json.dumps(state, ensure_ascii=False), encoding='utf-8')
            os.replace(temporary, self.path)
            return result

    def put_blob(self, artifact_id, data, mime):
        path = self.blobs / artifact_id
        # Immutable artifacts: reuse is allowed only for identical bytes.
        if path.exists() and path.read_bytes() != data:
            raise ValueError('Artifact ID already contains different bytes.')
        if not path.exists():
            with path.open('xb') as stream:
                stream.write(data)
        return {'file_id': artifact_id, 'sha256': hashlib.sha256(data).hexdigest(),
                'byte_length': len(data), 'mime': mime}

    def get_blob(self, artifact_id):
        return (self.blobs / artifact_id).read_bytes()


class GoogleStore:
    mode = 'google-sheets-drive'

    def __init__(self, url, secret):
        if not url or not secret:
            raise RuntimeError('GOOGLE_BRIDGE_URL and GOOGLE_BRIDGE_SECRET are required.')
        self.url, self.secret = url, secret.encode()

    def call(self, action, **payload):
        body = {'action': action, **payload}
        encoded = base64.urlsafe_b64encode(json.dumps(body, separators=(',', ':')).encode()).decode()
        timestamp = str(int(time.time()))
        request_id = secrets.token_hex(16)
        signature = hmac.new(self.secret, f'{timestamp}.{request_id}.{encoded}'.encode(), hashlib.sha256).hexdigest()
        envelope = {'timestamp': timestamp, 'request_id': request_id,
                    'payload': encoded, 'signature': signature}
        req = Request(self.url, data=json.dumps(envelope).encode(),
                      headers={'Content-Type': 'application/json'}, method='POST')
        with urlopen(req, timeout=45) as response:
            result = json.load(response)
        if not result.get('ok'):
            if result.get('code') == 'REVISION_CONFLICT':
                raise RevisionConflict()
            raise RuntimeError(result.get('message', 'Google storage request failed.'))
        return result['data']

    def read(self):
        return self.call('read')

    def transaction(self, operation, actor, mutate, command_id=None):
        command_id = command_id or secrets.token_hex(16)
        for _ in range(5):
            state = self.read()
            expected = state['revision']
            result = commit_change(state, operation, actor, command_id, mutate)
            state['revision'] = expected + 1
            try:
                self.call('commit', expected_revision=expected, state=state,
                          operation=operation, actor=actor, command_id=command_id)
                return result
            except RevisionConflict:
                continue
        raise RuntimeError('Google storage is busy; retry the same request.')

    def put_blob(self, artifact_id, data, mime):
        return self.call('put_blob', artifact_id=artifact_id,
                         content=base64.b64encode(data).decode(), mime=mime)

    def get_blob(self, artifact_id):
        return base64.b64decode(self.call('get_blob', artifact_id=artifact_id)['content'])

    def source_roster(self):
        return self.call('source_roster')


class RevisionConflict(Exception):
    pass
