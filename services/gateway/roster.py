"""Validated, idempotent import of the real attendance workbook."""
from datetime import datetime, timezone
import hashlib
import json
import re
import uuid

NAMESPACE = uuid.UUID('61ade894-3782-43d4-9d26-cd1ec16d3b81')
SOURCE_ID = '1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs'


def normalize_hcl_id(value):
    return str(value).strip().upper()


def attendance_date(header):
    value = re.sub(r'\s*\(\d+(?:\.\d+)?\s*Hrs?\.?\)\s*$', '', str(header).strip(), flags=re.I)
    pattern = '%m/%d/%Y' if '/' in value else '%Y-%m-%d' if re.match(r'^\d{4}-', value) else '%d-%m-%Y'
    return datetime.strptime(value, pattern).date().isoformat()


def import_roster(state, source):
    prepared, seen = [], set()
    for tab in source.get('sheets', []):
        if tab['campus'] not in ('GU', 'GCET'):
            continue
        rows = tab['rows']
        if not rows or rows[0][:2] != ['Name', 'ID']:
            raise ValueError(f"Unexpected headers in {tab['campus']}; nothing imported.")
        dates = []
        for column, header in enumerate(rows[0][2:], 2):
            if not header:
                continue
            try:
                parsed = attendance_date(header)
                if any(date == parsed for _, date in dates):
                    raise ValueError('Duplicate attendance date')
                dates.append((column, parsed))
            except ValueError:
                raise ValueError(f'Unrecognized attendance date: {header}')
        for row_number, row in enumerate(rows[1:], 2):
            if not any(str(c).strip() for c in row):
                continue
            name = str(row[0]).strip() if row else ''
            hcl_id = normalize_hcl_id(row[1] if len(row) > 1 else '')
            if not name or not re.fullmatch(r'HCLTFP[0-9]+', hcl_id):
                raise ValueError(f"Missing/invalid name or HCL ID at {tab['campus']} row {row_number}.")
            if hcl_id in seen:
                raise ValueError(f'Duplicate HCL ID {hcl_id}; nothing imported.')
            seen.add(hcl_id)
            records, needs_review = [], False
            for column, date in dates:
                raw = str(row[column] if len(row) > column else '').strip()
                mapped = {'present': 'PRESENT', 'absent': 'ABSENT', '': 'UNMARKED',
                          'holiday': 'EXCLUDED', 'no class': 'EXCLUDED', 'drop': 'UNMARKED'}
                if raw.lower() not in mapped:
                    raise ValueError(f'Unknown attendance status {raw!r} for {hcl_id}.')
                needs_review |= raw.lower() == 'drop'
                records.append({'date': date, 'status': mapped[raw.lower()], 'source_status': raw})
            prepared.append((hcl_id, name, tab, row_number, records, needs_review))
    if not prepared:
        raise ValueError('The roster contains no validated GU/GCET students.')
    now = datetime.now(timezone.utc).isoformat()
    for hcl_id, name, tab, row_number, records, needs_review in prepared:
        student_id = str(uuid.uuid5(NAMESPACE, hcl_id))
        existing = state['students'].get(student_id, {})
        profile = {**existing, 'student_id': student_id, 'hcl_id': hcl_id, 'name': name,
                   'campus': tab['campus'], 'training_batch': f"{tab['campus']} .NET Training",
                   'enrollment_review_required': needs_review,
                   'source_ref': {'spreadsheet_id': source['spreadsheet_id'],
                                  'sheet_id': tab['sheetId'], 'sheet_title': tab['campus'],
                                  'row': row_number}, 'updated_at': now,
                   'version': existing.get('version', 0) + 1}
        state['students'][student_id] = profile
        for record in records:
            key = str(uuid.uuid5(NAMESPACE, f"{student_id}:{record['date']}"))
            state['attendance'][key] = {**record, 'attendance_id': key,
                                       'student_id': student_id, 'campus': tab['campus'],
                                       'session_id': f"{tab['campus']}:{record['date']}",
                                       'source': 'attendance-sheet', 'updated_at': now}
        if student_id not in state['accounts']:
            state['accounts'][student_id] = {'student_id': student_id, 'hcl_id': hcl_id,
                'state': 'PENDING_ACTIVATION', 'password_hash': None, 'credential_version': 1,
                'failed_count': 0, 'failed_window_started_at': 0, 'locked_until': 0}
    state['metadata'].update({'roster_source': source['spreadsheet_url'],
        'roster_title': source['title'], 'source_modified_at': source.get('source_modified_at'),
        'roster_imported_at': now, 'source_sha256': hashlib.sha256(
            json.dumps(source, sort_keys=True).encode()).hexdigest(),
        'imported_students': len(prepared)})
    return {'students': len(prepared), 'campuses': {c: sum(p[2]['campus'] == c for p in prepared)
                                                for c in ('GU', 'GCET')},
            'attendance_records': sum(len(p[4]) for p in prepared)}


def attendance_summary(records):
    eligible = [r for r in records if r['status'] != 'EXCLUDED']
    present = sum(r['status'] == 'PRESENT' for r in eligible)
    unmarked = sum(r['status'] == 'UNMARKED' for r in eligible)
    return {'present': present, 'absent': sum(r['status'] == 'ABSENT' for r in eligible),
            'unmarked': unmarked, 'eligible': len(eligible),
            'percentage': round(present / len(eligible) * 100, 2) if eligible else None,
            'provisional': bool(unmarked), 'records': sorted(records, key=lambda r: r['date'])}
