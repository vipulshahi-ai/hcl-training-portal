# Simple learning activities: implementation checklist

Work through this list in order. Mark a stage done only after its checks pass.

## 1. Agree the activity pattern through this plan

- [x] Use short instructions and direct English.
- [x] Remove **See how to earn marks** from the student steps.
- [x] Replace the four paragraph fields with task-specific controls.
- [x] Use short command checks, multiple-choice questions and error diagnosis.
- [x] Require an upload or GitHub link only for the connected tracker task.
- [x] Use choices for reflection and the next practice goal.
- [x] Keep the existing 20 reviewed marks and the separate practice score.
- [x] Keep quiz feedback separate from proof that Docker ran on a laptop.

| Step | Short task | Check | Student sends |
|---|---|---|---|
| 1. Web and Docker | Check the page, HTTP and Docker readiness | 3 command/port/setup questions | Task status + one command/result |
| 2. First container | Run Nginx and check its ports | 3 ps/filter/port questions | Task status + one command/result |
| 3. Images and C# API | Build an image and check an endpoint | 3 rebuild/runtime/error questions | Task status + one command/result |
| 4. Connected tracker | Connect Nginx and the API | 3 network/proxy/error questions | Task status + one command/result + source file or GitHub link |
| 5. Reflection | Review common mistakes | 3 scenario questions + one next-goal choice | Choices only |
| 6. Practice | Use the existing Docker quiz | Existing 20-question practice | Choices only |
| 7. Release plan | Read a short release scenario | 4 test/deploy/rollback/Kubernetes questions | Choices only |

Each task keeps its existing course-mark maximum. The portal grades objective answers automatically and saves the selected answers and feedback. Faculty still awards course marks for hands-on work and reflection. The 20-question practice checkpoint still needs 70% for completion. Students can report a blocker honestly; a saved form does not certify a working container.

## 2. Inspect and protect the current live records

- [x] Read the live milestone definitions and submission/review IDs.
- [x] Back up the current definitions before updating them.
- [x] Preserve existing entries, marks, attachments and frozen instructions.
- [x] Record the previous state: live deployment 13 was the last verified release. The 0.8.1 PDF update was saved in the editor and published on GitHub, but its live deployment did not finish; include it in this release.

## 3. Build the short activities

- [x] Add versioned command, port and error questions on the server.
- [x] Expose prompts and choices without answer keys before submission.
- [x] Reject forged scores, missing choices, unknown questions and stale activity versions.
- [x] Validate only each activity's own short fields.
- [x] Keep the existing long-form route for older/custom activities.
- [x] Save the activity version, choices, score, explanations and task result in Sheet/Drive evidence.
- [x] Show structured evidence in faculty review and report exports.

## 4. Simplify the student screen

- [x] Show short **Do this** bullets and sample commands.
- [x] Show a small **Quick check** in each step.
- [x] Ask for a few command/output lines only where useful.
- [x] Show a file/link control only where the task needs it.
- [x] Replace paragraph reflection with choices.
- [x] Remove the student rubric panel and redundant form guidance.
- [x] Preserve the timeline, saved work, feedback and progress.
- [x] Keep PDF-only links and the tested session PDF cache from the pending update.

## 5. Test and publish

- [x] Test grading, version checks, short-field validation and legacy evidence.
- [x] Test Sheet/Drive receipts and faculty/report rendering in the service contracts. Live visibility remains below.
- [x] Check the student form, 2/3 error feedback and saved work with synthetic browser data.
- [x] Pass TypeScript, production build and required service checks.
- [x] Publish GitHub assets and the existing Apps Script deployment.
- [x] Update live task definitions without changing IDs or marks.
- [x] Verify a synthetic submission, automatic result and faculty view.
- [x] Verify PDF-only links and first/repeat PDF opening.
- [x] Update KT, release metadata and manual verification steps.

## Operational notes

- Do not execute student Docker commands on the portal server.
- Use harmless examples. Never ask students to remove unrelated containers or change campus settings.
- Keep previous submission snapshots authoritative for their reviews.
- If a student already has an earlier submission, show it as earlier work and offer the new short activity separately.
- Record a deployment or approval failure honestly. Do not mark live checks done from local tests alone.

Private definition backup completed before the change. The Drive copy and local SHA-256 match. No genuine student work or attendance changed. Live verification used the excluded test profile only.

## Completion evidence — 14 December 2026

Application 0.9.1 / Apps Script deployment 15 is live. Six activity definitions were updated without changing their IDs, marks, deadlines or publication. The existing practice checkpoint remains open.

- A live short submission returned 2/3, with the incorrect filter answer explained.
- Sheet entry, practice-grade receipt and private Drive JSON agree on the saved file and exact-byte SHA-256.
- Faculty sees both versions, task status, command/output, choices, feedback and Awaiting review. No course marks were fabricated.
- The 80-page Part 3 PDF rendered. Repeat opening reused cached bytes. The first Drive download can still take time.
- The GitHub student entry loads the HCL ID-only form. Test sessions signed out.
- Full feature checks passed; the final checksum regression, production build and GitHub CI 49330623103 passed.
- KT and private deployment metadata include the definition backup, evidence IDs and manual steps.

One synthetic receipt exposed a Unicode string-hash mismatch. Release 0.9.1 hashes the saved blob bytes. The two affected synthetic receipt hashes were corrected after preserving the original evidence locally; the Drive evidence and scores were not changed. Older arbitrary/custom tasks retain their existing form until migrated deliberately.
