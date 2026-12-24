# HCL Training Portal | Galgotias University

Module 18 now has seven activities based on the final Docker resources, automatic submission-completeness checks, and a server-scored 20-question practice quiz. See [activities, marks and student/faculty steps](docs/MODULE18_ASSESSMENTS.md). Hands-on/reflection quality and course marks require faculty review.

The simple Google release uses HCL ID-only student access, personal dashboards,
attendance, the final course resources, practical submissions/reviews and scored
practice quizzes. Open Sans and the Galgotias red/orange/yellow/blue palette are
used throughout.

The faculty release adds date/campus attendance entry with 1, 1.5, 2, 2.5 or 3 hour class
durations, managed learning resources, a Module 18–23 milestone roadmap,
evidence and reflection submissions, rubric-based reviews and report snapshots.
See the [student and faculty guide](docs/USER_GUIDE.md) for the complete process.

The public code and browser assets are hosted on GitHub. The GitHub Pages entry
serves `/students/` and `/faculty/` workspace pages that embed the Apps Script application, whose server writes to the private Google
registry and Drive folders. Student rows and credentials are excluded from Git.

See [storage structure](docs/STORAGE_STRUCTURE.md) and
[simple Google deployment](docs/SIMPLE_GOOGLE_DEPLOYMENT.md).

Student entry: <https://vipulshahi-ai.github.io/hcl-training-portal/>.
The Google pilot was verified on 11 December 2026 with 52 roster profiles,
260 attendance records and an initial 13-resource catalogue. The current student
library publishes only the ten finalized Docker files approved on 13 December 2026,
organized into PPTs, Hands-on, PDF Guides and Books (currently empty). See the
[release verification](docs/RELEASE_VERIFICATION.md) for the tested scope.

## Run locally

From this directory:

```powershell
python -m pip install -r requirements.txt
npm ci
python -m uvicorn services.gateway.main:app --host 127.0.0.1 --port 8010
```

In a second terminal:

```powershell
npm run dev
```

Open <http://127.0.0.1:5173/>. The sample dashboard uses synthetic student data;
shared course files are the real guides and exercise packs. Refreshing the page
requires sign-in again because bearer tokens stay in memory.

For the local faculty console, use **Faculty access** and the private key in
`.private/owner-key.txt`. The Google release uses the separate existing
`FACULTY_ACCESS_KEY` in Apps Script properties. Never commit or distribute either
key to students. The alternative production Python gateway uses Google sign-in.

## Student access during the pilot

Set `ALLOW_HCL_ID_ONLY=true` for the local gateway. In Apps Script, the private
`HCL_ID_ONLY` property controls this mode. Students enter a known HCL ID from the
approved attendance roster and use no password. Sessions expire in 30 minutes
and stay in browser memory. Faculty access requires a separate private key.

This mode does not verify identity: anyone knowing another ID could impersonate
that student. Practice marks are labelled `PRACTICE_ONLY`. Formal tests and
browser lockdown are not enabled. The existing password/activation flow remains
available in the Python gateway when ID-only mode is disabled.

## Storage modes

- **Google release:** `scripts/google/Portal.js` and `Content.js` run inside Apps
  Script. `google.script.run` transports calls without exposing service secrets.
- **Local development:** the Python gateway uses `.private/` and clearly labels
  that it is not writing to Google.
- **Alternative gateway deployment:** the signed Sheets/Drive bridge in
  `scripts/writer` remains available for a separately hosted FastAPI backend.

## Import and resources

```powershell
# Import an authorized export, kept outside version control:
python -m services.gateway.cli import-roster .private/roster-source.json
# With the configured Google bridge, reread the source sheet:
python -m services.gateway.cli sync-roster
python -m services.gateway.cli publish-resources
python -m services.gateway.cli status
```

The importer validates both configured campus tabs and all HCL IDs before any
change. Duplicate IDs or unknown statuses reject the import. Blank means unmarked;
Holiday/No Class are excluded. Drop flags enrollment for review. Reimporting keeps
the same student IDs, password hashes, submissions and historical records.

The Google release publishes ten final Docker files: two conceptual PDF guides,
two editable classroom decks, both slide PDFs and Hands-on Parts 1–4. Part 5,
source ZIPs, old drafts and other-module resources are unpublished. Student
filenames have no version suffixes and the library labels each file Final.
See [current resource register](docs/DOCKER_RESOURCES.md).
The live catalogue is generated into `scripts/google/Content.js`; raw course
files remain in private Drive folders.

## Checks

```powershell
python -m pytest tests -q
node tests/test_bridge.mjs
npm run typecheck
npm run build
```

Tests use synthetic students and isolated temporary storage. They cover account
activation/recovery, no plaintext secrets, scoped dashboards/files, roster import
and invalid data, attendance denominators, immutable evidence, practical review,
practice-only scores, session expiry/logout and concurrent/idempotent writes.

## What is not released yet

Formal scheduled tests, Safe Exam Browser verification, the restricted local C#
runner, proctor dashboard, group allocation and GitHub project sync remain in the
implementation plan. No strict exam is published, no server executes student code,
and practice results do not count as official marks. The project page states that
allocation is not open; it does not simulate a working group workflow.

## Planning references

- [Updated implementation specification](https://chatgpt.com/space/page_919fe7c9f3988191b7a466048074b347)
- [Implementation work packages](https://chatgpt.com/space/page_a17e940fab548191bcd63482a2d97a16)
- [Implementation todo](https://chatgpt.com/space/page_6ac7f8c33c648191b98f74d25627b108)

Application source and static assets are published on GitHub. Never publish
`.private`, `.env`, attendance exports, activation codes or real student artifacts.
GitHub Pages serves the entry and browser assets; the Google release uses the
Apps Script web app for login and private Sheets/Drive access.
