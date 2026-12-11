# First release acceptance record

Verified on 11 December 2026, Asia/Kolkata.

## Working first slice

- Read the authorized native attendance sheet's metadata and bounded GU/GCET
  ranges: 52 unique HCL IDs, zero missing names/IDs, 156 records across 7–9 December.
- Imported profiles into the private development instance. GU has 30 students;
  GCET has 22. All 52 accounts remain pending activation; no real student's
  password or activation was set during testing.
- Built HCL ID activation/login/recovery, scoped student dashboards, attendance
  history/export, six learning resources, the PDF.js reader, exercise downloads,
  practical submission/attachment/review and ungraded practice.
- Browser QA covered desktop overview/library, a 390px mobile layout/menu,
  the sample practice result/explanations, and PDF rendering/page/text controls.

## Automated evidence

- `python -m pytest tests -q`: 17 passed. One upstream Starlette/AnyIO
  deprecation warning does not affect these checks.
- `node tests/test_bridge.mjs`: valid signed envelope accepted; changed,
  expired and forged envelopes rejected.
- `npm run build`: TypeScript and production build pass.
- `npm audit`: zero known vulnerabilities after pinning PDF.js to 5.5.207,
  outside the advisory's affected version range.
- A scan of public source/build files found no imported student HCL IDs or
  local owner key. Private files are ignored by Git.
- Live preview HTTP checks: private state/roster/key paths return 403;
  unauthenticated faculty-roster access returns 401.

## Scope and remaining gates

The live attendance workbook was read, not edited. Development data is a private
snapshot; Google write-through is implemented but not configured/deployed. The
Apps Script signature and source checks do not prove a live Google deployment.

GitHub Pages and CI workflows are prepared, but no remote repository or hosted
release has been published. Production requires a configured authenticated gateway,
private Google bridge, approved faculty identity, and a tested storage/restore path.

Formal scheduled tests, SEB enforcement, local C# execution, classroom proctoring,
group allocation and project tracking are not released. Those UI states do not
claim completed workflows. Practice does not contribute official marks.

The existing source sheet supplies names, HCL IDs, campus tabs and attendance.
Official numeric HCL batch IDs and student emails were not inferred. Campus-based
cohort labels in the preview describe the portal grouping only.
