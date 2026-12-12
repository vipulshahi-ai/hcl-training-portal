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
