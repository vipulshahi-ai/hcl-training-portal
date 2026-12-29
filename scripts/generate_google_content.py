from pathlib import Path
import json
import sys
root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))
from services.gateway.content import MODULES, PRACTICALS, PRACTICE

resources = json.loads((root/'.private/catalog-published.json').read_text(encoding='utf-8-sig'))
public_fields = ['id','module_id','lesson_id','session_order','title','kind','category','version','release_label','download_name','format','description','byte_length','file_id','published']
resources = [{k:v for k,v in r.items() if k in public_fields} for r in resources]
for r in resources:
    order = r['session_order']
    r['lesson_id'] = ('m21-ai' if r['module_id']=='m21' else 'm18-cicd' if r['id']=='m18-cicd-guide'
                     else 'm18-images-api' if r['id'] in ('m18-hands-3','m18-hands-4')
                     else 'm18-containers' if '1b' in r['id'] or r['id']=='m18-hands-2' else 'm18-foundations')
module18 = json.loads((root/'content/module18-final.json').read_text(encoding='utf-8'))
activities = json.loads((root/'content/module18-activities.json').read_text(encoding='utf-8'))
quiz2 = json.loads((root/'content/quiz2-docker.json').read_text(encoding='utf-8'))
quiz3 = json.loads((root/'content/quiz3-docker.json').read_text(encoding='utf-8'))
quiz4 = [json.loads((root/'content'/n).read_text(encoding='utf-8')) for n in ('quiz4-docker.json','quiz4-reflection.json')]
content = dict(modules=MODULES, practicals=PRACTICALS, practice=PRACTICE, resources=resources,
               module18_milestones=module18['milestones']+[quiz2['milestone'],quiz3['milestone']]+[q['milestone'] for q in quiz4], quizzes=[module18['quiz'],quiz2['quiz'],quiz3['quiz']]+[q['quiz'] for q in quiz4],
               short_activities=activities['activities'])
(root/'scripts/google/Content.js').write_text('var PORTAL_CONTENT_ = '+json.dumps(content,ensure_ascii=True,indent=2)+';\n',encoding='utf-8')
print(f'Prepared {len(resources)} published resources.')
