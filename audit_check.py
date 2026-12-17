"""Run python audit_check.py after a content update to detect stale review records."""
from pathlib import Path
import csv, json, hashlib, re
base=Path(__file__).parent
lean=(base/'course.json').exists()
d=json.loads((base/('course.json' if lean else 'iam_study.json')).read_text(encoding='utf8'))
ls=d['lessons'] if lean else [l for m in d['modules'] for l in m['lessons']]
by={l['id']:l for l in ls}
qs={q['id']:q for q in d['questions']}
def digest(obj):return hashlib.sha256(json.dumps(obj,ensure_ascii=False,sort_keys=True).encode()).hexdigest()
def load(name):
 with (base/(name+'.csv')).open(encoding='utf8') as f:return list(csv.DictReader(f))
rows=load('QUESTIONS')
assert len(rows)==len(qs)==len(d['questions']) and set(qs)=={r['id'] for r in rows}
for r in rows:
 q=qs[r['id']]
 assert q['lesson']==r['lesson'] and int(r['key_1based'])==q['answer']+1
 assert digest(q)==r['question_sha256'] and digest(by[r['lesson']])==r['lesson_sha256'],r['id']
 if r['review']=='reviewed':assert len(q['reasons'])==len(q['options']) and all(q['reasons'])
def report(label,data):
 done=sum(r['review']=='reviewed' for r in data)
 print(label,done,'/',len(data),round(100*done/len(data),2),'%')
report('Q',rows)
sy=load('SYLLABUS')
assert len(sy)==(253 if lean else 58)
for r in sy:
 if lean:
  assert r['ordinal']+' · '+r['theme'] in by[r['candidate_lessons']]['outcomes']
  if r['review']=='reviewed':assert qs[r['question']]['lesson']==r['candidate_lessons']
 else:
  assert set(r['lessons'].split(', '))=={l['id']for l in ls if l['topic']==r['topic']}
report('Yellow' if lean else 'Certificate',[r for r in sy if '+' in r['scope']])
report('Green' if lean else 'Diploma',sy)
for r in load('MANUAL'):
 for k in (r['candidate_lessons'] if lean else r['lessons']).split():assert k in by
if lean:
 for r in load('OTHER_EXAMS'):
  for k in re.findall(r'[DMAIC][0-9]{2}',r['lessons']):assert k in by
