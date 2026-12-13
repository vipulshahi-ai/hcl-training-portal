# Google storage structure

The private registry lives in **HCL Training Portal / 04 Administration**.
The existing GU/GCET attendance workbook is read only to the portal. Faculty
enters classes through **Class attendance**. Imported dates can also be refreshed
from the original workbook; this preserves classes already saved in the portal.

| Registry tab | One record represents | Stable relationship |
|---|---|---|
| modules | A course module | `id` |
| lessons | A teaching session/lesson in the course sequence | `module_id` |
| practicals | A published practical assignment | `module_id` |
| students | A roster student | Unique HCL ID mapped to `student_id` |
| attendance | A student's attendance on one imported or faculty-entered class date | `student_id`, `session_id` |
| accounts | Eligibility and temporary access mode | `student_id` |
| resources | One selected final PDF, PPTX or ZIP | `module_id`, `lesson_id`, Drive `file_id` |
| progress | A student's resource-view event | `student_id`, `resource_id` |
| class_sessions | One campus class date and recorded duration | `session_id`, `campus`, `date` |
| milestones | A planned or assigned checkpoint and rubric | `id`, `module_id` |
| journey_state | A student's explicit start of assigned work | `student_id`, `milestone_id` |
| journey_entries | An immutable evidence/reflection version | `entry_id`, `student_id`, `milestone_id` |
| journey_reviews | One faculty score, outcome and feedback event | `review_id`, `entry_id`, `student_id` |
| reports | A completed private snapshot receipt | `report_id`, `folder_id`, `generated_at` |
| submissions | A version of submitted practical work | `submission_id`, `student_id`, `practical_id` |
| grades | A scored practice attempt | `grade_id`, `student_id`, evidence `file_id` |
| sessions | A short-lived login session | Hash of token; never the raw token |
| audit | A server-recorded change | Actor, operation, entity, server timestamp |
| settings | Source and import metadata | Key |

Visible columns support review. The hidden `record_json` column is the service
record. Enter class attendance and reviews through the portal; changing a display
column alone does not change the service record. The original attendance workbook
is read-only to the portal account. Faculty class records take precedence over
later source imports and keep their own Drive evidence versions.
Course lessons are ordered learning units, not invented calendar meeting dates.

Drive organization:

```text
HCL Training Portal/
  01 Learning resources/
    Module 18 — DevOps/
      PPTs/                         two PPTX decks and two slide PDFs
      Hands-on/                     finalized Parts 1–4 PDFs
      PDF Guides/                   two conceptual PDF guides
      Books/                        empty, reserved for finalized books
  02 Student submissions/
    <student_id>/<practical_id>/<submission_id>/
      submission.json               explanation, repository and file references
      <attachment>                  optional, up to 2 MiB
    <student_id>/reviews/            timestamped review history JSON
    <student_id>/Milestones/<milestone_id>/<entry_id>/
      submission.json               evidence and structured reflection
      <attachment>                  optional, up to 2 MiB
  03 Assessment evidence/
    <student_id>/taskboard-foundations/<attempt_id>.json
    <student_id>/Milestone reviews/<review_id>.json
  04 Administration/
    Archived learning resources/2026-12-13/   superseded and unlisted files
    HCL Portal Private Registry
    Class attendance/<campus>/<date>/<version>.json
  05 Learning reports/
    <timestamped snapshot>/
      Cohort-summary.csv
      Milestone-marks.csv
      <HCL ID>/Learning-report.html
      <HCL ID>/<copies of current evidence and reviews>
```

Files and registry remain private. Students receive their own dashboard and
authorized file bytes through Apps Script. The public GitHub source and assets
contain no student roster, marks, submissions, faculty key or raw login tokens.
Resource file IDs identify private files and do not grant direct Drive access.

Temporary HCL ID-only access is explicitly **unverified identity**. Anyone who
knows another student's ID could impersonate them. Practice marks remain
`PRACTICE_ONLY`; formal exams, official grading and browser-lockdown claims are
not enabled in this release. Faculty uses a separate private access key.

Drive evidence is written before the corresponding Sheet record. A successful
save means the Sheet receipt exists. Interrupted uploads can leave an orphan
Drive file; they cannot create a Sheet receipt pointing to an unwritten file.
Apps Script locks serialize writes for this pilot cohort. This is intended for
the current class, not a high-volume assessment service.
