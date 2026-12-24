"""Reproduce the selected arithmetic checks from the 2026-12-24 audit.
This does not prove mastery, scan every numeric statement, or transcribe audio.
Run: python audit_foundations.py (ffprobe optional for media checks).
"""
from fractions import Fraction as F
from statistics import mean, median, multimode, pvariance, variance
from math import sqrt, isclose
from pathlib import Path
import json
import shutil
import subprocess

cases=[
('addition',6+4,10),('soustraction',10-3,7),('multiplication',3*4,12),('division',F(12,3),4),
('fraction',F(3,4),F(75,100)),('dossiers 5/20',F(5,20)*100,25),('dossiers 6/24',F(6,24)*100,25),
('proportion repas',F(8,4)*6,12),('prix 7 filtres',F(20,4)*7,35),('priorité opérations',3*4+2,14),
('parenthèses',(3+2)*4,20),('prix 8 pièces',F(30,5)*8,48),('exemple 6/40',F(6,40)*100,15),('quiz 8/50',F(8,50)*100,16),
('F02 différence prix',50-40,10),('baisse prix',F(50-40,50)*100,20),('variations successives',100*F(110,100)*F(90,100),99),
('points',20-15,5),('réduction relative',F(20-15,20)*100,25),('relative 5%',20*F(95,100),19),
('taux avant',F(8,40)*100,20),('taux après',F(12,100)*100,12),('réduction taux',F(20-12,20)*100,40),
('baseline EAM',F(90,500)*100,18),('cible EAM',500*F(7,100),35),('retours évités',90-35,55),
('quiz F02',F(10-8,10)*100,20),('exercice F02',F(8-6,8)*100,25),('variation délai',F(20-15,20)*100,25),
('F03 lundi',F(3,30)*100,10),('F03 mardi',F(4,80)*100,5),('taux global',F(7,110)*100,F(70,11)),('moyenne simple',F(10+5,2),F(15,2)),('exercice F03',F(2+3,10+90)*100,5),
('F04 moyenne',mean([2,4,4,10]),5),('médiane',median([2,4,4,10]),4),('mode',multimode([2,4,4,10]),[4]),
('médiane impair',median([2,5,8]),5),('médiane tri',median([9,2,5,4]),4.5),
('colis exceptionnel moyenne',mean([2,4,4,50]),15),('colis exceptionnel médiane',median([2,4,4,50]),4),
('dispersion A',max([4,5,6])-min([4,5,6]),2),('dispersion B',max([1,5,9])-min([1,5,9]),8),
('exercice moyenne',mean([3,5,5,7]),5),('exercice médiane',median([3,5,5,7]),5),('exercice mode',multimode([3,5,5,7]),[5]),('exercice étendue',7-3,4),
('F05 carré',(-2)**2,4),('racine carrée',sqrt(9),3),('équation 1',10-3,7),('équation 2',F(20,4),5),('équation 3',F(40,8),5),
('variance population',pvariance([F(2),F(4),F(6)]),F(8,3)),('variance échantillon',variance([2,4,6]),4),('écart-type population',sqrt(pvariance([2,4,6])),sqrt(8/3)),('écart-type échantillon',sqrt(variance([2,4,6])),2),
('F05 population exercice',pvariance([F(1),F(3),F(5)]),F(8,3)),('F05 échantillon exercice',variance([1,3,5]),4),('F05 quiz',sqrt(16),4),
('F06 pile',F(1,2),F(50,100)),('fréquence observée',F(6,10),F(60,100)),('complément',100-20,80),('indépendance',F(1,2)**2,F(1,4)),('distribution somme',F(1,4)+F(2,4)+F(1,4),1),
('taux échantillon',F(2,20)*100,10),('variation échantillon faible',F(1,20)*100,5),('variation échantillon haute',F(3,20)*100,15),('dé',round(float(F(1,6)*100),1),16.7)]
# Examples from the three supplemental podcasts F01 operations / proportions / F02.
cases += [
('audio apples',7+5-3,9),('audio keys',4*6,24),('audio sharing',F(24,3),8),
('audio times',2*60+30,150),('audio filters',6*8+3,51),('audio joints',5*4+2,22),
('audio sharing joints',F(22,2),11),('audio egg fraction',F(5,20)*100,25),
('audio 15 percent',F(15,100)*80,12),('audio unit price',F(20,4)*7,35),
('audio fixed fees',7*5+10,45),('audio nonconforming units',F(3,15)*100,20),
('audio EAM baseline',F(90,500)*100,18),('audio EAM target',500*F(7,100),35),
('audio EAM avoided',90-35,55),('audio incomplete',F(9,60)*100,15),
('audio projection',200*F(15,100),30),('audio price delta',40-50,-10),
('audio price relative',F(40-50,50)*100,-20),('audio trip increase',F(25-20,20)*100,25),
('audio trip reversal',F(20-25,25)*100,-20),('audio points',15-20,-5),
('audio relative percent',F(15-20,20)*100,-25),('audio successive change',100*F(110,100)*F(90,100),99),
('audio workshop A',F(8,40)*100,20),('audio workshop B',F(12,100)*100,12),
('audio defect units',F(2,10)*100,20),('audio defects per unit',F(6,10),F(3,5)),
('audio EAM target points',7-18,-11),('audio EAM relative reduction rounding',round(100*11/18,1),61.1),
('audio exercise points',9-12,-3),('audio exercise relative',F(9-12,12)*100,-25),
('audio exercise volume',200*F(9,100),18)
]
# F03/F04 supplemental podcast examples.
cases += [
('audio F03 Monday',F(3,30)*100,10),('audio F03 Tuesday',F(4,80)*100,5),
('audio F03 Wednesday',F(2,40)*100,5),('audio F03 total',30+80+40,150),
('audio F03 global',F(3+4+2,150)*100,6),
('audio F03 histogram', [sum(a<=x<b for x in [1,2,3,5,6,7,9,10]) for a,b in [(0,4),(4,8),(8,12)]],[3,3,2]),
('audio F03 boundary',4 in range(4,8),True),('audio F03 weighted', round(100*7/110,2),6.36),
('audio F03 simple average',F(10+5,2),F(15,2)),
('audio Simpson simple before',F(9,90)*100,10),('audio Simpson complex before',F(4,10)*100,40),
('audio Simpson global before',F(9+4,100)*100,13),('audio Simpson simple after',F(0,10)*100,0),
('audio Simpson complex after',F(27,90)*100,30),('audio Simpson global after',F(27,100)*100,27),
('audio F03 exercise global',F(2+3,10+90)*100,5),
('audio F04 mean',mean([4,6,8]),6),('audio F04 mean not observed',mean([2,4,4,10]),5),
('audio F04 outlier',mean([2,4,4,50]),15),('audio F04 median odd',median([3,9,1]),3),
('audio F04 median even',median([9,2,5,4]),4.5),('audio F04 mode',multimode([2,4,4,50]),[4]),
('audio F04 mean A',mean([4,5,6]),5),('audio F04 mean B',mean([1,5,9]),5),
('audio F04 range A',6-4,2),('audio F04 range B',9-1,8),
('audio F04 Q1',median([1,2,3,4]),2.5),('audio F04 Q3',median([5,6,7,30]),6.5),
('audio F04 IQR',6.5-2.5,4),('audio F04 full range',30-1,29),
('audio F04 signed sum',sum(x-mean([2,4,6]) for x in [2,4,6]),0),
('audio F04 exercise median',median([3,4,4,8,12]),4),('audio F04 exercise mode',multimode([3,4,4,8,12]),[4]),
('audio F04 exercise range',12-3,9),('audio F04 exercise mean',mean([3,4,4,8,12]),6.2)
]
# Supplementary F05 examples.
cases += [
('F05 audio square',3**2,9),('F05 audio cube',2**3,8),('F05 audio negative square',(-3)**2,9),('F05 audio opposite square',-(3**2),-9),
('F05 audio square root',sqrt(25),5),('F05 audio root of sum',sqrt(9+16),5),('F05 audio root quotient',round(sqrt(8/3),3),1.633),
('F05 audio exercise square',(-4)**2,16),('F05 audio exercise root',sqrt(49),7),
('F05 audio equation 1',10-3,7),('F05 audio equation 2',F(20,4),5),('F05 audio equation 3',F(17-2,3),5),
('F05 audio equation exercise',F(40-10,5),6),('F05 audio maintenance',F(52-12,4),10),
('F05 audio mean A',mean([5,5,5]),5),('F05 audio mean B',mean([1,5,9]),5),
('F05 audio variance zero',pvariance([5,5,5]),0),('F05 audio population variance',pvariance([F(2),F(4),F(6)]),F(8,3)),
('F05 audio population variance exact',pvariance([F(2),F(4),F(6)]),F(8,3)),('F05 audio population std',sqrt(pvariance([2,6])),2),
('F05 audio sample variance',variance([2,4,6]),4),('F05 audio sample std',sqrt(variance([2,4,6])),2),
('F05 audio exercise sample std',sqrt(variance([1,3,5])),2)
]
# Supplementary F06 probability and sampling examples.
cases += [
('F06 audio even die',F(3,6),F(1,2)),('F06 audio frequency',F(6,10),F(3,5)),('F06 audio complement',1-F(2,10),F(4,5)),
('F06 audio not six',F(5,6),1-F(1,6)),('F06 audio conditional preventive',F(8,40),F(1,5)),('F06 audio intersection',F(8,100),F(2,25)),
('F06 audio first red',F(2,5),F(2,5)),('F06 audio second red conditional',F(1,4),F(1,4)),('F06 audio red red no replacement',F(2,5)*F(1,4),F(1,10)),
('F06 audio red red replacement',F(2,5)**2,F(4,25)),('F06 audio red blue',F(2,5)*F(3,4),F(3,10)),('F06 audio blue red',F(3,5)*F(1,2),F(3,10)),
('F06 audio exactly one red',F(2,5)*F(3,4)+F(3,5)*F(1,2),F(3,5)),('F06 audio global defects',F(8+3,100),F(11,100)),('F06 audio corrective defects',F(3,60),F(1,20)),
('F06 audio discrete sum',F(1,4)+F(1,2)+F(1,4),1),('F06 audio uniform 2-5',F(5-2,10),F(3,10)),('F06 audio normal one sd',(20-2,20+2),(18,22)),
('F06 audio normal two sd',(20-4,20+4),(16,24)),('F06 audio uniform 5-10',F(10-5,20),F(1,4)),('F06 audio one head',F(2,4),F(1,2)),
('F06 audio sample p',F(2,20),F(1,10)),('F06 audio sample smaller',F(1,20),F(5,100)),('F06 audio sample larger',F(3,20),F(15,100)),('F06 audio sampling exercise',F(12,80),F(15,100))
]
# Supplementary F06 confidence intervals and hypothesis tests.
cases += [
('F06 audio standard error sixteen',4/sqrt(16),1),('F06 audio margin sixteen',1.96*4/sqrt(16),1.96),
('F06 audio CI low sixteen',20-1.96,18.04),('F06 audio CI high sixteen',20+1.96,21.96),
('F06 audio standard error sixty-four',4/sqrt(64),.5),('F06 audio margin sixty-four',1.96*4/sqrt(64),.98),
('F06 audio CI low sixty-four',20-.98,19.02),('F06 audio CI high sixty-four',20+.98,20.98),
('F06 audio IC exercise error',2/sqrt(4),1),('F06 audio IC exercise margin',1.96*2/sqrt(4),1.96),
('F06 audio IC exercise low',10-1.96,8.04),('F06 audio IC exercise high',10+1.96,11.96),
('F06 audio four heads',F(1,2)**4,F(1,16)),('F06 audio four decision',F(1,16)<=F(5,100),False),
('F06 audio five heads',F(1,2)**5,F(1,32)),('F06 audio five decision',F(1,32)<=F(5,100),True),
('F06 audio five bilateral',2*F(1,32),F(1,16)),('F06 audio six heads',F(1,2)**6,F(1,64)),('F06 audio six decision',F(1,64)<=F(5,100),True),
('F06 audio six rounded percent',round(100/64,2),1.56),('F06 audio p12 decision',F(12,100)<=F(5,100),False)
]
# Révisions actives F01–F06: nouveaux exemples de calcul.
cases += [
('review F01 filters',3*8+5-4,25),('review F01 minutes',60+45,105),('review F01 decimal',F(6,10),F(3,5)),('review F01 fraction',F(3,4)*20,15),
('review F01 priorities',6-2*4,-2),('review F01 parentheses',(6-2)*4,16),('review F01 defective percent',F(4,25)*100,16),('review F01 price',F(15,5)*8,24),
('review F02 delta',30-40,-10),('review F02 relative',F(30-40,40)*100,-25),('review F02 points',12-16,-4),('review F02 relative rate',F(12-16,16)*100,-25),
('review F02 consecutive',200*F(11,10)*F(9,10),198),('review F02 team A',F(6,30)*100,20),('review F02 team B',F(8,80)*100,10),('review F02 target',150*F(8,100),12),
('review F03 Monday',F(5,50)*100,10),('review F03 Tuesday',F(5,100)*100,5),('review F03 total',round(100*10/150,2),6.67),('review F03 arithmetic mean',mean([10,5]),7.5),
('review F03 histogram',[sum(a<=x<b for x in [2,4,5,6,9,11]) for a,b in [(0,4),(4,8),(8,12)]],[1,3,2]),
('review F04 mean',mean([9,2,4,4,6]),5),('review F04 median',median([9,2,4,4,6]),4),('review F04 mode',multimode([9,2,4,4,6]),[4]),
('review F04 range',9-2,7),('review F04 Q1',median([1,2,3,4]),2.5),('review F04 Q3',median([5,6,7,8]),6.5),('review F04 IQR',6.5-2.5,4),
('review F04 deviations',[x-mean([9,2,4,4,6]) for x in [9,2,4,4,6]],[4,-3,-1,-1,1]),('review F04 zero sum',sum([4,-3,-1,-1,1]),0),('review F04 median outlier',median([49,2,4,4,6]),4),
('review F05 square',(-5)**2,25),('review F05 root',sqrt(36),6),('review F05 equation',F(36-8,4),7),('review F05 mean',mean([4,6,8]),6),
('review F05 sum sq',sum((x-6)**2 for x in [4,6,8]),8),('review F05 population variance',pvariance([F(4),F(6),F(8)]),F(8,3)),('review F05 sample variance',variance([4,6,8]),4),
('review F05 sample std',sqrt(variance([4,6,8])),2),('review F06 die',F(2,6),F(1,3)),('review F06 complement',1-F(2,6),F(2,3)),
('review F06 blue blue',F(2,5)*F(1,4),F(1,10)),('review F06 uniform',F(6-3,12),F(1,4)),('review F06 proportion',F(7,50),F(14,100)),
('review F06 standard error',6/sqrt(36),1),('review F06 lower',30-1.96,28.04),('review F06 upper',30+1.96,31.96),
('review F06 p04',F(4,100)<=F(5,100),True),('review F06 p08',F(8,100)<=F(5,100),False)
]
for label, result, expected in cases:
    ok = isclose(result, expected, rel_tol=1e-10, abs_tol=1e-10) if isinstance(result, float) else result == expected
    assert ok, (label, result, expected)
print(f"{len(cases)} selected numerical checks: PASS")
root = Path(__file__).resolve().parent
app = (root / "app.js").read_text(encoding="utf-8")
episodes = json.JSONDecoder().raw_decode(app.split("const AUDIO_EPISODES = ", 1)[1])[0]
assert len(episodes) >= 8
assert {f"F{i:02}" for i in range(1,7)} <= {e["unit"] for e in episodes}
probe = shutil.which("ffprobe")
for episode in episodes:
    path = root / episode["src"]
    assert path.is_file() and path.stat().st_size > 0, path
    assert episode["transcript"].strip(), episode["id"]
    if probe:
        duration = float(subprocess.check_output([probe,"-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(path)], text=True))
        assert abs(duration - episode["duration"]) < 0.15, (episode["id"], duration, episode["duration"])
print(f"{len(episodes)} audio files and scripts present. Duration checks: {'PASS' if probe else 'SKIPPED (ffprobe absent)'}.")
print("No speech recognition or pedagogical mastery test performed.")
