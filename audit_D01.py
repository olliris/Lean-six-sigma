"""Numerical spot checks and audio mapping for the published D01 theoretical module."""
import csv,json,math,shutil,subprocess
from fractions import Fraction as F
from statistics import NormalDist
from pathlib import Path
root=Path(__file__).parent
checks=[
 ('D01 mean same A',F(4+4+4,3),4),('D01 mean same B',F(1+4+7,3),4),
 ('D01 baseline 30/200',F(30,200),F(15,100)),('D01 after 18/200',F(18,200),F(9,100)),('D01 absolute point reduction',(F(30,200)-F(18,200))*100,6),
 ('D01 relative reduction',1-F(18,30),F(40,100)),('pilot old',F(6,600),F(1,100)),('pilot new',F(4,800),F(5,1000)),
 ('pilot relative reduction',1-F(4,800)/F(6,600),F(1,2)),('opportunities example',100*4,400),
 ('DPMO example',F(5,400)*10**6,12500),('opportunity yield',100*(1-F(5,400)),F(9875,100)),
 ('different opportunity mix',20*5+40*2,180),('mail DPMO',F(5,1000)*10**6,5000),
 ('mail projected errors',150000*F(5,1000),750),('normal quantile',round(NormalDist().inv_cdf(.995),3),2.576),
 ('sigma shift convention',round(NormalDist().inv_cdf(.995)+1.5,3),4.076),
 ('printed yield 99.534', (1-F(99534,100000))*10**6,4660),
 ('233 DPMO yield percent',100*(1-F(233,10**6)),F(999767,10000)),
 ('51.4m 233 DPMO',F(514,10)*233,F(119762,10)),
 ('99.97% yield DPMO',(1-F(9997,10000))*10**6,300),('51.4m 300 DPMO',F(514,10)*300,15420),
 ('6 sigma convention',round((1-NormalDist().cdf(6-1.5))*10**6,1),3.4),
 ('36.8m 233 DPMO',F(368,10)*233,F(85744,10)),('36.8m loss',F(368,10)*233*35,300104),
 ('36.8m 3.4 DPMO',F(368,10)*F(34,10),F(12512,100)),('36.8m lower loss',F(368,10)*F(34,10)*35,F(437920,100)),
 ('36.8m gross saving',300104-F(437920,100),F(29572480,100)),
 ('annual avoided rework',40000*F(5,1000),200),('annual gross saving',200*25,5000),
 ('project A ten weeks',10*1000*F(6,10)-5500,500),('project B ten weeks',10*500*F(1,2)-800,1700),
 ('project A twenty weeks',20*1000*F(6,10)-5500,6500),('project B twenty weeks',20*500*F(1,2)-800,4200),
 ('spending higher',(F(12000,10000)-1)*100,20),('unit before',F(10000,500),20),('unit after',F(12000,800),15),
 ('unit reduction',1-F(15,20),F(1,4)),('review returned',F(20,250),F(8,100)),('review opportunities',200*3,600),
 ('review DPMO',F(9,600)*10**6,15000),('review yield',1-F(9,600),F(985,1000)),('review points',(F(10,100)-F(6,100))*100,4),
 ('review relative',1-F(6,10),F(4,10))]
for title,a,b in checks:
 assert a==b, (title,a,b)
app=(root/'app.js').read_text();episodes=json.JSONDecoder().raw_decode(app.split('const AUDIO_EPISODES = ',1)[1])[0]
d01=[e for e in episodes if e['unit']=='D01'];assert len(d01)==6
main=[e for e in d01 if 'mainPart' in e];assert [e['mainPart'] for e in main]==[1,2,3,4];assert 1200<=sum(e['duration'] for e in main)<=2400
for e in d01:
 p=root/e['src'];assert p.exists() and p.stat().st_size>0
 assert len(e['chapters'])==len(e['transcript'].split('\n\n'))
 actual=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(p)], text=True))
 assert math.isclose(actual,e['duration'],abs_tol=.15),(e['id'],actual,e['duration'])
 subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','null','-'],check=True)
with (root/'MULTIMODAL_COVERAGE.csv').open() as f: coverage=list(csv.DictReader(f))
assert len([r for r in coverage if r['candidate_lessons']=='D01' and r['audio_published'].startswith('oui')])==36
published_ids={e['id'] for e in episodes}
assert all(r['audio_main_target'] in published_ids and r['audio_revision_target'] in published_ids for r in coverage if r['audio_published'].startswith('oui'))
course=json.loads((root/'course.json').read_text());assert len(course['lessons'])==62 and len(course['questions'])==514
print(f'PASS {len(checks)} D01 numerical checks, 6 MP3 decoded and duration checked, 36 mapped D01 objectives, 62 lessons/514 questions remain.')
print('Technical validation; no word-by-word listening or learner mastery test.')
