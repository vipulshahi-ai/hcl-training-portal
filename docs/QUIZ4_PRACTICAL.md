# Quiz 4 - practical checks

Two activities, both saved as practice with no course marks.

| Activity | Quiz ID | Checkpoint | Finish |
|---|---|---|---|
| Quiz 4 - Build and run it yourself | `docker-quiz-4` | `m18-q4-run-lab`, sequence 18 | 7 of 10 tasks |
| Quiz 4 reflection - Break it, see it, fix it | `docker-quiz-4-reflection` | `m18-q4-run-reflection`, sequence 19 | 7 of 8 answers |

## How an answer is made

1. Each student gets a code such as `Q4-1A2B3C`, made from their student record. They must put it in their pages and C# task data.
2. After a task, they run one Docker command. It downloads [`labs/q4.sh`](labs/q4.sh) and reads their containers, images, networks and pages through the Docker socket. It does not change or remove their work. For check 5 it starts one temporary container and removes it.
3. If the work is right, it prints 8 characters made from the code, the check number and the hash of a file inside the pinned `docker:28.5.2-cli` image. If not, it names the first thing to fix.
4. The server calculates the same answer. A wrong answer never reveals the right one. Blank tasks are allowed, and a task passed in an earlier save stays passed.

Limits: this is practice, not a secure exam. A chat assistant cannot give the answer without a running Docker setup, and another student's answer does not match. A student could still ask a friend to do the tasks with their code, or alter the public script. Ask for one live task when marks matter.

## Private key

Script property `LAB_KEYS` holds the comma-separated SHA-256 hashes of `/usr/local/bin/docker` in the amd64 and arm64 images. It is not in Git. Print one with:

```
docker run --rm docker:28.5.2-cli sha256sum /usr/local/bin/docker
```

Without the property, the quizzes show "not ready yet". If the image tag changes, change it in `docs/labs/q4.sh` and `src/LabQuiz.tsx`, and update the property.

## App files

[`labs/q4-files.zip`](labs/q4-files.zip) holds the unedited `api` and `simple-web` folders from Hands-on Parts 3 and 4. Tasks 5 to 10 start from them. The `starter` field in `content/quiz4-docker.json` sets the command, link and note.

## Typed answers

A sign-in ends after 30 minutes and the practicals take longer. `src/quizDraft.ts` keeps typed answers in memory and in browser storage, per quiz version and student code, until they pass. After signing in again the student returns to the same quiz. Every task has its own Save button; it saves all typed answers.

## Source

Tasks: `content/quiz4-docker.json` and `content/quiz4-reflection.json`. Server checks: `scripts/google/Portal.js`. Page: `src/LabQuiz.tsx`. After an edit, run the content generator and `npm run build:google`.
