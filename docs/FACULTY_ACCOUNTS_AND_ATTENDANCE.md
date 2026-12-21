# Faculty accounts and attendance

## Sign in and set a password

1. Open [Faculty workspace](https://vipulshahi-ai.github.io/hcl-training-portal/faculty/).
2. The owner uses **Owner setup** and the existing private key during migration.
3. Open **Faculty accounts**. Create the three named profiles once.
4. Share each activation code privately with that faculty member.
5. Sign out. Choose **Set or reset password**.
6. Enter your email, your code, and your new password twice. Submit the form yourself.
7. Use 12–128 characters. Include a letter and a number.
8. The owner saves the recovery code privately before continuing.
9. Later, sign in with your own email and password.

The owner's first activation turns off the old shared faculty key and its sessions. Other faculty members use their own activation codes. Codes expire after 72 hours and work once. The owner can issue a new code under Faculty accounts. An active password keeps working until someone uses the reset code. A successful reset invalidates older sessions for that account. The owner's recovery code can reset the owner's password and rotates after use.

Faculty can manage course records. Only the owner can create or reset faculty accounts. Student sign-in stays unchanged.

## Mark attendance

1. Open **Attendance**. Choose GU or GCET.
2. Select the date and duration: **1 hour**, **2 hours**, or **3 hours**.
3. Load the class.
4. Click **Present** or **Absent** beside each name.
5. Click the selected button again to clear a mistaken selection.
6. Click **Save class attendance**. Wait for the saved message.

Existing excluded and drop records remain intact unless faculty deliberately changes them. The portal checks the saved revision before overwriting a class edited by another faculty member.

## Download attendance in Excel

1. Save any attendance edits first.
2. Select GU or GCET.
3. Click **Download attendance Excel**.
4. Open the downloaded .xlsx file.

Column A contains the name. Column B contains the HCL ID. Later columns contain dates in order. Each cell shows the saved status. Empty cells stay empty. Holiday, No class and Drop labels stay visible. The export excludes verification profiles and keeps the selected campus only. The header and first two columns stay visible while scrolling. The download does not change attendance.

## Storage and maintenance

- The private registry contains `faculty_profiles`: identity, email, role and account state.
- Apps Script Properties contain salted PBKDF2 password hashes and one-time-code hashes. Passwords and raw codes never enter Sheets, Drive receipts or public GitHub files.
- `sessions` binds each named faculty session to its faculty ID and credential version.
- `audit` and attendance evidence identify the faculty account that made the change.
- Attendance remains in the existing `attendance` and `class_sessions` tables. The Excel file contains a read-only snapshot.
- Apps Script uses the established `@noble/hashes` implementation. Production work factor: 600,000 PBKDF2-HMAC-SHA256 iterations. Tests also check interoperability with Node's implementation.
- The master registry must remain Restricted in Google Drive. Students use the execute-as-owner portal.
- Source: `FacultyAccounts.js`, `FacultyAttendance.tsx`, `Attendance.js`, `attendanceExport.ts`.

## GitHub trackers

Run `python scripts/sync_project_trackers.py` for a read-only plan. After granting the CLI the `project` scope, run with `--apply` to create/update the six public course trackers. Each tracker links both pod repositories. It imports existing issues and PRs and gives the faculty team write access to the tracker.

Statuses: Todo → In Progress → In Review → Done. Use Blocked when help is needed. The script preserves manual statuses and marks closed issues/merged PRs Done. Run it again to import future items; automatic future imports are not configured by this script. Public trackers contain public repository work only.
