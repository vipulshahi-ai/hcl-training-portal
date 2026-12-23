# Pull requests checked on 21 December 2026

Six PRs were open in the twelve course pod repositories at the audit time. All target `dev`. All pass the required backend and frontend checks. All still require a code-owner approval. None has been merged as part of this audit.

| PR | Work | Review guidance |
|---|---|---|
| [NewsSnap B #39](https://github.com/gu-code-dev/newssnap-pod-b/pull/39) | README steps to check the Windows .NET SDK | Ready for a faculty documentation review. This is a first-PR exercise; it does not complete every Issue 1 requirement. |
| [GreenCycle A #39](https://github.com/gu-code-dev/greencycle-pod-a/pull/39) | README Node version | Confirm the stated version matches the Angular setup before approving. |
| [GreenCycle A #40](https://github.com/gu-code-dev/greencycle-pod-a/pull/40) | Dockerfile, ignore rules and Compose changes | Ask for a working Compose health check. SQL uses `$MSSQL_SA_PASSWORD` rather than the previous escaped `$${MSSQL_SA_PASSWORD}`. Compose can substitute the host value before the command reaches the container. Confirm intended variable handling. The API health check now calls curl; confirm the final runtime image actually supplies it. Backend/frontend CI does not prove these container checks work. |
| [HireFlow A #39](https://github.com/gu-code-dev/hireflow-pod-a/pull/39) | README verification note | Ask for build, test, formatting and Domain-isolation evidence. A README assertion alone does not demonstrate all Issue 1 expectations. |
| [HireFlow A #40](https://github.com/gu-code-dev/hireflow-pod-a/pull/40) | API Dockerfile and ignore rules | Multi-stage build looks reasonable. Request a Docker build/run and Compose health result before approving the full Docker task. |
| [HireFlow A #41](https://github.com/gu-code-dev/hireflow-pod-a/pull/41) | Angular ESLint configuration, dependencies and CI lint command | CI passes. Review the lint rules and dependency changes before approving. |

## Who can review and merge

- The audit found **bipulshahi** as the current organization administrator and sole member of the `faculty` team.
- The `faculty` team has Maintain access to all twelve pod repositories.
- Sign in as **bipulshahi** to give the independent faculty review and merge after requirements pass.
- A PR author cannot approve their own PR. For example, `vipulshahi-ai` cannot approve their own NewsSnap #39.
- Dibya and Ashwin's organization/team invitations were sent and verified as pending. They can review as faculty code owners after they accept their invitations. Their actual GitHub usernames will resolve when they accept; do not guess them from email addresses.
- Keep the required code-owner review. Do not use an administrator bypass just because GitHub offers it.

## Review steps

1. Open the PR. Read its linked issue.
2. Open Files changed. Check each edit against the issue requirements.
3. Check the automated results and any requested run evidence.
4. Choose Approve if the work meets expectations. Otherwise choose Request changes and explain the next step.
5. Merge into `dev` after the required approval and checks pass.
6. Confirm the complete issue checklist before closing the issue.

This report records the audit time. GitHub can show newer commits, checks and reviews later.
