/* Learning journey extension. All helpers remain private to google.script.run. */
Object.assign(PORTAL_SCHEMA_, {
  milestones: [
    'id',
    'module_id',
    'sequence',
    'title',
    'kind',
    'maximum',
    'pass_score',
    'published',
    'due_date',
  ],
  journey_entries: [
    'entry_id',
    'student_id',
    'milestone_id',
    'submitted_at',
    'file_id',
    'attachment_name',
  ],
  journey_state: ['student_id', 'milestone_id', 'started_at'],
  class_sessions: ['session_id', 'campus', 'date', 'duration_hours', 'source_column', 'updated_at'],
  journey_reviews: [
    'review_id',
    'entry_id',
    'student_id',
    'milestone_id',
    'state',
    'score',
    'maximum',
    'reviewed_at',
    'file_id',
  ],
  reports: ['report_id', 'generated_at', 'student_count', 'folder_id', 'summary_file_id'],
});
var JOURNEY_MODULES_ = [
  ['m19', '19', 'Cloud Awareness', 'Cloud service models and deployment choices'],
  ['m20', '20', 'Security Practices', 'OWASP risks, validation and secure coding'],
  ['m22', '22', 'Agile & Project Readiness', 'Stories, sprints, reviews and communication'],
  [
    'm23',
    '23',
    'Full-Stack Capstone Project',
    'Build, demonstrate and reflect on a working solution',
  ],
];
// Versioned fresh-course defaults. Populated registries are never overwritten.
var JOURNEY_SEED_VERSION_ = '2026-12-14.2';
var JOURNEY_SEED_ = PORTAL_CONTENT_.module18_milestones.concat([
  {
    "id": "m19-cloud",
    "module_id": "m19",
    "sequence": 8,
    "title": "Explain a cloud deployment choice",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Prepare a one-page architecture for the application. Compare IaaS/PaaS/SaaS and justify compute, storage, database, API gateway and serverless choices. No paid cloud account is required.",
    "rubric": "Service-model accuracy 3; architecture and justification 4; trade-offs and reflection 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m20-security",
    "module_id": "m20",
    "sequence": 9,
    "title": "Find, fix and verify security issues",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Review the supplied C#/JavaScript application for input validation, authorization and secret-handling issues. Submit a before/after patch, negative tests and a short threat explanation. Run code on your own laptop.",
    "rubric": "Risk explanation 3; secure fix 4; negative tests and reflection 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m21-ai",
    "module_id": "m21",
    "sequence": 10,
    "title": "Use AI and verify the result",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Complete the published AI TaskBoard hands-on. Record sanitized prompts, the proposed change, a mistake you caught and the tests you ran. Explain responsible AI use and what you changed yourself.",
    "rubric": "Prompt/context quality 2; independent verification 5; explanation and responsible use 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m22-agile",
    "module_id": "m22",
    "sequence": 11,
    "title": "Plan and review a small sprint",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Write three user stories with acceptance criteria, a Definition of Done, a blocker update and a clear pull-request description. Review a peer change and reflect on feedback.",
    "rubric": "Stories and acceptance criteria 4; review/communication 3; retrospective 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-proposal",
    "module_id": "m23",
    "sequence": 12,
    "title": "Capstone proposal and individual contribution plan",
    "kind": "PROJECT",
    "maximum": 5,
    "pass_score": 3,
    "instructions": "Propose a full-stack solution, define users and scope, list milestones and identify your individual contribution. Include a repository and issue plan.",
    "rubric": "Problem and scope 2; feasible milestones 2; individual contribution 1.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-build",
    "module_id": "m23",
    "sequence": 13,
    "title": "Capstone implementation and verification",
    "kind": "PROJECT",
    "maximum": 20,
    "pass_score": 12,
    "instructions": "Submit the working repository and commit references, test results and your individual change log. Demonstrate validation, exception handling, logging, security and coding practices.",
    "rubric": "Working features 6; validation/errors/logging 4; security 4; tests 4; readable code 2.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-demo",
    "module_id": "m23",
    "sequence": 14,
    "title": "Capstone demonstration and code walkthrough",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Demonstrate the solution to your instructor, walk through your own code and answer questions. Submit the demo notes, peer feedback and improvements made.",
    "rubric": "Demonstration 4; code explanation and Q&A 4; response to feedback 2.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-reflection",
    "module_id": "m23",
    "sequence": 15,
    "title": "Learning journey reflection",
    "kind": "REFLECTION",
    "maximum": 5,
    "pass_score": 3,
    "instructions": "Compare your starting point with your current work. Cite three evidence items, one unresolved gap, feedback you acted on and a specific next learning goal.",
    "rubric": "Evidence-backed growth 2; honest gap analysis 1; feedback and next steps 2.",
    "published": false,
    "due_date": ""
  }
]);
function setupJourney_(ctx) {
  [
    'milestones',
    'journey_entries',
    'journey_state',
    'journey_reviews',
    'reports',
    'class_sessions',
  ].forEach(function (name) {
    if (ctx.book.getSheetByName(name)) return;
    var sh = ctx.book.insertSheet(name),
      headers = ['record_id'].concat(PORTAL_SCHEMA_[name], ['record_json']);
    sh.getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontFamily('Open Sans')
      .setFontWeight('bold')
      .setBackground('#B0322C')
      .setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
    sh.setFrozenColumns(2);
    sh.setHiddenGridlines(true);
    sh.setColumnWidths(2, headers.length - 2, 155);
    sh.hideColumns(1);
    sh.hideColumns(headers.length);
  });
  JOURNEY_MODULES_.forEach(function (m) {
    if (!table_(ctx, 'modules').data[m[0]])
      put_(ctx, 'modules', m[0], {
        id: m[0],
        number: m[1],
        title: m[2],
        tag: m[3],
        description: m[3],
        color: 'blue',
      });
  });
  JOURNEY_MODULES_.forEach(function (m) {
    folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.learning), 'Module ' + m[1] + ' — ' + m[2]);
  });
  var existingMilestones = records_(ctx, 'milestones');
  if (!existingMilestones.length) {
    JOURNEY_SEED_.forEach(function (m) {
      var row = JSON.parse(JSON.stringify(m)); row.updated_at = now_();
      var short=(PORTAL_CONTENT_.short_activities||[]).find(function(a){return a.milestone_id===row.id;});
      if(short) Object.assign(row,shortActivityMilestone_(short));
      put_(ctx, 'milestones', row.id, row);
    });
    put_(ctx, 'settings', 'journey-seed', {key:'journey-seed', value:JOURNEY_SEED_VERSION_, state:'INITIALIZED', initialized_at:now_()});
  } else if (!table_(ctx, 'settings').data['journey-seed']) {
    put_(ctx, 'settings', 'journey-seed', {key:'journey-seed', value:JOURNEY_SEED_VERSION_, state:'EXISTING_PRESERVED', milestone_count:existingMilestones.length, checked_at:now_()});
  }
  var reports = folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.root), '05 Learning reports');
  put_(ctx, 'settings', 'reports-folder', { key: 'reports-folder', value: reports.getId() });
}
function journeyData_(ctx, id) {
  var milestones = records_(ctx, 'milestones').sort(function (a, b) {
    return a.sequence - b.sequence || a.id.localeCompare(b.id);
  });
  var entries = records_(ctx, 'journey_entries').filter(function (e) {
    return e.student_id === id;
  });
  var reviews = records_(ctx, 'journey_reviews').filter(function (e) {
    return e.student_id === id;
  });
  var started = records_(ctx, 'journey_state').filter(function (e) {
    return e.student_id === id;
  });
  var practice = records_(ctx, 'grades')
    .filter(function (g) {
      return g.student_id === id && g.kind === 'PRACTICE';
    })
    .sort(function (a, b) {
      return b.submitted_at.localeCompare(a.submitted_at);
    });
  var items = milestones.map(function (m) {
    if (m.kind === 'QUIZ') {
      var quizId = m.quiz_id || (m.id === 'm18-practice-quiz' ? 'taskboard-foundations' : ''),
        quizVersion = String(m.quiz_version || '1'),
        matched = practice.filter(function(g) {
          if (g.quiz_id) return g.quiz_id === quizId && String(g.quiz_version) === quizVersion;
          return quizId === 'taskboard-foundations' && quizVersion === '1' && g.title === 'TaskBoard foundations';
        }),
        attempt = matched[0] || null,
        best = matched.slice().sort(function(a,b){return b.score/b.maximum-a.score/a.maximum;})[0] || null,
        requiredPercent = Number(m.practice_pass_percent || 0),
        currentPass = !!(best && best.maximum > 0 && best.score*100 >= best.maximum*requiredPercent),
        // Explicit transition credit preserves an earned pass without treating
        // old answers as an attempt at the new question set.
        previousPass = practice.find(function(g) {
          return g.quiz_id === quizId && g.maximum > 0 && (m.practice_completion_credit || []).some(function(c) {
            return String(c.quiz_version) !== quizVersion && String(g.quiz_version) === String(c.quiz_version) &&
              Number.isFinite(c.pass_percent) && c.pass_percent >= 0 && c.pass_percent <= 100 &&
              g.score*100 >= g.maximum*c.pass_percent;
          });
        }),
        complete = currentPass || !!previousPass;
      return {
        milestone: m,
        state: m.published ? (complete ? 'COMPLETED' : attempt ? 'IN_PROGRESS' : 'NOT_STARTED') : 'PLANNED',
        latest: null,
        review: null,
        attempts: matched.length,
        completion_credit: !currentPass && previousPass
          ? {quiz_version:String(previousPass.quiz_version),score:previousPass.score,maximum:previousPass.maximum,submitted_at:previousPass.submitted_at}
          : null,
        practice: attempt
          ? { score: attempt.score, maximum: attempt.maximum, submitted_at: attempt.submitted_at,
              best_score:best.score,best_maximum:best.maximum,pass_percent:requiredPercent,passed:currentPass }
          : null,
      };
    }
    var attempts = entries
      .filter(function (e) {
        return e.milestone_id === m.id;
      })
      .sort(function (a, b) {
        return b.submitted_at.localeCompare(a.submitted_at) || b.entry_id.localeCompare(a.entry_id);
      });
    var latest = attempts[0] || null,
      review = latest
        ? reviews
            .filter(function (r) {
              return r.entry_id === latest.entry_id;
            })
            .sort(function (a, b) {
              return (
                b.reviewed_at.localeCompare(a.reviewed_at) || b.review_id.localeCompare(a.review_id)
              );
            })[0] || null
        : null;
    var state = latest
      ? review
        ? review.state === 'ACCEPTED'
          ? 'COMPLETED'
          : 'CHANGES_REQUESTED'
        : 'SUBMITTED'
      : m.published
        ? started.some(function (e) {
            return e.milestone_id === m.id;
          })
          ? 'IN_PROGRESS'
          : 'NOT_STARTED'
        : 'PLANNED';
    return {
      milestone: m,
      activity: publicActivity_(m),
      state: state,
      latest: latest ? publicEntry_(latest) : null,
      review: review ? publicReview_(review) : null,
      attempts: attempts.length,
    };
  });
  var active = items.filter(function (i) {
    return i.milestone.published;
  });
  return {
    items: items,
    completed: active.filter(function (i) {
      return i.state === 'COMPLETED';
    }).length,
    assigned: active.length,
    score: active.reduce(function (n, i) {
      return n + (i.review ? i.review.score : 0);
    }, 0),
    assessed_maximum: active.reduce(function (n, i) {
      return n + (i.review ? i.review.maximum : 0);
    }, 0),
    assigned_maximum: active.reduce(function (n, i) {
      return n + i.milestone.maximum;
    }, 0),
    identity_verified: false,
  };
}
function publicEntry_(e) {
  var r = Object.assign({}, e);
  delete r.file_id;
  delete r.attachment;
  delete r.private_activity_snapshot;
  return r;
}
function publicReview_(e) {
  var r = Object.assign({}, e);
  delete r.file_id;
  delete r.artifact;
  return r;
}
function boundedText_(value, min, max, label) {
  var text = String(value || '').trim();
  if (text.length < min || text.length > max)
    fail_(400, label + ' must contain ' + min + '–' + max + ' characters.');
  return text;
}
function saveMilestone_(ctx, b) {
  var old = b.id && table_(ctx, 'milestones').data[b.id];
  if (b.id && !old) fail_(404, 'Milestone not found.');
  if (!table_(ctx, 'modules').data[b.module_id]) fail_(400, 'Select a course module.');
  var maximum = Number(b.maximum),
    pass = Number(b.pass_score),
    sequence = Number(b.sequence);
  if (
    !Number.isFinite(maximum) ||
    maximum < 0 ||
    (b.kind !== 'QUIZ' && maximum === 0) ||
    maximum > 1000 ||
    !Number.isFinite(pass) ||
    pass < 0 ||
    pass > maximum ||
    !Number.isInteger(sequence) ||
    sequence < 1 ||
    sequence > 1000
  )
    fail_(400, 'Check the marks, pass score and sequence.');
  if (['ASSIGNMENT', 'ASSESSMENT', 'PROJECT', 'REFLECTION', 'QUIZ'].indexOf(b.kind) < 0)
    fail_(400, 'Select an assessment type.');
  if (b.kind === 'QUIZ' && (maximum !== 0 || pass !== 0))
    fail_(400, 'The practice quiz is ungraded. Set maximum and completion threshold to zero.');
  var quiz = b.kind === 'QUIZ' ? quizDefinition_(b.quiz_id || (old && old.id === 'm18-practice-quiz' ? 'taskboard-foundations' : '')) : null;
  var practicePass = quiz ? Number(b.practice_pass_percent === undefined ? (old && old.practice_pass_percent !== undefined ? old.practice_pass_percent : quiz.pass_percent || 0) : b.practice_pass_percent) : 0;
  if(!Number.isFinite(practicePass)||practicePass<0||practicePass>100) fail_(400,'Practice completion percentage must be from 0 to 100.');
  if (b.kind === 'QUIZ' && !b.quiz_id && (!old || old.id !== 'm18-practice-quiz')) fail_(400, 'Select the practice quiz for this checkpoint.');
  var due = String(b.due_date || '');
  if (
    due &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(due) ||
      !Number.isFinite(Date.parse(due)) ||
      new Date(due).toISOString().slice(0, 10) !== due)
  )
    fail_(400, 'Use a valid due date.');
  // Freeze assessed marks/rubric identity after the first submission. Close/reopen remains available.
  if (
    old &&
    records_(ctx, 'journey_entries').some(function (e) {
      return e.milestone_id === old.id;
    }) &&
    (maximum !== old.maximum ||
      pass !== old.pass_score ||
      b.module_id !== old.module_id ||
      b.kind !== old.kind)
  )
    fail_(
      409,
      'This milestone has submissions. Keep its module, type and mark scale; create a new milestone for a different assessment.',
    );
  var id = old ? old.id : 'milestone-' + Utilities.getUuid(),
    row = Object.assign({}, old || {}, {
      id: id,
      module_id: b.module_id,
      title: boundedText_(b.title, 3, 160, 'Title'),
      kind: b.kind,
      sequence: sequence,
      maximum: maximum,
      pass_score: pass,
      instructions: boundedText_(b.instructions, 20, 6000, 'Instructions'),
      rubric: boundedText_(b.rubric, 10, 2000, 'Rubric'),
      published: b.published === true,
      due_date: due,
      quiz_id: quiz ? quiz.id : null,
      quiz_version: quiz ? quiz.version : null,
      practice_pass_percent: practicePass,
      updated_at: now_(),
    });
  put_(ctx, 'milestones', id, row);
  return finishWrite_(ctx, 'faculty', 'save_milestone', id, row);
}
function lateSubmission_(due, stamp) {
  return !!due && Date.parse(stamp) > Date.parse(due + 'T23:59:59.999+05:30');
}
function checkJourneyEvidence_(m,b,hasArtifact,stamp) {
  var rules=m.submission_requirements;
  if(!rules) return null;
  var selected=b.evidence_checks;
  if(typeof selected==='string') {try {selected=JSON.parse(selected);} catch(e){fail_(400,'Check the evidence checklist.');}}
  if(!Array.isArray(selected)||selected.some(function(v){return typeof v!=='string';})) fail_(400,'Complete the evidence checklist.');
  var checklist=rules.checklist||[];
  if(selected.length!==checklist.length||checklist.some(function(c){return selected.indexOf(c.id)<0;})||new Set(selected).size!==selected.length) fail_(400,'Confirm every evidence checklist item.');
  if(rules.require_artifact&&!hasArtifact) fail_(400,'Include your GitHub repository/commit link or an evidence file.');
  var commands=rules.require_command_log?boundedText_(b.command_log,30,6000,'Commands and observed output'):'';
  return {policy:'SUBMISSION_COMPLETENESS',version:'1',checked_at:stamp,passed:true,
    confirmed_items:checklist.map(function(c){return {id:c.id,label:c.label};}),artifact_present:hasArtifact,
    command_log:commands,faculty_review_required:true,
    message:'Required fields and evidence confirmations are present. Technical correctness and marks require faculty review.'};
}
function submitJourney_(ctx, s, b) {
  studentOnly_(s);
  var m = table_(ctx, 'milestones').data[b.milestone_id];
  if (!m || !m.published) fail_(400, 'This milestone is not open for submission.');
  if (m.kind === 'QUIZ')
    fail_(400, 'Complete this activity using Practice & tests. Its result is saved automatically.');
  var id = Utilities.getUuid(), stamp = now_(),
    activity=activityDefinition_(m),
    row = {
      entry_id: id,
      student_id: s.student_id,
      milestone_id: m.id,
      submitted_at: stamp,
      explanation: activity?'':boundedText_(b.explanation, 20, 10000, 'Evidence explanation'),
      learned: activity?'':boundedText_(b.learned, 20, 3000, 'What you learned'),
      challenge: activity?'':boundedText_(b.challenge, 10, 2000, 'Challenge'),
      next_step: activity?'':boundedText_(b.next_step, 10, 2000, 'Next step'),
      repository_url: String(b.repository_url || '').trim(),
      identity_verified: false,
      late: lateSubmission_(m.due_date, stamp),
      assessment_snapshot: JSON.parse(JSON.stringify(m)),
    };
  if(activity) {
    row.short_activity=gradeShortActivity_(activity,b,stamp);
    row.command_log=activity.require_command_log?boundedText_(b.command_log,1,2000,'One command and its result'):'';
    row.private_activity_snapshot=JSON.parse(JSON.stringify(activity));
    row.explanation=activity.require_command_log?'Task result: '+({DONE:'It worked',BLOCKED:'I got an error',NEED_HELP:'I need help'}[row.short_activity.task_result]):activity.title+' — choice activity';
    row.next_step=row.short_activity.next_goal;
    if(!activity.require_artifact&&(row.repository_url||(b.file&&b.file.name))) fail_(400,'This step does not need a file or GitHub link.');
  }
  if (
    row.repository_url &&
    !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:[/?#].*)?$/.test(
      row.repository_url,
    )
  )
    fail_(400, 'Use an HTTPS GitHub repository or commit link.');
  var bytes = null,
    name = null;
  if (b.file && b.file.name) {
    try {
      bytes = Utilities.base64Decode(b.file.content);
    } catch (e) {
      fail_(400, 'Unreadable attachment.');
    }
    if (bytes.length > 2 * 1024 * 1024) fail_(413, 'Attachments must be 2 MiB or smaller.');
    if(!bytes.length) fail_(400,'The evidence file is empty.');
    name =
      String(b.file.name)
        .replace(/\\/g, '/')
        .split('/')
        .pop()
        .replace(/[\x00-\x1f]/g, '')
        .slice(0, 160) || 'attachment';
  }
  if(activity) {
    if(activity.require_artifact&&!row.repository_url&&!bytes) fail_(400,'Add your source file or GitHub link for this task.');
    row.auto_check={policy:'SHORT_ACTIVITY_COMPLETENESS',version:'1',passed:true,checked_at:stamp,faculty_review_required:true,
      message:'The required choices and results are present. Your teacher checks the task and gives course marks.'};
  } else {
    row.auto_check=checkJourneyEvidence_(m,b,!!row.repository_url||!!bytes,stamp);
    if(row.auto_check) row.command_log=row.auto_check.command_log;
  }
  var folder = folderChild_(
    folderChild_(
      folderChild_(
        folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions), s.student_id),
        'Milestones',
      ),
      m.id,
    ),
    id,
  );
  if (bytes) {
    var f = folder.createFile(Utilities.newBlob(bytes, 'application/octet-stream', name));
    row.attachment = { file_id: f.getId(), name: name };
  }
  row.attachment_name = name;
  var artifact = jsonFile_(folder, 'submission.json', row);
  row.file_id = artifact.file_id;
  row.sha256 = artifact.sha256;
  put_(ctx, 'journey_entries', id, row);
  if(activity) put_(ctx,'grades',id,{grade_id:id,student_id:s.student_id,title:activity.title+' — Quick check',kind:'PRACTICE',quiz_id:activity.id,quiz_version:activity.version,
    score:row.short_activity.score,maximum:row.short_activity.maximum,status:'PRACTICE_ONLY',grading_method:'SERVER_ANSWER_KEY',submitted_at:stamp,file_id:artifact.file_id,artifact:artifact,identity_verified:false});
  return finishWrite_(ctx, s.student_id, 'submit_milestone', id, publicEntry_(row));
}
function reviewJourney_(ctx, b) {
  var e = table_(ctx, 'journey_entries').data[b.entry_id];
  if (!e) fail_(404, 'Submission not found.');
  var m = e.assessment_snapshot || table_(ctx, 'milestones').data[e.milestone_id],
    score = Number(b.score);
  if (
    b.score === '' ||
    b.score === null ||
    b.score === undefined ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > m.maximum
  )
    fail_(400, 'Score must be between zero and ' + m.maximum + '.');
  if (['ACCEPTED', 'CHANGES_REQUESTED'].indexOf(b.state) < 0)
    fail_(400, 'Select a review outcome.');
  if (b.state === 'ACCEPTED' && score < m.pass_score)
    fail_(
      400,
      'Completion requires the milestone pass score. Request improvements or adjust the score based on evidence.',
    );
  var row = {
    review_id: Utilities.getUuid(),
    entry_id: e.entry_id,
    student_id: e.student_id,
    milestone_id: m.id,
    state: b.state,
    score: score,
    maximum: m.maximum,
    feedback: boundedText_(b.feedback, 10, 3000, 'Feedback'),
    reviewed_at: now_(),
    reviewer: 'faculty',
    identity_verified: false,
  };
  var folder = folderChild_(
      folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments), e.student_id),
      'Milestone reviews',
    ),
    artifact = jsonFile_(folder, row.review_id + '.json', row);
  row.file_id = artifact.file_id;
  row.artifact = artifact;
  put_(ctx, 'journey_reviews', row.review_id, row);
  return finishWrite_(ctx, 'faculty', 'review_milestone', row.review_id, publicReview_(row));
}
function learningFile_(file) {
  var frontier = [file],
    seen = {},
    depth = 0;
  while (frontier.length && depth++ < 12) {
    var next = [];
    frontier.forEach(function (f) {
      var p = f.getParents();
      while (p.hasNext()) {
        var parent = p.next(),
          id = parent.getId();
        if (!seen[id]) {
          seen[id] = true;
          next.push(parent);
        }
      }
    });
    if (seen[PORTAL_FOLDERS_.learning]) return true;
    frontier = next;
  }
  return false;
}
function saveResource_(ctx, b) {
  var old = b.id && table_(ctx, 'resources').data[b.id];
  if (b.id && !old) fail_(404, 'Resource not found.');
  var match =
    String(b.drive_file || (old && old.file_id) || '').match(/(?:\/d\/|id=)([A-Za-z0-9_-]{15,})/) ||
    String(b.drive_file || (old && old.file_id) || '').match(/^([A-Za-z0-9_-]{15,})$/);
  if (!match) fail_(400, 'Paste the Drive file link or ID.');
  var file;
  try {
    file = DriveApp.getFileById(match[1]);
  } catch (e) {
    fail_(400, 'The Drive file is not accessible to the portal owner.');
  }
  if (!learningFile_(file))
    fail_(400, 'Move the file into 01 Learning resources or a module subfolder first.');
  var formats = {
    'application/pdf': 'PDF',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
    'application/zip': 'ZIP',
    'application/x-zip-compressed': 'ZIP',
  };
  var format = formats[file.getMimeType()];
  if (!format) fail_(400, 'Use PDF, PPTX or ZIP.');
  if (!table_(ctx, 'modules').data[b.module_id]) fail_(400, 'Select a course module.');
  var order = Number(b.session_order);
  if (!Number.isInteger(order) || order < 1 || order > 1000)
    fail_(400, 'Use a session order from 1 to 1000.');
  var id = old ? old.id : 'resource-' + Utilities.getUuid(),
    row = Object.assign({}, old || {}, {
      id: id,
      module_id: b.module_id,
      lesson_id: '',
      session_order: order,
      title: boundedText_(b.title, 3, 180, 'Title'),
      description: boundedText_(b.description, 10, 2000, 'Description'),
      kind: boundedText_(b.kind, 2, 40, 'Kind'),
      format: format,
      version: String(b.version || '').slice(0, 40),
      file_id: file.getId(),
      byte_length: file.getSize(),
      published: b.published === true,
      updated_at: now_(),
    });
  put_(ctx, 'resources', id, row);
  return finishWrite_(ctx, 'faculty', 'save_resource', id, row);
}
function htmlEscape_(v) {
  return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function csv_(rows) {
  return rows
    .map(function (row) {
      return row
        .map(function (v) {
          var t = String(v === null || v === undefined ? '' : v);
          if (/^[\s]*[=+@-]/.test(t)) t = "'" + t;
          return '"' + t.replace(/"/g, '""') + '"';
        })
        .join(',');
    })
    .join('\r\n');
}
function reportFolder_(ctx) {
  var f = table_(ctx, 'settings').data['reports-folder'];
  if (!f) fail_(503, 'Run the owner initialization to prepare report storage.');
  return DriveApp.getFolderById(f.value);
}
function reportsGenerate_(ctx) {
  var stamp = now_(),
    id = Utilities.getUuid(),
    folder = reportFolder_(ctx).createFolder(stamp.replace(/[:.]/g, '-'));
  var allEntries = records_(ctx, 'journey_entries'),
    allReviews = records_(ctx, 'journey_reviews');
  var summary = [
    [
      'HCL ID',
      'Name',
      'Campus',
      'Present',
      'Eligible sessions',
      'Unmarked',
      'Attendance percent',
      'Completed milestones',
      'Assigned milestones',
      'Assessed marks',
      'Assessed maximum',
      'Assigned maximum',
      'Generated at',
      'Classes deducted as penalty',
    ],
  ];
  var gradeRows = [
    [
      'HCL ID',
      'Milestone',
      'Status',
      'Score',
      'Maximum',
      'Submitted at',
      'Reviewed at',
      'Feedback',
      'Evidence link',
      'Late submission',
    ],
  ];
  var students = records_(ctx, 'students').filter(reportableStudent_);
  students.forEach(function (student) {
    var sid = student.student_id,
      j = journeyData_(ctx, sid),
      a = attendance_(
        records_(ctx, 'attendance').filter(function (r) {
          return r.student_id === sid;
        }),
        attendancePenalty_(ctx, sid),
      );
    summary.push([
      student.hcl_id,
      student.name,
      student.campus,
      a.present,
      a.eligible,
      a.unmarked,
      a.percentage,
      j.completed,
      j.assigned,
      j.assessed_maximum ? j.score : '',
      j.assessed_maximum || '',
      j.assigned_maximum,
      stamp,
      a.penalty,
    ]);
    var studentFolder = folder.createFolder(student.hcl_id),
      items = j.items
        .map(function (i) {
          var original =
              i.latest &&
              allEntries.find(function (e) {
                return e.entry_id === i.latest.entry_id;
              }),
            review =
              i.review &&
              allReviews.find(function (r) {
                return r.review_id === i.review.review_id;
              });
          var evidence = original
            ? 'https://drive.google.com/file/d/' + original.file_id + '/view'
            : '';
          gradeRows.push([
            student.hcl_id,
            i.milestone.title,
            i.state,
            i.review ? i.review.score : '',
            i.milestone.maximum,
            i.latest ? i.latest.submitted_at : '',
            i.review ? i.review.reviewed_at : '',
            i.review ? i.review.feedback : '',
            evidence,
            i.latest && i.latest.late ? 'Late' : '',
          ]);
          if (original) {
            DriveApp.getFileById(original.file_id).makeCopy(
              i.milestone.id + '-submission.json',
              studentFolder,
            );
            if (original.attachment)
              DriveApp.getFileById(original.attachment.file_id).makeCopy(
                i.milestone.id + '-' + original.attachment.name,
                studentFolder,
              );
          }
          if (review)
            DriveApp.getFileById(review.file_id).makeCopy(
              i.milestone.id + '-review.json',
              studentFolder,
            );
          return (
            '<section><h2>' +
            htmlEscape_(i.milestone.title) +
            '</h2><p>' +
            htmlEscape_(i.state) +
            (i.latest && i.latest.late ? ' · Late submission' : '') +
            ' | ' +
            (i.review
              ? htmlEscape_(i.review.score) + ' / ' + htmlEscape_(i.review.maximum)
              : 'Not assessed') +
            '</p>' +
            (i.latest
              ? '<h3>Evidence and reflection</h3><p>' +
                htmlEscape_(i.latest.explanation) +
                (i.latest.short_activity ? '</p>'+shortActivityReport_(i.latest)+'<p>' : '') +
                (i.latest.auto_check ? '</p><p><b>Automatic completeness check:</b> '+htmlEscape_(i.latest.auto_check.message) : '') +
                (i.latest.command_log ? '</p><p><b>Commands and observed output:</b> '+htmlEscape_(i.latest.command_log) : '') +
                '</p><p><b>Learned:</b> ' +
                htmlEscape_(i.latest.learned) +
                '</p><p><b>Challenge:</b> ' +
                htmlEscape_(i.latest.challenge) +
                '</p><p><b>Next step:</b> ' +
                htmlEscape_(i.latest.next_step) +
                '</p>' +
                (i.latest.assessment_snapshot ? '<h3>Assessment at submission</h3><p>' + htmlEscape_(i.latest.assessment_snapshot.instructions) + '</p><p><b>Rubric:</b> ' + htmlEscape_(i.latest.assessment_snapshot.rubric) + '</p>' : '') +
                (i.latest.repository_url
                  ? '<p><a href="' +
                    htmlEscape_(i.latest.repository_url) +
                    '">Repository evidence</a></p>'
                  : '')
              : '') +
            (i.practice ? '<p><b>Practice:</b> latest '+i.practice.score+'/'+i.practice.maximum+'; best '+i.practice.best_score+'/'+i.practice.best_maximum+'; completion target '+i.practice.pass_percent+'%. Practice is excluded from faculty-reviewed marks.</p>' : '') +
            (i.completion_credit ? '<p><b>Earlier completion retained:</b> '+i.completion_credit.score+'/'+i.completion_credit.maximum+' on quiz version '+htmlEscape_(i.completion_credit.quiz_version)+'. New quiz attempts are recorded separately.</p>' : '') +
            (i.review
              ? '<p><b>Faculty feedback:</b> ' + htmlEscape_(i.review.feedback) + '</p>'
              : '') +
            '</section>'
          );
        })
        .join('');
    var practice = records_(ctx, 'grades')
      .filter(function (g) {
        return g.student_id === sid;
      })
      .map(function (g) {
        return (
          '<li>' + htmlEscape_(g.title) + ': ' + g.score + '/' + g.maximum + ' (practice only)</li>'
        );
      })
      .join('');
    var practicals = records_(ctx, 'submissions')
      .filter(function (e) {
        return e.student_id === sid;
      })
      .map(function (e) {
        DriveApp.getFileById(e.file_id).makeCopy(
          'practical-' + e.submission_id + '.json',
          studentFolder,
        );
        if (e.attachment)
          DriveApp.getFileById(e.attachment.file_id).makeCopy(
            'practical-' + e.submission_id + '-' + e.attachment_name,
            studentFolder,
          );
        return (
          '<li>' +
          htmlEscape_(e.practical_id) +
          ': ' +
          htmlEscape_(e.state) +
          '; ' +
          htmlEscape_(e.feedback) +
          '</li>'
        );
      })
      .join('');
    var resourceActivity = records_(ctx,'progress').filter(function(p){return p.student_id===sid;}).map(function(p){
      var resource=table_(ctx,'resources').data[p.resource_id], current=resource&&p.file_id===resource.file_id&&p.resource_version===(resource.version||'');
      return '<li>'+htmlEscape_(resource?resource.title:p.resource_id)+': '+htmlEscape_(p.resource_version||'version not recorded')+'; '+(current?'current version viewed':'earlier activity')+'</li>';
    }).join('');
    var html =
      '<!doctype html><meta charset="utf-8"><title>Learning journey report</title><style>body{font:16px Arial,sans-serif;max-width:900px;margin:40px auto;color:#252b31}h1{color:#b0322c}section{border-top:1px solid #ddd;padding:16px 0}p{white-space:pre-wrap}small{color:#555}@media print{section{break-inside:avoid}}</style><h1>Learning journey report</h1><h2>' +
      htmlEscape_(student.name) +
      '</h2><p>' +
      htmlEscape_(student.hcl_id) +
      ' | ' +
      htmlEscape_(student.campus) +
      '</p><p>Generated ' +
      htmlEscape_(stamp) +
      '<br>Attendance: ' +
      a.present +
      '/' +
      a.eligible +
      ' eligible sessions; ' +
      a.unmarked +
      ' unmarked' + (a.penalty ? '; ' + a.penalty + ' deducted as a penalty' : '') + '. Completed milestones: ' +
      j.completed +
      '/' +
      j.assigned +
      '. Assessed marks: ' +
      (j.assessed_maximum ? j.score + '/' + j.assessed_maximum : 'Not assessed') +
      '.</p><small>HCL ID-only access does not verify student identity. These records describe submitted evidence and faculty reviews. Practice marks are excluded from milestone totals. Not assessed is not a zero mark. Planned checkpoints are not assigned work. Attendance is provisional when sessions are unmarked.</small>' +
      items +
      '<h2>Resource activity</h2><ul>'+resourceActivity+'</ul>'+
      '<h2>Practice history</h2><ul>' +
      practice +
      '</ul><h2>Practical review history</h2><ul>' +
      practicals +
      '</ul>';
    studentFolder.createFile(Utilities.newBlob(html, 'text/html', 'Learning-report.html'));
  });
  var summaryFile = folder.createFile(
    Utilities.newBlob('\ufeff' + csv_(summary), 'text/csv', 'Cohort-summary.csv'),
  );
  folder.createFile(
    Utilities.newBlob('\ufeff' + csv_(gradeRows), 'text/csv', 'Milestone-marks.csv'),
  );
  var row = {
    report_id: id,
    generated_at: stamp,
    student_count: students.length,
    folder_id: folder.getId(),
    summary_file_id: summaryFile.getId(),
  };
  put_(ctx, 'reports', id, row);
  return finishWrite_(ctx, 'faculty', 'generate_reports', id, {
    report: row,
    url: folder.getUrl(),
  });
}
function journeyRoute_(ctx, s, path, method, b) {
  var match;
  if (path === '/me/journey' && method === 'GET') {
    studentOnly_(s);
    return journeyData_(ctx, s.student_id);
  }
  if (path === '/me/journey/start' && method === 'POST') {
    studentOnly_(s);
    var m = table_(ctx, 'milestones').data[b.milestone_id];
    if (!m || !m.published) fail_(400, 'This milestone is not open.');
    var key = s.student_id + ':' + m.id,
      old = table_(ctx, 'journey_state').data[key];
    if (old) return old;
    var started = { student_id: s.student_id, milestone_id: m.id, started_at: now_() };
    put_(ctx, 'journey_state', key, started);
    return finishWrite_(ctx, s.student_id, 'start_milestone', m.id, started);
  }
  if (path === '/me/journey/submit' && method === 'POST') return submitJourney_(ctx, s, b);
  if ((match = path.match(/^\/journey\/entries\/([a-z0-9-]+)\/attachment$/)) && method === 'GET') {
    var e = table_(ctx, 'journey_entries').data[match[1]];
    if (!e || (s.role !== 'faculty' && e.student_id !== s.student_id) || !e.attachment)
      fail_(404, 'Attachment not found.');
    return blob_(DriveApp.getFileById(e.attachment.file_id));
  }
  if (path.indexOf('/admin/learning/') !== 0) return undefined;
  facultyOnly_(s);
  if (path === '/admin/learning/config' && method === 'GET')
    return {
      modules: records_(ctx, 'modules').sort(function (a, b) {
        return Number(a.number) - Number(b.number);
      }),
      quizzes: quizDefinitions_().map(function(q){return {id:q.id,version:q.version,title:q.title,pass_percent:q.pass_percent||0};}),
      save_receipts: records_(ctx,'settings').filter(function(r){return r.value==='save-receipt'&&(r.state==='PENDING'||r.state==='REVIEW_REQUIRED');}).slice(-30).map(function(r){return {key:r.key,state:r.state,path:r.path,started_at:r.started_at};}),
      milestones: records_(ctx, 'milestones').sort(function (a, b) {
        return a.sequence - b.sequence;
      }),
      resources: records_(ctx, 'resources'),
      reports: records_(ctx, 'reports'),
      reports_url: reportFolder_(ctx).getUrl(),
      materials_url: DriveApp.getFolderById(PORTAL_FOLDERS_.learning).getUrl(),
      source_url:
        'https://docs.google.com/spreadsheets/d/1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs/edit',
    };
  if (path === '/admin/learning/milestones' && method === 'POST') return saveMilestone_(ctx, b);
  if (path === '/admin/learning/resources' && method === 'POST') return saveResource_(ctx, b);
  if (path === '/admin/learning/review' && method === 'POST') return reviewJourney_(ctx, b);
  if (path === '/admin/learning/reports' && method === 'POST') return reportsGenerate_(ctx);
  if (path === '/admin/learning/cohort' && method === 'GET')
    return {
      students: records_(ctx, 'students').map(function (student) {
        return { student: safeStudent_(student), journey: journeyData_(ctx, student.student_id) };
      }),
      practice: records_(ctx, 'grades').map(function (r) {
        var g = Object.assign({}, r);
        delete g.artifact;
        delete g.file_id;
        return g;
      }),
    };
  fail_(404, 'Learning action not found.');
}
