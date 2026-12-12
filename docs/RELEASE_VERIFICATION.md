# Google pilot release verification

## GitHub workspaces and Module 18 release — 12 December 2026

Apps Script version 6 uses the existing deployment URL. The student
`/students/` and faculty `/faculty/` GitHub pages keep the GitHub address while
embedding the Google application. Student HCL ID login and faculty key login
were verified live. The Google backend and HTML matched source commit
`fe0ac26c1853652147082d6e085925993ae6613b` before deployment.

Module 18 now has four open activities: Docker hands-on 7 marks, reflection 3,
ungraded practice participation 0, and pipeline 10. Eight later checkpoints
remain planned; the complete reviewed course maximum remains 100. All twelve
configuration records were read back. No deadlines were invented.

The student view showed all four assigned activities, 20 assigned marks and
Not assessed. The Docker evidence form and all five practice questions opened.
No fake work or marks were submitted under a real student profile. Both sessions
were signed out after verification. See MODULE18_ASSIGNMENTS.md for instructions.

Local checks passed: 18 Python tests, bridge HMAC contracts, Google portal
contracts, embedding checks and TypeScript. Historical verification below
describes the earlier baseline and its initial report snapshot.

Verified on 11 December 2026. Student entry:
<https://vipulshahi-ai.github.io/hcl-training-portal/>.

| Check | Result |
|---|---|
| Public access | HCL ID-only login worked in Edge InPrivate with no Google account |
| Roster | 52 real profiles; 260 attendance records imported from GU/GCET |
| Learning resources | 13 final PDFs, PPTX files and hands-on/source ZIPs |
| Progress | Opening an AI guide saved a `VIEWED` record in Sheets |
| Practice marks | A synthetic 5/5 attempt saved in Sheets and private Drive evidence |
| Practical submission | Explanation, repository reference and attachment saved in Sheets/Drive |
| Durability | A fresh login restored the practice result and submission |
| Evidence integrity | Grade/submission JSON checksums matched Sheet receipts; attachment matched its source |
| Attachment retrieval | Supporting file downloaded successfully in native Edge |
| Privacy | Registry and evidence files remained private; no roster or credentials in Git |

The temporary verification profile, sessions, progress, grade and submission
rows were removed after verification. Their evidence and ledger snapshot were
archived privately under `04 Administration/Deployment Verification 2026-12-11`.
Real student marks and submissions were not changed. Audit events remain as
operational history.

This release supports classroom learning, attendance, practical submissions,
reviews and practice quizzes. Practice scores are explicitly unofficial.
Formal exams, browser lockdown/proctor enforcement, project groups and GitHub
project synchronization remain planned work. HCL ID-only access is temporary
and does not verify a student's identity.

## Faculty and learning journey release

Apps Script version 5 adds faculty attendance entry with date, campus and
1/2/3-hour duration; managed course resources; ten planned Module 18–23
checkpoints totaling 100 marks; evidence/reflection submissions; faculty
rubric reviews; and private learning report snapshots.

The live faculty key login, student roadmap, resource controls, marks view,
attendance save and fresh class reload were verified. The attendance check
retained every student's existing status. Its private Drive JSON checksum
matched the class receipt in Sheets. The source attendance column was read
before and after and remained identical.

The original attendance workbook is view-only to the deployment owner.
Faculty entries therefore save in the portal registry and private Drive;
source refresh preserves those entries. Automated contracts cover all three
durations, stale edits, protected imports, student isolation, immutable
versions, review thresholds, resource-folder scope and reports.

The initial report snapshot completed with 52 student folders, a cohort CSV
and a milestone-marks CSV. Folder metadata confirmed private access. Reports
are snapshots of the records available when generated. Milestones start as
planned; faculty must explicitly open them before students can submit.
