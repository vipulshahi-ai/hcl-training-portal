# PR review decisions — 22 December 2026

These are my recommendations. I have not clicked **Approve**, posted the comments, or merged a PR. All six PRs target `dev` and pass CI. GitHub still needs one faculty code-owner approval before any merge.

## Approve

- [NewsSnap Pod B #39](https://github.com/gu-code-dev/newssnap-pod-b/pull/39)
  - The README now tells students how to check for the .NET 10 SDK.
  - This change completes a small Git practice task. Check [Issue 1](https://github.com/gu-code-dev/newssnap-pod-b/issues/1) before you close it. The pod may have completed its other steps already.

- [GreenCycle Pod A #39](https://github.com/gu-code-dev/greencycle-pod-a/pull/39)
  - The README now gives the right Node version for Angular 22.
  - [Angular's version guide](https://angular.dev/reference/versions) lists Node 22.22.3 as the minimum within Node 22.
  - Check [Issue 1](https://github.com/gu-code-dev/greencycle-pod-a/issues/1) before you close it. The pod may have completed its other steps already.

- [HireFlow Pod A #41](https://github.com/gu-code-dev/hireflow-pod-a/pull/41)
  - The PR adds Angular lint rules and runs `ng lint` in CI.
  - The CI run passes on this PR's current commit.

## Do not approve yet

### [GreenCycle Pod A #40](https://github.com/gu-code-dev/greencycle-pod-a/pull/40)

The SQL health check lost the `$$` escape. The API health check calls `curl`, but the PR does not show that the final image has it. CI does not run this Docker stack.

**Post this comment:**

> Please fix two health checks before I approve:
>
> - Use `$${MSSQL_SA_PASSWORD}` in the SQL health check. Docker Compose must pass the variable to the container.
> - Show that the final API image has `curl`, or use a command that the image has.
> - Run `docker compose config`, `docker compose up -d --build`, and `docker compose ps`. Add the output here.

### [HireFlow Pod A #39](https://github.com/gu-code-dev/hireflow-pod-a/pull/39)

The PR adds one README comment. It says the pod ran the Issue 1 checks, but it gives no results.

**Post this comment:**

> Please show the Issue 1 checks before I approve:
>
> - Run `dotnet build`, `dotnet test`, and `dotnet format --verify-no-changes`. Add the final output.
> - Run `dotnet list src/HireFlow.Domain reference` and `dotnet list src/HireFlow.Domain package`. Add the output.
> - Add each pod member's build result or screenshot. The README comment alone does not show the full work.

### [HireFlow Pod A #40](https://github.com/gu-code-dev/hireflow-pod-a/pull/40)

The Dockerfile looks reasonable. The PR lists Docker checks, but its screenshot section still asks the student to add the results.

**Post this comment:**

> Please add your Docker results before I approve:
>
> - Show a successful `docker build` for the API image.
> - Show `docker compose ps` with SQL Server and RabbitMQ healthy.
> - Show `docker exec hireflow-api-test whoami` with `app` as the result.
> - Show `curl.exe http://localhost:8081/health/live` with `Healthy` as the result.

## Merge step

- Sign in as `bipulshahi` or `ashwinpertigu` for an independent faculty review. Dibya can review after she accepts her GitHub invitation.
- Open **Files changed** and confirm the work. Click **Approve** on the three PRs above if you agree with this review.
- Add the exact comments above to the other three PRs and choose **Request changes**.
- Merge an approved PR into `dev` only after GitHub shows the required review and green checks. Close Issue 1 when you confirm its full checklist. A small README PR alone does not prove that work.
