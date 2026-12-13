# Portal releases

Application versions, Git commits and Google Apps Script deployment versions identify different things. `package.json` is the application-version source. `npm run build:google` synchronizes `portal-config.json`, `release.json` and the backend health response. This ledger records the separately deployed Google version.

| Application | Google deployment | Source | Status |
|---|---|---|---|
| 0.6.0 | Pending deployment | Final Docker catalogue and library directories | Ten approved files published; library interface checks in progress |
| 0.5.0 | Version 7, 12 December 2026 4:58 PM IST | df88870f93ddcfd2b09700a267468d0a8b52a077 | Deployed; source/HTML match checked; student/faculty login, form transitions, resource version labels and live quiz-binding save verified |
| 0.4 pilot label | Version 6, 12 December 2026 1:47 PM IST | fe0ac26c1853652147082d6e085925993ae6613b | Verified GitHub student/faculty wrappers and four Module 18 activities |

## Application 0.5.0

- Corrected sign-in help and preserved faculty mark scales when changing assessment type.
- Fresh-course setup uses twelve checkpoints and the 100-mark plan. Populated registries retain their definitions/publication/marks; setup records its seed version without silently migrating their grading scales.
- Practice checkpoints and attempts have quiz ID/version matching. Existing known TaskBoard version-one attempts remain compatible; unknown quiz mappings are rejected. This is not a custom quiz builder.
- Late submissions remain allowed. Entries after the due date's end in India time are labelled Late in the student/faculty view and new reports. Existing activities with no deadline stay open.
- New evidence includes the instructions/rubric/scale at submission. Reviews use that snapshot; historical entries lacking a snapshot continue using the existing definition.
- New resource-view events record the file/version. Replacing a file/version does not imply that the new version was viewed. Historical unversioned views remain visible as earlier activity.
- Authenticated writes from the updated Google frontend carry save identifiers. A completed command replay returns its saved result without duplicating evidence or records. Interrupted ambiguous saves are blocked from automatic replay and surfaced to faculty for review. This does not provide automatic rollback/recovery of a partial multi-row attendance operation.

No login mode, faculty key, genuine marks, attendance statuses or existing deadlines were changed by this release. Formal tests, project collaboration and the local coding runner remain future work.

Verification: 18 Python tests, Google bridge/portal contracts, embedding checks, form-transition checks, TypeScript and the Google build passed. GitHub CI succeeded: [Portal checks](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/48968529141). Late-date boundary, frozen rubric, quiz/version isolation, resource-view changes, completed-command replay and interrupted-write blocking were tested with synthetic service data. The existing Module 18 quiz was saved through the live faculty form to persist its explicit quiz ID/version; its 0 marks, publication, instructions and no-deadline setting were retained. Its completed save receipt was read back from the private registry. Both verification sessions were signed out. Real student work/marks were not fabricated.

## Manual release procedure

Run the documented tests and `npm run build:google`; publish reviewed public files; copy Code.gs and Portal.html to the owner Apps Script project; update the existing deployment to a new version; verify both GitHub workspace flows; then record the actual commit, deployment version and evidence here. A Git push does not update Apps Script.
