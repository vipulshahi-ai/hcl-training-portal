# Getting started with your project

Students open **Project workspace** after signing in. The guide appears above the project choices or joined pod, with a single **Download PDF** button.

The 41-page PDF covers pod access, setup checks, cloning the correct repository, issue expectations, branches, a real README change, staging, committing, pushing, opening a PR and registering its link in the portal. NewsSnap Pod B is the example; students must follow their own project's issue and repository. Review and merge have a short closing flow, with detailed review lessons left for later.

Public file: [Getting started with your project](https://vipulshahi-ai.github.io/hcl-training-portal/guides/Getting_started_with_your_project.pdf).

- Source: `../output/pdf/NewsSnap_Student_Guide/NewsSnap_Student_Guide.pdf` relative to the portal checkout.
- Published copy: `docs/guides/Getting_started_with_your_project.pdf`.
- Size: 2,977,310 bytes.
- SHA-256: `24727efdaea692444f202f0102587e8565403307f370510952b3c25cfbef71b9`.
- UI: `src/Projects.tsx`, styles in `src/projects.css`.
- Download PDF fetches the public file and saves a Blob, so the browser can download it from the Google-hosted portal iframe. The guide card no longer opens a PDF viewer.

To update the guide, rebuild the canonical guide, replace the published copy, run `npm run build:google`, deploy GitHub Pages, and update the existing Apps Script deployment if the UI changes. Keep the stable public filename. Never place private credential or roster files in `docs`.
