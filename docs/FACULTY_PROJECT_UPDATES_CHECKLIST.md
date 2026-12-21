# Faculty and project updates

Requested 21 December 2026. Complete in this order and record verification evidence. Credentials and private roster exports must stay outside public GitHub files.

- [x] Publish and verify Quiz 2 (20 new practical questions, separate completion, Quiz 1 preserved).
- [x] Inspect GitHub organization members, teams, repository roles, invitations and branch rules.
- [ ] Resolve Dibya and Ashwin's GitHub access using their supplied email addresses. Invite them with the appropriate maintainer role; record accepted/pending status.
- [ ] List all existing and newly invited maintainers and the repositories their access covers.
- [x] Create three separate faculty identities: Bipul Kumar Shahi (Owner), Dibya and Ashwin (Faculty). Live creation succeeded after explicit approval. All three await password setup.
- [ ] Add a secure account-activation and password-reset flow; complete Bipul's password entry through manual takeover.
- [x] Replace unused initial codes with 7-character one-time sign-in codes. Three new codes issued live and documented privately. Forced password setup and code/session isolation pass service tests. Owner must complete the live first-password step manually.
- [x] Replace attendance status dropdowns with Present and Absent buttons while preserving date, 1/2/3-hour duration, save validation and existing data. Live controls verified without saving changes.
- [x] Deploy and verify separate attendance per faculty, module, campus and date. Version 30 live load: Dibya / Module 5 / GU / 21 December showed a new class with 30 unmarked students. Earlier attendance stays separate. Combined GU Excel preparation confirmed 30 students and 8 class columns. Scope/isolation tests pass. No live attendance save performed.
- [x] Add an Excel attendance export: Name, HCL ID, then one date/status column per class date. Preserve unmarked cells and campus filtering. Workbook structure and isolation checks pass. Live browser reached preparation with no app error, but did not return a completed download; manual browser download remains to verify.
- [x] Inspect all open PRs, changed files, checks, reviews and merge rules. Report readiness and which existing GitHub accounts can review/merge. See PR_REVIEW_STATUS_2026-12-21.md. No PRs merged.
- [ ] Create or configure GitHub project tracking for all course projects, with a usable issue/PR workflow and verified repository links.
- [x] Deploy the portal changes and verify existing owner setup login and attendance controls. Application 0.13.0 / Apps Script Version 29, 21 December 2026 4:36 PM IST. CI and Pages deployment succeeded. Named account activation and manual Excel download still need their separate checks.

GitHub invitations were explicitly approved for Maintain access to all twelve repositories. GitHub rejected the CLI calls because its current token lacks `admin:org`; project operations also need `project`. No invitation was sent by the failed calls. The idempotent six-board setup script is prepared at `scripts/sync_project_trackers.py`.

The faculty emails and access codes belong in private administration records, not this public checklist. The private credential document contains the current seven-character codes. The earlier long codes are revoked. Owner password setup is still pending.
