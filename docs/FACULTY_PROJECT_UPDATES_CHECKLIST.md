# Faculty and project updates

Requested 21 December 2026. Complete in this order and record verification evidence. Credentials and private roster exports must stay outside public GitHub files.

- [x] Publish and verify Quiz 2 (20 new practical questions, separate completion, Quiz 1 preserved).
- [x] Inspect GitHub organization members, teams, repository roles, invitations and branch rules.
- [x] Send Dibya and Ashwin the approved faculty-team GitHub invitations. Both are pending acceptance. Verified that each invitation includes the faculty team and that the team has Maintain access to all twelve pod repositories.
- [x] List current and invited maintainers: bipulshahi is the current administrator/faculty team member; Dibya and Ashwin are invited, not yet accepted. All twelve pod repositories are covered by the team assignment.
- [x] Create three separate faculty identities: Bipul Kumar Shahi (Owner), Dibya and Ashwin (Faculty). Live creation succeeded after explicit approval. All three await password setup.
- [x] Add secure account activation/reset. Bipul entered his password manually; native Sheet ACTIVE status and signed-in faculty account management were verified. Password plaintext is unknown. The shared setup key is retired.
- [x] Replace unused initial codes with 7-character one-time sign-in codes. Three new codes issued live and documented privately. Forced password setup and code/session isolation pass service tests. Owner must complete the live first-password step manually.
- [x] Replace attendance status dropdowns with Present and Absent buttons while preserving date, 1/2/3-hour duration, save validation and existing data. Live controls verified without saving changes.
- [x] Deploy and verify separate attendance per faculty, module, campus and date. Version 30 live load: Dibya / Module 5 / GU / 21 December showed a new class with 30 unmarked students. Earlier attendance stays separate. Combined GU Excel preparation confirmed 30 students and 8 class columns. Scope/isolation tests pass. No live attendance save performed.
- [x] Add an Excel attendance export: Name, HCL ID, then one date/status column per class date. Preserve unmarked cells and campus filtering. Workbook structure and isolation checks pass. Live browser reached preparation with no app error, but did not return a completed download; manual browser download remains to verify.
- [x] Inspect all open PRs, changed files, checks, reviews and merge rules. Report readiness and which existing GitHub accounts can review/merge. See PR_REVIEW_STATUS_2026-12-21.md. No PRs merged.
- [ ] Create/configure six GitHub trackers with both pods linked. The read-only plan found 462 public issue/PR records. GitHub scopes are now granted, but automatic approval review blocked the bundled public-board/import/team-write action. Explicit approval for those three effects has been requested. No tracker mutations occurred.
- [x] Deploy Faculty labels for every account while retaining backend OWNER/FACULTY permission checks. Application 0.14.1 / Apps Script Version 31. TypeScript/build/auth contracts and GitHub CI passed; fresh live sign-in/recovery wording and removal of shared setup access verified. Refresh/sign in again to load the new labels in an existing tab.
- [x] Deploy the portal changes and verify existing owner setup login and attendance controls. Application 0.13.0 / Apps Script Version 29, 21 December 2026 4:36 PM IST. CI and Pages deployment succeeded. Named account activation and manual Excel download still need their separate checks.

GitHub invitations were explicitly approved for Maintain access to all twelve repositories. The user granted `admin:org` and `project`; both invitations were then sent successfully. The idempotent six-board setup script is prepared at `scripts/sync_project_trackers.py`. Automatic approval review requires a separate confirmation for public boards, bulk public issue/PR imports and faculty tracker-write access.

The faculty emails and access codes belong in private administration records, not this public checklist. The private credential document contains Dibya/Ashwin's unused seven-character codes. The earlier long codes are revoked. Bipul's initial code is consumed and his password is active.
