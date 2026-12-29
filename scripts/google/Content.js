var PORTAL_CONTENT_ = {
  "modules": [
    {
      "id": "m18",
      "number": "18",
      "title": "DevOps & deployment",
      "tag": "Docker \u00b7 CI/CD \u00b7 Kubernetes",
      "description": "Build, check and release the campus task board.",
      "color": "teal"
    },
    {
      "id": "m21",
      "number": "21",
      "title": "AI-augmented development",
      "tag": "C# \u00b7 Prompting \u00b7 Verification",
      "description": "Work with AI while keeping your code and decisions explainable.",
      "color": "violet"
    }
  ],
  "practicals": [
    {
      "id": "docker-reflection",
      "module_id": "m18",
      "title": "Run and explain the task board",
      "description": "Submit your lab notes and a screenshot or repository link. Explain the services and one issue you resolved."
    },
    {
      "id": "ai-taskboard",
      "module_id": "m21",
      "title": "Repair the C# TaskBoard",
      "description": "Submit the corrected source or repository link and explain how you verified blank titles, selected IDs and pending tasks."
    }
  ],
  "practice": [
    {
      "id": "docker-1",
      "topic": "Docker",
      "prompt": "What does a Compose file describe?",
      "options": [
        "The services and configuration of an application",
        "Only the source code of one class",
        "Only the Git commit history"
      ],
      "answer": 0,
      "explanation": "Compose describes services, images/builds, ports, networks and related configuration."
    },
    {
      "id": "docker-2",
      "topic": "Docker",
      "prompt": "A container has its HTML copied into the image. Its mount list is []. What does [] mean?",
      "options": [
        "The image cannot contain files",
        "There are no mounts attached to that container",
        "Docker is not installed"
      ],
      "answer": 1,
      "explanation": "[] is an empty list of mounts. Files copied into the image do not need a mounted host folder."
    },
    {
      "id": "csharp-1",
      "topic": "C# logic",
      "prompt": "Complete(id) always updates tasks[0]. Which case best reveals the bug?",
      "options": [
        "Complete only the first task",
        "Create no tasks",
        "Create two tasks and complete the second ID"
      ],
      "answer": 2,
      "explanation": "Completing a different ID tests whether the selected task is updated rather than the first task."
    },
    {
      "id": "csharp-2",
      "topic": "C# logic",
      "prompt": "Which condition selects pending tasks?",
      "options": [
        "task.IsDone",
        "!task.IsDone",
        "task.Id == 1"
      ],
      "answer": 1,
      "explanation": "Pending tasks are the ones for which IsDone is false."
    },
    {
      "id": "cicd-1",
      "topic": "CI/CD",
      "prompt": "A program compiles. What does a behavior test add?",
      "options": [
        "It proves all future inputs will work",
        "It replaces the need for requirements",
        "It checks a specified outcome for a chosen scenario"
      ],
      "answer": 2,
      "explanation": "Compilation checks language rules. A behavior test checks an expected outcome for specific inputs."
    }
  ],
  "resources": [
    {
      "id": "m18-docker-guide",
      "module_id": "m18",
      "session_order": 10,
      "title": "Docker and Docker Compose",
      "kind": "Guide",
      "category": "PDF Guides",
      "version": "35",
      "release_label": "Final",
      "download_name": "Module_18_Docker_and_Compose_Guide.pdf",
      "format": "PDF",
      "description": "Final classroom material. 94 pages.",
      "byte_length": 3438555,
      "published": true,
      "file_id": "1D3o9D5sLiYS9KpfM0ciEXU60XK51ttsn",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-cicd-guide",
      "module_id": "m18",
      "session_order": 20,
      "title": "CI/CD and Kubernetes Basics",
      "kind": "Guide",
      "category": "PDF Guides",
      "version": "25",
      "release_label": "Final",
      "download_name": "Module_18_CICD_and_Kubernetes_Guide.pdf",
      "format": "PDF",
      "description": "Final classroom material. 48 pages.",
      "byte_length": 925605,
      "published": true,
      "file_id": "1zjO00vELHU_b6mXv0V6w1APRlmbBdLfb",
      "lesson_id": "m18-cicd"
    },
    {
      "id": "m18-classroom-1a",
      "module_id": "m18",
      "session_order": 30,
      "title": "Classroom Part 1A \u2014 Docker and Web Foundations",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "2",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1A.pptx",
      "format": "PPTX",
      "description": "Final classroom material. 37 slides.",
      "byte_length": 752007,
      "published": true,
      "file_id": "1Y6zpcb5aQSi0l5Jr6LXjZvCHh3Bu3888",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1a-pdf",
      "module_id": "m18",
      "session_order": 31,
      "title": "Classroom Part 1A \u2014 Slide PDF",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "2",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1A.pdf",
      "format": "PDF",
      "description": "Final classroom material. 37 pages.",
      "byte_length": 614404,
      "published": true,
      "file_id": "1dZ-9wkvlRVIHx5QRB6V_4WFyx-gMOauk",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1b",
      "module_id": "m18",
      "session_order": 40,
      "title": "Classroom Part 1B \u2014 Our First Docker Container",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "5",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1B.pptx",
      "format": "PPTX",
      "description": "Final classroom material. 37 slides.",
      "byte_length": 1918269,
      "published": true,
      "file_id": "1EgSLD7CNnzeO_IqCNoFZakiE8QEuDTZN",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-classroom-1b-pdf",
      "module_id": "m18",
      "session_order": 41,
      "title": "Classroom Part 1B \u2014 Slide PDF",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "5",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1B.pdf",
      "format": "PDF",
      "description": "Final classroom material. 37 pages.",
      "byte_length": 1722724,
      "published": true,
      "file_id": "1Qqh3ZH1_0F3Zos6ha-QzzXAYG4Ioavng",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-1",
      "module_id": "m18",
      "session_order": 50,
      "title": "Hands-on Part 1 \u2014 Web Foundations and Docker Setup",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "1",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_1_Web_Foundations_and_Docker_Setup.pdf",
      "format": "PDF",
      "description": "Final classroom material. 59 pages.",
      "byte_length": 9938831,
      "published": true,
      "file_id": "1QPz99qUI_ehzroByH0YBblXAEngzLBzg",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-hands-2",
      "module_id": "m18",
      "session_order": 60,
      "title": "Hands-on Part 2 \u2014 First Docker Container",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "7",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_2_First_Docker_Container.pdf",
      "format": "PDF",
      "description": "Final classroom material. 18 pages.",
      "byte_length": 3189508,
      "published": true,
      "file_id": "1XExiQLyMOpBlkTiqe1Kq2Km7h5kk-3oY",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-3",
      "module_id": "m18",
      "session_order": 70,
      "title": "Hands-on Part 3 \u2014 Custom Images and API",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "19",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_3_Custom_Images_and_API.pdf",
      "format": "PDF",
      "description": "Final classroom material. 80 pages.",
      "byte_length": 12337956,
      "published": true,
      "file_id": "12p4XMbxhk7j6WvoPSOFk5-OgqEXxgCTj",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-hands-4",
      "module_id": "m18",
      "session_order": 80,
      "title": "Hands-on Part 4 \u2014 Campus Task Tracker",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "7",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_4_Campus_Task_Tracker.pdf",
      "format": "PDF",
      "description": "Final classroom material. 55 pages.",
      "byte_length": 5560830,
      "published": true,
      "file_id": "1_r6t93Ij7Ev1b8WfQJnrTDFFrciK35qX",
      "lesson_id": "m18-images-api"
    }
  ],
  "module18_milestones": [
    {
      "id": "m18-part1",
      "module_id": "m18",
      "sequence": 1,
      "title": "Part 1 - Web foundations and Docker setup",
      "kind": "ASSIGNMENT",
      "maximum": 1,
      "pass_score": 0.6,
      "published": true,
      "due_date": "",
      "instructions": "Use Hands-on Part 1 and Classroom Part 1A. Create your own index.html. Compare direct file access with an HTTP server, inspect one browser request, explain the host port, and verify Docker Client, Server and Linux-container readiness. Submit your own HTML/source or a GitHub commit, commands/observations and an HTTP result. Work locally; do not stop unrelated services or change campus/network settings. Explain any blocked setup step honestly and ask faculty for support.",
      "rubric": "Web/HTTP comparison with own evidence 0.4; Docker readiness and interpretation 0.4; reproducible notes 0.2. Faculty awards marks; automatic checks verify submission completeness only.",
      "resource_ids": [
        "m18-hands-1",
        "m18-classroom-1a",
        "m18-classroom-1a-pdf",
        "m18-docker-guide"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "web-http",
            "label": "My evidence compares file access and HTTP and identifies the host port."
          },
          {
            "id": "docker-ready",
            "label": "I included Docker readiness output or clearly documented a setup blocker."
          },
          {
            "id": "own-work",
            "label": "The submitted source, output and explanation are my own work."
          }
        ]
      }
    },
    {
      "id": "m18-part2",
      "module_id": "m18",
      "sequence": 2,
      "title": "Part 2 - First Docker container",
      "kind": "ASSIGNMENT",
      "maximum": 1,
      "pass_score": 0.6,
      "published": true,
      "due_date": "",
      "instructions": "Use Hands-on Part 2 and Classroom Part 1B. Pull nginx:alpine, serve your own Part 1 HTML through a read-only bind mount, publish the guide's loopback host port to container port 80, and inspect the HTTP response, logs, ports and mounts. Demonstrate stop/start and container removal; explain which image and host files remain. Include your exact commands and output, a screenshot/output file or repository commit, and one diagnosed issue. Remove only your named lab container.",
      "rubric": "Correct local container/HTTP/mount evidence 0.5; lifecycle and persistence explanation 0.3; reproducible commands 0.2. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-hands-2",
        "m18-classroom-1b",
        "m18-classroom-1b-pdf"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "http-mount",
            "label": "I included HTTP, port mapping and bind-mount evidence from my own container."
          },
          {
            "id": "lifecycle",
            "label": "I recorded lifecycle commands and explained what remains after removing the lab container."
          },
          {
            "id": "own-work",
            "label": "My commands and observations identify my own local lab."
          }
        ]
      }
    },
    {
      "id": "m18-part3",
      "module_id": "m18",
      "sequence": 3,
      "title": "Part 3 - Custom images and C# API",
      "kind": "ASSIGNMENT",
      "maximum": 2,
      "pass_score": 1.2,
      "published": true,
      "due_date": "",
      "instructions": "Follow the final Hands-on Part 3. Run two independent containers from one image; build your own HTML image; change the source and demonstrate why a COPY-based image needs rebuilding and its container recreating. Build and run the C#/ASP.NET Core API using the guide's compatible SDK/runtime stages. Test /health and /api/tasks and compare the SDK and runtime image roles/sizes without treating the guide's exact size as a required result. Submit Dockerfiles/source or a commit, exact build/run commands, real responses and a diagnosed failure. No withdrawn ZIP pack is required.",
      "rubric": "Custom HTML image and rebuild explanation 0.5; working API/multi-stage build 0.8; endpoint evidence and diagnosis 0.5; reproducibility 0.2. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-hands-3",
        "m18-docker-guide"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "images",
            "label": "I included my Dockerfile/source and custom-image rebuild observations."
          },
          {
            "id": "api-tests",
            "label": "I included my API /health and /api/tasks responses or explained a failing check."
          },
          {
            "id": "runtime",
            "label": "I explained the SDK/build and runtime stages and compared my image results."
          },
          {
            "id": "own-work",
            "label": "My evidence identifies my own build and run."
          }
        ]
      }
    },
    {
      "id": "m18-docker",
      "module_id": "m18",
      "sequence": 4,
      "title": "Part 4 - Connected Campus Task Tracker",
      "kind": "ASSIGNMENT",
      "maximum": 3,
      "pass_score": 1.8,
      "published": true,
      "due_date": "",
      "instructions": "Use final Hands-on Part 4. Manually create a user-defined Docker network and start the C# API with alias api and no published API host port. Serve HTML/JavaScript with Nginx, proxy /api/ and /health to api:8080, and publish only the web service on the guide's loopback host port. Show the webpage, /api/tasks and /health, network membership and port output. Explain Chrome -> Nginx -> API -> JSON -> DOM, why localhost is wrong for the upstream, and what would fail if the API stops. Diagnose one issue using your own evidence. Submit source/configuration or commit plus commands/output. Docker Compose, Angular and Part 5 are not required; do not disrupt another student's containers.",
      "rubric": "Connected application and three response checks 1.2; shared network/proxy/port reasoning 0.8; diagnosis and evidence 0.7; reproducibility 0.3. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-hands-4",
        "m18-hands-3",
        "m18-docker-guide"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "three-checks",
            "label": "I included webpage, /api/tasks and /health results or clearly documented the failing check."
          },
          {
            "id": "network",
            "label": "I included network membership and web/API port evidence."
          },
          {
            "id": "request-path",
            "label": "I explained the browser, proxy, API alias and request path using my own configuration."
          },
          {
            "id": "own-work",
            "label": "I included my own configuration/commit and a diagnosed issue."
          }
        ]
      }
    },
    {
      "id": "m18-reflection",
      "module_id": "m18",
      "sequence": 5,
      "title": "Docker journey reflection - Parts 1 to 4",
      "kind": "REFLECTION",
      "maximum": 3,
      "pass_score": 2,
      "published": true,
      "due_date": "",
      "instructions": "Reflect on your own Parts 1-4. Compare your first HTML/HTTP experiment with the connected tracker. Explain image versus container, host versus container port, bind mount versus COPY, and browser JavaScript versus server-side proxying using your own examples. Describe one real error, your diagnostic commands, the fix or unresolved blocker, feedback you acted on and one measurable next step. Reference your submitted part/commit/output. Do not copy the guide as your reflection.",
      "rubric": "Accurate concepts grounded in own work 1; evidence-backed diagnosis and learning 1; specific improvement/feedback response 1. Faculty judges understanding; completeness checks do not award marks.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ],
      "submission_requirements": {
        "require_artifact": false,
        "require_command_log": false,
        "checklist": [
          {
            "id": "evidence",
            "label": "I referenced my own submitted part, output or commit."
          },
          {
            "id": "reflection",
            "label": "I explained a real challenge and a specific next improvement in my own words."
          }
        ]
      }
    },
    {
      "id": "m18-practice-quiz",
      "module_id": "m18",
      "sequence": 6,
      "title": "Quiz 1 - Docker Parts 1-4",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-module18-final",
      "quiz_version": "2",
      "practice_pass_percent": 70,
      "instructions": "Answer 30 short questions from Hands-on Parts 1-4. Read commands and Dockerfile snippets. Choose the best answer for each scenario. The portal checks and saves your answers. Reach 21/30 (70%) on this quiz to meet the current practice target. Read the fixes and retry. Earlier attempts stay in your history. Practice scores do not add course marks.",
      "rubric": "Automatic objective feedback. Completion requires at least 70% on this quiz/version; faculty-reviewed course contribution is zero.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ],
      "practice_completion_credit": [
        {
          "quiz_version": "1",
          "pass_percent": 70
        }
      ]
    },
    {
      "id": "m18-pipeline",
      "module_id": "m18",
      "sequence": 7,
      "title": "CI/CD and Kubernetes - explain a release plan",
      "kind": "ASSESSMENT",
      "maximum": 10,
      "pass_score": 6,
      "published": true,
      "due_date": "",
      "instructions": "Use the final CI/CD and Kubernetes Basics PDF and Docker/Compose conceptual guide. For your Part 4 application, submit a one-page release plan: source commit -> restore/build -> behavior tests -> image build -> scan -> publish -> controlled deployment -> health verification -> rollback. Specify a normal and failing test, explain why failed checks block release and distinguish Pod, Deployment and Service. Explain how Compose could simplify the current manual setup at concept level. Label planned steps as planned and observed results as observed. No cloud account, actual Kubernetes cluster, Angular app, withdrawn exercise ZIP or unfinished Part 5 is required. Attach your own plan or link its GitHub commit.",
      "rubric": "Coherent application-specific pipeline and gates 4; normal/failing tests and rollback reasoning 3; correct Kubernetes/Compose roles and honest evidence boundaries 3. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-cicd-guide",
        "m18-docker-guide",
        "m18-hands-4"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": false,
        "checklist": [
          {
            "id": "pipeline",
            "label": "My own plan includes test gates, health verification and rollback."
          },
          {
            "id": "reasoning",
            "label": "I included normal/failing test cases and explained Pod, Deployment and Service."
          },
          {
            "id": "honest",
            "label": "I clearly separated proposed steps from checks I actually ran."
          }
        ]
      }
    },
    {
      "id": "m18-quiz-2",
      "module_id": "m18",
      "sequence": 16,
      "title": "Quiz 2 - Docker in practice",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-2",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Answer 20 practical scenarios. Read the command, output or code. Choose one answer for each question. Submit to save your score and see the fixes. Reach 14/20 to complete this practice checkpoint. You can retry. Practice scores do not add course marks.",
      "rubric": "Automatic answer checking with explanations. Completion requires 70% on this quiz version. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ]
    },
    {
      "id": "m18-quiz-3",
      "module_id": "m18",
      "sequence": 17,
      "title": "Quiz 3 - Docker command results",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-3",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Answer 20 practical scenarios. Read each command and its result. Predict the output, find the fault or choose the next command. Submit to save your score and see the fixes. Reach 14/20 to complete this practice checkpoint. You can retry. Practice scores do not add course marks.",
      "rubric": "Automatic answer checking with explanations. Completion requires 70% on this quiz version. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4",
        "m18-docker-guide"
      ]
    },
    {
      "id": "m18-q4-run-lab",
      "module_id": "m18",
      "sequence": 18,
      "title": "Quiz 4 - Build and run it yourself",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-4",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Do 10 short tasks on your own laptop, from Hands-on Parts 1 to 5. Run the check command after each task. It looks at your real containers and prints your answer. Type the 8-character answer and save. You can stop after any task and continue later. Pass 7 of the 10 tasks to finish this step.",
      "rubric": "The checker inspects the student's own containers, images and pages. Each answer belongs to one student. Completion requires 7 of 10 tasks. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ]
    },
    {
      "id": "m18-q4-run-reflection",
      "module_id": "m18",
      "sequence": 19,
      "title": "Quiz 4 reflection - Break it, see it, fix it",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-4-reflection",
      "quiz_version": "1",
      "practice_pass_percent": 85,
      "instructions": "Finish Quiz 4, task 9 first. Try four small experiments on your own app: stop the API, use a wrong port, change the page, and start again. Run the check after each one. Then choose what you saw. Get 7 of the 8 answers right to finish this step.",
      "rubric": "Four checks inspect the student's own running app and four questions ask what they saw. Completion requires 7 of 8. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-4"
      ]
    }
  ],
  "quizzes": [
    {
      "id": "docker-module18-final",
      "version": "2",
      "title": "Quiz 1 - Docker Parts 1-4: commands, images and troubleshooting",
      "pass_percent": 70,
      "questions": [
        {
          "id": "p14-file-http",
          "topic": "Part 1 - File and HTTP",
          "prompt": "Both addresses show the same HTML. Which statement explains the difference?",
          "code": "file:///D:/GU_docker/P1/index.html\nhttp://127.0.0.1:8081/index.html",
          "options": [
            "Both addresses need Nginx to read the file.",
            "The first reads a local file. The second asks a web server over HTTP.",
            "The HTML file itself opens port 8081.",
            "The second address reads the file without a server."
          ],
          "answer": 1,
          "explanation": "A file URL reads storage directly. An HTTP URL contacts a server at an address and port; the server sends the response.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "3-7"
            }
          ]
        },
        {
          "id": "p14-favicon",
          "topic": "Part 1 - Read an HTTP error",
          "prompt": "The page displays correctly. Which conclusion fits these request logs?",
          "code": "GET /index.html 200\nGET /favicon.ico 404",
          "options": [
            "The whole website failed because one request returned 404.",
            "Docker deleted index.html.",
            "The server cannot listen on its port.",
            "The HTML request succeeded. Only the requested icon was not found."
          ],
          "answer": 3,
          "explanation": "Check each requested path. A missing favicon does not make the successful HTML response fail.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "29"
            }
          ]
        },
        {
          "id": "p14-python-bind",
          "topic": "Part 1 - Read a server command",
          "prompt": "You run this from the folder containing index.html. What does the command do?",
          "code": "python -m http.server 8081 --bind 127.0.0.1",
          "options": [
            "Runs Python\u2019s HTTP server on this laptop\u2019s loopback address and port 8081, serving the current folder.",
            "Creates a Docker image named http.server.",
            "Shares every laptop folder with the whole class.",
            "Makes the HTML file choose its own network port."
          ],
          "answer": 0,
          "explanation": "-m runs the http.server module. 8081 selects the port. --bind 127.0.0.1 limits access to this computer. Run it from the intended web folder.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "26-29,32"
            }
          ]
        },
        {
          "id": "p14-daemon",
          "topic": "Part 1 - Diagnose Docker readiness",
          "prompt": "docker version shows Client details, then a Server connection error. What should you check first?",
          "code": "docker version\nClient: ...\nCannot connect to the Docker daemon",
          "options": [
            "Rebuild index.html as a C# project.",
            "Assume Docker is ready because the Client exists.",
            "Check that Docker Desktop\u2019s engine is running and the selected Docker context reaches that engine.",
            "Delete all Docker images to repair the client."
          ],
          "answer": 2,
          "explanation": "The CLI can exist while the engine is unavailable. Check Docker Desktop and the intended context; do not remove unrelated containers or images.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "57-59"
            }
          ]
        },
        {
          "id": "p14-linux",
          "topic": "Part 1 - Check container mode",
          "prompt": "Which result confirms Linux-container mode for the guide\u2019s nginx:alpine image?",
          "code": "docker info --format '{{.OSType}}'",
          "options": [
            "windows",
            "linux",
            "net10.0",
            "8080"
          ],
          "answer": 1,
          "explanation": "linux reports the engine\u2019s container operating-system mode. Check Docker settings and WSL separately; this output alone does not prove the WSL backend setting.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "57,59"
            }
          ]
        },
        {
          "id": "p14-pull-tag",
          "topic": "Part 2 - Pull a published image",
          "prompt": "What happens when this command succeeds?",
          "code": "docker pull nginx:alpine",
          "options": [
            "Docker downloads the Nginx image tagged alpine. It does not start a container.",
            "Docker builds our C# API from Program.cs.",
            "Docker starts a container and opens host port 80.",
            "alpine is the name of a running container."
          ],
          "answer": 0,
          "explanation": "nginx is the repository and alpine is its tag. Docker uses Docker Hub when no registry is specified. Pulling stores an image; running creates a container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "62"
            }
          ]
        },
        {
          "id": "p14-run-flags",
          "topic": "Part 2 - Create or restart",
          "prompt": "Which statement correctly explains run, -d and --name in this command?",
          "code": "docker run -d --name m18-html nginx:alpine",
          "options": [
            "run only restarts an existing container; -d deletes its image.",
            "The command publishes port 8080 automatically.",
            "--name renames nginx:alpine in the image registry.",
            "run creates a new container; -d detaches it; --name sets its name. Use start for an existing stopped container."
          ],
          "answer": 3,
          "explanation": "docker run creates a container from an image. docker start restarts an existing stopped container. This example has no -p host-port mapping.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "64,68b"
            }
          ]
        },
        {
          "id": "p14-ps-filter",
          "topic": "Part 2 - Read ps and filter",
          "prompt": "Which containers does this command list?",
          "code": "docker ps -a --filter status=exited",
          "options": [
            "Only running containers, because ps ignores -a.",
            "Every image that has never run.",
            "Containers whose status is exited.",
            "Every container that publishes a port."
          ],
          "answer": 2,
          "explanation": "docker ps lists containers; -a includes all states. --filter limits that set. status=exited selects stopped containers in that state.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "60,65,67"
            }
          ]
        },
        {
          "id": "p14-port-map",
          "topic": "Part 2 - Read a published port",
          "prompt": "Nginx listens on port 80 in the container. Which browser address matches this mapping?",
          "code": "-p 127.0.0.1:8080:80",
          "options": [
            "http://127.0.0.1:8080",
            "http://127.0.0.1:80",
            "http://127.0.0.1:127",
            "http://nginx:alpine"
          ],
          "answer": 0,
          "explanation": "The order is host IP:host port:container port. The browser uses host port 8080. Loopback binding keeps this published endpoint local to the laptop.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "64-66"
            }
          ]
        },
        {
          "id": "p14-bind-readonly",
          "topic": "Part 2 - Read a bind mount",
          "prompt": "Which statement explains this file mount?",
          "code": "--mount type=bind,source=D:\\GU_docker\\P1\\index.html,target=/usr/share/nginx/html/index.html,readonly",
          "options": [
            "Docker moves the original file permanently into the image.",
            "readonly stops the student editing the original Windows file.",
            "The source stays on Windows. Nginx reads it through the mount; the container cannot write through this read-only mount.",
            "Every host file becomes read-only and shared."
          ],
          "answer": 2,
          "explanation": "A bind mount exposes the selected host path. readonly restricts writes through the container mount; it does not make the original host file uneditable.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "64,64a"
            }
          ]
        },
        {
          "id": "p14-lifecycle",
          "topic": "Part 2 - Stop and remove",
          "prompt": "After these commands, what remains from this lab?",
          "code": "docker stop m18-html\ndocker rm m18-html",
          "options": [
            "The stopped m18-html container still exists after rm succeeds.",
            "The nginx:alpine image and the original bind-mounted Windows HTML file remain.",
            "All Nginx images and every HTML file are deleted.",
            "The original web process keeps serving port 8080."
          ],
          "answer": 1,
          "explanation": "stop ends the container process; rm removes that container. Neither command automatically deletes the image or the bind-mounted host file.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "67-68b"
            }
          ]
        },
        {
          "id": "p14-port-conflict",
          "topic": "Part 2 - Fix a host-port conflict",
          "prompt": "Docker reports that host port 8080 is already allocated. Which response is best?",
          "code": "docker run -d --name m18-web-check -p 127.0.0.1:8080:80 nginx:alpine",
          "options": [
            "Stop every process on the laptop without checking ownership.",
            "Change only the container port to 8082 even though Nginx still listens on 80.",
            "Rebuild the image; the occupied host port will disappear.",
            "Identify the current port owner. Use an available host port, such as 8082, and open that port in the browser."
          ],
          "answer": 3,
          "explanation": "Inspect the listener before changing anything. For an available host port, use 127.0.0.1:8082:80 and browse to port 8082. Check whether a failed run left your named container before retrying.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "60,64"
            }
          ]
        },
        {
          "id": "p14-html-dockerfile",
          "topic": "Part 3 - Read FROM and COPY",
          "prompt": "What do these Dockerfile instructions do?",
          "code": "FROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html",
          "options": [
            "Start two running containers.",
            "Create a live bind mount to the Windows file.",
            "Start from the Nginx image and copy the build-context HTML file into Nginx\u2019s web path in the new image.",
            "Install the .NET SDK and compile C# source."
          ],
          "answer": 2,
          "explanation": "FROM selects a base image. COPY adds a file during the build. It does not create a live link to the Windows file.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "79"
            }
          ]
        },
        {
          "id": "p14-context",
          "topic": "Part 3 - Read build context and ignore rules",
          "prompt": "Which files can this Docker build use as local COPY sources?",
          "code": "docker build -t m18-api:v1 api\n# api/.dockerignore contains: bin, obj, .git (one pattern per line)",
          "options": [
            "Files in the api build context, subject to its .dockerignore rules. -t sets the resulting image name and tag.",
            "Every file on the Windows disk, regardless of the context.",
            "Only files already in a running container.",
            "Only files in the parent folder; api is the container name."
          ],
          "answer": 0,
          "explanation": "The final argument selects the context. Docker normally reads its Dockerfile there. Ignore rules exclude matching inputs; do not exclude required source files.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "89-89c"
            }
          ]
        },
        {
          "id": "p14-rebuild",
          "topic": "Part 3 - Fix an old copied page",
          "prompt": "You use COPY, with no bind mount. You edit index.html, but the running page still shows old text. What should you do?",
          "code": "COPY index.html /usr/share/nginx/html/index.html",
          "options": [
            "Refresh the browser only; COPY updates the image live.",
            "Run docker logs to replace the HTML inside the image.",
            "Restart the old container without rebuilding; it will read the host source.",
            "Save the file, rebuild the image, recreate your lab web container from it, and check the HTTP response."
          ],
          "answer": 3,
          "explanation": "COPY captures build-time input. A source edit does not change an existing image or container. Check the saved source, rebuilt image and newly created container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "82-82g"
            }
          ]
        },
        {
          "id": "p14-instances",
          "topic": "Part 3 - Run one image twice",
          "prompt": "Both containers must run on this laptop. Why do these host-port choices work?",
          "code": "docker run -d --name web-a -p 127.0.0.1:8080:80 nginx:alpine\ndocker run -d --name web-b -p 127.0.0.1:8082:80 nginx:alpine",
          "options": [
            "The second command replaces the first running container.",
            "The containers are separate instances. Each can listen on its own port 80 because the published host ports differ.",
            "One image can start only one container.",
            "Container ports must always equal the host ports."
          ],
          "answer": 1,
          "explanation": "An image can create multiple containers. Each has its own writable layer and network namespace. The host endpoint must avoid an address/port conflict.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "69-76"
            }
          ]
        },
        {
          "id": "p14-sdk-runtime",
          "topic": "Part 3 - Choose the build image",
          "prompt": "This project targets net10.0. The restore step fails because the SDK is missing. Which change fits the guide?",
          "code": "FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS build\nWORKDIR /src\nCOPY TaskBoard.Api.csproj ./\nRUN dotnet restore",
          "options": [
            "Use mcr.microsoft.com/dotnet/sdk:10.0 for the build stage. Use aspnet:10.0 later to run the published web app.",
            "Replace dotnet restore with a browser refresh.",
            "Use nginx:alpine to compile the C# project.",
            "Rename aspnet to SDK in the stage alias; that installs the tools."
          ],
          "answer": 0,
          "explanation": "The SDK includes build tools. The ASP.NET Core runtime image runs a published web app but lacks the SDK. Choose versions compatible with the project target.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "85d-87a"
            }
          ]
        },
        {
          "id": "p14-workdir",
          "topic": "Part 3 - Follow Dockerfile paths",
          "prompt": "Where does this COPY place the project file inside the build stage?",
          "code": "WORKDIR /src\nCOPY TaskBoard.Api.csproj ./",
          "options": [
            "D:\\src\\TaskBoard.Api.csproj on Windows.",
            "/app/TaskBoard.Api.csproj, because COPY ignores WORKDIR.",
            "/src/TaskBoard.Api.csproj",
            "Inside the Docker registry instead of the image."
          ],
          "answer": 2,
          "explanation": "WORKDIR sets the current directory for later instructions. The relative destination ./ means /src here; it is a Linux path inside the stage.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "87a-87b"
            }
          ]
        },
        {
          "id": "p14-restore-cache",
          "topic": "Part 3 - Understand restore order",
          "prompt": "Why does the guide restore after copying the project file, then copy Program.cs?",
          "code": "COPY TaskBoard.Api.csproj ./\nRUN dotnet restore\nCOPY Program.cs ./",
          "options": [
            "Program.cs is never needed to compile the API.",
            "Restore reads project dependencies. If only Program.cs changes, Docker can often reuse the earlier restore layer.",
            "The project XML becomes the running API process.",
            "This order uploads the image to Docker Hub."
          ],
          "answer": 1,
          "explanation": "Dependency inputs come before application source. A source-only edit can leave the restore layer reusable; dependency changes may invalidate it.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "87b-87d"
            }
          ]
        },
        {
          "id": "p14-publish-output",
          "topic": "Part 3 - Read dotnet publish",
          "prompt": "The restore step already succeeded. What does this build-time command produce?",
          "code": "RUN dotnet publish -c Release -o /out --no-restore",
          "options": [
            "A new running container on Windows port 8080.",
            "An image uploaded to Docker Hub automatically.",
            "Only the original Program.cs file, without compilation.",
            "Release deployment files in /out, including the DLL and supporting files. It skips another restore."
          ],
          "answer": 3,
          "explanation": "-c chooses the configuration; -o chooses the output folder. Keep the published files together. This command prepares app files; Docker image publishing is a separate operation.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "87c-87d"
            }
          ]
        },
        {
          "id": "p14-stages",
          "topic": "Part 3 - Read COPY --from",
          "prompt": "What does the second stage receive from the first stage?",
          "code": "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\n# restore and publish create /out\nFROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime\nWORKDIR /app\nCOPY --from=build /out .",
          "options": [
            "Every SDK tool and all Windows source folders are copied automatically.",
            "The named build stage starts as a second API container.",
            "The published files from /out go into /app. The final stage does not inherit the full SDK stage.",
            "The dot copies the Windows desktop into the image."
          ],
          "answer": 2,
          "explanation": "Each FROM starts a stage. --from=build selects the earlier stage as the source; the destination dot uses /app. The final image uses the runtime base and selected output.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "88-88b"
            }
          ]
        },
        {
          "id": "p14-startup",
          "topic": "Part 3 - Read runtime settings",
          "prompt": "Which statement correctly explains this final-stage configuration?",
          "code": "ENV ASPNETCORE_HTTP_PORTS=8080\nEXPOSE 8080\nUSER $APP_UID\nENTRYPOINT [\"dotnet\", \"TaskBoard.Api.dll\"]",
          "options": [
            "EXPOSE creates a Windows host listener automatically.",
            "The app uses port 8080 and the selected app user; ENTRYPOINT starts the DLL. EXPOSE alone does not publish a Windows port.",
            "ENTRYPOINT runs only during docker build.",
            "USER compiles the project and uploads the image."
          ],
          "answer": 1,
          "explanation": "ENV configures this app\u2019s HTTP port. USER selects the process user. ENTRYPOINT starts dotnet at container runtime. Use -p separately for a host endpoint.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "88a-90a"
            }
          ]
        },
        {
          "id": "p14-target-sdk",
          "topic": "Part 3 - Compare named stages",
          "prompt": "What do these commands let you check?",
          "code": "docker build --target build -t m18-sdk api\ndocker run --rm --entrypoint dotnet m18-sdk --list-sdks",
          "options": [
            "Build the named SDK stage, then list its installed SDKs in a temporary container. --rm removes that container after it exits.",
            "Delete the SDK image after building the runtime image.",
            "Publish the final API image to a registry.",
            "List only the SDKs installed directly on Windows."
          ],
          "answer": 0,
          "explanation": "--target selects a Dockerfile stage. --entrypoint overrides startup for this inspection. Compare it with the runtime image; --rm removes the temporary container, not its image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "92-92c"
            }
          ]
        },
        {
          "id": "p14-image-publish",
          "topic": "Part 3 - Share an image",
          "prompt": "You own the Docker Hub namespace myteam, have signed in, and may push there. The image exists locally. Which sequence shares it?",
          "code": "Local image: m18-api:v1\nDestination: myteam/task-api:lab1",
          "options": [
            "docker tag alone; the new tag uploads all layers automatically.",
            "dotnet publish -o /out; no Docker push is needed to share the image.",
            "docker pull myteam/task-api:lab1; pull uploads the local image.",
            "docker tag m18-api:v1 myteam/task-api:lab1; then docker push myteam/task-api:lab1"
          ],
          "answer": 3,
          "explanation": "tag gives the local image a registry-ready name. push uploads it to a namespace you can access. Other users can pull it if permitted. dotnet publish prepares app output, not this registry upload.",
          "source_refs": [
            {
              "url": "https://docs.docker.com/learn/content/share-your-image-on-docker-hub/",
              "note": "Requested image-publishing extension to Part 3"
            }
          ]
        },
        {
          "id": "p14-localhost",
          "topic": "Part 4 - Find the right upstream",
          "prompt": "Nginx and the API run in different containers on the same user-defined network. The API has alias api. Which upstream fits?",
          "code": "Nginx container -> API listening on port 8080",
          "options": [
            "http://localhost:8080 inside the Nginx container.",
            "http://api:8080",
            "http://127.0.0.1:8083 using the earlier Windows host mapping.",
            "http://TaskBoard.Api.csproj"
          ],
          "answer": 1,
          "explanation": "localhost inside the web container means that web container. The alias api resolves to the API on their shared network; use its internal listening port.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "28-30,38-40,54"
            }
          ]
        },
        {
          "id": "p14-private-api",
          "topic": "Part 4 - Read network flags",
          "prompt": "Why can Nginx contact this API even though the command has no -p option?",
          "code": "docker run -d --name m18-task-api --network m18-task-net --network-alias api m18-api:v1",
          "options": [
            "Docker automatically publishes every EXPOSE port to Windows.",
            "The browser reads Program.cs directly from the API image.",
            "Nginx joins m18-task-net and connects to api:8080. Container-to-container traffic does not need a published host port.",
            "The alias api creates a public internet DNS record."
          ],
          "answer": 2,
          "explanation": "--network joins the chosen network; --network-alias adds a name on it. The API listens internally on 8080. A host mapping is a separate concern.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "38-42"
            }
          ]
        },
        {
          "id": "p14-proxy-path",
          "topic": "Part 4 - Read Nginx routing",
          "prompt": "With this exact configuration, which upstream path receives GET /api/tasks?",
          "code": "location /api/ {\n    proxy_pass http://api:8080;\n}",
          "options": [
            "http://api:8080/tasks",
            "The Windows file /api/tasks.html.",
            "No request: Nginx only supports static files.",
            "http://api:8080/api/tasks"
          ],
          "answer": 3,
          "explanation": "This proxy_pass has no replacement URI path, so it preserves /api/tasks. Adding a trailing slash here changes URI replacement behavior and can break the API route.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "28-30"
            }
          ]
        },
        {
          "id": "p14-browser-js",
          "topic": "Part 4 - Follow fetch",
          "prompt": "The page opens at http://127.0.0.1:8080. Where does this JavaScript execute, and which URL does it request?",
          "code": "fetch('/api/tasks')",
          "options": [
            "It executes in the browser and requests http://127.0.0.1:8080/api/tasks. Nginx forwards that path to the API.",
            "It executes in the Dockerfile and requests /out.",
            "It executes in the image tag and requests api directly through public DNS.",
            "It executes in Nginx as C# code and reads TaskBoard.Api.csproj."
          ],
          "answer": 0,
          "explanation": "Nginx serves the frontend file; the browser runs its JavaScript. A relative /api/tasks URL uses the page\u2019s origin and follows the configured proxy route.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "14-27,43-46"
            }
          ]
        },
        {
          "id": "p14-bad-gateway",
          "topic": "Part 4 - Diagnose a 502",
          "prompt": "Static HTML opens, but /api/tasks returns 502. The API container stopped. What should you do next?",
          "code": "docker ps -a --filter name=m18-task\ndocker logs m18-task-api\ndocker logs m18-task-web",
          "options": [
            "Treat the working HTML page as proof that the API is healthy.",
            "Change the HTML title; this repairs upstream connectivity.",
            "Read the API failure, fix its cause, restart your API if appropriate, and verify the network alias plus /health and /api/tasks.",
            "Delete every Docker network and image on the laptop."
          ],
          "answer": 2,
          "explanation": "Static serving can work while upstream requests fail. Check status and logs, then the shared network, alias and internal port. Retest the failing endpoints after the fix.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "39-40,51"
            }
          ]
        },
        {
          "id": "p14-verify-paths",
          "topic": "Part 4 - Check the whole application",
          "prompt": "After recreating the web container, / returns the page but /api/tasks returns HTML. Which conclusion and next check fit?",
          "code": "Check separately:\n/\n/health\n/api/tasks",
          "options": [
            "A 200 response proves every route returned the right content.",
            "Static serving works, but the API request did not return the expected JSON. Check the proxy path and inspect each response.",
            "The HTML page proves the API has the correct task data.",
            "All three routes must return identical HTML."
          ],
          "answer": 1,
          "explanation": "Check response content as well as status. Test the page, health route and task-data route separately. A successful page load does not prove correct API routing.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "43-46,51-54"
            }
          ]
        }
      ]
    },
    {
      "id": "docker-quiz-2",
      "version": "1",
      "title": "Quiz 2 - Docker in practice",
      "pass_percent": 70,
      "questions": [
        {
          "id": "q2-name-conflict",
          "topic": "Container checks",
          "prompt": "Riya sees no containers in docker ps. Her run command still says the name m18-html is already in use. What should she check before changing anything?",
          "code": "docker ps\n# No running containers\ndocker run -d --name m18-html nginx:alpine\n# Conflict: container name is already in use",
          "options": [
            "Use docker ps -a to check for a stopped container with that name.",
            "Pull the image again to release the container name.",
            "Change the published host port; container names only need to differ when ports match.",
            "Delete the image tag; stopped containers do not keep names."
          ],
          "answer": 0,
          "explanation": "A stopped container still keeps its name. docker ps shows running containers by default. Check all containers before reusing or removing your own lab container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "3-4,10,15"
            }
          ]
        },
        {
          "id": "q2-missing-host-file",
          "topic": "File checks",
          "prompt": "Aman gets this error before Nginx starts. Which step addresses the problem shown?",
          "code": "--mount type=bind,source=D:\\GU_docker\\P1\\index.html,target=/usr/share/nginx/html/index.html,readonly\n# invalid mount config: bind source path does not exist",
          "options": [
            "Change container port 80 to 8080.",
            "Run Test-Path on the Windows source path. Find the saved HTML file and correct the source path.",
            "Remove readonly; that option prevents Docker from finding host files.",
            "Create a new index.html only inside the image and leave the missing bind source unchanged."
          ],
          "answer": 1,
          "explanation": "The error names the host source path. Check that exact Windows file first. A port or network change cannot create a missing source file.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "3,8"
            }
          ]
        },
        {
          "id": "q2-wrong-mounted-copy",
          "topic": "File checks",
          "prompt": "Neha edits the file in P2, saves it and checks a fresh HTTP response. The old heading remains. The container inspection shows the mount below. What explains the result?",
          "code": "Edited file: D:\\GU_docker\\P2\\index.html\nActual bind source: D:\\GU_docker\\P1\\index.html\nTarget: /usr/share/nginx/html/index.html",
          "options": [
            "Every bind-mounted HTML edit needs a new image build.",
            "The browser port decides whether Nginx reads P1 or P2.",
            "The container reads the P1 file. Neha edited a different copy in P2.",
            "Restarting this container will automatically change its mount source from P1 to P2."
          ],
          "answer": 2,
          "explanation": "A bind mount points to one source path. Editing another copy does not change that mounted file. Check the source path before changing the application.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "7-9,13"
            }
          ]
        },
        {
          "id": "q2-request-wrong-service",
          "topic": "Request tracing",
          "prompt": "Kabir expects a new request in the Nginx log, but none appears. He sends the request below. Both services are running. What should he correct first?",
          "code": "Python server: 127.0.0.1:8081\nNginx published address: 127.0.0.1:8080\ncurl.exe -i http://127.0.0.1:8081/index.html\ndocker logs --tail 10 m18-html",
          "options": [
            "Restart Nginx; both ports already reach the same service.",
            "Check Docker's image-build output instead of the running container's log.",
            "Use port 80 on Windows because Nginx listens on 80 inside its container.",
            "Send the request to port 8080. The current request goes to Python."
          ],
          "answer": 3,
          "explanation": "The requested host port chooses the service. This request reaches Python on 8081, so Nginx has no matching new request to log.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "12-14"
            }
          ]
        },
        {
          "id": "q2-log-address-evidence",
          "topic": "Reading output",
          "prompt": "A student tests the site on their own laptop and sees 172.17.0.1 in the Nginx log. They claim this proves another student opened the site. Which conclusion fits the evidence?",
          "code": "Published address: 127.0.0.1:8080\nNginx access log source: 172.17.0.1",
          "options": [
            "The log can show an address from Docker networking. It does not prove a request from another physical laptop.",
            "The log proves that everyone on the classroom Wi-Fi can open the site.",
            "A private IP address in a log always identifies a second physical laptop.",
            "Publishing to 127.0.0.1 automatically publishes the same port on every Wi-Fi address too."
          ],
          "answer": 0,
          "explanation": "Docker networking can change the source address Nginx sees. The guide keeps the published port on loopback. Do not claim remote access from this log alone.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "12,14"
            }
          ]
        },
        {
          "id": "q2-dockerfile-extension",
          "topic": "Build checks",
          "prompt": "Meera saved the recipe in Notepad. The build cannot find Dockerfile. Which fix matches the folder listing?",
          "code": "Folder contents:\n  Dockerfile.txt\n  index.html\nCommand: docker build -t campus-web:lab .",
          "options": [
            "Rename index.html to Dockerfile.",
            "Show file extensions and save the recipe as Dockerfile, without .txt. Then run the build again.",
            "Start a stopped container to rename the recipe automatically.",
            "Change the host port to make Docker find the recipe."
          ],
          "answer": 1,
          "explanation": "The default build looks for a file named Dockerfile. Notepad can add .txt. Check the real filename, not just the name Windows displays without extensions.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "24,55"
            }
          ]
        },
        {
          "id": "q2-static-site-recipe",
          "topic": "Choosing a recipe",
          "prompt": "A team only needs to serve an index.html file. It has no C# application. Which Dockerfile fits this job?",
          "options": [
            "Use a .NET SDK image and run dotnet publish even though no C# project exists.",
            "Use a .NET runtime image and run index.html as a DLL.",
            "Use nginx:alpine and copy index.html into /usr/share/nginx/html/index.html.",
            "Use an empty final stage with no web server and no files."
          ],
          "answer": 2,
          "explanation": "A static HTML site needs a web server. Nginx can serve the file directly. This job has no C# code to compile or publish.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "23-25,79"
            }
          ]
        },
        {
          "id": "q2-restore-not-source",
          "topic": "Build checks",
          "prompt": "The build stage has no other source files. Restore succeeds, but publish reports that the application has no entry point. What did the developer leave out?",
          "code": "WORKDIR /src\nCOPY TaskBoard.Api.csproj ./\nRUN dotnet restore\nRUN dotnet publish -c Release -o /out --no-restore\n# Program.cs contains the application's startup code on Windows.",
          "options": [
            "Another restore command, because restore automatically copies Program.cs from Windows.",
            "An EXPOSE instruction, because it supplies the C# startup code.",
            "A Windows SDK installation, even though this build stage already has the SDK.",
            "COPY Program.cs ./ before the publish command."
          ],
          "answer": 3,
          "explanation": "Restore prepares dependencies. It does not bring the C# source into the image. Copy Program.cs into the build stage before compiling and publishing this project.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "44,57-59"
            }
          ]
        },
        {
          "id": "q2-renamed-assembly",
          "topic": "Startup checks",
          "prompt": "A team renames its project to Campus.Api.csproj. It sets no custom assembly name. Publish now creates Campus.Api.dll. Which final-stage change starts that application?",
          "code": "Old startup:\nENTRYPOINT [\"dotnet\", \"TaskBoard.Api.dll\"]\nNew published file:\n/app/Campus.Api.dll",
          "options": [
            "Use ENTRYPOINT [\"dotnet\", \"Campus.Api.dll\"].",
            "Keep the old DLL name and change the browser port.",
            "Run Campus.Api.csproj directly in the runtime container.",
            "Rename the Docker network to Campus.Api.dll."
          ],
          "answer": 0,
          "explanation": "The startup command must name the actual published DLL. A project rename can change that filename. Keep the Dockerfile's project and startup filenames consistent.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "61,79"
            }
          ]
        },
        {
          "id": "q2-stage-name-mismatch",
          "topic": "Build checks",
          "prompt": "A developer changes the first stage name to builder. There is no stage or image named build available. Which edit keeps the copy linked to that first stage?",
          "code": "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS builder\n# This stage publishes the app into /out.\nFROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime\nWORKDIR /app\nCOPY --from=build /out .",
          "options": [
            "Change WORKDIR to /builder and leave --from unchanged.",
            "Change the last line to COPY --from=builder /out .",
            "Use COPY builder/out . without --from to read the first stage.",
            "Rename the final image tag to build; that renames the first stage too."
          ],
          "answer": 1,
          "explanation": "--from must refer to the intended stage name. Here the stage is builder. The old name build no longer points to that stage.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "56,60,62"
            }
          ]
        },
        {
          "id": "q2-shared-layer-size",
          "topic": "Reading output",
          "prompt": "Two tags share several image layers. Each shows 102 MB in Docker's image list. A student says deleting either tag must free exactly 102 MB. What should you explain?",
          "code": "campus-web:first    102 MB\ncampus-web:second   102 MB\n# The images share several layers.",
          "options": [
            "Every tag owns a separate copy of every layer, so the claim is always correct.",
            "The browser port decides how many image bytes Docker can remove.",
            "Shared layers may still serve the other image. Listed image sizes do not directly show the space that deleting one tag will free.",
            "A tag stores the webpage on a different physical laptop."
          ],
          "answer": 2,
          "explanation": "Docker images can share layers. Adding displayed sizes or treating each tag as fully separate can overstate unique disk use. Check actual storage rather than claiming an exact saving.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "35,77"
            }
          ]
        },
        {
          "id": "q2-mapget-contract",
          "topic": "C# API",
          "prompt": "The developer adds the endpoint below, rebuilds and starts the updated API correctly. Which result should GET /health produce?",
          "code": "app.MapGet(\"/health\", () =>\n    Results.Ok(new { status = \"ok\" }));",
          "options": [
            "HTTP 204 with no body because health endpoints cannot return data.",
            "HTTP 200 with the plain string ok and no JSON object.",
            "HTTP 404 because MapGet only handles POST requests.",
            "HTTP 200 with a JSON object whose status value is ok."
          ],
          "answer": 3,
          "explanation": "MapGet connects a GET path to its handler. Results.Ok sends HTTP 200. ASP.NET Core writes this object as JSON.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "48"
            }
          ]
        },
        {
          "id": "q2-check-image-file",
          "topic": "Checking an image",
          "prompt": "Priya wants to check which heading a newly built image contains. She wants no published host port and no long-running web container. Which command checks the file directly?",
          "options": [
            "docker run --rm --entrypoint cat campus-web:check /usr/share/nginx/html/index.html",
            "docker port campus-web:check",
            "docker logs campus-web:check",
            "docker network inspect campus-web:check"
          ],
          "answer": 0,
          "explanation": "This temporary container runs cat instead of Nginx and prints the image's HTML file. It needs no published port. The other commands expect a container or network, not an image tag.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "36"
            }
          ]
        },
        {
          "id": "q2-choose-network",
          "topic": "Choosing a network",
          "prompt": "Your fresh Docker setup lists bridge, host and none. Your web container must find the API by the alias api. Which plan best fits this local lab?",
          "code": "docker network ls\nNAME      DRIVER\nbridge    bridge\nhost      host\nnone      null",
          "options": [
            "Use none for both containers because it gives them a shared private connection.",
            "Create a named bridge network. Join both containers to it and give the API its alias there.",
            "Use host because it always keeps each container's ports separate from the host.",
            "Use the default bridge because it always resolves container aliases automatically, just like a user-defined bridge."
          ],
          "answer": 1,
          "explanation": "bridge is Docker's default private network. A user-defined bridge adds automatic name resolution for the lab containers. host shares the host's network environment where supported. none keeps only loopback, so it cannot connect this web app to its API. Create a named bridge and verify both members.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "13-17,47,51"
            }
          ]
        },
        {
          "id": "q2-task-status-output",
          "topic": "Task board code",
          "prompt": "The API returns the task below. What text does this JavaScript put in the list item?",
          "code": "const task = { id: 2, title: 'Practise SQL joins', isDone: true };\nli.textContent = task.title + ' - ' +\n    (task.isDone ? 'Done' : 'Pending');",
          "options": [
            "Practise SQL joins - Pending",
            "2 - true",
            "Practise SQL joins - Done",
            "TaskBoard.Api.dll - Done"
          ],
          "answer": 2,
          "explanation": "The code reads the title and checks isDone. Its value is true, so the label is Done. The code does not change the task data.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "9,22-23"
            }
          ]
        },
        {
          "id": "q2-json-parser",
          "topic": "Task board code",
          "prompt": "The endpoint returns a valid JSON array of task objects. A developer uses text() below, so tasks holds a string. Which edit gives the loop the task objects it needs?",
          "code": "const res = await fetch('/api/tasks');\nconst tasks = await res.text();\nfor (const task of tasks) {\n  console.log(task.title);\n}",
          "options": [
            "Use JSON.stringify(await res.text()) to get an array of task objects.",
            "Replace res.text() with res.status.",
            "Remove await and loop over the Promise from res.text().",
            "Replace await res.text() with await res.json()."
          ],
          "answer": 3,
          "explanation": "text() returns a string. json() parses the response into JavaScript data. This endpoint returns an array, so the loop can then read each task object's title.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "21-23"
            }
          ]
        },
        {
          "id": "q2-dom-id-mismatch",
          "topic": "Task board checks",
          "prompt": "The page loads and /api/tasks returns the expected JSON. The browser says it cannot call appendChild on null. Which fix addresses the code shown?",
          "code": "HTML: <ul id=\"task-list\"></ul>\nJavaScript: const list = document.querySelector('#tasks');\n// Later: list.appendChild(li);",
          "options": [
            "Make the HTML id and JavaScript selector match, for example use #task-list in querySelector.",
            "Pull nginx:alpine again to rename the HTML element.",
            "Change the API's internal listening port.",
            "Replace the shared Docker network with two separate networks."
          ],
          "answer": 0,
          "explanation": "The selector looks for an element that does not exist. It returns null. Match the selector to the HTML id before appending list items.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "20-23"
            }
          ]
        },
        {
          "id": "q2-static-file-404",
          "topic": "Request tracing",
          "prompt": "The homepage and API work. A new request for /help.html gets 404. The image has no help.html file. Which part of this Nginx configuration explains that response?",
          "code": "location / {\n    try_files $uri $uri/ =404;\n}\nlocation /api/ {\n    proxy_pass http://api:8080;\n}",
          "options": [
            "The API returns every file, so rebuild only the C# project.",
            "The / location checks for a matching file or directory and returns 404 when neither exists.",
            "Nginx sends /help.html to /api/tasks automatically.",
            "Every new browser path creates a file inside the image."
          ],
          "answer": 1,
          "explanation": "The /api/ block handles the API prefix. This static path uses the / block. try_files finds neither the requested file nor directory, so it returns 404.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "28-30"
            }
          ]
        },
        {
          "id": "q2-wrong-data-shape",
          "topic": "Task board checks",
          "prompt": "Both endpoints work, but a developer changes the task loader to /health. It receives the object below. Why does the loop no longer receive a list of tasks?",
          "code": "const res = await fetch('/health');\nconst tasks = await res.json();\n// Response: { \"status\": \"ok\" }\nfor (const task of tasks) { /* show each task */ }",
          "options": [
            "HTTP 200 always means the response contains a task array.",
            "The browser needs a separate container for each JSON field.",
            "The health endpoint returns a status object. Use /api/tasks for the task array.",
            "json() converts every object into an array of task objects."
          ],
          "answer": 2,
          "explanation": "A successful HTTP response can contain a different data shape. The loader needs the task-array endpoint. A health status object does not provide that array.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "48"
            },
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "9,21-23"
            }
          ]
        },
        {
          "id": "q2-web-service-stopped",
          "topic": "Troubleshooting",
          "prompt": "The only service published on host port 8080 is Nginx. Its container has stopped. The API still runs on the private Docker network. Chrome reports connection refused. What does this show?",
          "code": "m18-task-web: Exited\nm18-task-api: Up, no published host port\nBrowser: http://127.0.0.1:8080",
          "options": [
            "The running API automatically takes over Nginx's published port.",
            "Chrome must receive a JSON response because the API is Up.",
            "The browser has reached Nginx and Nginx has returned HTTP 502.",
            "The browser cannot reach the web entry point. Check why the web container stopped."
          ],
          "answer": 3,
          "explanation": "The browser depends on the published web service. With that service stopped, it cannot establish the connection. A running private API does not replace Nginx or return a proxy response.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "15"
            },
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "39-43,47,51"
            }
          ]
        }
      ]
    },
    {
      "id": "docker-quiz-3",
      "version": "1",
      "title": "Quiz 3 - Docker command results",
      "pass_percent": 70,
      "questions": [
        {
          "id": "q3-exit-127",
          "topic": "Read the exit code",
          "prompt": "Farah starts a container, but the site never opens. She collects the output below. What went wrong?",
          "code": "docker run -d --name web-lab nginx:alpine ngnix\ndocker ps -a --filter name=web-lab\n# STATUS: Exited (127)\ndocker logs web-lab\n# /docker-entrypoint.sh: exec: line 47: ngnix: not found",
          "options": [
            "The nginx:alpine image was never downloaded to this laptop.",
            "The command after the image name is misspelt, so the container has no program to run.",
            "Host port 127 is already used by another program.",
            "Nginx started correctly and then crashed because index.html is missing from the image."
          ],
          "answer": 1,
          "explanation": "Text after the image name replaces the default command. ngnix does not exist in the image, so the start-up script stops with code 127, which means command not found. Remove the extra word or spell nginx correctly.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "10,15"
            }
          ]
        },
        {
          "id": "q3-job-finished",
          "topic": "Predict the result",
          "prompt": "You run these commands one after another. What do the last two commands show?",
          "code": "docker run -d --name report alpine echo \"report ready\"\n# wait two seconds\ndocker ps\ndocker logs report",
          "options": [
            "docker ps lists report as Up because -d keeps every container running. docker logs prints: report ready",
            "docker ps does not list report. docker logs fails because the container has stopped.",
            "docker ps lists report as Exited (1). docker logs prints an error.",
            "docker ps does not list report. docker logs still prints: report ready"
          ],
          "answer": 3,
          "explanation": "A container runs only as long as its main process. echo prints one line and ends with code 0, so the container stops. -d does not keep it alive. Its logs stay available until you remove the container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "10,15"
            }
          ]
        },
        {
          "id": "q3-writable-layer",
          "topic": "Predict the result",
          "prompt": "Imran writes a note inside a container. He restarts it, then later replaces it. What do the two cat commands print?",
          "code": "docker exec notes sh -c \"echo draft > /tmp/note.txt\"\ndocker restart notes\ndocker exec notes cat /tmp/note.txt      # first cat\n\ndocker rm -f notes\ndocker run -d --name notes nginx:alpine\ndocker exec notes cat /tmp/note.txt      # second cat",
          "options": [
            "First: draft. Second: No such file or directory.",
            "First: No such file or directory. Second: draft.",
            "Both print draft because the container name is the same.",
            "Both print No such file or directory because restart clears the container."
          ],
          "answer": 0,
          "explanation": "restart keeps the same container and its writable layer, so the note survives. rm deletes that layer. The new container has the same name but starts fresh from the image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "15-16"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47"
            }
          ]
        },
        {
          "id": "q3-rm-running",
          "topic": "Choose the next command",
          "prompt": "Sana wants to remove her own lab container cleanly. Docker refuses. Which commands should she run next?",
          "code": "docker rm notes\n# Error response from daemon: cannot remove container \"notes\":\n# container is running: stop the container before removing or force remove",
          "options": [
            "docker rmi notes, then docker rm notes",
            "docker restart notes, then docker rm notes",
            "docker stop notes, then docker rm notes",
            "docker pull notes, then docker rm notes"
          ],
          "answer": 2,
          "explanation": "The message gives the reason: the container is still running. Stop it, then remove it. restart leaves it running, and rmi works on images, not containers.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "15-16"
            }
          ]
        },
        {
          "id": "q3-image-in-use",
          "topic": "Read the error",
          "prompt": "No container is running, yet Docker will not delete this image. What is the cleanest fix?",
          "code": "docker ps\n# no rows\ndocker rmi campus-web:lab\n# conflict: unable to delete campus-web:lab (must be forced) -\n# container abe83711e07b is using its referenced image",
          "options": [
            "Restart Docker Desktop. docker ps shows no rows, so nothing on this laptop can be using the image.",
            "Run docker logout, because the image is locked by your account.",
            "Find the stopped container with docker ps -a, remove it if it is yours, then run docker rmi again.",
            "Rebuild the image, because only new images can be deleted."
          ],
          "answer": 2,
          "explanation": "A stopped container still refers to its image, and docker ps hides stopped containers. The error names the container. Check it with docker ps -a before you remove it.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "10,15-16"
            }
          ]
        },
        {
          "id": "q3-restart-old-image",
          "topic": "Predict the result",
          "prompt": "The image campus-web:lab contains Version A. Container campus runs from it. You change the page to Version B and continue as below. What do the two cat commands print?",
          "code": "docker build -t campus-web:lab .\ndocker restart campus\ndocker exec campus cat /usr/share/nginx/html/index.html      # first\ndocker run --rm campus-web:lab cat /usr/share/nginx/html/index.html      # second",
          "options": [
            "First: Version A. Second: Version B.",
            "First: Version B. Second: Version B.",
            "First: Version B. Second: Version A.",
            "First: Version A. Second: Version A."
          ],
          "answer": 0,
          "explanation": "The build moves the campus-web:lab tag to a new image. The existing container keeps the image it was created from, even after a restart. A new container uses the new image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "36"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "52"
            }
          ]
        },
        {
          "id": "q3-env-port",
          "topic": "Diagnose from output",
          "prompt": "The API container is Up, but curl gets no HTTP reply. Which change fixes the request?",
          "code": "docker run -d --name api9 -p 127.0.0.1:8090:8080 -e ASPNETCORE_HTTP_PORTS=9090 m18-api:v1\ndocker logs api9\n# Now listening on: http://0.0.0.0:9090\ncurl.exe -i http://127.0.0.1:8090/health\n# no HTTP reply",
          "options": [
            "Open http://127.0.0.1:9090/health without changing the container.",
            "Run docker restart api9 so that Docker detects the new port.",
            "Rebuild the image with a new tag, because -e only works during docker build.",
            "Recreate it with matching ports, for example -p 127.0.0.1:8090:9090."
          ],
          "answer": 3,
          "explanation": "The log shows the app listening on 9090, but Docker forwards host port 8090 to container port 8080. Nothing listens there. Match the container side of -p to the real listening port. Port 9090 is not published on Windows.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "63-64"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "65"
            }
          ]
        },
        {
          "id": "q3-who-can-reach",
          "topic": "Read the PORTS column",
          "prompt": "Both containers run on your laptop. A classmate on the same Wi-Fi wants to open one of them. Your firewall allows the connection. Which one can they reach?",
          "code": "docker ps\nNAMES   PORTS\nweb-a   127.0.0.1:8081->80/tcp\nweb-b   0.0.0.0:8082->80/tcp",
          "options": [
            "Only web-a, at http://127.0.0.1:8081 on their own laptop",
            "Only web-b, at your laptop's IP address and port 8082",
            "Both, because each container listens on port 80",
            "Neither, because Docker can never publish a port outside your laptop"
          ],
          "answer": 1,
          "explanation": "127.0.0.1 accepts connections only from your own laptop. 0.0.0.0 means every network address of the laptop, so other devices can try port 8082. Use 127.0.0.1 in labs unless you want to share.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "8,12"
            }
          ]
        },
        {
          "id": "q3-wrong-context",
          "topic": "Fix the build",
          "prompt": "You are in the Campus_Tracker folder. index.html, nginx.conf and Dockerfile are all inside simple-web. Which command fixes this build?",
          "code": "docker build -t campus-web:lab -f simple-web/Dockerfile .\n# > COPY index.html /usr/share/nginx/html/index.html\n# ERROR: \"/index.html\": not found",
          "options": [
            "docker build -t campus-web:lab -f simple-web/index.html .",
            "docker pull campus-web:lab",
            "docker build --no-cache -t campus-web:lab -f simple-web/Dockerfile .",
            "docker build -t campus-web:lab ./simple-web"
          ],
          "answer": 3,
          "explanation": "The last argument is the build context. With a dot, Docker looks for index.html in Campus_Tracker. Pass ./simple-web so that COPY can find the files. Docker then finds the Dockerfile there too.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "24,55"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "12"
            }
          ]
        },
        {
          "id": "q3-bad-address",
          "topic": "Diagnose from output",
          "prompt": "The API runs on m18-task-net with the alias api. A test from task-web fails. Which command solves the problem without recreating a container?",
          "code": "docker exec task-web wget -qO- http://api:8080/health\n# wget: bad address 'api:8080'\ndocker network inspect m18-task-net\n# Containers: task-api only",
          "options": [
            "docker network create m18-task-net",
            "docker network connect m18-task-net task-web",
            "docker restart task-api",
            "docker port task-api 8080"
          ],
          "answer": 1,
          "explanation": "bad address means the name api could not be resolved. The inspect output shows that task-web is not on the network. Connect it, then repeat the same wget. It should return the status ok JSON.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "13-17,47"
            }
          ]
        },
        {
          "id": "q3-web-alone",
          "topic": "Read the logs",
          "prompt": "Dev starts only the web image from the task tracker. No API container is running. The web container stops within a second. What does the log show?",
          "code": "docker run -d --name web-only -p 127.0.0.1:8083:80 m18-simple-web:v1\ndocker ps -a --filter name=web-only\n# STATUS: Exited (1)\ndocker logs web-only\n# [emerg] host not found in upstream \"api\" in /etc/nginx/conf.d/default.conf:3",
          "options": [
            "Nginx cannot resolve the name api at start-up, so it exits. Run web on a network where api exists.",
            "Port 8083 is busy, so Nginx exits. Choose another host port.",
            "The image has no nginx.conf file, so Nginx exits. Add the file and rebuild the web image.",
            "The API returned an error page, so Nginx exits. Read the API logs."
          ],
          "answer": 0,
          "explanation": "Nginx looks up the name in proxy_pass when it starts. Without a container called api on the same network, the lookup fails and Nginx stops. This is different from a 502, where Nginx runs but cannot get a reply.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "28-30,42"
            }
          ]
        },
        {
          "id": "q3-yaml-nesting",
          "topic": "Fix the YAML",
          "prompt": "Compose rejects this file. Which edit fixes it?",
          "code": "services:\n  api:\n    image: m18-api:v1\n    web:\n      image: nginx:alpine\n\ndocker compose config --quiet\n# validating compose.yaml: services.api.web ...",
          "options": [
            "Move image: m18-api:v1 two spaces to the left so that it lines up with api.",
            "Replace the spaces before web with one tab.",
            "Move web two spaces to the left so that it lines up with api.",
            "Delete the services line so that api and web become top-level keys."
          ],
          "answer": 2,
          "explanation": "The message points to services.api.web, so Compose reads web as a setting of api. Services sit at the same level under services. YAML does not allow tabs for indentation.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "10"
            }
          ]
        },
        {
          "id": "q3-missing-image",
          "topic": "Compose on another PC",
          "prompt": "Maya sends Arun only her compose.yaml. It uses her local image and has no build setting for api. Arun runs it on his PC. What should happen next?",
          "code": "services:\n  api:\n    image: m18-api:v1\n\ndocker compose up -d\n# pull access denied for m18-api, repository does not exist\n# or may require 'docker login'",
          "options": [
            "Arun needs the image itself: build it from Maya's API source, or pull it from a registry she pushed it to.",
            "Arun should run docker compose restart, because the first pull often fails.",
            "Arun should add a ports entry for api, because Compose cannot pull an image for a service without one.",
            "Arun should rename the service to m18-api, because service and image names must match."
          ],
          "answer": 0,
          "explanation": "compose.yaml stores the image name, not the image. Compose does not find m18-api:v1 on Arun's PC, so it tries Docker Hub, where that image is not available. He needs the source or a shared image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "3-4,20"
            }
          ]
        },
        {
          "id": "q3-project-name",
          "topic": "Read the output",
          "prompt": "You started the app a minute ago and Chrome shows the tasks. In the same folder, the second command lists nothing. Why?",
          "code": "cd D:\\GU_docker\\Campus_Tracker\ndocker compose -p m18-bridge up -d\ndocker compose ps\n# NAME   IMAGE   COMMAND   SERVICE   CREATED   STATUS   PORTS\n# (no rows)",
          "options": [
            "The containers have stopped. docker compose ps always lists the running services of every project.",
            "docker compose ps works only after docker compose down.",
            "Without -p, Compose looks for a project named after the folder. Use docker compose -p m18-bridge ps.",
            "compose.yaml needs a ports entry for api before ps can list the services."
          ],
          "answer": 2,
          "explanation": "The project name selects which containers Compose manages. The app belongs to m18-bridge, but the second command uses the default name from the folder. docker compose ls shows the projects that exist.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "22,28"
            }
          ]
        },
        {
          "id": "q3-restart-port",
          "topic": "Predict the result",
          "prompt": "web is published on host port 8080. You edit compose.yaml to use 127.0.0.1:8085:80, save it and run these commands. What does the last command print?",
          "code": "docker compose -p m18-bridge restart web\ndocker compose -p m18-bridge port web 80",
          "options": [
            "127.0.0.1:8085",
            "127.0.0.1:80",
            "Both 127.0.0.1:8080 and 127.0.0.1:8085",
            "127.0.0.1:8080"
          ],
          "answer": 3,
          "explanation": "restart stops and starts the existing container. It does not apply changes from compose.yaml, so the old port stays. Run docker compose -p m18-bridge up -d to apply the new mapping.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47,53"
            }
          ]
        },
        {
          "id": "q3-up-recreates",
          "topic": "Predict the result",
          "prompt": "Both services are running. You change only the host port of web in compose.yaml. Then you run up again. Which container IDs change?",
          "code": "docker compose -p m18-bridge ps -q api     # 7ca6af832e5e\ndocker compose -p m18-bridge ps -q web     # fc10a6435787\n# change only the web port, then save\ndocker compose -p m18-bridge up -d --no-build\n# compare both IDs again",
          "options": [
            "Both IDs change, because up always replaces every container.",
            "Only the web ID changes.",
            "Neither ID changes, because --no-build keeps the old containers.",
            "Only the api ID changes, because api starts before web."
          ],
          "answer": 1,
          "explanation": "up compares the file with the running containers. web has a new setting, so Compose recreates it. api is unchanged, so its container stays. --no-build only stops Compose from building images.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "69-70"
            }
          ]
        },
        {
          "id": "q3-up-but-no-reply",
          "topic": "Diagnose from output",
          "prompt": "Both containers show Up, but the page does not open on port 8085. Study the three results. Where is the fault?",
          "code": "docker compose -p m18-test ps\n# web   Up   80/tcp, 127.0.0.1:8085->81/tcp\ncurl.exe -i http://127.0.0.1:8085/health\n# curl: (52) Empty reply from server\ndocker compose -p m18-test exec web wget -qO- http://api:8080/health\n# {\"status\":\"ok\"}",
          "options": [
            "In the API. It is not ready to answer requests.",
            "In the project network. The web container cannot reach the api container.",
            "In the published port. It forwards to 81, but Nginx listens on 80.",
            "In the browser. It must use port 81 instead of 8085."
          ],
          "answer": 2,
          "explanation": "The wget result proves that the API and the network work. The PORTS column shows 8085 going to 81, where nothing listens. Change the mapping to 8085:80 and run up again. Up only means that the process is running.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "61,65-70"
            }
          ]
        },
        {
          "id": "q3-exec-stopped",
          "topic": "Choose the next command",
          "prompt": "Ravi stopped the project before lunch. Now he wants to list the files in web. He wants to keep the same containers. What should he run first?",
          "code": "docker compose -p m18-bridge exec web ls /usr/share/nginx/html\n# service \"web\" is not running\ndocker compose -p m18-bridge ps -a\n# api   Exited (0)\n# web   Exited (0)",
          "options": [
            "docker compose -p m18-bridge start",
            "docker compose -p m18-bridge down",
            "docker compose -p m18-bridge logs web",
            "docker compose -p m18-bridge config"
          ],
          "answer": 0,
          "explanation": "exec needs a running container. Both containers still exist, so start brings the same ones back. down would remove them, and logs or config would not start anything.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47,51"
            }
          ]
        },
        {
          "id": "q3-who-sent-404",
          "topic": "Trace the 404",
          "prompt": "A tester gets a 404 through Nginx and then tests the API directly. /api/tasks works on both routes. What do these results show?",
          "code": "curl.exe -i http://127.0.0.1:8080/api/task\n# HTTP/1.1 404 Not Found\n# Server: nginx\n# Content-Length: 0\ndocker compose -p m18-bridge exec web wget -qO- http://api:8080/api/task\n# wget: server returned error: HTTP/1.1 404 Not Found",
          "options": [
            "Nginx blocks the request before it reaches the API, because the Server header says nginx.",
            "The API container has stopped, so Nginx returns 404 in its place.",
            "index.html is missing from the web image, so every path returns 404.",
            "Nginx forwards the request, but the API has no /api/task route. Use /api/tasks."
          ],
          "answer": 3,
          "explanation": "The direct test skips the Nginx proxy and still gets 404, so the API itself does not know this path. The Server header names Nginx because the reply passes through it. A stopped API would not give this 404.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "28-30"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "38-41"
            }
          ]
        },
        {
          "id": "q3-down-one-project",
          "topic": "Predict the result",
          "prompt": "Two Compose projects are running: m18-bridge on 8080 and m18-bridge-bad on 8085. You run the first command below. What do the next two commands show?",
          "code": "docker compose -p m18-bridge-bad -f compose.bad.yaml down\ndocker compose ls -a\ndocker image ls",
          "options": [
            "No projects are listed, because both projects use the same images. The images are still there.",
            "Only m18-bridge is listed as a project. The images used by both projects are still there.",
            "m18-bridge-bad is listed as exited(2). The images are still there.",
            "Only m18-bridge is listed as a project. The images used by m18-bridge-bad are gone."
          ],
          "answer": 1,
          "explanation": "down removes the containers and default network of the selected project only. The other project keeps running. Images stay unless you ask Compose to remove them.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47,73-74"
            }
          ]
        }
      ]
    },
    {
      "id": "docker-quiz-4",
      "version": "1",
      "title": "Quiz 4 - Build and run it yourself",
      "pass_percent": 70,
      "lab": true,
      "intro": "Do 10 short tasks on your own laptop, from Hands-on Parts 1 to 5. After each task, run its check command. It looks at your real containers and prints an 8-character answer. Type that answer here. No screenshots or paragraphs are needed.",
      "setup": [
        "Finish Hands-on Parts 1 to 5 first. Open Docker Desktop and Windows PowerShell.",
        "Get the app files for tasks 5 to 10. Run the commands below. They make the folder D:\\GU_docker\\Q4 and put api and simple-web inside it. If you have no D: drive, use C: in the first two commands.",
        "Work only inside Q4. Names in this quiz start with q4-, so your earlier containers stay safe."
      ],
      "starter": {
        "url": "https://vipulshahi-ai.github.io/hcl-training-portal/labs/q4-files.zip",
        "command": "New-Item -ItemType Directory -Force D:\\GU_docker\\Q4\ncd D:\\GU_docker\\Q4\nInvoke-WebRequest -UseBasicParsing https://vipulshahi-ai.github.io/hcl-training-portal/labs/q4-files.zip -OutFile q4-files.zip\nExpand-Archive q4-files.zip -DestinationPath .",
        "note": "You need api\\Program.cs from this ZIP for task 5. Tasks 6 to 10 use the image you build in task 5. If Q4 already has your own api and simple-web folders, skip this."
      },
      "questions": [
        {
          "id": "q4-serve",
          "topic": "Part 1 \u00b7 Web server",
          "kind": "CHECK",
          "check": "1",
          "prompt": "Serve your own page with Python",
          "steps": [
            "Create D:\\GU_docker\\Q4\\site\\index.html. Put {{CODE}} inside an h1 heading.",
            "From the site folder, start the Python web server on port 8081.",
            "Leave it running. Run the check in a second PowerShell window.",
            "After the check passes, stop the server with Ctrl+C."
          ],
          "code": "",
          "help": "Hands-on Part 1, page 26",
          "options": [],
          "explanation": "The browser and the checker both send an HTTP request to port 8081. The file reaches them only while your server runs."
        },
        {
          "id": "q4-mount",
          "topic": "Part 2 \u00b7 Bind mount",
          "kind": "CHECK",
          "check": "2",
          "prompt": "Show the same page from an Nginx container",
          "steps": [
            "Run a container named q4-mount from nginx:alpine, in the background.",
            "Mount your site\\index.html read-only at /usr/share/nginx/html/index.html.",
            "Publish it on 127.0.0.1:8091. Nginx listens on port 80."
          ],
          "code": "",
          "help": "Hands-on Part 2, page 64",
          "options": [],
          "explanation": "The mount connects your Windows file to the container. -p connects Windows port 8091 to container port 80."
        },
        {
          "id": "q4-lifecycle",
          "topic": "Part 2 \u00b7 Container lifecycle",
          "kind": "CHECK",
          "check": "3",
          "prompt": "Edit the page, then stop and start the container",
          "steps": [
            "Open site\\index.html in Notepad. Change the heading text to: {{CODE}} edited",
            "Stop q4-mount. Then start the same container again. Do not remove it.",
            "Open http://127.0.0.1:8091 and see your edit."
          ],
          "code": "",
          "help": "Hands-on Part 2, pages 65 and 67",
          "options": [],
          "explanation": "A bind mount reads the file from Windows, so an edit needs no build. Stop and start keep the same container."
        },
        {
          "id": "q4-html-image",
          "topic": "Part 3 \u00b7 Your own image",
          "kind": "CHECK",
          "check": "4",
          "prompt": "Build two versions of an HTML image",
          "steps": [
            "Make a new folder Q4\\html with an index.html and a Dockerfile. Start from nginx:alpine and COPY your page.",
            "Put {{CODE}} v1 in the heading. Build the image q4-html:v1.",
            "Change the heading to {{CODE}} v2. Build the image q4-html:v2.",
            "Keep both images."
          ],
          "code": "",
          "help": "Hands-on Part 3, pages 80 to 82",
          "options": [],
          "explanation": "COPY stores the page inside the image at build time. The old image keeps the old page."
        },
        {
          "id": "q4-api-code",
          "topic": "Part 3 \u00b7 C# code",
          "kind": "CHECK",
          "check": "5",
          "prompt": "Add a task and a new endpoint to the C# API",
          "steps": [
            "Edit Q4\\api\\Program.cs. Keep the three old tasks. Add task 4 with the exact title {{CODE}}. Choose true or false for it.",
            "Add a GET endpoint /api/summary. It must return total, done and pending as numbers, counted from the tasks array.",
            "Build the image q4-api:v1 from the api folder."
          ],
          "code": "{\"total\":4,\"done\":2,\"pending\":2}",
          "help": "Hands-on Part 3, pages 85a, 85b and 89b",
          "options": [],
          "explanation": "The checker starts your image, reads /api/tasks and compares it with /api/summary."
        },
        {
          "id": "q4-stages",
          "topic": "Part 3 \u00b7 Build stages",
          "kind": "CHECK",
          "check": "6",
          "prompt": "Build the SDK stage and compare it with your API image",
          "steps": [
            "Use the same api folder and Dockerfile. Build only the build stage as q4-sdk:v1.",
            "Keep q4-api:v1 from the last task.",
            "List both images and compare their sizes."
          ],
          "code": "",
          "help": "Hands-on Part 3, pages 92 and 92b",
          "options": [],
          "explanation": "--target build stops at the SDK stage. The final image has only the runtime and your published files, so it is smaller."
        },
        {
          "id": "q4-network",
          "topic": "Part 4 \u00b7 Docker network",
          "kind": "CHECK",
          "check": "7",
          "prompt": "Run your API on a private network",
          "steps": [
            "Create a network named q4-net.",
            "Run a container named q4-task-api from q4-api:v1 on q4-net. Give it the network alias api.",
            "Do not publish any Windows port for it."
          ],
          "code": "",
          "help": "Hands-on Part 4, pages 29 and 30",
          "options": [],
          "explanation": "Containers on the same network reach the API at http://api:8080. They do not need a Windows port."
        },
        {
          "id": "q4-proxy",
          "topic": "Part 4 \u00b7 Nginx and the API",
          "kind": "CHECK",
          "check": "8",
          "prompt": "Connect your web page to your API",
          "steps": [
            "In Q4\\simple-web\\index.html, change the h1 heading to {{CODE}}. Keep the JavaScript.",
            "Build the image q4-web:v1 from simple-web.",
            "Run a container named q4-task-web from it on q4-net. Publish it on 127.0.0.1:8092.",
            "Open the page. You should see your heading and four tasks."
          ],
          "code": "",
          "help": "Hands-on Part 4, pages 28 and 33",
          "options": [],
          "explanation": "Nginx serves the page and forwards /api/ to api:8080. The browser uses only port 8092."
        },
        {
          "id": "q4-compose",
          "topic": "Part 5 \u00b7 Docker Compose",
          "kind": "CHECK",
          "check": "9",
          "prompt": "Start the same app with one Compose file",
          "steps": [
            "Write Q4\\compose.yaml with two services: api and web.",
            "api uses the image q4-api:v1. web builds ./simple-web, uses the image name q4-web:v1 and starts after api.",
            "Publish only web, on 127.0.0.1:8093.",
            "Start it with the project name q4-app: docker compose -p q4-app up -d"
          ],
          "code": "",
          "help": "Hands-on Part 5, the complete compose.yaml page and Steps 8 to 9",
          "options": [],
          "explanation": "Compose creates the network and both containers from one file. The service name api replaces the network alias."
        },
        {
          "id": "q4-repair",
          "topic": "Part 5 \u00b7 Find the faults",
          "kind": "CHECK",
          "check": "10",
          "prompt": "Repair a broken Compose file",
          "steps": [
            "Make a new folder Q4\\fix. Save the file below in it as compose.yaml.",
            "Start it with the project name q4-fix. Read each error and the web logs.",
            "It has three faults. Fix them all, then run up -d again. Do not change nginx.conf or any image.",
            "The app must work on 127.0.0.1:8094."
          ],
          "code": "services:\n  backend:\n    image: q4-api:v2\n  web:\n    image: q4-web:v1\n    ports:\n      - \"127.0.0.1:8094:8080\"\n    depends_on:\n      - backend",
          "help": "Hands-on Part 5, Steps 21 to 27",
          "options": [],
          "explanation": "The image tag v2 does not exist. Nginx looks for a service named api, not backend. Nginx listens on port 80, not 8080."
        }
      ]
    },
    {
      "id": "docker-quiz-4-reflection",
      "version": "1",
      "title": "Quiz 4 reflection - Break it, see it, fix it",
      "pass_percent": 85,
      "lab": true,
      "intro": "Try four small experiments on the q4-app project you built in Quiz 4, task 9. After each one, run the check while the app is in that state. Then choose what you saw. No paragraphs are needed.",
      "setup": [
        "Finish Quiz 4, task 9 first. Your page must open at http://127.0.0.1:8093.",
        "Work in D:\\GU_docker\\Q4. Use docker compose -p q4-app for every Compose command.",
        "Do the experiments in order."
      ],
      "questions": [
        {
          "id": "r4-stop",
          "topic": "Experiment 1 \u00b7 Stop the API",
          "kind": "CHECK",
          "check": "r1",
          "prompt": "Stop only the api service",
          "steps": [
            "Stop the api service. Leave web running.",
            "Refresh the page in Chrome and look at the task list.",
            "Run the check while api is stopped. It can take a minute.",
            "Then start api again. If the tasks do not return, restart web."
          ],
          "code": "",
          "help": "Hands-on Part 5, Steps 16 and 17",
          "options": [],
          "explanation": "Nginx and the API are separate containers. One can fail while the other works."
        },
        {
          "id": "r4-stop-why",
          "topic": "Experiment 1 \u00b7 What you saw",
          "prompt": "What did Chrome show while api was stopped?",
          "code": "",
          "options": [
            "Nothing opened. The browser could not connect.",
            "The heading loaded, but the tasks did not.",
            "The heading and all four tasks loaded as usual.",
            "The default Nginx welcome page opened."
          ],
          "answer": 1,
          "explanation": "Nginx still sent index.html. Its request to api:8080 failed, so the page showed an error in place of the tasks."
        },
        {
          "id": "r4-port",
          "topic": "Experiment 2 \u00b7 Use a wrong port",
          "kind": "CHECK",
          "check": "r2",
          "prompt": "Point port 8093 at the wrong container port",
          "steps": [
            "In Q4\\compose.yaml, change the web port from 8093:80 to 8093:81. Run up -d.",
            "Open the page. Look at docker compose -p q4-app ps -a too.",
            "Run the check while the port is wrong.",
            "Change 81 back to 80. Run up -d again."
          ],
          "code": "",
          "help": "Hands-on Part 5, Steps 21 to 27",
          "options": [],
          "explanation": "Compose recreates only the service whose settings changed. Here that is web."
        },
        {
          "id": "r4-port-why",
          "topic": "Experiment 2 \u00b7 What you saw",
          "prompt": "The page failed. What did docker compose ps -a show for web?",
          "code": "",
          "options": [
            "Exited, because Nginx crashed on the wrong port.",
            "Created, because Compose refused to start it.",
            "web was missing from the list.",
            "Up. The container ran, but nothing listened on port 81."
          ],
          "answer": 3,
          "explanation": "Up means the main process runs. It does not prove that the port mapping is right. Always test the page too."
        },
        {
          "id": "r4-build",
          "topic": "Experiment 3 \u00b7 Change the page",
          "kind": "CHECK",
          "check": "r3",
          "prompt": "Change the heading and make it appear",
          "steps": [
            "In simple-web\\index.html, change the heading to: {{CODE}} new",
            "Run up -d without any other option. Refresh with Ctrl+F5 and look at the heading.",
            "Now find the option that makes your new heading appear. Run it.",
            "Run the check when the page shows the new heading."
          ],
          "code": "",
          "help": "Hands-on Part 5, Step 9",
          "options": [],
          "explanation": "up -d --build builds the web image again, then recreates web."
        },
        {
          "id": "r4-build-why",
          "topic": "Experiment 3 \u00b7 What you saw",
          "prompt": "What did the page show after the first up -d, before you used the extra option?",
          "code": "",
          "options": [
            "The old heading. The running image still held the old file.",
            "The new heading. Compose reads index.html from Windows each time.",
            "An error, because the file and the image did not match.",
            "An empty page until the API restarted."
          ],
          "answer": 0,
          "explanation": "COPY stored the old page in the image. Compose does not rebuild an existing image unless you ask."
        },
        {
          "id": "r4-down",
          "topic": "Experiment 4 \u00b7 Start again",
          "kind": "CHECK",
          "check": "r4",
          "prompt": "Remove the whole app and bring it back",
          "steps": [
            "Write down both container IDs: docker compose -p q4-app ps -aq",
            "Remove the project with down. Then start it with up -d.",
            "List the container IDs again and compare them.",
            "Run the check."
          ],
          "code": "",
          "help": "Hands-on Part 5, Steps 19 and 20",
          "options": [],
          "explanation": "down removes the containers and the network. up creates them again from the images."
        },
        {
          "id": "r4-down-why",
          "topic": "Experiment 4 \u00b7 What you saw",
          "prompt": "What was different after down and up -d?",
          "code": "",
          "options": [
            "Nothing. The container IDs stayed the same.",
            "The images were gone, so Docker built them again.",
            "Both container IDs were new. The images and your heading stayed the same.",
            "The page went back to the old heading."
          ],
          "answer": 2,
          "explanation": "Containers are temporary. Your images and source files keep the work."
        }
      ]
    }
  ],
  "short_activities": [
    {
      "id": "docker-web-check",
      "milestone_id": "m18-part1",
      "version": "1",
      "title": "Check web and Docker",
      "steps": [
        "Open Hands-on Part 1. Create your own index.html.",
        "Open the page as a file. Then use an HTTP server.",
        "Check Docker Client, Server and Linux-container mode.",
        "Paste one command and its result. Answer three questions."
      ],
      "commands": [
        "docker version",
        "docker info --format \"{{.OSType}}\""
      ],
      "questions": [
        {
          "id": "web-http",
          "prompt": "What changes when you use an HTTP URL instead of file://?",
          "options": [
            "The browser sends a request to a server.",
            "Docker builds an image.",
            "The browser runs the C# API."
          ],
          "answer": 0,
          "explanation": "HTTP contacts a server. file:// opens a local file.",
          "code": ""
        },
        {
          "id": "web-daemon",
          "prompt": "Docker shows this error. What should you check first?",
          "options": [
            "Rename the HTML file.",
            "Check that Docker is running and the selected context is correct.",
            "Delete every image."
          ],
          "answer": 1,
          "explanation": "Check Docker and its selected context. A client version alone does not show a working server.",
          "code": "Cannot connect to the Docker daemon"
        },
        {
          "id": "web-port",
          "prompt": "Your web server listens on host port 8080. Which URL uses it?",
          "options": [
            "http://127.0.0.1:80",
            "file://8080",
            "http://127.0.0.1:8080"
          ],
          "answer": 2,
          "explanation": "The number after the host selects the server port.",
          "code": ""
        }
      ],
      "require_command_log": true,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Own HTTP/command result 0.4; Docker readiness or clear blocker 0.4; quick-check understanding 0.2."
    },
    {
      "id": "docker-container-check",
      "milestone_id": "m18-part2",
      "version": "1",
      "title": "Run your first container",
      "steps": [
        "Follow Hands-on Part 2. Run Nginx with your own HTML.",
        "Open the page through the guide\u2019s host port.",
        "Check the ports and read-only bind mount.",
        "Stop and start your own lab container.",
        "Paste one command and its result. Answer three questions."
      ],
      "commands": [
        "docker ps",
        "docker ps -a --filter status=exited"
      ],
      "questions": [
        {
          "id": "container-ps",
          "prompt": "What does docker ps show by default?",
          "options": [
            "Running containers.",
            "Every image on the laptop.",
            "Only stopped containers."
          ],
          "answer": 0,
          "explanation": "docker ps lists running containers. Add -a to include other container states.",
          "code": "docker ps"
        },
        {
          "id": "container-filter",
          "prompt": "What does this filter select?",
          "options": [
            "Containers with any open port.",
            "Containers with status exited.",
            "Images that use Nginx."
          ],
          "answer": 1,
          "explanation": "--filter limits the results. status=exited selects stopped containers in that state.",
          "code": "docker ps -a --filter status=exited"
        },
        {
          "id": "container-port",
          "prompt": "Which port should the browser use on this laptop?",
          "options": [
            "80",
            "127",
            "8080"
          ],
          "answer": 2,
          "explanation": "The mapping uses host IP:host port:container port. Open host port 8080.",
          "code": "-p 127.0.0.1:8080:80"
        }
      ],
      "require_command_log": true,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Container and port evidence 0.5; lifecycle result 0.3; quick-check understanding 0.2."
    },
    {
      "id": "docker-image-check",
      "milestone_id": "m18-part3",
      "version": "1",
      "title": "Build images and a C# API",
      "steps": [
        "Follow Hands-on Part 3. Build your own HTML image.",
        "Edit the HTML. Rebuild the image and recreate its container.",
        "Build the C# API with the guide\u2019s SDK and runtime stages.",
        "Check /health and /api/tasks.",
        "Paste one build command or endpoint result. Answer three questions."
      ],
      "commands": [
        "docker images",
        "docker ps"
      ],
      "questions": [
        {
          "id": "image-copy",
          "prompt": "You edit index.html after this build. How do you update the container\u2019s page?",
          "options": [
            "Rebuild the image and recreate the container.",
            "Refresh Chrome only.",
            "Run docker logs only."
          ],
          "answer": 0,
          "explanation": "COPY takes files at build time. Rebuild and recreate to use the changed file.",
          "code": "COPY index.html /usr/share/nginx/html/index.html"
        },
        {
          "id": "image-sdk",
          "prompt": "The runtime stage reports this error. Where should dotnet build run?",
          "options": [
            "Inside Chrome.",
            "In the SDK build stage.",
            "In the Nginx web container."
          ],
          "answer": 1,
          "explanation": "Use the SDK to build. Use a compatible runtime to run the published output.",
          "code": "No .NET SDKs were found."
        },
        {
          "id": "image-host-port",
          "prompt": "The API works inside its container. This mapping uses host port 8082. Which host URL checks health?",
          "options": [
            "http://127.0.0.1:80/health",
            "http://127.0.0.1:8080/health",
            "http://127.0.0.1:8082/health"
          ],
          "answer": 2,
          "explanation": "The host uses port 8082. Docker forwards it to container port 8080.",
          "code": "127.0.0.1:8082->8080/tcp"
        }
      ],
      "require_command_log": true,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Image and rebuild result 0.5; API/build result 0.8; diagnosis 0.5; reproducible command 0.2."
    },
    {
      "id": "docker-network-check",
      "milestone_id": "m18-docker",
      "version": "1",
      "title": "Connect the task tracker",
      "steps": [
        "Follow Hands-on Part 4. Create a shared Docker network.",
        "Start the API with alias api. Keep its host port closed.",
        "Start Nginx on that network. Use api:8080 as the upstream.",
        "Check the webpage, /api/tasks and /health.",
        "Paste one command/result. Add your source file or GitHub link."
      ],
      "commands": [
        "docker ps",
        "docker network ls"
      ],
      "questions": [
        {
          "id": "network-localhost",
          "prompt": "Nginx runs in the web container. Why does this upstream fail to reach the separate API?",
          "options": [
            "localhost points to the web container itself.",
            "Docker blocks all HTTP requests.",
            "The browser must compile C#."
          ],
          "answer": 0,
          "explanation": "Use api:8080 on the shared network. localhost points to the container making the request.",
          "code": "proxy_pass http://localhost:8080;"
        },
        {
          "id": "network-internal",
          "prompt": "The API has no host port mapping. How can Nginx reach it?",
          "options": [
            "Publish every API port to the internet.",
            "Use api:8080 on the shared Docker network.",
            "Read the API source file in Chrome."
          ],
          "answer": 1,
          "explanation": "Containers on the shared network can use the API alias and internal port.",
          "code": ""
        },
        {
          "id": "network-502",
          "prompt": "The HTML loads, but /api/tasks returns 502. What should you check first?",
          "options": [
            "Delete the HTML file.",
            "Change every port at random.",
            "Check API status, logs and the shared network."
          ],
          "answer": 2,
          "explanation": "Static files can load while the upstream API fails. Check the API and its network path first.",
          "code": ""
        }
      ],
      "require_command_log": true,
      "require_artifact": true,
      "next_goal_options": [],
      "course_rubric": "Connected app checks 1.2; network and proxy understanding 0.8; diagnosis 0.7; own source 0.3."
    },
    {
      "id": "docker-reflection-check",
      "milestone_id": "m18-reflection",
      "version": "1",
      "title": "Review common mistakes",
      "steps": [
        "Think about your work in Parts 1\u20134.",
        "Answer three short scenarios.",
        "Choose what you will practise next."
      ],
      "commands": [],
      "questions": [
        {
          "id": "reflection-port",
          "prompt": "Your host port 8080 is busy. What is a safe next step?",
          "options": [
            "Use another free host port, such as 8081.",
            "Stop every student\u2019s container.",
            "Delete Docker."
          ],
          "answer": 0,
          "explanation": "Choose a free host port. Leave unrelated containers and services alone.",
          "code": ""
        },
        {
          "id": "reflection-files",
          "prompt": "You remove your lab container. What happens to the HTML in its bind-mounted host folder?",
          "options": [
            "Docker always deletes it.",
            "The host file stays in its folder.",
            "Docker converts it into C#."
          ],
          "answer": 1,
          "explanation": "The host folder is separate from the container. Removing the container does not remove that host file.",
          "code": ""
        },
        {
          "id": "reflection-evidence",
          "prompt": "Your API check fails. What should you share with your teacher?",
          "options": [
            "Only a copied success screenshot.",
            "A claim that the guide worked.",
            "Your command, real error and the check you tried next."
          ],
          "answer": 2,
          "explanation": "Share the real result. It helps your teacher find the cause and plan the next check.",
          "code": ""
        }
      ],
      "require_command_log": false,
      "require_artifact": false,
      "next_goal_options": [
        "Docker commands and filters",
        "Ports and HTTP requests",
        "Images and build stages",
        "Networks and proxy errors"
      ],
      "course_rubric": "Common-error choice 1; container/files choice 1; honest debugging choice and next goal 1."
    },
    {
      "id": "docker-release-check",
      "milestone_id": "m18-pipeline",
      "version": "1",
      "title": "Check a release plan",
      "steps": [
        "Read the CI/CD and Kubernetes guide.",
        "Use your Part 4 app as the example.",
        "Answer four short scenarios. You do not need a cloud account."
      ],
      "commands": [],
      "questions": [
        {
          "id": "release-gate",
          "prompt": "The image builds, but a behaviour test fails. What should the pipeline do?",
          "options": [
            "Stop the release. Fix the problem and rerun the checks.",
            "Publish because the build passed.",
            "Delete the test log."
          ],
          "answer": 0,
          "explanation": "A failed behaviour test must block release. Build success does not prove correct behaviour.",
          "code": ""
        },
        {
          "id": "release-order",
          "prompt": "Which release order makes sense?",
          "options": [
            "Deploy \u2192 ignore tests \u2192 build.",
            "Build and test \u2192 publish \u2192 deploy \u2192 check health.",
            "Publish \u2192 write source \u2192 skip health checks."
          ],
          "answer": 1,
          "explanation": "Build and test first. Check the deployed app before you accept the release.",
          "code": ""
        },
        {
          "id": "release-rollback",
          "prompt": "A new deployment fails its health check. What should the plan include?",
          "options": [
            "Keep sending traffic to the failed version.",
            "Remove every previous image.",
            "Restore the known working version and investigate."
          ],
          "answer": 2,
          "explanation": "Keep a known working version and a clear rollback step.",
          "code": ""
        },
        {
          "id": "release-service",
          "prompt": "Which Kubernetes object gives stable network access to matching Pods?",
          "options": [
            "Service.",
            "Dockerfile.",
            "Git commit."
          ],
          "answer": 0,
          "explanation": "A Service gives stable access to selected Pods. A Deployment manages replicas and rollout.",
          "code": ""
        }
      ],
      "require_command_log": false,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Test-gate decision 3; release order 2; rollback choice 3; Service role 2."
    }
  ]
};
