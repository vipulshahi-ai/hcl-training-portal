# Google Sheets and Drive deployment

These steps connect the built application to Google. The code is provided; the
Apps Script web app, Cloud Run service and faculty OAuth client have not yet been
deployed/configured by this build.

## 1. Create the private writer

Use a faculty/system-owned Google account with access to the supplied attendance
sheet. Create a standalone Apps Script project and copy `scripts/writer/Bridge.js`
and `appsscript.json`. Enable the advanced Google Sheets service and its Cloud API.

In Script Properties, set `BRIDGE_SECRET` to a newly generated private secret with
at least 32 characters. Keep it outside source control and never paste it into a
spreadsheet cell. Set `SOURCE_SPREADSHEET_ID` to the supplied attendance sheet ID.

Run `setup()` as the owner. It creates a private registry spreadsheet and artifact
folder and records their IDs in Script Properties. It does not change or share
the source attendance workbook. Review the generated file ownership/sharing;
students must not have access to registry/account/session tabs.

This early bridge uses owner Drive storage. For an institutional Shared Drive,
configure an authorized artifact folder with the correct ownership/policy rather
than assuming that a service account can own files in personal My Drive.

## 2. Deploy the signed bridge

Deploy the script as a web app executing as its owner. Where institutional policy
permits, the HTTP deployment can accept gateway requests without interactive
Google login; **all actions still require a valid HMAC envelope** and an envelope
within 60 seconds. A public deployment URL must never be treated as authorization.
An unsigned request must return `REQUEST_REJECTED`.

If organizational policy forbids this configuration, do not bypass that policy;
use the reviewed institutional gateway identity configuration instead. Do not
turn the source spreadsheet or artifact folder into publicly accessible data.

Set `GOOGLE_BRIDGE_URL` and the same `GOOGLE_BRIDGE_SECRET` in the gateway's secure
environment/secret manager. The bridge uses a script-wide lock and revision
compare-and-swap. Sheets updates include table changes and receipts in one batch.
Drive uploads happen first and are immutable; a failed later commit leaves the
artifact available for reconciliation instead of claiming success.

## 3. Configure the gateway

Set:

```text
PORTAL_ENV=production
STORAGE_MODE=google
GOOGLE_BRIDGE_URL=<deployed web app URL>
GOOGLE_BRIDGE_SECRET=<private secret>
FACULTY_GOOGLE_CLIENT_ID=<OAuth web client ID>
FACULTY_EMAILS=<comma-separated approved training administrators>
PORTAL_ORIGINS=https://<organization>.github.io
```

Register the actual frontend origin with Google Identity Services. Faculty tokens
are verified with `google-auth`; the local owner-key endpoint and sample login
are disabled in production. This first release treats approved faculty as HCL
course administrators; per-batch mentor/proctor roles are a subsequent package.

Run `sync-roster` against the production bridge, verify the live GU/GCET row count
and IDs, and then `publish-resources` from the original workspace where the files
exist. These commands upload actual source files and create authoritative Google
records. They do not assign passwords or activate student accounts.

The first bridge supports files up to 4 MiB; practical uploads are capped at 2 MiB.
Larger files/video require the planned resumable Drive upload adapter. Do not
increase limits without exercising Apps Script payload/runtime quotas.

## 4. Deploy source and frontend

The gateway can run in Cloud Run using the provided Dockerfile. Keep secrets in
the service configuration and serve it over HTTPS. The static frontend contains
no real roster or authentication data.

Set GitHub repository variables `VITE_API_BASE_URL` to the HTTPS gateway and
`GITHUB_PAGES_BASE` to `/hcl-training-portal/`. The workflow builds the frontend
and deploys `dist` to GitHub Pages. Configure Pages to use GitHub Actions. With no
gateway configured, do not advertise the static site as a working student login.

## 5. Launch gate

Test faculty login, import, one verified activation, student isolation, the real
attendance dashboard, protected guide download, practical upload/review and
Google records after gateway restart. Confirm no raw password, bearer token or
activation code appears in Commands/Audit/exports. Test backup and restore before
issuing real student activation codes.

Google bridge HMAC tests run locally, but a live Google deployment and institutional
permissions must be verified separately. A generated script is not evidence of a
successful Google deployment.
