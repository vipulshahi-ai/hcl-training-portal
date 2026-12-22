# Faculty and project updates

Requested 21 December 2026. Complete in this order and record verification evidence. Credentials and private roster exports must stay outside public GitHub files.

- [x] Publish and verify Quiz 2 (20 new practical questions, separate completion, Quiz 1 preserved).
- [x] Inspect GitHub organization members, teams, repository roles, invitations and branch rules.
- [x] Send Dibya and Ashwin the approved faculty-team GitHub invitations. Both are pending acceptance. Verified that each invitation includes the faculty team and that the team has Maintain access to all twelve pod repositories.
- [x] List current and invited maintainers: bipulshahi is the current administrator/faculty team member; Dibya and Ashwin are invited, not yet accepted. All twelve pod repositories are covered by the team assignment.
- [x] Create three separate faculty identities: Bipul Kumar Shahi, Dibya and Ashwin. Bipul's password is active; Dibya and Ashwin await first sign-in/password setup. All show Faculty in the interface.
- [x] Add secure account activation/reset. Bipul entered his password manually; native Sheet ACTIVE status and signed-in faculty account management were verified. Password plaintext is unknown. The shared setup key is retired.
- [x] Replace unused initial codes with 7-character one-time sign-in codes. Bipul completed first-password setup manually. Dibya/Ashwin codes remain unused in the private credential document. Forced password setup and code/session isolation pass service tests.
- [x] Replace attendance status dropdowns with Present and Absent buttons while preserving date, 1/2/3-hour duration, save validation and existing data. Live controls verified without saving changes.
- [x] Deploy and verify separate attendance per faculty, module, campus and date. Version 30 live load: Dibya / Module 5 / GU / 21 December showed a new class with 30 unmarked students. Earlier attendance stays separate. Combined GU Excel preparation confirmed 30 students and 8 class columns. Scope/isolation tests pass. No live attendance save performed.
- [x] Add an Excel attendance export: Name, HCL ID, then one date/status column per class date. Preserve unmarked cells and campus filtering. Workbook structure and isolation checks pass. Live browser reached preparation with no app error, but did not return a completed download; manual browser download remains to verify.
- [x] Inspect all open PRs, changed files, checks, reviews and merge rules. Report readiness and which existing GitHub accounts can review/merge. Refreshed findings: PR_REVIEW_STATUS_2026-12-22.md. No PRs merged.
- [x] Create/configure six public GitHub trackers with both pods linked. Imported all 462 public items and gave the `faculty` team Write access. Independent item readback found 462 unique URLs, zero incorrect Pod labels, and six open PRs in In Review. Each saved table view shows Pod. See PROJECT_TRACKERS_2026-12-22.md.
- [x] Deploy Faculty labels for every account while retaining backend OWNER/FACULTY permission checks. Application 0.14.1 / Apps Script Version 31. TypeScript/build/auth contracts and GitHub CI passed; fresh live sign-in/recovery wording and removal of shared setup access verified. Refresh/sign in again to load the new labels in an existing tab.
- [x] Deploy the portal changes and verify faculty activation and attendance controls. Latest application 0.14.1 / Apps Script Version 31. CI and Pages deployment succeeded. Manual disk download remains the only attendance-export browser check outstanding.

GitHub invitations were explicitly approved for Maintain access to all twelve repositories. The user granted `admin:org` and `project`; both invitations were sent successfully. Ashwin has accepted and appears as `ashwinpertigu` in the faculty team. Dibya's invitation is pending. The approved public trackers, bulk public issue/PR import and faculty tracker-write grant completed on 22 December 2026. The repeatable sync script is `scripts/sync_project_trackers.py`; run it again as new public items arrive.

The faculty emails and access codes belong in private administration records, not this public checklist. The private credential document contains Dibya/Ashwin's unused seven-character codes. The earlier long codes are revoked. Bipul's initial code is consumed and his password is active.
