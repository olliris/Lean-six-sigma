"""Numerical, metadata and local file audit for D04; not a listening test."""
import csv,json,math,subprocess
from fractions import Fraction as F
from pathlib import Path
root=Path(__file__).parent
checks=[
 ('parallel elapsed',9+max(4,7)+2,18),('person-minutes',4+7+2,13),
 ('sequential elapsed',9+4+7+2,22),('waiting distinction',90+20,110),
 ('total elapsed',90+6+20+4,120),('active time',6+4,10),
 ('PCE 120min',F(6,120)*100,5),('active share',round(float(F(10,120)*100),2),8.33),
 ('hours in minutes',15*60,900),('active share hourly',F(45,900)*100,5),
 ('300 minute flow',15+25+10+250,300),('PCE 300min',round(float(F(25,300)*100),2),8.33),
 ('repair improvement',F(5,25)*100,20),('new flow duration',300-5,295),
 ('global improvement',round(float(F(5,300)*100),2),1.67),
 ('Little flow time',F(60,12),5),('Little target WIP',12*3,36),
 ('WIP difference',60-36,24),('revision elapsed',30+8+2+20,60),
 ('revision value',round(float(F(8,60)*100),2),13.33),
 ('revision active',round(float(F(10,60)*100),2),16.67),
 ('revision Little',F(48,16),3)
]
for name,result,expected in checks:assert result==expected,(name,result,expected)
s=(root/'app.js').read_text();episodes=json.JSONDecoder().raw_decode(s.split('const AUDIO_EPISODES = ',1)[1])[0]
d04=[e for e in episodes if e['unit']=='D04'];assert len(d04)==5
main=[e for e in d04 if 'mainPart' in e];assert [e['mainPart'] for e in main]==[1,2,3]
assert all(e['mainParts']==3 for e in main);assert 1200<=sum(e['duration'] for e in main)<=2400
assert all(e['review']=='technical-only' for e in d04)
for e in d04:
 p=root/e['src'];assert p.is_file() and p.stat().st_size>0
 assert len(e['chapters'])==len(e['transcript'].split('\n\n'))
 assert e['chapters'][0]['seconds']==0
 assert all(a['seconds']<b['seconds'] for a,b in zip(e['chapters'],e['chapters'][1:]))
 assert e['chapters'][-1]['seconds']<e['duration']
 actual=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(p)],text=True))
 assert math.isclose(actual,e['duration'],abs_tol=.15),(e['id'],actual,e['duration'])
 subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','null','-'],check=True)
with (root/'MULTIMODAL_COVERAGE.csv').open() as f:coverage=list(csv.DictReader(f))
assert len([r for r in coverage if r['candidate_lessons']=='D04' and r['audio_published'].startswith('oui')])==22
assert len([r for r in coverage if r['candidate_lessons']=='D02' and r['audio_published'].startswith('oui')])==15
assert len([r for r in coverage if r['candidate_lessons']=='D01' and r['audio_published'].startswith('oui')])==36
course=json.loads((root/'course.json').read_text());assert len(course['lessons'])==62 and len(course['questions'])==514
with (root/'AUDIO_EPISODES_REGISTER.csv').open() as f:registered=list(csv.DictReader(f))
assert {r['id'] for r in registered}=={e['id'] for e in episodes}
assert len(registered)==len(episodes)
print(f'PASS {len(checks)} D04 numerical checks; 5 MP3 decoded and duration checked; 22 mapped D04 objectives; 62 lessons/514 questions unchanged.')
print('Technical validation; no word-by-word listening or learner mastery test.')
