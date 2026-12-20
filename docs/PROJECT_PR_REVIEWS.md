# Project PR review list

Students: Project workspace -> + Add PR -> Issue -> PR link -> Save PR.
Your name comes from your signed-in student profile. The server uses your joined project and pod.
Use an open PR you authored with your registered GitHub username. Its base must be dev.
Make a draft ready for review on GitHub before adding it.

Each pod lists Open PRs for review with issue, developer, GitHub link and last check time.
Pod teammates and faculty can read the entries. Other pods cannot read them through the student API.
Faculty: Project pods -> matching project/pod -> Open PRs for review.

Use Check status to read GitHub's latest open, draft, closed or merged state.
This is an explicit refresh, not a background webhook. The portal records a PR link; it does not request reviews, approve or merge on GitHub.
Merged, closed and draft entries move to Other PRs. Existing entries remain saved if the student later changes pods; faculty can still see them under the original pod.
GitHub errors preserve the last saved state and show a retry message.

Storage:

- Google registry tab: project_reviews. One row per repository and PR number.
- Structured fields: student ID, project/pod/repository, issue, PR number/link, state, submitted/check times, file ID and JSON receipt.
- Drive: existing 02 Student Submissions folder -> internal student ID -> Project PR reviews -> project-pod -> timestamped/unique PR JSON snapshots.
- Audit operations: add_project_pr and refresh_project_pr.
- Names come from roster records. The browser cannot supply another student's identity.
- Duplicate repository/PR links are rejected. Each snapshot has exact-byte SHA-256 and file-size receipts.

The new tab is created lazily on the first project view. Existing attendance, marks, passwords, quiz definitions and submissions are not migrated.

Release checklist:

- [x] Google-service contracts cover identity, pod isolation, author/base checks, duplicate rejection, Drive receipts, state changes and public fallback.
- [x] TypeScript check passes.
- [x] Frontend and existing Apps Script deployment updated (Version 25).
- [x] Live student save, exact-byte Sheet/Drive readback and fresh faculty display verified on 20 December 2026 using the excluded QA profile.

A real student must enter their own issue and link. Use the excluded QA profile for a synthetic live trial; do not fabricate genuine student work.
