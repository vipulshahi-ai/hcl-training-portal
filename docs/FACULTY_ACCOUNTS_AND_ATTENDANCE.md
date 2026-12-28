# Faculty accounts and attendance

## Sign in and set a password

1. Open [Faculty workspace](https://vipulshahi-ai.github.io/hcl-training-portal/faculty/).
2. The owner uses **Owner setup** and the existing private key during migration.
3. Open **Faculty accounts**. Create the three named profiles once.
4. Share each 7-character one-time code privately with that faculty member.
5. Sign out. Enter your email and the code under **Password or one-time code**.
6. Sign in. The portal opens password setup. Enter your new password twice and submit it yourself. The dashboard stays closed until you finish.
7. Use 12–128 characters. Include a letter and a number.
8. The owner saves the recovery code privately before continuing.
9. Later, sign in with your own email and password.

The owner's first password setup turns off the old shared faculty key and its sessions. Codes contain seven capital letters/numbers, expire after 72 hours and work once. A successful code sign-in consumes the code and opens a restricted ten-minute password-setup session. That session cannot access course data. The owner can issue a fresh code if someone closes setup or a code expires. An active password keeps working until the new password is saved. A successful reset invalidates older sessions for that account. The owner's private recovery code can reset the owner's password through Owner account recovery and rotates after use.

Faculty can manage course records. Only the owner can create or reset faculty accounts. Student sign-in stays unchanged.

## Mark attendance

1. Open **Class attendance**. Choose GU or GCET. The owner can select a faculty member; other faculty use their own classes.
2. Select the course module, date and duration: **1**, **1.5**, **2**, **2.5** or **3 hours**.
3. Load the class.
4. Click **Present** or **Absent** beside each name.
5. Click the selected button again to clear a mistaken selection.
6. Click **Save class attendance**. Wait for the saved message.

Each faculty/module/date/campus combination has its own class. Two teachers can take different modules on the same day. A teacher cannot edit another teacher's class. The owner can manage all classes. Each faculty member can record one class per module/campus/date; record its total duration as 1, 1.5, 2, 2.5 or 3 hours. Date columns in the attendance workbook do not affect these classes.

When the owner loads a date that was recorded under Earlier attendance, the portal opens those saved marks. Choose **Start a separate class** only when a different class also took place that day.

**Earlier attendance** preserves the existing imported and portal-saved records without guessing their faculty/module. The owner can view or manage those records separately. New named classes start unmarked and do not copy another teacher's marks. Existing excluded and drop records remain intact unless faculty deliberately changes them. The portal checks the saved revision before overwriting a changed class.

## See attendance till date

Open **Class attendance** and choose the campus. The **attendance till date** table below the form lists each student with their status for every saved class. The owner sees all classes. Other faculty see their own classes.

## Download attendance in Excel

1. Save any attendance edits first.
2. Select GU or GCET. The owner can select one faculty member or **All faculty · download only**.
3. Click **Download attendance Excel**.
4. Open the downloaded .xlsx file.

Column A contains the name. Column B contains the HCL ID. Later columns contain classes in date order. New class headings include the date, module and faculty name. Same-day classes stay in separate columns. Each cell shows the saved status. Empty cells stay empty. Holiday, No class and Drop labels stay visible. The export excludes verification profiles and keeps the selected campus only. The header and first two columns stay visible while scrolling. The download does not change attendance.

## Attendance requests

Students open **My attendance → Request attendance**, tick the classes they missed (Absent or not marked), write a reason and confirm that it is true. The form warns that every reason is cross-verified, that an incorrect reason or unnecessary activity gets no attendance, and that an incorrect reason can cost two classes. A student can withdraw a request until it is decided. Each class can be in one request; a rejected class cannot be requested again unless faculty undo the decision.

Faculty open **Attendance requests**:

1. Verify the reason outside the portal.
2. **Approve** marks the ticked classes Present. Untick any date you do not accept.
3. **Reject** leaves the marks unchanged and needs a note that the student can read.
4. **Reject with 2-class penalty** also deducts two classes from the attended count. It is never automatic. The class marks stay as they were; the deduction shows separately on the student's dashboard, the roster, the attendance table, the Excel download and reports.
5. **Undo this decision** restores the earlier marks, removes the penalty and returns the request to **To verify**.

The owner sees every request. Other faculty see requests made up only of their own classes. Approved marks survive a roster refresh. The attendance workbook is not changed, so it can still show Absent for an approved class.

All requests are rows in the `attendance_requests` table of the private registry. Reasons can be personal: keep the registry Restricted. Source: `AttendanceRequests.js`, `AttendanceRequests.tsx`.

## Storage and maintenance

- The private registry contains `faculty_profiles`: identity, email, role and account state.
- Apps Script Properties contain salted PBKDF2 password hashes and one-time-code hashes. Passwords and raw codes never enter Sheets, Drive receipts or public GitHub files.
- `sessions` binds each named faculty session to its faculty ID and credential version.
- `audit` and attendance evidence identify the faculty account that made the change.
- Attendance remains in the existing `attendance` and `class_sessions` tables. The Excel file contains a read-only snapshot.
- Named class records include faculty ID/name, module ID/title and duration in their stored JSON. Earlier native Sheet columns remain compatible. Roster refresh ignores named class keys and preserves these records.
- New Drive evidence follows `04 Administration / Class attendance / campus / faculty ID / module ID / date / save.json`. Earlier evidence folders stay unchanged. The private credential document maps the faculty identities.
- Apps Script uses the established `@noble/hashes` implementation. Production work factor: 600,000 PBKDF2-HMAC-SHA256 iterations. Tests also check interoperability with Node's implementation.
- The master registry must remain Restricted in Google Drive. Students use the execute-as-owner portal.
- Source: `FacultyAccounts.js`, `FacultyAttendance.tsx`, `Attendance.js`, `attendanceExport.ts`.

## GitHub trackers

Run `python scripts/sync_project_trackers.py` for a read-only plan. After granting the CLI the `project` scope, run with `--apply` to create/update the six public course trackers. Each tracker links both pod repositories. It imports existing issues and PRs and gives the faculty team write access to the tracker.

Statuses: Todo → In Progress → In Review → Done. Use Blocked when help is needed. The script preserves manual statuses and marks closed issues/merged PRs Done. Run it again to import future items; automatic future imports are not configured by this script. Public trackers contain public repository work only.
