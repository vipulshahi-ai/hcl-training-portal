# Quiz 1: Docker Parts 1–4

Quiz 1 has 30 multiple-choice questions. Each question has one correct answer and four choices. Students read commands, Dockerfile snippets and short error scenarios. They do not need to write paragraphs or upload files.

| Coverage | Questions | Topics |
|---|---:|---|
| Part 1 | 5 | Local files, HTTP, request errors, Python server, Docker readiness and Linux mode |
| Part 2 | 7 | Pull, tags, run/start, ps/filter, ports, bind mounts, cleanup and port conflicts |
| Part 3 | 12 | FROM/COPY, context/ignore, rebuilds, separate instances, SDK/runtime, WORKDIR, restore cache, published output, stages, startup, stage inspection and image publishing |
| Part 4 | 6 | localhost, aliases, private API, Nginx paths, browser fetch, 502 diagnosis and response checks |

## Student steps

1. Open Practice & tests. Quiz 1 is the default quiz.
2. Click Start practising.
3. Read each command or code snippet. Choose one answer per question.
4. Click Check my answers. Wait for the saved result.
5. Read each answer explanation. Click Try again to practise.
6. Reach 21/30 (70%) to meet the current practice target. The best current score determines the current pass; a lower retry does not erase it.

The portal keeps earlier attempts and their original question snapshots. Passing Quiz 1 version 1 at its 70% target retains completion credit. It does not count as an attempt or score on the new question set. The journey explains that retained completion when needed. Practice contributes zero faculty course marks.

## Question map

| No. | Topic | Question ID |
|---|---|---|
| 1 | Part 1 - File and HTTP | p14-file-http |
| 2 | Part 1 - Read an HTTP error | p14-favicon |
| 3 | Part 1 - Read a server command | p14-python-bind |
| 4 | Part 1 - Diagnose Docker readiness | p14-daemon |
| 5 | Part 1 - Check container mode | p14-linux |
| 6 | Part 2 - Pull a published image | p14-pull-tag |
| 7 | Part 2 - Create or restart | p14-run-flags |
| 8 | Part 2 - Read ps and filter | p14-ps-filter |
| 9 | Part 2 - Read a published port | p14-port-map |
| 10 | Part 2 - Read a bind mount | p14-bind-readonly |
| 11 | Part 2 - Stop and remove | p14-lifecycle |
| 12 | Part 2 - Fix a host-port conflict | p14-port-conflict |
| 13 | Part 3 - Read FROM and COPY | p14-html-dockerfile |
| 14 | Part 3 - Read build context and ignore rules | p14-context |
| 15 | Part 3 - Fix an old copied page | p14-rebuild |
| 16 | Part 3 - Run one image twice | p14-instances |
| 17 | Part 3 - Choose the build image | p14-sdk-runtime |
| 18 | Part 3 - Follow Dockerfile paths | p14-workdir |
| 19 | Part 3 - Understand restore order | p14-restore-cache |
| 20 | Part 3 - Read dotnet publish | p14-publish-output |
| 21 | Part 3 - Read COPY --from | p14-stages |
| 22 | Part 3 - Read runtime settings | p14-startup |
| 23 | Part 3 - Compare named stages | p14-target-sdk |
| 24 | Part 3 - Share an image | p14-image-publish |
| 25 | Part 4 - Find the right upstream | p14-localhost |
| 26 | Part 4 - Read network flags | p14-private-api |
| 27 | Part 4 - Read Nginx routing | p14-proxy-path |
| 28 | Part 4 - Follow fetch | p14-browser-js |
| 29 | Part 4 - Diagnose a 502 | p14-bad-gateway |
| 30 | Part 4 - Check the whole application | p14-verify-paths |

## Content and maintenance

`content/module18-final.json` is the question, key, explanation and source-reference source. Quiz ID remains `docker-module18-final`; the new question version is 2. The six short milestone checks remain separate. Source-file and image tags in code examples retain their technical meaning; student resource filenames do not change.

The local guide text was checked against the final Parts 1–4 files. The image-sharing question is a requested extension to Part 3; students only interpret it and do not need a registry login or an actual push.

- [Docker container listing and filters](https://docs.docker.com/reference/cli/docker/container/ls/)
- [Dockerfile instruction reference](https://docs.docker.com/reference/dockerfile/)
- [Docker image tagging and publishing](https://docs.docker.com/learn/content/share-your-image-on-docker-hub/)

After editing questions, update their version and the live milestone binding deliberately. Run `python scripts/generate_google_content.py`, the contract checks, and `npm run build:google`. Publish GitHub assets and separately deploy Code.gs/Portal.html to the existing Apps Script web app. Preserve prior grading snapshots. Do not rewrite past scores or carry completion from unrelated quizzes.

## Release checklist

- [x] Review the final guides and protect the old quiz configuration.
- [x] Author and review 30 questions with unique IDs, four choices, answer keys and explanations.
- [x] Add readable code blocks and retain earned completion separately from new quiz results.
- [x] Pass required checks and publish the source/assets.
- [x] Deploy the existing Apps Script app and update only the linked practice definition.
- [ ] Verify a synthetic 21/30 attempt, saved Drive/Sheet evidence, progress and faculty history.
- [x] Update the release ledger and private KT evidence.

Live release: application 0.10.0 / Apps Script 24, 18 December 2026. CI 50233855837 passed. The faculty config shows the new quiz version and target; the native checkpoint row and retained earlier completions were verified. A new live trial attempt remains pending a signed-in synthetic test profile. No genuine student attempts or marks were changed.
