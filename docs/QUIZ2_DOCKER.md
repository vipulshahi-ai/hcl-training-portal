# Quiz 2 - Docker in practice

Published for the 21 December 2026 session. This is a separate quiz; Quiz 1 definitions, submissions and completion credits stay unchanged.

- 20 new single-answer scenario questions, with four options each.
- Short commands, errors, output and C#/JavaScript snippets replace written answers and uploads.
- Automatic scoring and explanations use the existing server grading and exact-byte Drive receipt path.
- Completion target: 14/20 (70%). Retrying below an earlier passing score does not remove completion.
- Practice scores do not add faculty course marks. No deadline blocks access.
- Student title, introduction, topics and questions do not name the source parts.
- Practice & tests opens Quiz 2 by default until Quiz 3 is published (from 0.15.0). A selector retains access to every published quiz.
- The new journey checkpoint appears separately from Quiz 1. Its placement at sequence 16 avoids renumbering existing milestones.

## Coverage and distinct scenarios

| Questions | Focus |
|---|---|
| 1-5 | Stopped-container name conflict, missing bind source, wrong file copy, requests reaching a different local service, and limits of log-IP evidence |
| 6-13 | Dockerfile extension, choosing a static-site recipe, missing C# source after restore, renamed application DLL, stage-name mismatch, shared-layer disk accounting, a C# endpoint response, and checking image contents directly |
| 14-20 | Default versus user-defined networks (bridge/host/none), task-status output, JSON parsing, DOM selector mismatch, static-file 404 handling, wrong response shape, and a stopped web entry point |

The question IDs and prompts are disjoint from Quiz 1. The questions apply the same course concepts through new tasks rather than copying Quiz 1. Correct options are distributed five each across A/B/C/D.

## Source and maintenance

`content/quiz2-docker.json` is the canonical quiz and checkpoint definition. Quiz ID: `docker-quiz-2`; version: `1`. Each question records internal resource IDs and PDF page numbers. The final hands-on source texts are retained privately in `.private/docker-assessment-sources/`. These source references do not appear in the student question response.

Technical reference checks: [Docker run](https://docs.docker.com/engine/containers/run/), [bind mounts](https://docs.docker.com/engine/storage/bind-mounts/), [Dockerfile](https://docs.docker.com/reference/dockerfile/), [bridge networks](https://docs.docker.com/engine/network/drivers/bridge/), [host networks](https://docs.docker.com/engine/network/drivers/host/), [none networks](https://docs.docker.com/engine/network/drivers/none/).

Generate content with `python scripts/generate_google_content.py`, build Google assets with `npm run build:google`, deploy Pages and update the existing Apps Script web app. For existing registries, publish a new QUIZ checkpoint bound to this quiz through faculty assessment configuration. Never run course initialization to overwrite an existing registry.

Students use **Practice & tests → Quiz 2 → Start practising → Check my answers**. Faculty use **Assessment setup** for the checkpoint and **Learning reports** for results. Saved attempts identify this quiz/version separately in Sheets `grades` and private Drive assessment evidence.

## Verification

Contracts cover the 13/20 versus 14/20 boundary, best-score completion after a lower retry, unchanged Quiz 1 progress, hidden answer keys in student responses, published-only selector entries, version and incomplete-answer rejection before Drive writes, and saved Sheet/Drive score plus the original question snapshot. Live deployment and publication evidence are recorded in the release ledger.
