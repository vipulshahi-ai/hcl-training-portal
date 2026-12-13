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
  ]
};
