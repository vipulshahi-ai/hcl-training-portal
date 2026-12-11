"""Private setup commands. No activation or session secrets are printed."""
import argparse
import json
import mimetypes
from pathlib import Path
import uuid

from .main import app
from .roster import import_roster
from .content import RESOURCES, WORKSPACE


def main():
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest='command', required=True)
    local = sub.add_parser('import-roster')
    local.add_argument('path', type=Path)
    sub.add_parser('sync-roster')
    sub.add_parser('status')
    sub.add_parser('publish-resources')
    args = parser.parse_args()
    store = app.state.store
    if args.command in ('import-roster', 'sync-roster'):
        source = json.loads(args.path.read_text(encoding='utf-8')) if args.command == 'import-roster' else store.source_roster()
        result = store.transaction('import_roster', 'setup-cli', lambda state: import_roster(state, source))
        print(json.dumps({'storage_mode': store.mode, **result}))
    elif args.command == 'publish-resources':
        refs = {}
        for resource in RESOURCES:
            path = WORKSPACE / resource['path']
            if not path.is_file():
                raise SystemExit(f'Missing published asset: {resource["id"]}')
            refs[resource['id']] = store.put_blob(str(uuid.uuid4()), path.read_bytes(),
                mimetypes.guess_type(path.name)[0] or 'application/octet-stream')
        def apply(state):
            state['metadata']['resource_artifacts'] = refs
            return {'published': len(refs)}
        print(json.dumps(store.transaction('publish_resources', 'setup-cli', apply)))
    else:
        state = store.read()
        print(json.dumps({'students': len(state['students']), 'attendance_records': len(state['attendance']),
            'storage_mode': store.mode, 'submissions': len(state['submissions']),
            'pending_activation': sum(a['state'] == 'PENDING_ACTIVATION' for a in state['accounts'].values())}))


if __name__ == '__main__':
    main()
