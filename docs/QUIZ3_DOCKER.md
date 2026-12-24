# Quiz 3 - Docker command results

20 single-answer questions with four options each. Every question shows a command, file or result. Students predict the output, find the fault or choose the next command. Quiz 1 and Quiz 2 stay unchanged.

- Automatic scoring and explanations use the existing server grading.
- Completion target: 14/20 (70%). A lower retry does not remove completion.
- Practice scores add no course marks. No deadline blocks access.

## Coverage

| Questions | Focus |
|---|---|
| 1-6 | Exit code 127, a finished job and its logs, files lost with a container, removing a running container, an image still in use, restart after a rebuild |
| 7-11 | Port changed by an environment variable, 127.0.0.1 versus 0.0.0.0, wrong build context, container missing from a network, Nginx stopping when `api` cannot be resolved |
| 12-20 | YAML nesting, missing local image, project names, `restart` versus `up`, which containers `up` recreates, wrong target port, `exec` on a stopped service, tracing a 404, `down` on one project |

The outputs come from running the commands on Docker Engine 29.10.2 and Compose v5.8.1 with a small stand-in for the Campus Task Tracker. They are shortened for reading, and some IDs, names and ports are changed. The empty-reply text in question 17 follows the hands-on Part 5 guide, because Linux curl reports a connection reset there.

## Source and maintenance

`content/quiz3-docker.json` is the source. Quiz ID: `docker-quiz-3`; version: `1`. `source_refs` are internal and never reach students. `m18-hands-5` refers to the hands-on Part 5 guide (v15), which is not in the student library yet.

Run `python scripts/generate_google_content.py`, then `npm run build:google`. The generator needs the private resource catalogue.

## Publish

1. Merge to `main` and wait for GitHub Pages.
2. In Apps Script, replace `Code.gs` and the **Portal** HTML file with the files in `scripts/google/`. Deploy a new version of the existing web app.
3. Sign in as faculty. Open **Assessment setup** and add a checkpoint: Module 18, title `Quiz 3 - Docker command results`, type QUIZ, sequence 17, maximum 0, threshold 0, practice quiz `Quiz 3 - Docker command results`, completion percentage 70, **Open for submissions** ticked. Copy the instructions and rubric from `content/quiz3-docker.json`.
4. Sign in as a test student and open **Practice & tests**.

Never run course initialization to overwrite an existing registry.
