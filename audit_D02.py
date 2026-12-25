"""D02 numerical calculations and published audio mapping; technical validation only."""
import csv,json,math,subprocess
from fractions import Fraction as F
from pathlib import Path
root=Path(__file__).parent
checks=[('kits surplus hourly',100-80,20),('kits in',100*4,400),('kits out',80*4,320),('encours 4h',4*(100-80),80),('10 workers entries',10*600*8,48000),('lost seconds',48000*F(1,2),24000),('lost minutes',F(24000,60),400),('lost hours',F(400,60),F(20,3)),('5 day minutes',5*400,2000),('weekly nontruncated value',F(2000*10,60),F(1000,3)),('truncated weekly value',F(65,10)*5*10,325),('annual value',F(1000,3)*52,F(52000,3)),('necessary check minutes',60*4,240),('potentially removable minutes',60*3,180),('removable hours',F(180,60),3),('48h in min',48*60,2880),('active percent rounded',round(float(F(20,2880)*100),2),.69),('mean demand during lead time',2*5,10),('system capacity before',min(100,80,120),80),('system constraint before',min(100,60,90),60),('system capacity after 1',min(100,80,90),80),('system capacity after 2',min(100,100,90),90),('review hourly excess',90-75,15),('review WIP',4*(90-75),60),('review complete',4*75,300),('review potential freed minutes',120*2,240),('review freed hours',F(240,60),4),('review bottleneck',min(50,40,60),40),('review new bottleneck',min(50,55,60),50),('review mean during lead time',3*4,12)]
for title,a,b in checks:assert a==b,(title,a,b)
app=(root/'app.js').read_text();episodes=json.JSONDecoder().raw_decode(app.split('const AUDIO_EPISODES = ',1)[1])[0];d02=[e for e in episodes if e['unit']=='D02'];assert len(d02)==5
main=[e for e in d02 if 'mainPart' in e];assert [e['mainPart'] for e in main]==[1,2,3];assert all(e['mainParts']==3 for e in main);assert 1200<=sum(e['duration'] for e in main)<=2400
for e in d02:
 p=root/e['src'];assert p.exists() and p.stat().st_size>0;assert len(e['chapters'])==len(e['transcript'].split('\n\n'));assert e['chapters'][0]['seconds']==0;assert all(a['seconds']<b['seconds'] for a,b in zip(e['chapters'],e['chapters'][1:]));assert e['chapters'][-1]['seconds']<e['duration']
 actual=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(p)], text=True));assert math.isclose(actual,e['duration'],abs_tol=.15),(e['id'],actual,e['duration']);subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','null','-'],check=True)
with (root/'MULTIMODAL_COVERAGE.csv').open() as f:coverage=list(csv.DictReader(f))
assert len([r for r in coverage if r['candidate_lessons']=='D02' and r['audio_published'].startswith('oui')])==15
assert len([r for r in coverage if r['candidate_lessons']=='D01' and r['audio_published'].startswith('oui')])==36
course=json.loads((root/'course.json').read_text());assert len(course['lessons'])==62 and len(course['questions'])==514
print(f'PASS {len(checks)} D02 numerical checks, 5 MP3 decoded and duration checked, 15 mapped D02 objectives, D01/62 lessons/514 questions preserved.')
print('Technical validation; no word-by-word listening or learner mastery test.')
