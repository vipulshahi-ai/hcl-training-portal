from pathlib import Path
import json

WORKSPACE = Path(__file__).resolve().parents[3]
RESOURCES = [
    {'id': 'm18-docker-guide', 'module_id': 'm18', 'title': 'Docker & Docker Compose',
     'kind': 'Guide', 'format': 'PDF', 'description': 'A Windows walkthrough from the first container to the campus task board.',
     'path': 'output/pdf/Module_18_Part_1_Docker_and_Docker_Compose.pdf'},
    {'id': 'm18-docker-pack', 'module_id': 'm18', 'title': 'Docker hands-on exercise pack',
     'kind': 'Hands-on', 'format': 'ZIP', 'description': '.NET API, Angular frontend, Compose files and lab notes.',
     'path': 'output/Module_18_Part_1_Exercise_Pack.zip'},
    {'id': 'm18-cicd-guide', 'module_id': 'm18', 'title': 'CI/CD & Kubernetes Basics',
     'kind': 'Guide', 'format': 'PDF', 'description': 'Introduce a bug, read the failed check, repair it and verify a release.',
     'path': 'output/pdf/Module_18_Part_2_CI_CD_and_Kubernetes_Basics.pdf'},
    {'id': 'm18-cicd-pack', 'module_id': 'm18', 'title': 'CI/CD hands-on exercise pack',
     'kind': 'Hands-on', 'format': 'ZIP', 'description': 'API checks, sample logs, GitHub Actions and release exercises.',
     'path': 'output/Module_18_Part_2_Exercise_Pack.zip'},
    {'id': 'm21-ai-guide', 'module_id': 'm21', 'title': 'AI-Augmented Development',
     'kind': 'Guide', 'format': 'PDF', 'description': 'Use AI to understand, improve and test a C# TaskBoard, one step at a time.',
     'path': 'output/pdf/AI_Augmented_Development_Beginner_Guide_Module_21.pdf'},
    {'id': 'm21-ai-pack', 'module_id': 'm21', 'title': 'AI development hands-on pack',
     'kind': 'Hands-on', 'format': 'ZIP', 'description': 'Starter code, worksheets, prompts and the TaskBoard reference.',
     'path': 'output/AI_Module_21_Hands_On.zip'},
]

# Development reads the same selected final catalogue as the Google release.
# Private staging paths never leave the authenticated download handler.
catalog_path = WORKSPACE / 'portal/.private/catalog-published.json'
if catalog_path.is_file():
    catalog = json.loads(catalog_path.read_text(encoding='utf-8-sig'))
    selected = []
    for row in catalog:
        source = Path(row['local_path']).resolve()
        if not source.is_relative_to((WORKSPACE / 'portal/.private/course-files').resolve()):
            raise ValueError('Course resource is outside the approved staging directory.')
        selected.append({k: row[k] for k in ('id','module_id','title','kind','format','description')} |
                        {'path': source.relative_to(WORKSPACE.resolve()).as_posix()})
    RESOURCES = selected
MODULES = [
    {'id': 'm18', 'number': '18', 'title': 'DevOps & deployment', 'tag': 'Docker · CI/CD · Kubernetes',
     'description': 'Build, check and release the campus task board.', 'color': 'teal'},
    {'id': 'm21', 'number': '21', 'title': 'AI-augmented development', 'tag': 'C# · Prompting · Verification',
     'description': 'Work with AI while keeping your code and decisions explainable.', 'color': 'violet'},
]
PRACTICALS = [
    {'id': 'docker-reflection', 'module_id': 'm18', 'title': 'Run and explain the task board',
     'description': 'Submit your lab notes and a screenshot or repository link. Explain the services and one issue you resolved.'},
    {'id': 'ai-taskboard', 'module_id': 'm21', 'title': 'Repair the C# TaskBoard',
     'description': 'Submit the corrected source or repository link and explain how you verified blank titles, selected IDs and pending tasks.'},
]
PRACTICE = [
    {'id': 'docker-1', 'topic': 'Docker', 'prompt': 'What does a Compose file describe?',
     'options': ['The services and configuration of an application', 'Only the source code of one class', 'Only the Git commit history'],
     'answer': 0, 'explanation': 'Compose describes services, images/builds, ports, networks and related configuration.'},
    {'id': 'docker-2', 'topic': 'Docker', 'prompt': 'A container has its HTML copied into the image. Its mount list is []. What does [] mean?',
     'options': ['The image cannot contain files', 'There are no mounts attached to that container', 'Docker is not installed'],
     'answer': 1, 'explanation': '[] is an empty list of mounts. Files copied into the image do not need a mounted host folder.'},
    {'id': 'csharp-1', 'topic': 'C# logic', 'prompt': 'Complete(id) always updates tasks[0]. Which case best reveals the bug?',
     'options': ['Complete only the first task', 'Create no tasks', 'Create two tasks and complete the second ID'],
     'answer': 2, 'explanation': 'Completing a different ID tests whether the selected task is updated rather than the first task.'},
    {'id': 'csharp-2', 'topic': 'C# logic', 'prompt': 'Which condition selects pending tasks?',
     'options': ['task.IsDone', '!task.IsDone', 'task.Id == 1'], 'answer': 1,
     'explanation': 'Pending tasks are the ones for which IsDone is false.'},
    {'id': 'cicd-1', 'topic': 'CI/CD', 'prompt': 'A program compiles. What does a behavior test add?',
     'options': ['It proves all future inputs will work', 'It replaces the need for requirements', 'It checks a specified outcome for a chosen scenario'],
     'answer': 2, 'explanation': 'Compilation checks language rules. A behavior test checks an expected outcome for specific inputs.'},
]


def published_resources(refs=None, google=False):
    refs = refs or {}
    return [{k: v for k, v in resource.items() if k != 'path'} |
            {'byte_length': refs[resource['id']]['byte_length'] if google else (WORKSPACE / resource['path']).stat().st_size}
            for resource in RESOURCES if (resource['id'] in refs if google else (WORKSPACE / resource['path']).is_file())]
