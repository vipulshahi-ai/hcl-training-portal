from pathlib import Path
import json
from services.gateway.content import MODULES, PRACTICALS, PRACTICE

root = Path(__file__).resolve().parents[1]
resources = json.loads((root/'.private/catalog-published.json').read_text(encoding='utf-8-sig'))
resources = [{k:v for k,v in r.items() if k != 'local_path'} for r in resources]
for r in resources:
    order = r['session_order']
    r['lesson_id'] = ('m21-ai' if r['module_id'] == 'm21' else 'm18-foundations' if order < 40
                     else 'm18-containers' if order < 60 else 'm18-images-api' if order < 70 else 'm18-cicd')
content = dict(modules=MODULES, practicals=PRACTICALS, practice=PRACTICE, resources=resources)
(root/'scripts/google/Content.js').write_text('var PORTAL_CONTENT_ = '+json.dumps(content,ensure_ascii=True,indent=2)+';\n',encoding='utf-8')
print(f'Prepared {len(resources)} published resources.')
