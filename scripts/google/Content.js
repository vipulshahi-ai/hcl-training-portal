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
      "title": "Docker practice quiz - final resources",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-module18-final",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Open the 20-question practice quiz based on final Hands-on Parts 1-4 and the conceptual guides. Answers are checked automatically on the server. All attempts, scores and feedback are saved. Score at least 14/20 (70%) to complete this practice checkpoint; retry to improve. Your best matching-version attempt determines completion, while your latest attempt is also shown. Practice scores add no faculty-reviewed course marks.",
      "rubric": "Automatic objective feedback. Completion requires at least 70% on this quiz/version; faculty-reviewed course contribution is zero.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4",
        "m18-docker-guide",
        "m18-cicd-guide"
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
    }
  ],
  "quizzes": [
    {
      "id": "docker-module18-final",
      "version": "1",
      "title": "Module 18 - Docker foundations and connected tracker",
      "pass_percent": 70,
      "questions": [
        {
          "id": "final-http",
          "topic": "Part 1 - HTTP",
          "prompt": "What changes when you open your page through http://127.0.0.1:8080 instead of file://?",
          "options": [
            "The browser sends an HTTP request to a server listening on a host port",
            "The HTML becomes a Docker image automatically",
            "Chrome runs the C# API inside the page"
          ],
          "answer": 0,
          "explanation": "file:// reads a local file; HTTP contacts a listening server. Serving a file does not itself containerize it."
        },
        {
          "id": "final-engine",
          "topic": "Part 1 - Docker setup",
          "prompt": "docker --version prints a client version. What further evidence supports readiness to run the guide's Linux containers?",
          "options": [
            "Only a screenshot of the desktop icon",
            "Docker Client and Server respond and the engine reports Linux containers",
            "The HTML file has a .html extension"
          ],
          "answer": 1,
          "explanation": "A client installation alone does not prove the daemon is running. Check client/server connectivity and the Linux engine."
        },
        {
          "id": "final-loopback",
          "topic": "Part 2 - Ports",
          "prompt": "What does -p 127.0.0.1:8080:80 publish?",
          "options": [
            "Container port 8080 on every host interface at port 80",
            "Every API port to the campus network",
            "Host loopback port 8080 forwards to container port 80"
          ],
          "answer": 2,
          "explanation": "The mapping is host IP:host port:container port. Binding 127.0.0.1 limits normal access to the local host."
        },
        {
          "id": "final-mount",
          "topic": "Part 2 - Files",
          "prompt": "Your HTML is bind-mounted read-only into Nginx. Where is the original source file?",
          "options": [
            "In the mapped host folder; the mount exposes it to the container",
            "Only in a newly created C# DLL",
            "In the Docker daemon's command history"
          ],
          "answer": 0,
          "explanation": "A bind mount exposes a host path. Read-only restricts container-side writes; it does not move the source into an image layer."
        },
        {
          "id": "final-stop",
          "topic": "Part 2 - Lifecycle",
          "prompt": "After docker stop on your lab container, which statement is correct?",
          "options": [
            "The image and the host source are always deleted",
            "The stopped container still exists until it is removed",
            "Every other container is stopped too"
          ],
          "answer": 1,
          "explanation": "Stopping ends the container's running process. Removing the named container is a separate action; images and host files are separate objects."
        },
        {
          "id": "final-remove",
          "topic": "Part 2 - Lifecycle",
          "prompt": "You remove only your stopped Nginx lab container. What normally remains?",
          "options": [
            "No Docker images or host HTML files",
            "Only its running process",
            "The image and the bind-mounted host files"
          ],
          "answer": 2,
          "explanation": "Removing a container does not by itself remove its image or delete files in a host bind-mount directory."
        },
        {
          "id": "final-independence",
          "topic": "Part 3 - Images",
          "prompt": "Two named containers start from the same Nginx image with different host ports. Why can both run?",
          "options": [
            "They are separate container instances and use distinct published host ports",
            "An image can contain only one process across all containers",
            "The second container replaces the first image automatically"
          ],
          "answer": 0,
          "explanation": "An image can create multiple independent containers. Each has its own writable layer and network configuration."
        },
        {
          "id": "final-copy",
          "topic": "Part 3 - Rebuild",
          "prompt": "Your Dockerfile COPYs index.html into an image and no bind mount is used. You edit the host HTML. What updates the deployed page?",
          "options": [
            "Refresh Chrome only",
            "Rebuild the image and recreate the web container from that image",
            "Run docker logs without changing the image"
          ],
          "answer": 1,
          "explanation": "COPY captures files at build time. Host edits do not rewrite the existing image or the running container."
        },
        {
          "id": "final-build-context",
          "topic": "Part 3 - Build",
          "prompt": "What does the build context supply to a Docker build?",
          "options": [
            "All passwords stored on the student laptop",
            "The process list of every running container",
            "The allowed source files that COPY can use, subject to .dockerignore"
          ],
          "answer": 2,
          "explanation": "The build context supplies files to the builder. Use the intended project directory and exclude secrets and unnecessary files."
        },
        {
          "id": "final-multistage",
          "topic": "Part 3 - C# API",
          "prompt": "Why use an SDK build stage and an ASP.NET runtime stage for the guide's API?",
          "options": [
            "Compile/publish with the SDK and copy the published output into a suitable runtime image",
            "The browser compiles C# instead of the SDK",
            "A runtime stage removes the need to test the API"
          ],
          "answer": 0,
          "explanation": "The SDK builds the project; the compatible runtime runs its published output. Multi-stage builds can avoid shipping the full SDK."
        },
        {
          "id": "final-tests",
          "topic": "Part 3 - Verification",
          "prompt": "The API image built successfully. What is the stronger next verification?",
          "options": [
            "Assume every endpoint works because compilation passed",
            "Run it and test /health and /api/tasks against expected responses",
            "Compare only the exact image size printed in the PDF"
          ],
          "answer": 1,
          "explanation": "A successful build is not a behavior test. Run the service and compare actual endpoint responses with expectations."
        },
        {
          "id": "final-alias",
          "topic": "Part 4 - Networking",
          "prompt": "Inside the web container, why does Nginx use http://api:8080 rather than http://localhost:8080 for the upstream?",
          "options": [
            "localhost always means the Windows host",
            "api is a special public internet address",
            "The shared Docker network resolves the API alias; localhost refers to the web container itself"
          ],
          "answer": 2,
          "explanation": "Containers have separate network namespaces. On the user-defined network, the API alias identifies the API container."
        },
        {
          "id": "final-no-host-api",
          "topic": "Part 4 - Networking",
          "prompt": "The API has no published host port. How can Nginx still contact it?",
          "options": [
            "Both containers share the user-defined network and Nginx connects to api:8080",
            "Chrome opens the API's C# source file directly",
            "Every container port is automatically public on Windows"
          ],
          "answer": 0,
          "explanation": "Container-to-container communication uses the shared network and internal listening port; host publication is a separate operation."
        },
        {
          "id": "final-javascript",
          "topic": "Part 4 - Browser",
          "prompt": "Which component executes the frontend JavaScript that calls fetch('/api/tasks')?",
          "options": [
            "The Docker image tag",
            "The browser; Nginx serves the JavaScript file and proxies the request",
            "The .dockerignore parser"
          ],
          "answer": 1,
          "explanation": "The browser executes client JavaScript. A relative /api/tasks request goes to the page's origin, where Nginx forwards the configured API path."
        },
        {
          "id": "final-api-failure",
          "topic": "Part 4 - Diagnosis",
          "prompt": "Nginx remains running but the API stops. Which observation is plausible?",
          "options": [
            "All copied HTML disappears from the image",
            "The browser starts the API automatically",
            "Static HTML still loads, while a fresh API task request fails"
          ],
          "answer": 2,
          "explanation": "Static serving and upstream API requests are separate paths. Diagnose the failing path using network membership, logs and health/API checks."
        },
        {
          "id": "final-three-checks",
          "topic": "Part 4 - Verification",
          "prompt": "Why check the webpage, /api/tasks and /health separately?",
          "options": [
            "They exercise static serving, application data and health routing; one success does not prove all three",
            "They must always return identical HTML",
            "Checking the webpage proves all future API requests work"
          ],
          "answer": 0,
          "explanation": "Separate checks isolate static, application and health behavior and help locate a proxy or upstream problem."
        },
        {
          "id": "final-compose",
          "topic": "Conceptual guide - Compose",
          "prompt": "What would Compose add to the manual two-container setup?",
          "options": [
            "Replace the need for application images and Dockerfiles entirely",
            "Declare and manage service/network configuration together; readiness still needs appropriate checks",
            "Compile every programming language without tools"
          ],
          "answer": 1,
          "explanation": "Compose manages declared services and related configuration. It does not replace application builds or guarantee that a service is healthy merely because it started."
        },
        {
          "id": "final-ci",
          "topic": "Conceptual guide - CI/CD",
          "prompt": "A behavior test fails in your proposed release pipeline. What should happen before release?",
          "options": [
            "Ignore it if the image has a short name",
            "Publish first and delete the logs",
            "Block release, inspect the evidence, fix the issue and rerun the relevant checks"
          ],
          "answer": 2,
          "explanation": "A failed quality gate should prevent release until the issue is understood and corrected. Build success alone does not override failing behavior tests."
        },
        {
          "id": "final-kubernetes",
          "topic": "Conceptual guide - Kubernetes",
          "prompt": "Which mapping is correct?",
          "options": [
            "Pod: running workload unit; Deployment: desired replicas/rollouts; Service: stable network access to matching Pods",
            "Pod: source repository; Deployment: PDF file; Service: image compiler",
            "Service: guaranteed persistent database for all Pods"
          ],
          "answer": 0,
          "explanation": "Pods host containers, Deployments manage desired state and rollout, and Services provide stable access to selected Pods. These are distinct responsibilities."
        },
        {
          "id": "final-honesty",
          "topic": "Evidence and reflection",
          "prompt": "Your release pipeline is a design exercise and you did not deploy to Kubernetes. What should the submission say?",
          "options": [
            "Claim a deployment succeeded because the guide shows one",
            "Clearly label the proposed steps and distinguish them from checks you actually ran",
            "Omit all failing checks and blockers"
          ],
          "answer": 1,
          "explanation": "Evidence must distinguish observed results from plans. A proposed pipeline can be assessed honestly without inventing deployment output."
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
