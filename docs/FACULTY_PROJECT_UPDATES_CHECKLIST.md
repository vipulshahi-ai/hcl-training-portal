# Faculty and project updates

Requested 21 December 2026. Complete in this order and record verification evidence. Credentials and private roster exports must stay outside public GitHub files.

- [x] Publish and verify Quiz 2 (20 new practical questions, separate completion, Quiz 1 preserved).
- [x] Inspect GitHub organization members, teams, repository roles, invitations and branch rules.
- [ ] Resolve Dibya and Ashwin's GitHub access using their supplied email addresses. Invite them with the appropriate maintainer role; record accepted/pending status.
- [ ] List all existing and newly invited maintainers and the repositories their access covers.
- [x] Create three separate faculty identities: Bipul Kumar Shahi (Owner), Dibya and Ashwin (Faculty). Live creation succeeded after explicit approval. All three await password setup.
- [ ] Add a secure account-activation and password-reset flow; complete Bipul's password entry through manual takeover.
- [ ] Replace unused initial codes with 7-character one-time sign-in codes. Force password setup before any dashboard access; verify and document the new live codes privately.
- [x] Replace attendance status dropdowns with Present and Absent buttons while preserving date, 1/2/3-hour duration, save validation and existing data. Live controls verified without saving changes.
- [ ] Deploy and verify separate attendance per faculty, module, campus and date. Preserve earlier attendance separately. Let the owner view/export one faculty or all faculty. Scope/isolation tests pass locally.
- [x] Add an Excel attendance export: Name, HCL ID, then one date/status column per class date. Preserve unmarked cells and campus filtering. Workbook structure and isolation checks pass. Live browser reached preparation with no app error, but did not return a completed download; manual browser download remains to verify.
- [x] Inspect all open PRs, changed files, checks, reviews and merge rules. Report readiness and which existing GitHub accounts can review/merge. See PR_REVIEW_STATUS_2026-12-21.md. No PRs merged.
- [ ] Create or configure GitHub project tracking for all course projects, with a usable issue/PR workflow and verified repository links.
- [x] Deploy the portal changes and verify existing owner setup login and attendance controls. Application 0.13.0 / Apps Script Version 29, 21 December 2026 4:36 PM IST. CI and Pages deployment succeeded. Named account activation and manual Excel download still need their separate checks.

GitHub invitations were explicitly approved for Maintain access to all twelve repositories. GitHub rejected the CLI calls because its current token lacks `admin:org`; project operations also need `project`. No invitation was sent by the failed calls. The idempotent six-board setup script is prepared at `scripts/sync_project_trackers.py`.

The two invite email addresses and activation details belong in private administration records, not this public checklist.
