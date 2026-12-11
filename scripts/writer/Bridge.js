/* Private Google Sheets/Drive bridge. Deploy as the owner, never share source
 * editor access with students, and keep BRIDGE_SECRET in Script Properties.
 * All HTTP actions require a signed envelope, including reads and downloads.
 */
var TABLES = [
  'students',
  'attendance',
  'accounts',
  'activations',
  'sessions',
  'submissions',
  'progress',
  'grades',
  'teams',
  'memberships',
  'invitations',
  'comments',
  'tasks',
  'commands',
  'audit',
];
var OPERATIONS = [
  'import_roster',
  'owner_login',
  'faculty_login',
  'student_login',
  'activate_account',
  'logout',
  'view_resource',
  'submit_practical',
  'practice_submission',
  'issue_activation',
  'review_practical',
  'publish_resources',
];
var PROJECTIONS = {
  students: ['student_id', 'hcl_id', 'name', 'campus', 'training_batch'],
  attendance: ['attendance_id', 'student_id', 'session_id', 'date', 'status'],
  accounts: ['student_id', 'hcl_id', 'state', 'credential_version'],
  activations: ['student_id', 'expires_at', 'consumed_at', 'issued_by'],
  sessions: ['session_id', 'student_id', 'role', 'expires_at', 'revoked_at'],
  submissions: ['submission_id', 'student_id', 'practical_id', 'state', 'submitted_at'],
  progress: ['student_id', 'resource_id', 'state', 'viewed_at'],
  grades: ['grade_id', 'student_id', 'title', 'kind', 'score', 'maximum', 'status'],
  commands: ['operation', 'actor', 'committed_at'],
  audit: ['event_id', 'operation', 'actor_subject', 'server_at'],
};

function setup() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('BRIDGE_SECRET') || props.getProperty('BRIDGE_SECRET').length < 32)
    throw new Error(
      'Set a random BRIDGE_SECRET of at least 32 characters in Script Properties first.',
    );
  if (!props.getProperty('DATA_SPREADSHEET_ID')) {
    var book = SpreadsheetApp.create('HCL Portal Private Registry');
    var first = book.getSheets()[0];
    first.setName('Meta');
    first.getRange(1, 1, 3, 2).setValues([
      ['key', 'value'],
      ['revision', '0'],
      ['metadata', '{}'],
    ]);
    TABLES.forEach(function (name) {
      var sheet = book.insertSheet(name);
      var headers = ['record_id'].concat(PROJECTIONS[name] || []).concat(['record_json']);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, headers.length).setBackground('#086b62').setFontColor('#ffffff');
    });
    props.setProperty('DATA_SPREADSHEET_ID', book.getId());
  }
  if (!props.getProperty('ARTIFACT_FOLDER_ID')) {
    props.setProperty(
      'ARTIFACT_FOLDER_ID',
      DriveApp.createFolder('HCL Portal Private Artifacts').getId(),
    );
  }
  if (!props.getProperty('SOURCE_SPREADSHEET_ID'))
    props.setProperty('SOURCE_SPREADSHEET_ID', '1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs');
  // File IDs are not credentials; no secret or activation code is logged.
  console.log(
    JSON.stringify({
      registry: props.getProperty('DATA_SPREADSHEET_ID'),
      artifacts: props.getProperty('ARTIFACT_FOLDER_ID'),
    }),
  );
}

function doPost(e) {
  try {
    var envelope = JSON.parse(e.postData.contents);
    verifyEnvelope(envelope);
    var data = JSON.parse(
      Utilities.newBlob(Utilities.base64DecodeWebSafe(envelope.payload)).getDataAsString(),
    );
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(5000))
      return output({
        ok: false,
        code: 'BUSY',
        message: 'Writer is busy; retry the same command.',
      });
    try {
      if (data.action === 'read') return output({ ok: true, data: readState() });
      if (data.action === 'commit') return commit(data);
      if (data.action === 'put_blob') return output({ ok: true, data: putBlob(data) });
      if (data.action === 'get_blob') return output({ ok: true, data: getBlob(data) });
      if (data.action === 'source_roster') return output({ ok: true, data: sourceRoster() });
      throw new Error('Unsupported action.');
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    return output({
      ok: false,
      code: 'REQUEST_REJECTED',
      message: 'The signed storage request could not be accepted.',
    });
  }
}

function output(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
function verifyEnvelope(e) {
  var stamp = Number(e.timestamp);
  if (
    !isFinite(stamp) ||
    Math.abs(Date.now() / 1000 - stamp) > 60 ||
    !/^[0-9a-f]{32}$/.test(e.request_id || '')
  )
    throw new Error('Expired envelope.');
  var secret = PropertiesService.getScriptProperties().getProperty('BRIDGE_SECRET');
  if (!secret) throw new Error('Writer is not configured.');
  var signed = e.timestamp + '.' + e.request_id + '.' + e.payload;
  var expected = hex(Utilities.computeHmacSha256Signature(signed, secret));
  var actual = String(e.signature || '');
  if (expected.length !== actual.length) throw new Error('Invalid signature.');
  var diff = 0;
  for (var i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ actual.charCodeAt(i);
  if (diff !== 0) throw new Error('Invalid signature.');
}
function hex(bytes) {
  return bytes
    .map(function (b) {
      return ('0' + ((b + 256) % 256).toString(16)).slice(-2);
    })
    .join('');
}
function bookId() {
  var id = PropertiesService.getScriptProperties().getProperty('DATA_SPREADSHEET_ID');
  if (!id) throw new Error('Run setup first.');
  return id;
}

function readState() {
  var ranges = ['Meta!A1:B3'].concat(
    TABLES.map(function (t) {
      return "'" + t + "'!A1:Z";
    }),
  );
  var data = Sheets.Spreadsheets.Values.batchGet(bookId(), { ranges: ranges }).valueRanges;
  var meta = data[0].values || [];
  var state = {
    revision: Number((meta[1] && meta[1][1]) || 0),
    metadata: JSON.parse((meta[2] && meta[2][1]) || '{}'),
  };
  TABLES.forEach(function (name, index) {
    state[name] = {};
    var rows = data[index + 1].values || [],
      header = rows[0] || [],
      jsonColumn = header.indexOf('record_json');
    if (jsonColumn < 0) throw new Error('Schema mismatch: ' + name);
    rows.slice(1).forEach(function (row) {
      if (row[0]) state[name][row[0]] = JSON.parse(row[jsonColumn]);
    });
  });
  return state;
}

function validateState(data, current) {
  if (OPERATIONS.indexOf(data.operation) < 0 || !data.command_id || !data.actor)
    throw new Error('Invalid command.');
  if (!data.state || data.state.revision !== current.revision + 1)
    throw new Error('Invalid revision.');
  TABLES.forEach(function (name) {
    if (
      !data.state[name] ||
      Array.isArray(data.state[name]) ||
      typeof data.state[name] !== 'object'
    )
      throw new Error('Invalid table.');
  });
  var receipt = data.state.commands[data.command_id];
  if (!receipt || receipt.operation !== data.operation || receipt.actor !== data.actor)
    throw new Error('Missing command receipt.');
  var seen = {};
  Object.keys(data.state.students).forEach(function (id) {
    var s = data.state.students[id];
    if (s.student_id !== id || !/^HCLTFP[0-9]+$/.test(s.hcl_id) || seen[s.hcl_id])
      throw new Error('Invalid roster.');
    seen[s.hcl_id] = true;
  });
  // Never accept deletion of historical records via this early-release bridge.
  TABLES.forEach(function (name) {
    Object.keys(current[name]).forEach(function (id) {
      if (!data.state[name][id]) throw new Error('Historical record deletion is not allowed.');
    });
  });
}

function commit(data) {
  var current = readState();
  if (Number(data.expected_revision) !== current.revision)
    return output({
      ok: false,
      code: 'REVISION_CONFLICT',
      message: 'Reread current state and retry the same command.',
    });
  validateState(data, current);
  var book = SpreadsheetApp.openById(bookId()),
    requests = [];
  function cell(value) {
    if (typeof value === 'number') return { userEnteredValue: { numberValue: value } };
    if (typeof value === 'boolean') return { userEnteredValue: { boolValue: value } };
    return {
      userEnteredValue: { stringValue: value === null || value === undefined ? '' : String(value) },
    };
  }
  TABLES.forEach(function (name) {
    if (JSON.stringify(current[name]) === JSON.stringify(data.state[name])) return;
    var sheet = book.getSheetByName(name),
      fields = PROJECTIONS[name] || [],
      headers = ['record_id'].concat(fields).concat(['record_json']);
    var rows = [{ values: headers.map(cell) }];
    Object.keys(data.state[name]).forEach(function (id) {
      var record = data.state[name][id],
        json = JSON.stringify(record);
      if (json.length > 45000) throw new Error('Record is too large; use a Drive artifact.');
      rows.push({
        values: [id]
          .concat(
            fields.map(function (f) {
              return record[f];
            }),
          )
          .concat([json])
          .map(cell),
      });
    });
    var endRow = Math.max(sheet.getLastRow(), rows.length);
    if (endRow > sheet.getMaxRows())
      requests.push({
        appendDimension: {
          sheetId: sheet.getSheetId(),
          dimension: 'ROWS',
          length: endRow - sheet.getMaxRows(),
        },
      });
    requests.push({
      updateCells: {
        range: {
          sheetId: sheet.getSheetId(),
          startRowIndex: 0,
          endRowIndex: endRow,
          startColumnIndex: 0,
          endColumnIndex: headers.length,
        },
        rows: rows,
        fields: 'userEnteredValue',
      },
    });
  });
  var meta = book.getSheetByName('Meta');
  requests.push({
    updateCells: {
      range: {
        sheetId: meta.getSheetId(),
        startRowIndex: 1,
        endRowIndex: 3,
        startColumnIndex: 0,
        endColumnIndex: 2,
      },
      rows: [
        { values: [cell('revision'), cell(data.state.revision)] },
        { values: [cell('metadata'), cell(JSON.stringify(data.state.metadata))] },
      ],
      fields: 'userEnteredValue',
    },
  });
  Sheets.Spreadsheets.batchUpdate({ requests: requests }, bookId());
  return output({ ok: true, data: { revision: data.state.revision, command_id: data.command_id } });
}

function folder() {
  return DriveApp.getFolderById(
    PropertiesService.getScriptProperties().getProperty('ARTIFACT_FOLDER_ID'),
  );
}
function putBlob(data) {
  if (!/^[0-9a-f-]{36}$/.test(data.artifact_id)) throw new Error('Invalid artifact ID.');
  var bytes = Utilities.base64Decode(data.content);
  if (bytes.length > 4 * 1024 * 1024) throw new Error('Use a resumable upload for larger files.');
  var sha = hex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes));
  var files = folder().getFilesByName(data.artifact_id),
    file;
  if (files.hasNext()) {
    file = files.next();
    if (
      hex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, file.getBlob().getBytes())) !==
      sha
    )
      throw new Error('Immutable artifact conflict.');
  } else
    file = folder().createFile(
      Utilities.newBlob(bytes, data.mime || 'application/octet-stream', data.artifact_id),
    );
  return {
    file_id: file.getId(),
    sha256: sha,
    byte_length: bytes.length,
    mime: data.mime || 'application/octet-stream',
  };
}
function getBlob(data) {
  var file = DriveApp.getFileById(data.artifact_id),
    parents = file.getParents(),
    allowed = false,
    id = folder().getId();
  while (parents.hasNext()) if (parents.next().getId() === id) allowed = true;
  if (!allowed) throw new Error('File is not a portal artifact.');
  return { content: Utilities.base64Encode(file.getBlob().getBytes()) };
}
function sourceRoster() {
  var source = SpreadsheetApp.openById(
    PropertiesService.getScriptProperties().getProperty('SOURCE_SPREADSHEET_ID'),
  );
  var sheets = ['GU', 'GCET'].map(function (campus) {
    var s = source.getSheetByName(campus);
    if (!s) throw new Error('Missing configured campus tab.');
    return {
      campus: campus,
      sheetId: s.getSheetId(),
      rows: s.getRange(1, 1, s.getLastRow(), s.getLastColumn()).getDisplayValues(),
    };
  });
  return {
    schema_version: 1,
    spreadsheet_id: source.getId(),
    spreadsheet_url: source.getUrl(),
    title: source.getName(),
    source_modified_at: null,
    sheets: sheets,
  };
}
