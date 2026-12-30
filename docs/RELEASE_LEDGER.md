# Portal releases

Application versions, Git commits and Google Apps Script deployment versions identify different things. `package.json` is the application-version source. `npm run build:google` synchronizes `portal-config.json`, `release.json` and the backend health response. This ledger records the separately deployed Google version.

| Application | Google deployment | Source | Status |
|---|---|---|---|
| 0.17.2 | Version 41, 30 December 2026 12:33 PM IST | a8e56275556d3e1ef019df747f3173987c9aa2e7 | Deployed; Quiz 4 keeps typed answers after a new sign-in, Save button in every task; both editor files matched the merged source |
| 0.17.1 | Version 40, 29 December 2026 2:33 PM IST | 206127867be1333a29afb48a905292d82b8e7b44 | Deployed; Quiz 4 app files download; both editor files matched the merged source |
| 0.17.0 | Version 39, 29 December 2026 11:31 AM IST | 9779517aa8d77084b828a2d0eb8ad2eb2ad61815 | Deployed; Quiz 4 practical checks and a run-based reflection; both editor files matched the merged source |
| 0.16.0 | Version 38, 28 December 2026 12:19 PM IST | bc9597ed6bc8487b7614d73beac7119ec6552382 | Deployed; attendance requests; both editor files matched the reviewed source |
| 0.15.4 | Version 37, 24 December 2026 6:40 PM IST | 89c7f2b8cf41e0f6ffb3ea5b51f4bf176b123b6b | Deployed; saved marks for 18 and 21 December opened live |
| 0.15.3 | Version 36, 24 December 2026 6:29 PM IST | e542ee695fa306723d5c728f25b62e2c63ccc408 | Deployed; attendance till date checked with live GU classes |
| 0.15.2 | Version 35, 24 December 2026 6:03 PM IST | 066acd5f9f89f08e0a3e27aabca76140286c8eeb | Deployed; GU and GCET classes loaded on the live attendance page |
| 0.15.1 | Version 34, 24 December 2026 5:52 PM IST | dd7f16e4d5a030469a52e28b9b7cd1a76f469ede | Deployed; date heading message confirmed on the live attendance page; 1.5 and 2.5 hour classes not yet saved on the live portal |
| 0.15.0 | Version 33, 24 December 2026 4:26 PM IST | 09b8023214bd61a11f56b0a9f4578e083c04d09e | Deployed; Quiz 3 checkpoint added and read back as Open; not yet checked from a student account |
| 0.14.1 | Version 31, 21 December 2026 5:21 PM IST | 0ff4524 | Deployed; generic Faculty labels, active named account and retired setup access verified |
| 0.14.0 | Version 30, 21 December 2026 4:58 PM IST | 8bc798835131539d3adb06eab1c69efc36f56409 | Deployed; seven-character codes issued, separate faculty/module class and combined Excel preparation verified |
| 0.13.0 | Version 29, 21 December 2026 4:36 PM IST | 6654b8a4f26b2bf5b52d50649d9ef2eb0fe1a4e5 | Deployed; owner setup sign-in and live attendance controls verified; named activation pending |
| 0.12.0 | Version 28, 21 December 2026 11:09 AM IST | 707ba7b7112c0cfcefbf1bab459acd0266d2b1ad | Deployed; Quiz 2 published, Sheet readback and faculty configuration verified |
| 0.11.2 | Version 27, 20 December 2026 9:42 PM IST | 6f4b1e87ecdfd2578f4752b2ee4bb0da3354b83b | Deployed; project guide card keeps Download PDF only |
| 0.11.1 | Version 26, 20 December 2026 2:55 PM IST | 7250cba36729ff75f73fbd2cd6b02d50b55f0f6f | Deployed; signed-in card and action targets verified; test browser cancels download and cannot display native PDF |
| 0.11.0 | Version 25, 20 December 2026 2:10 PM IST | 771281cf1c4847cac3ae7fe58fe28284742806ef | Deployed; student PR save, exact Sheet/Drive receipt and faculty display verified |
| 0.10.0 | Version 24, 18 December 2026 11:11 AM IST | ef11548a47df52a3a9dd792286933bc1edd63b8d | Deployed; 30-question Quiz 1, live faculty configuration and retained completion verified; live trial pending test sign-in |
| 0.9.1 | Version 15, 14 December 2026 9:39 PM IST | 5c26973ebe089adf6b9c694cc328b9f7aa87684d | Deployed; exact-byte receipts verified in Drive and Sheet; latest evidence visible to faculty |
| 0.9.0 | Version 14, 14 December 2026 9:24 PM IST | 12ee63756dab2dedca73de9fd6c4a10da9095ac9 | Deployed; short activities and PDF cache; superseded by receipt correction |
| 0.8.0 | Version 13, 14 December 2026 6:34 PM IST | 28e027cb650b2ed54e2c65697bd4db507501f220 | Deployed; live student timeline, next-step selection, quiz navigation and saved attachment visibility verified |
| 0.7.1 | Version 12, 14 December 2026 5:06 PM IST | 961190a39430a9285b6c8db9cfced090227ff8f0 | Deployed; synthetic profiles stay outside the genuine roster and report exports; live attachment persistence verified |
| 0.7.0 | Version 11, 14 December 2026 4:01 PM IST | c7bc34e3bf0bea4de242725afe42f3e526cbc61e | Deployed; assignment/quiz/review persistence, completion and decimal marking verified |
| 0.6.0 | Version 9, 13 December 2026 11:23 AM IST | 836041aac02f00a985e844a595a3883b129fe0fc | Deployed; final Docker catalogue, folder filters and protected PDF rendering verified |
| 0.5.0 | Version 7, 12 December 2026 4:58 PM IST | df88870f93ddcfd2b09700a267468d0a8b52a077 | Deployed; source/HTML match checked; student/faculty login, form transitions, resource version labels and live quiz-binding save verified |
| 0.4 pilot label | Version 6, 12 December 2026 1:47 PM IST | fe0ac26c1853652147082d6e085925993ae6613b | Verified GitHub student/faculty wrappers and four Module 18 activities |

## Application 0.17.1

Adds the starter files for Quiz 4 tasks 5 to 10. The Campus API source ZIP (`m18-api-source`) is not published in the student library, so students stopped after task 4. "Before you start" now has a PowerShell command and a link for `labs/q4-files.zip` (api and simple-web, as built in Hands-on Parts 3 and 4). Tasks, checks, quiz version and saved results are unchanged.

## Application 0.17.0

Adds Quiz 4 - Build and run it yourself (10 tasks) and Quiz 4 reflection - Break it, see it, fix it (4 experiments, 8 answers). They replace the two written checkpoints `m18-q4-run-lab` and `m18-q4-run-reflection`, which were added on 29 December 2026 and had no submissions. Students run a check command that inspects their own containers and prints a personal answer. Partial saves keep passed tasks. Deploying needs the `LAB_KEYS` script property. Quiz 1 to 3 definitions, answers and results are unchanged. See [Quiz 4 maintenance](QUIZ4_PRACTICAL.md).

## Application 0.16.0

Students can request attendance for classes they missed, and faculty decide every request on one page. See [Attendance requests](FACULTY_ACCOUNTS_AND_ATTENDANCE.md#attendance-requests). Deploying needs no manual setup: the `attendance_requests` Sheet is created with the first request.

## Application 0.15.4

When the owner loads a date that has no class for the chosen faculty and module but was recorded under **Earlier attendance**, the portal opens those saved marks. A button starts a separate class instead. Earlier dates also appear in **Existing class**. Saving a change to an Earlier attendance class now works from a named owner account.

**Refresh attendance roster** imports every readable date and lists the headings it skipped. It also skips a date that faculty already saved as a class in the portal, so the class is not counted twice.

## Application 0.15.3

Class attendance shows an **attendance till date** table: each student's status for every saved class at the chosen campus. The owner sees all classes, and other faculty see their own. Save now works for 1.5 and 2.5 hour classes; 0.15.1 offered them but left the button disabled. Earlier attendance opens even when another workbook heading cannot be read. Only the roster refresh still stops on such a heading.

## Application 0.15.2

A faculty class now loads and saves without reading the date columns in the attendance workbook, so a bad date heading there no longer blocks marking. Names and HCL IDs are still checked. **Earlier attendance** and the roster refresh still read those columns and name a heading they cannot read.

## Application 0.15.1

Class attendance accepts 1.5 and 2.5 hours as well as 1, 2 and 3. A date heading the portal cannot read in the attendance workbook now gives a message that names the heading, instead of the storage-unavailable message.

## Application 0.15.0

Prepared Quiz 3 - Docker command results: 20 new questions that ask students to predict output, find a fault or choose the next command. It has its own checkpoint, `m18-quiz-3`, sequence 17, linked to `docker-quiz-3` version 1, with a 14/20 target and zero course marks. Quiz 1 and Quiz 2 definitions and results are unchanged. Practice & tests opens Quiz 3 first once its checkpoint is published. Version 33 kept the existing URL, owner and audience. See [Quiz 3 maintenance](QUIZ3_DOCKER.md).

## Application 0.14.1

All portal role labels now show Faculty, including the backend owner account. The backend OWNER/FACULTY permission checks remain intact. Setup and recovery text use the same generic faculty wording. TypeScript, the Google build and faculty authentication/permission contracts passed. [CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50793864444); [Pages deployment passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50793877815). Both live editor files matched the reviewed source. Version 31 retained the existing URL, owner and audience. Fresh sign-in showed generic Account recovery and no retired setup-key option. The role column is fixed to Faculty in the deployed component; existing signed-in tabs need refresh/sign-in to load it.

Bipul's manual password setup was independently confirmed by native Sheet ACTIVE status and successful signed-in account management. Dibya and Ashwin's faculty-team invitations were sent and read back as pending. Each invitation includes the faculty team; all twelve repository assignments were verified as Maintain. Tracker setup remains approval-blocked; no boards or imports were created by the rejected action.

## Application 0.14.0

Prepared the requested 7-character faculty one-time login codes. Successful code sign-in opens only password setup; it cannot access the faculty dashboard. The code works once, and setup sessions expire after ten minutes. A new code cancels an earlier pending setup session. Production password storage and the owner recovery flow stay unchanged.

New attendance classes use distinct faculty/module/campus/date keys. Faculty can mark/export their own classes; the owner can manage each faculty's classes and export all classes together. Earlier imported and portal entries remain separate without guessing their owner/module. New Drive evidence uses campus/faculty/module/date folders. Same-day Excel columns include module and faculty headings; student records/exports show these details too. Roster refresh preserves named class entries.

TypeScript, Google build and all eight JavaScript suites passed, including first-code consumption, dashboard blocking before password setup, independent same-day teachers/modules, scope rejection, import preservation and distinct Excel headings. [CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50790136320); [Pages deployment passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50790155227). Both editor files matched the reviewed source before deploying Version 30. Independent native Sheet readback verified all three profiles. The owner issued three new seven-character codes, replacing their unused long codes; the new codes are recorded only in the private credential document. All passwords remain unset until their owners complete setup.

Live attendance verification loaded Dibya / Module 5 / GU / 21 December as a new class with 30 unmarked students. Earlier attendance remained separate. The combined GU Excel action returned “Excel prepared: 30 students and 8 class columns” with no app error. Disk download still needs a normal browser check because the test browser does not return the file. No live attendance save occurred. Named owner password setup and GitHub CLI scope authorization remain manual steps.

## Application 0.13.0

Prepared separate owner/faculty accounts, one-time password activation/reset, named audit actors, Present/Absent attendance buttons and campus Excel exports. The owner's manual activation retires the shared faculty key. The private registry's unintended Anyone-with-link reader permission was removed; independent Drive metadata confirmed `shared: false` and owner-only access.

TypeScript and Google production build passed. All 18 Python tests and eight JavaScript suites passed, including faculty role isolation, reset/session revocation, hash interoperability, campus export filtering, literal Excel cells, blanks and frozen headings. Production dependency audit reported zero vulnerabilities. [CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50786070009); [Pages deployment passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50786101969). Both editor files matched the reviewed source; Version 29 retained the existing owner, audience and URL. Fresh owner-setup sign-in showed 52 real students. Loading the existing GU class showed the saved 2-hour duration and Present/Absent buttons without changing attendance. The live Excel action completed preparation without a visible app error, but the test browser did not return a completed download; manual download remains to verify. Three named profiles are filled in the creation form, with access-grant confirmation pending. GitHub invitations and project creation need the CLI's missing admin:org and project scopes. See the faculty/project checklist for actual live status.

## Application 0.12.0

Quiz 2 - Docker in practice has 20 new scenario questions, automatic explanations and a 14/20 completion target. Students can select published quizzes in Practice & tests, which opens Quiz 2 by default. The title and questions omit source-part labels. Quiz 1 definitions, stored results and its checkpoint remain unchanged. The separate published checkpoint is `m18-quiz-2`, sequence 16, linked to `docker-quiz-2` version 1. It adds zero faculty course marks.

TypeScript, production build, 18 Python tests and all seven JavaScript suites passed. New contracts verify the 13/20 versus 14/20 boundary, retained best-score completion, Quiz 1 isolation, safe public question metadata, publication filtering, rejected incomplete/stale submissions, and exact Sheet/Drive attempt snapshots. [CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50736500027); [Pages deployment passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50736499428). The live backend matched the preceding release before editing; both final editor files matched the reviewed source. Version 28 retained the existing owner, audience and URL.

Publication added only `milestones!A17:K17`, preserving the existing row style and hidden JSON column. Native value/format readback and Google Sheets visual inspection passed. Quiz 1's K13 JSON remained identical. Fresh faculty sign-in showed Quiz 2 as Open, with the correct quiz/version, instructions and 70% target. Private evidence is in `.private/quiz2-deployment/`. No new live student attempt is claimed; grading and persistence were exercised by the service contracts. See [Quiz 2 maintenance](QUIZ2_DOCKER.md).

## Application 0.11.2

The project guide card now has one **Download PDF** button. Open guide was removed at the owner's request; the existing download action and PDF remain unchanged. Download failure text now asks students to retry the remaining button. The production build and [GitHub CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50648485961), and [GitHub Pages deployed successfully](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50648486214). Both Apps Script editor files matched the reviewed local source; the existing web app was updated to Version 27 with the same URL, owner and audience. The browser download limitation recorded below remains; no new completed file-save claim is made. Existing signed-in tabs need a refresh to load the simplified card.

## Application 0.11.1

Student Project workspace now starts with **Getting started with your project**, **Open guide** and **Download PDF**. The card appears before pod selection and above joined-pod details. The public PDF keeps a stable filename; its 2,977,310 downloaded bytes match the final guide exactly (SHA-256 `24727efdaea692444f202f0102587e8565403307f370510952b3c25cfbef71b9`). GitHub serves it as `application/pdf` with CORS `*`, supporting downloads from the Google iframe. Existing identity, pod, submission and marking logic is unchanged.

TypeScript, production build, embedding and backend contract checks passed locally; [GitHub CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50607057856). [GitHub Pages deployment passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50607070781). Both Apps Script editor files matched the reviewed local source; the existing web app was updated to Version 26 without changing its owner, audience or URL.

After the owner signed into the excluded QA profile, the live Project workspace displayed the heading and both controls. Open guide opened a new tab at the exact published PDF URL. The in-app browser's native PDF viewer stayed blank and its PDF export timed out. Download PDF changed to Downloading, fetched the file and triggered a browser download with suggested filename `Getting_started_with_your_project.pdf` and total size 2,977,310 bytes. The test browser then reported `Page.downloadProgress` as `canceled`, receivedBytes 0, so a completed file save from the button is not verified. The public file's independent HTTP download matches the original PDF exactly. Regular-browser viewing and saving still need manual confirmation; neither is reported as a full pass. No password, student records, marks or pod membership changed. Private evidence is in `.private/guide-deployment/button-verification.json` and `student-guide-card-detail.jpg`.

See [guide maintenance](PROJECT_GETTING_STARTED_GUIDE.md).

## Application 0.11.0

Project pods now have a + Add PR form and Open PRs for review list. The server derives identity and pod membership, verifies the PR repository, author and dev base, rejects duplicates and saves Sheets rows with Drive receipts. Faculty see each pod's entries. Check status explicitly refreshes GitHub state; merged/closed records remain in Other PRs. This does not send GitHub review requests or approve/merge PRs.

Verification before deployment: 18 Python tests, all seven JavaScript suites, TypeScript and the Google production build passed. Contracts cover spoofed identity, cross-pod access, author/base checks, drafts, closed PRs, duplicate entries, GitHub failure, state refresh and exact-byte Drive receipts. The existing Apps Script deployment was updated to Version 25 on 20 December 2026 at 2:10 PM IST, keeping its owner, audience and URL. Both editor files matched the reviewed local source. The live baseline matched the preceding release. [GitHub Pages deployment passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50602287167). Faculty sign-in and all 12 pod PR sections are verified. The QA profile is already a member of NewsSnap Pod B with access ready. The owner signed into the existing excluded QA profile without a password reset. A live save of Issue 1 and PR #39 persisted in project_reviews, produced a private 431-byte Drive JSON file, and appeared under NewsSnap Pod B after fresh faculty navigation. The downloaded file matched both the recorded contents and exact-byte SHA-256 receipt. Add-form, saved-entry and faculty screenshots were captured for the guide. No password, real student work, attendance or marks were changed.

See [usage and storage](PROJECT_PR_REVIEWS.md).

## Application 0.10.0

Quiz 1 now has 30 focused multiple-choice questions from Docker Hands-on Parts 1–4. It covers commands, ports and files, Dockerfile instructions, SDK/runtime images, named stages, published application output, image tagging/pushing, container networking, Nginx routes and error diagnosis. Commands and Dockerfiles use readable code blocks. The broader Compose/CI/CD/Kubernetes questions were removed from this quiz; the separate release-plan activity remains available.

The new question version is 2, with the same quiz ID and a 21/30 target. Earlier attempts keep their snapshots and scores. Explicit earlier passing-version credit retains an earned checkpoint completion without turning old answers into a new attempt. A current passing best score also survives a lower retry. Practice adds zero faculty course marks.

The checkout was synchronized with newer main changes for project pods and student passwords before publishing. The live baseline matched current main modulo whitespace; both final editor files matched the reviewed release. The existing deployment retained its owner and audience.

Verification: 18 Python tests, seven JavaScript suites, TypeScript and production build passed after merging; [GitHub CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/50233855837). Live faculty config shows open Quiz 1, the new version, 30-question instructions and 70% target. Both earlier completed students retain 1/7. Targeted Sheet readback and native visual checks confirmed the quiz definition and preserved neighboring cells/formatting. A new live synthetic attempt awaits the test profile’s existing password; its grading and persistence path passed the service contracts. No genuine student attempts or marks were changed.

See [Quiz 1 coverage and release checklist](QUIZ1_DOCKER_PARTS1_4.md).

## Application 0.9.1

Your open steps now uses short tasks and 19 new command, port and error-diagnosis questions across six activities. Hands-on Parts 1–3 need a task result, one command/result and three choices. Part 4 additionally needs a source file or GitHub link. Reflection uses choices and a next goal; the release check uses four choices. No paragraph answers are required for these six activities. The existing 20-question practice checkpoint and 20 faculty-reviewed marks remain unchanged. The student marking-rules panel was removed.

The server validates and grades objective answers, saves question/version snapshots and feedback, and records quick scores as PRACTICE_ONLY. Faculty reviews technical evidence and awards course marks. Previous submissions and rubrics remain preserved. Invalid/stale answers and missing required fields are rejected before Drive writes. Older/custom tasks without an activity binding retain the legacy form.

The previously pending 0.8.1 PDF update is included: Journey substitutes PDF copies for slide decks and deduplicates links. The PDF window opens immediately; an in-memory cache reuses fetched bytes during the login. The first private Drive download can still be slow. No compressed replacement files were published.

Live verification: six milestone rows updated after a private backup; other definitions and neighboring fields preserved. Synthetic Part 2 saved 2/3 and an honest help status. Faculty saw choices, fixes, commands, two versions and Awaiting review. Drive/Sheet exact-byte checksums matched after the final correction. No genuine work, attendance or course marks changed. The 80-page Part 3 guide rendered and reopened from cached bytes. GitHub student sign-in loaded and verification sessions signed out.

The first synthetic save revealed that the string digest overload replaced Unicode punctuation. JSON receipts now hash the exact blob bytes, with a regression check. The affected synthetic hashes were corrected without changing evidence bytes or scores. Authentication hashes were not changed. [Final CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/49330623103); the complete feature suite also passed before deployment 14.

See [the completed checklist](LEARNING_JOURNEY_SIMPLIFICATION_CHECKLIST.md), [student steps](STUDENT_TIMELINE.md) and [assessment rules](MODULE18_ASSESSMENTS.md).

## Application 0.8.0

My learning journey now shows a numbered timeline, one open task at a time, a next-step marker, short task bullets and simple action labels. Resources, marking criteria, submission forms and saved work open on demand. Later modules sit under Coming later. Draft fields survive a step switch. Faculty task edits override the final Docker short copy. The assessment IDs, publication, marks, completion rules, submission fields and persistence API remain unchanged.

Verification before deployment: TypeScript/production Google build; all 18 Python tests; Google bridge, portal persistence, embedding, assessment form, resource library and timeline checks. A synthetic local browser check covered desktop and phone layout, opening/closing steps and keeping draft input across step switches. See [the student timeline guide](STUDENT_TIMELINE.md).

Live verification: both Apps Script editor files matched the reviewed source; the existing owner-executed web app retained its approved audience and updated successfully to version 13. A fresh real-roster login showed all seven open steps in order, the next-step marker, short bullet instructions and collapsed later modules. The quiz action opened Module 18 practice. A separate synthetic profile retained its saved Part 1 filename, completeness result and download control; the timeline correctly highlighted Part 2 while Part 1 awaited review. No genuine submissions, grades, milestones or attendance changed. Both student checks signed out; the GitHub student entry loaded successfully. [GitHub CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/49292228253).

## Application 0.7.0

Seven Module 18 checkpoints now follow the final resources: four hands-on parts (1+1+2+3 marks), reflection (3), automatically checked practice (0), and a guide-based release plan (10). Later eight checkpoints remain planned. The full roadmap retains 100 marks. No genuine evidence existed when the old combined Docker allocation was split; future submitted assessments retain their frozen scales and rubrics.

The server checks required submission fields, artifact presence, command/output notes and evidence confirmations, then saves a completeness receipt. Faculty checks technical correctness and awards hands-on/reflection/release-plan marks. The new 20-question quiz is scored on the server; a best matching-version result of 14/20 completes its checkpoint. Every attempt remains recorded, while practice contributes no faculty-reviewed marks. The dashboard and My submissions now use the milestone workflow.

Live verification used a clearly labelled synthetic profile: missing evidence was rejected; a complete repository-based submission saved and awaited review; the quiz saved 20/20; acceptance at 0.5 was rejected against a 0.6 threshold; acceptance at 1/1 persisted. A fresh login showed one submission, 2/7 completed and 1/1 reviewed marks. Submission, review and quiz Drive SHA-256 values matched the Sheet receipts and files remained private. Synthetic operational records were archived and cleared; the active roster returned to 52 students and no fabricated work/marks remain. Mark and threshold inputs now support tenths.

18 Python tests, expanded Apps Script contracts, bridge/embed/form/resource checks, TypeScript and production builds passed. [Final interface CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/49265173602). Attachment size/ownership/storage checks passed service tests; the live browser's file chooser could not be automated, so a new browser attachment upload was not independently witnessed. Saved repository-based evidence and its Drive artifact were verified. Report snapshots remain faculty-generated point-in-time exports.

See [Module 18 student/faculty steps and grading rules](MODULE18_ASSESSMENTS.md).

## Application 0.6.0

The learning library contains exactly ten finalized Docker files: PPTs 4, Hands-on 4, PDF Guides 2 and Books 0. Clean student filenames and Final labels replace filename version suffixes. Part 5 remains unpublished. Superseded files and excluded packs are preserved privately. See [the resource register](DOCKER_RESOURCES.md).

Verification completed on 14 December 2026: HCL ID-only login, ten-resource dashboard, all four folder filters, readable titles, Final labels and the largest replacement PDF rendered with 80 pages. The PDF download control uses a clean title-based filename. Drive names, category parents, private permissions, sizes and checksums were checked for all ten files; Sheet readback confirmed ten published and five withdrawn rows. Resource-view activity was recorded during the authorized access check; no student submissions, quiz attempts, marks or attendance were fabricated. The verification session was signed out.

The existing 18 Python tests, Google bridge/portal/embedding/form contracts, new resource-library checks, TypeScript and production build passed. [GitHub CI passed](https://github.com/vipulshahi-ai/hcl-training-portal/actions/runs/49073756222). Both deployed source files were compared with the published source; the final backend update also corrects title encoding in the fresh-install seed.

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
