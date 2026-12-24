# Student and faculty guide

Student entry: <https://vipulshahi-ai.github.io/hcl-training-portal/students/>

Faculty entry: <https://vipulshahi-ai.github.io/hcl-training-portal/faculty/>

GitHub hosts these workspace pages and keeps their address in the browser. A Google Apps Script frame supplies the authenticated application and private storage connection.

## Faculty sign-in

1. Open the faculty entry and choose **Faculty workspace**. Enter the private **Faculty access key**.
2. To retrieve the existing key, open the owner's [Apps Script project](https://script.google.com/u/1/home/projects/1xg8irzvuqZOfGCh45PpGgieGS-JKV5dqvM1ZYksi-Iq7i-jUK9S_ysOK/edit). Choose **Project Settings → Script properties** and copy `FACULTY_ACCESS_KEY`. Use the Google account that owns this project.
3. Copy the raw access key, not `FACULTY_KEY_HASH`. Keep it private. The local development key in `.private/owner-key.txt` is separate from the live Google key. Students' HCL IDs do not grant faculty access.

## Student workflow

1. Open the student entry, choose **Student workspace**, and sign in with your own HCL ID from the attendance roster. No password is required during the pilot.
2. Check **My dashboard** and **My attendance**. Ask the instructor to correct an attendance discrepancy.
3. Use **Learning library** to open/download published guides, presentations and hands-on packs. Opening a guide records a view, not mastery.
   Current folders are **PPTs**, **Hands-on**, **PDF Guides** and **Books**. Only the ten approved Docker files are published; Books is empty and Part 5 remains unpublished. Student filenames use clean names with a Final label.
4. Open **My learning journey** to see the Module 18–23 roadmap. **Planned** work cannot be submitted until the instructor opens it.
5. Read an assigned checkpoint's instructions, rubric, maximum marks, completion threshold and optional due date. Choose **Start milestone** to record **In progress**.
6. Complete coding work on your own laptop. Keep the code/commit reference and test output or screenshots as evidence.
7. Expand **Submit evidence and reflection**. Explain what you built/verified, what you learned, a challenge, and your next improvement. Add a GitHub repository/commit link and an optional file of up to 2 MiB. Choose **Save submission** and wait for confirmation.
8. Status becomes **Awaiting review**. Read the faculty marks and feedback. If improvements are requested, submit a new version; it needs a new review.
   New entries preserve their assessment instructions/rubric. Submissions after a specified due date ends in India time are accepted and labelled **Late**. Activities without a due date remain open.
9. **Completed** means faculty accepted the latest version and its score met the checkpoint threshold. Unassessed work is not presented as a zero mark.
10. **Practice & tests** contains Quiz 1: 30 questions from Docker Parts 1–4. It is automatically checked and saved; at least 21/30 completes its practice checkpoint. An earlier passing Quiz 1 retains completion credit, with new scores saved separately. Best and latest results are shown separately. Practice adds no faculty-reviewed marks. **My submissions** opens the milestone submission workflow. See [Module 18 activities and grading](MODULE18_ASSESSMENTS.md) for all seven activities and the evidence checklist.
11. Sign out after use. Sessions last 30 minutes and remain in browser memory. Prepare long notes offline; refreshing requires a new sign-in.

## Faculty: attendance

1. Open **Class attendance**. Select **GU** or **GCET** and a class date, or choose a date from **Existing class**. Choose **Load class**.
2. Select the class duration: **1**, **1.5**, **2**, **2.5** or **3 hours**. Mark each student Present, Absent, Unmarked, or excluded as appropriate. Review the summary, then choose **Save class attendance** and wait for confirmation. A new date creates a private class record; an existing date updates that class. Records save in the portal Sheet and a versioned Drive evidence file, and student dashboards update.
3. If another edit changed the source roster/class after you loaded it, reload before saving. Changing the date or campus clears the loaded form. Unchanged source marks are preserved; nothing is marked present automatically.
4. The original workbook is shared with the portal owner as **View only**. It supplies the roster and imported attendance. A person who can edit that original may update it and then use **Refresh attendance roster**. Portal-saved classes take precedence and are protected from later imports; edit those through **Class attendance**. Refresh also preserves student IDs, submitted work, marks and resource publication settings.
5. Blank means unmarked; Holiday/No Class is excluded from eligible sessions. Drop flags enrollment for review. Attendance remains provisional while eligible sessions are unmarked. The original header's duration annotation is retained with each attendance record; manually edited slash dates use month/day/year, and hyphen dates use day-month-year.
6. Do not edit the private registry's display columns. Hidden JSON columns contain the service records. Class dates/durations also have separate `class_sessions` records.

## Faculty: milestones, assignments and projects

1. Open **Learning & reports → Milestones & assignments**.
2. Review the twelve checkpoints. Module 18 Docker hands-on (7 marks), reflection (3), practice quiz (ungraded) and pipeline (10) are assigned. The remaining modules remain planned. No deadlines have been invented. Select **Edit**, adjust the instructions, rubric and mark scale, check **Open for submissions**, then **Save checkpoint** when ready. See [Module 18 instructions](MODULE18_ASSIGNMENTS.md).
3. Use **Add a checkpoint** for an assignment, assessment, project task or reflection. Assessment checkpoints support written answers/local code evidence and faculty marking. This release does not include a custom auto-marked quiz builder or proctored browser lockdown.
   For QUIZ checkpoints, explicitly select an available practice quiz. Results match that quiz and version. Switching back to a graded type restores the previous positive mark scale. Late work is always allowed and labelled; a due date is not a hard cutoff.
4. Once submissions exist, the module, assessment type and mark scale are locked. Create a new checkpoint for a different assessment. Closing submissions retains existing work and reviews.
5. Use capstone checkpoints for proposal, implementation, demo and reflection, with GitHub issues/commits/PRs as evidence. Automated group allocation and GitHub project synchronization remain planned.

| Module | Suggested checkpoint evidence | Marks |
|---|---|---:|
| 18 Docker & CI/CD | Container explanation/build; pipeline and failure diagnosis | 20 |
| 19 Cloud Awareness | Justified deployment architecture; no paid cloud account required | 10 |
| 20 Security Practices | Risk explanation, secure patch and negative tests | 10 |
| 21 AI-Augmented Development | Sanitized prompts, reviewed change and independent verification | 10 |
| 22 Agile & Project Readiness | Stories, acceptance criteria, peer review and retrospective | 10 |
| 23 Full-Stack Capstone | Proposal 5; implementation 20; demo 10; reflection 5 | 40 |

Reviewed checkpoints together total 100 marks. Docker hands-on requires 4.5/7 and its separate reflection 2/3; other seeded thresholds are 60%, editable before submissions. The practice participation checkpoint has zero marks and completes after a saved TaskBoard foundations quiz attempt. These are teaching assessments, not a certification or hiring decision. Practice quiz scores are separate. A QUIZ checkpoint reuses this existing self-check; it is not a custom question builder.

Recommended routine: short diagnostic/self-check → hands-on task → individual explanation and test evidence → rubric review → improvement → reflection.

## Faculty: marks and submissions

1. Use **Practical reviews** for original standalone practicals: inspect explanation/repository/attachment, then accept or request improvements.
2. For milestone work, open **Learning & reports → Marks & evidence**, search by name/HCL ID and choose **View**.
3. Read the evidence/reflection, inspect code and run or witness relevant checks. Ask the student to explain their own changes.
4. Enter marks within the displayed scale, choose **Request improvements** or **Verify completion**, and add specific feedback. Choose **Save marks and review**. Completion requires the configured threshold.
5. Check the updated status. Practice history appears separately. Every review is retained; a report snapshot includes the current milestone version.

## Faculty: learning resources

1. Open **Learning & reports → Learning resources** and follow the Drive materials link.
2. Upload a final PDF, PPTX or ZIP into the appropriate module folder. Keep Drive sharing private. Current recovered/published materials cover Modules 18 and 21; folders for 19, 20, 22 and 23 are ready for additional materials.
3. Register the Drive file link/ID with its module, title, description, kind, session order and version. Check **Published to students** and save.
4. Select **Edit** to update a resource or uncheck publication to withdraw it. Only files inside the course materials tree can be registered. Refreshing the roster does not overwrite these edits.
   Resource cards show the current version and whether that version was viewed. Earlier/unversioned activity does not claim the replacement file was viewed.

## Reports and Drive directory

Open **Learning & reports → Reports & storage → Open Learning reports folder**.

```text
HCL Training Portal/
  01 Learning resources/          module folders, final PDFs/PPTX/ZIPs
  02 Student submissions/
    <student_id>/Milestones/<milestone_id>/<entry_id>/
      submission.json            evidence, reflection and repository references
      <optional attachment>
    <original-practical>/<submission_id>/
  03 Assessment evidence/
    <student_id>/taskboard-foundations/<attempt>.json
    <student_id>/Milestone reviews/<review_id>.json
  04 Administration/             private registry and verification archives
  05 Learning reports/
    <timestamped snapshot>/
      Cohort-summary.csv
      Milestone-marks.csv
      <HCL ID>/
        Learning-report.html
        <copies of current milestone evidence/reviews and practical evidence>
```

1. Choose **Generate report snapshot** and wait for confirmation. Open the timestamped folder.
2. Review the cohort summary and marks. Each student folder has a printable HTML report with attendance, milestone status, assessed marks, reflections, feedback and practice history, plus evidence copies. Download the HTML file and open it in a browser; Print → Save as PDF when needed.
3. Snapshots do not update automatically. Generate a fresh snapshot after later assessments.
4. Share a reviewed snapshot or selected student folder with intended named recipients through Drive. Generation does not change permissions. Keep the master registry, keys, session logs and administration folders private.
5. Reports state the limitations of HCL ID-only identity, provisional attendance and unofficial practice. They record evidence and faculty reviews; the portal does not rank students or make employment decisions.

If a save response is lost, retry the same unchanged form in the same signed-in page. The updated Google frontend reuses its save identifier. Completed saves return the earlier receipt. If an interrupted save requires review, stop and ask the maintainer to check the receipt/evidence. Faculty can see these notices under **Reports & storage → Saves requiring review**. Refreshing/signing out clears the browser's retry identifiers, so check existing records before repeating a save after re-login.

The registry separates milestone definitions, starts, submissions, reviews and report receipts. Original evidence and all review versions remain in private operational folders even when a snapshot includes only the latest milestone evidence.
