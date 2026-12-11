"""Stage only the selected final student resources; never publish drafts."""
from pathlib import Path
import hashlib
import json
import shutil

ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS = Path.home() / 'Downloads'
WORKSPACE = ROOT.parent
STAGING = ROOT / '.private' / 'course-files'
STAGING.mkdir(parents=True, exist_ok=True)

# id, module, order, title, kind, version, source filename/location
SOURCES = [
 ('m18-docker-guide','m18',10,'Docker & Docker Compose — illustrated guide','Guide','35',DOWNLOADS/'Module_18_Part_1_Illustrated_Beginner_Guide_v35.pdf'),
 ('m18-classroom-1a','m18',20,'Web foundations & Docker setup — classroom slides','Presentation','2',DOWNLOADS/'Module_18_Part_1A_Classroom_Delivery_v2.pptx'),
 ('m18-classroom-1a-pdf','m18',21,'Web foundations & Docker setup — slide PDF','Presentation','2',DOWNLOADS/'Module_18_Part_1A_Classroom_Delivery_v2.pdf'),
 ('m18-hands-1','m18',30,'Hands-on Part 1 — Web foundations & Docker setup','Hands-on','1',DOWNLOADS/'Module_18_Hands_On_Part_1_Web_Foundations_and_Docker_Setup.pdf'),
 ('m18-classroom-1b','m18',40,'Containers & application delivery — classroom slides','Presentation','5',DOWNLOADS/'Module_18_Part_1B_Classroom_Delivery_v5.pptx'),
 ('m18-classroom-1b-pdf','m18',41,'Containers & application delivery — slide PDF','Presentation','5',DOWNLOADS/'Module_18_Part_1B_Classroom_Delivery_v5.pdf'),
 ('m18-hands-2','m18',50,'Hands-on Part 2 — First Docker container','Hands-on','4',DOWNLOADS/'Module_18_Hands_On_Part_2_First_Docker_Container_v4.pdf'),
 ('m18-hands-3','m18',60,'Hands-on Part 3 — Custom images & C# API','Hands-on','18',DOWNLOADS/'Module_18_Hands_On_Part_3_Custom_Images_and_API_v18.pdf'),
 ('m18-api-source','m18',61,'Campus API — C# starter source','Hands-on','18',DOWNLOADS/'Module_18_Campus_API_Source_v18.zip'),
 ('m18-docker-pack','m18',65,'Docker & Compose — exercise pack','Hands-on','1',WORKSPACE/'output/Module_18_Part_1_Exercise_Pack.zip'),
 ('m18-cicd-guide','m18',70,'CI/CD & Kubernetes — illustrated guide','Guide','25',DOWNLOADS/'Module_18_Part_2_Illustrated_Beginner_Guide_v25.pdf'),
 ('m18-cicd-pack','m18',80,'CI/CD — exercise pack','Hands-on','1',WORKSPACE/'output/Module_18_Part_2_Exercise_Pack.zip'),
 ('m21-ai-guide','m21',90,'AI-Augmented Development — beginner guide','Guide','1',WORKSPACE/'output/pdf/AI_Augmented_Development_Beginner_Guide_Module_21.pdf'),
 ('m21-ai-pack','m21',100,'AI development — C# TaskBoard hands-on pack','Hands-on','1',WORKSPACE/'output/AI_Module_21_Hands_On.zip'),
]

catalog, missing = [], []
for resource_id,module_id,order,title,kind,version,source in SOURCES:
    if not source.is_file():
        missing.append(source.name)
        continue
    target = STAGING / f'{resource_id}{source.suffix.lower()}'
    shutil.copy2(source,target)
    catalog.append(dict(id=resource_id,module_id=module_id,session_order=order,title=title,kind=kind,
        version=version,format=source.suffix[1:].upper(),description='Final classroom resource. Follow the learning sequence for this module.',
        source_name=source.name,source_chat='6b18189e-a8f0-83ec-9506-28be8444e404' if resource_id in ('m18-hands-3','m18-api-source') else '6b12d12b-ca78-83ee-884f-83d67d1f07cb',
        byte_length=target.stat().st_size,sha256=hashlib.sha256(target.read_bytes()).hexdigest(),local_path=str(target),published=False))
(ROOT/'.private/resources-to-publish.json').write_text(json.dumps(catalog,indent=2),encoding='utf-8')
print(json.dumps({'staged':len(catalog),'missing':missing}))
