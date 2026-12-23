# Project trackers — 22 December 2026

Each public tracker brings together the issues and pull requests from both pods of one project. Open your own pod's item before you start work. Use the **Pod** and **Status** columns to find it.

| Project | Tracker | Pod A | Pod B | Items |
|---|---|---|---|---:|
| KisanMandi | [Open tracker](https://github.com/orgs/gu-code-dev/projects/1) | [Repository](https://github.com/gu-code-dev/kisanmandi-pod-a) | [Repository](https://github.com/gu-code-dev/kisanmandi-pod-b) | 76 |
| ParkEasy | [Open tracker](https://github.com/orgs/gu-code-dev/projects/2) | [Repository](https://github.com/gu-code-dev/parkeasy-pod-a) | [Repository](https://github.com/gu-code-dev/parkeasy-pod-b) | 76 |
| GreenCycle | [Open tracker](https://github.com/orgs/gu-code-dev/projects/3) | [Repository](https://github.com/gu-code-dev/greencycle-pod-a) | [Repository](https://github.com/gu-code-dev/greencycle-pod-b) | 78 |
| HireFlow | [Open tracker](https://github.com/orgs/gu-code-dev/projects/4) | [Repository](https://github.com/gu-code-dev/hireflow-pod-a) | [Repository](https://github.com/gu-code-dev/hireflow-pod-b) | 79 |
| GU Space | [Open tracker](https://github.com/orgs/gu-code-dev/projects/5) | [Repository](https://github.com/gu-code-dev/gu-space-pod-a) | [Repository](https://github.com/gu-code-dev/gu-space-pod-b) | 76 |
| NewsSnap | [Open tracker](https://github.com/orgs/gu-code-dev/projects/6) | [Repository](https://github.com/gu-code-dev/newssnap-pod-a) | [Repository](https://github.com/gu-code-dev/newssnap-pod-b) | 77 |

**Total:** 462 unique items: 456 issues and six open pull requests. At import, issues show **Todo** and open PRs show **In Review**. A student or faculty member can move an item to **In Progress**, **Blocked**, or **Done** as the work changes. Check an issue's full checklist before you close it. A first README practice PR alone does not prove that the pod completed all of Issue 1; the pod may have finished the other steps already.

## How students find work

- Open your pod repository. Click **Issues → Open**. An open issue means your pod can still work on its unchecked steps.
- Open the issue and read its **Current status for students** note first. Check what the repo already does before you write code. If a check passes, share the result with your pod. If it fails, fix it and open a PR to `dev`.
- Write `Refs #1` in a PR description when it covers part of Issue 1. This links the PR and keeps the issue open. GitHub can close the issue automatically if a PR merged into the default branch says `Fixes #1` or `Closes #1`.
- A merged PR shows one change joined `dev`. Faculty closes the issue only after they confirm the full checklist. Students can find completed issues under **Issues → Closed**.

On 22 December, NewsSnap Pod B PR #39 merged while Issue 1 stayed open. GreenCycle Pod A PR #39 merged and closed Issue 1 because its description said `issue fixed #1`. Faculty reopened GreenCycle Issue 1 and returned its tracker card to **Todo**. Both Issue 1 pages now explain what PR #39 covered and what the pods should check next. Their original checklist boxes still need confirmation.

The `faculty` GitHub team has **Write** access to all six trackers. The team also has **Maintain** access to all 12 repositories. On 22 December, `bipulshahi` and `ashwinpertigu` were accepted team members. Dibya's invitation was still pending; she gains team access after accepting it.

## Faculty maintenance

- Open a tracker and use **Status** and **Pod** to see work across the two pods.
- Open a PR in its pod repository. Check its issue, changed files, CI and test evidence. Approve or request changes. Merge into `dev` only after the required code-owner review and checks pass.
- New GitHub issues and PRs do **not** enter these trackers automatically. In the local portal repository, run `python scripts/sync_project_trackers.py` to preview changes, then `python scripts/sync_project_trackers.py --apply` with the authorized GitHub organization account to import new public items. The script keeps manually changed statuses, except closed issues and merged PRs move to Done.
- Keep private student records in the portal's private Sheet and Drive. The public trackers contain public repository work only.

## Verification

On 22 December 2026, a separate GitHub CLI readback listed every tracker: six public projects, 462 distinct item URLs, 12 expected pod-repository groups, zero mismatched Pod labels, 456 Todo items and six In Review PRs. GitHub's **Manage access** page showed `@faculty` with **Write** on each project. The faculty team's Projects page listed all six projects. The saved table view on each tracker shows the Pod column.
