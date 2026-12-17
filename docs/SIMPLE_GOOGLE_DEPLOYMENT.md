# Simple Google release

The code and compiled browser assets are in this GitHub repository. GitHub Pages
serves `docs/`, including `/students/` and `/faculty/` workspace pages that embed the Apps Script web app. The app loads its
React/CSS/PDF worker assets over HTTPS from GitHub Pages and uses
`google.script.run` for its private backend. No Cloud Run account is required.

1. Run `npm ci`, then `npm run build:google` after frontend changes.
2. Paste the generated `scripts/google/Code.gs` into the project's `Code.gs`.
   Add an HTML file named **Portal**, using `scripts/google/Portal.html`.
   The backend bundle combines reviewed backend code and course metadata only.
3. Run **portalApi** without arguments in the Apps Script editor. A server-side
   Google owner check allows it to call the private initializer. The owner must approve
   the requested Google Sheets/Drive and account-email permissions. This validates and refreshes
   the roster and seeds the resource catalogue in the existing private registry.
   It generates a faculty key in private Script Properties; it is never logged.
4. Deploy a **Web app**, executing as the owner. Student access requires **Anyone**
   (subject to university admin policy). This makes the application reachable;
   the master spreadsheet and Drive folder sharing stays private. HCL ID-only
   mode has the impersonation limitation documented in STORAGE_STRUCTURE.md.
5. Put the returned `/exec?authuser=0` URL in `docs/portal-config.json` under `web_app_url`,
   commit and publish `docs/` with GitHub Pages. Verify a student login, a practice
   submission and an attachment against the actual Sheet rows and Drive files
   before telling students that the portal is ready.

The `authuser=0` parameter avoids Google's incorrect account selection when
several Google accounts are open. Students still use only their HCL ID;
the public web app also works with no Google account signed in.

The original source workbook and the private registry have different IDs.
Never share the registry with students, paste a faculty key into source code or
commit `.private/`. All internal Apps Script helpers end in `_`; only `doGet`
and `portalApi` are callable externally. Each protected route validates a
short-lived session and derives student ownership on the server.

The checked-in Google resource catalogue refers only to selected final files.
`scripts/prepare_course_resources.py` and `scripts/generate_google_content.py`
help stage updates; raw guides are kept in Drive and outside Git.

Tests: `python -m pytest tests -q`, `node tests/test_bridge.mjs`,
`node tests/test_google_portal.mjs`, `node tests/test_embed.mjs`, and `npm run build:google`.

The Google HTML output permits framing. Before mounting sign-in controls, the
frontend validates the exact GitHub/Google ancestor origins. The GitHub wrapper
also refuses to run inside another frame. Keep `src/parentGuard.ts` and
`docs/workspace.js` in sync if changing the GitHub account/domain. Test both
workspace URLs after updating the existing Apps Script deployment to a new version.
Node contract tests use Google-service fakes. They do not prove live Google
authorization or persistence; those require the deployment verification above.

## Project pods and GitHub access

Students pick a capstone project and pod in **Project workspace**. The portal
then invites them to the pod repository on GitHub.

How it works:

- A student picks one of 6 projects and Pod A or Pod B.
- The student enters a GitHub username.
- Apps Script checks the username with GitHub and checks the pod size.
- Apps Script saves the seat in the `project_members` tab first.
- Then it invites the student to `gu-code-dev/<project>-pod-<a|b>` with write access.
- The student accepts the invite on GitHub and clicks **Check access**.
- A student can leave the pod and join another before the lock time. Leaving
  removes repository access and cancels a pending invite.
- Faculty see all 12 pods in the **Project pods** tab. Faculty can move a
  student to another pod (also after the lock) or remove a student. Both
  remove the old GitHub access.

Script Properties:

| Property | Needed | Value |
|---|---|---|
| `GITHUB_TOKEN` | Yes, for invites | Fine-grained token. Owner `gu-code-dev`. Only the 12 pod repos. Repository permission **Administration: Read and write**. Expiry at course end. |
| `GITHUB_ORG` | No | Default `gu-code-dev`. |
| `POD_CAPACITY` | No | Default `5`. |
| `PROJECT_SIGNUP` | No | Set `closed` to stop new sign-ups. Delete it to open again. |
| `PROJECT_LOCK_AT` | No | Last time students can join, leave or switch pods. Default `2026-12-22T23:59:00+05:30` (22 Dec 2026, 11:59 PM IST). After it, only faculty can move students. |

Without `GITHUB_TOKEN`, seats still save. Invites wait. After you add the token,
use **Send waiting invites and check access** in the Project pods tab.

Deploy steps:

1. Merge the change to `main`. Wait for the Pages workflow to finish.
2. In Apps Script, replace `Code.gs` with `scripts/google/Code.gs`.
3. Replace the **Portal** HTML file with `scripts/google/Portal.html`.
4. Open **Project Settings**. Tick **Show appsscript.json**. Replace it with
   `scripts/google/appsscript.json`. This adds the permission to call GitHub.
5. Add `GITHUB_TOKEN` under **Script Properties**.
6. Run **portalApi** once from the editor. Approve the new permission.
   This also creates the `project_members` tab.
7. **Deploy > Manage deployments > Edit > New version > Deploy.** Keep the same URL.
8. Sign in with a test HCL ID. Join a pod with your own GitHub username. Check
   the invite on GitHub. Then remove yourself in **Project pods**.

GitHub allows 50 invites per repository per day. One pod needs at most 5.

## Student passwords

Students add a password to their HCL ID sign-in.

- **First sign-in:** the student enters the HCL ID and leaves the password empty.
  A pop-up asks for a new password and a tick: "this account belongs to me".
  Nothing else works until the password is saved.
- **After that:** sign-in needs the HCL ID and the password.
- **Forgot password:** faculty opens **Student roster** and clicks **Allow reset**
  for that student. The student signs in with the HCL ID only and sets a new
  password. **Cancel reset** undoes it.
- **Rules:** 8 to 128 characters, at least one letter and one number, and not
  the HCL ID. After 5 wrong passwords, the ID waits 15 minutes.

How passwords are stored:

- Only a salted, stretched SHA-256 hash is saved in the `accounts` tab
  (inside `record_json`). The password itself is never saved, logged or
  written to save receipts.
- Nobody, including faculty, can read a password back. A reset is the only way
  to change a forgotten one.

No new Script Property or permission is needed.
