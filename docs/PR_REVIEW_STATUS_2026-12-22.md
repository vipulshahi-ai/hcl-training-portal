# PR review — 22 December 2026

Six PRs are open. All target `dev`, have no reported merge conflict, and have a successful CI run on the current head commit. **None has an approving faculty/code-owner review. None is ready to merge under the repository rules.** The review below checks the PR text and changed files; it does not replace running the application or Docker stack.

| PR | Assessment | Next step |
|---|---|---|
| [NewsSnap B #39](https://github.com/gu-code-dev/newssnap-pod-b/pull/39) | Eight README lines explain how to check for .NET 10 SDK. The change matches the first Git practice exercise. | Faculty may approve this documentation change after reading it. Keep Issue 1 open until its full scaffold checklist is complete. |
| [GreenCycle A #39](https://github.com/gu-code-dev/greencycle-pod-a/pull/39) | One README line gives a specific Node 22 version. This is a small setup note. | Confirm it matches the project's Angular setup. Faculty may approve the note; the PR alone does not finish Issue 1. |
| [GreenCycle A #40](https://github.com/gu-code-dev/greencycle-pod-a/pull/40) | Docker and Compose changes include a likely SQL health-check error: `$MSSQL_SA_PASSWORD` replaced `$${MSSQL_SA_PASSWORD}`, so Compose can substitute a host value. The new API health check calls `curl` without proof it exists in the final .NET runtime image. CI does not exercise these containers. | Request a corrected SQL variable escape and a working runtime health check. Ask for `docker compose config`, build, startup and health output. Do not approve yet. |
| [HireFlow A #39](https://github.com/gu-code-dev/hireflow-pod-a/pull/39) | Adds only a README comment claiming build, test, format and Domain checks. The PR provides no output for those claims. | Ask for the actual command results and complete Issue 1 checklist before approval. |
| [HireFlow A #40](https://github.com/gu-code-dev/hireflow-pod-a/pull/40) | Multi-stage API Dockerfile and `.dockerignore` look reasonable. The PR describes local Docker checks, but its screenshot section still asks the author to attach output. | Confirm the image build, running API, Compose health and non-root user from actual output before approval. |
| [HireFlow A #41](https://github.com/gu-code-dev/hireflow-pod-a/pull/41) | Adds Angular ESLint and runs `ng lint` in frontend CI. CI passes. Most additions are dependency-lock changes. | Faculty should inspect the lint config, lockfile/package consistency and the Issue 3 expectations, then approve if satisfied. |

`bipulshahi` can review and merge after requirements pass. `ashwinpertigu` has joined the faculty team and has repository Maintain access. Dibya's invitation remains pending. A PR author cannot approve their own work. Do not bypass the required code-owner approval.

The issue and PR discussion remains in each linked GitHub repository. The trackers record their current status. No PR was approved or merged during this evaluation.
