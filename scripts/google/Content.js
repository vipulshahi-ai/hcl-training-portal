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
      "title": "Docker & Docker Compose \u2014 illustrated guide",
      "kind": "Guide",
      "version": "35",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1_Illustrated_Beginner_Guide_v35.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 3438555,
      "sha256": "10fcaa4356febd4c8427cd4853b97f732b8369ea5e38b86c2c7891807f8858cb",
      "published": true,
      "file_id": "1D3o9D5sLiYS9KpfM0ciEXU60XK51ttsn",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1a",
      "module_id": "m18",
      "session_order": 20,
      "title": "Web foundations & Docker setup \u2014 classroom slides",
      "kind": "Presentation",
      "version": "2",
      "format": "PPTX",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1A_Classroom_Delivery_v2.pptx",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 752007,
      "sha256": "10a6137da231085e3455593363ab1c0ba5f7e37171f64ca46b7b0349d49fcf08",
      "published": true,
      "file_id": "1Y6zpcb5aQSi0l5Jr6LXjZvCHh3Bu3888",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1a-pdf",
      "module_id": "m18",
      "session_order": 21,
      "title": "Web foundations & Docker setup \u2014 slide PDF",
      "kind": "Presentation",
      "version": "2",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1A_Classroom_Delivery_v2.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 614404,
      "sha256": "3a568f022451d1e9462e3e48dba3cfbc446fa18adf32200297bc8097f25d44bb",
      "published": true,
      "file_id": "1dZ-9wkvlRVIHx5QRB6V_4WFyx-gMOauk",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-hands-1",
      "module_id": "m18",
      "session_order": 30,
      "title": "Hands-on Part 1 \u2014 Web foundations & Docker setup",
      "kind": "Hands-on",
      "version": "1",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Hands_On_Part_1_Web_Foundations_and_Docker_Setup.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 9938831,
      "sha256": "a821da0eef49dede19c6ef91804c05a46ad53b6f310574cf794e67d5cff53d16",
      "published": true,
      "file_id": "1QPz99qUI_ehzroByH0YBblXAEngzLBzg",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1b",
      "module_id": "m18",
      "session_order": 40,
      "title": "Containers & application delivery \u2014 classroom slides",
      "kind": "Presentation",
      "version": "5",
      "format": "PPTX",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1B_Classroom_Delivery_v5.pptx",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 1918269,
      "sha256": "32a66df41782711bb07843424c5fa9f5fbf98124137c8f2eb7310db7a1952c75",
      "published": true,
      "file_id": "1EgSLD7CNnzeO_IqCNoFZakiE8QEuDTZN",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-2",
      "module_id": "m18",
      "session_order": 50,
      "title": "Hands-on Part 2 \u2014 First Docker container",
      "kind": "Hands-on",
      "version": "4",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Hands_On_Part_2_First_Docker_Container_v4.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 3624309,
      "sha256": "b519d96ee8eb96e209fb2ccfabe8a8c4f3dc8d3f06d3fc2773eacbaa4f7677a9",
      "published": true,
      "file_id": "1qtDRS4TSrXBQziXUxgcgFj1v3PI2Y7pQ",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-3",
      "module_id": "m18",
      "session_order": 60,
      "title": "Hands-on Part 3 \u2014 Custom images & C# API",
      "kind": "Hands-on",
      "version": "18",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Hands_On_Part_3_Custom_Images_and_API_v18.pdf",
      "source_chat": "6b18189e-a8f0-83ec-9506-28be8444e404",
      "byte_length": 12145106,
      "sha256": "c26ef326d93395937b48772bf960cd16902eef6b422372bced149d04a5b565cf",
      "published": true,
      "file_id": "1bY-ayWnTsdc1FpAzwB0iqcPEWVs1td6s",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-api-source",
      "module_id": "m18",
      "session_order": 61,
      "title": "Campus API \u2014 C# starter source",
      "kind": "Hands-on",
      "version": "18",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Campus_API_Source_v18.zip",
      "source_chat": "6b18189e-a8f0-83ec-9506-28be8444e404",
      "byte_length": 644,
      "sha256": "0fc1b8456fbd280c2f6dd1f3668a69e50afedd2bb78cd0dae759df298f713988",
      "published": true,
      "file_id": "1PDixXjiLRKvHc1Z9aeETUikGzCRVB55E",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-docker-pack",
      "module_id": "m18",
      "session_order": 65,
      "title": "Docker & Compose \u2014 exercise pack",
      "kind": "Hands-on",
      "version": "1",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_1_Exercise_Pack.zip",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 64801,
      "sha256": "2f438032ba77f6da28f92821399542559f96f89b37a7f7b61ca00cda514beb90",
      "published": true,
      "file_id": "1_PAThrTKmYCIlfd6pn_QY2ZTIKPItRPX",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-cicd-guide",
      "module_id": "m18",
      "session_order": 70,
      "title": "CI/CD & Kubernetes \u2014 illustrated guide",
      "kind": "Guide",
      "version": "25",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_2_Illustrated_Beginner_Guide_v25.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 925605,
      "sha256": "0ad5f6f87f3f07a9e91091fb0b5f538a33a8c275be28253dcc5ebd72d9f1089e",
      "published": true,
      "file_id": "1zjO00vELHU_b6mXv0V6w1APRlmbBdLfb",
      "lesson_id": "m18-cicd"
    },
    {
      "id": "m18-cicd-pack",
      "module_id": "m18",
      "session_order": 80,
      "title": "CI/CD \u2014 exercise pack",
      "kind": "Hands-on",
      "version": "1",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "Module_18_Part_2_Exercise_Pack.zip",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 72350,
      "sha256": "012cec8a2d3c594d83dcf83836d146682b7e3aa34a023684b48692ba4bedc77e",
      "published": true,
      "file_id": "1lWRVzYyZKciX-a6FgYP9na5H8Ej4RbBM",
      "lesson_id": "m18-cicd"
    },
    {
      "id": "m21-ai-guide",
      "module_id": "m21",
      "session_order": 90,
      "title": "AI-Augmented Development \u2014 beginner guide",
      "kind": "Guide",
      "version": "1",
      "format": "PDF",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "AI_Augmented_Development_Beginner_Guide_Module_21.pdf",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 133285,
      "sha256": "5f4ddb4c5f3428acbe11c8996b3fd09623c4ee5bcd74f436c1365972046f642e",
      "published": true,
      "file_id": "1C2_bR9yZL_KnTgU_JcAwluzXQGA7tNID",
      "lesson_id": "m21-ai"
    },
    {
      "id": "m21-ai-pack",
      "module_id": "m21",
      "session_order": 100,
      "title": "AI development \u2014 C# TaskBoard hands-on pack",
      "kind": "Hands-on",
      "version": "1",
      "format": "ZIP",
      "description": "Final classroom resource. Follow the learning sequence for this module.",
      "source_name": "AI_Module_21_Hands_On.zip",
      "source_chat": "6b12d12b-ca78-83ee-884f-83d67d1f07cb",
      "byte_length": 14088,
      "sha256": "013f00b9059bd85acdf6b549a4e300eb9cc46fab7a7c599a685faf69e2f7a5e4",
      "published": true,
      "file_id": "1ZNNO58PRVwqZIgD2BaP8l6_U6gFPaszV",
      "lesson_id": "m21-ai"
    }
  ]
};
