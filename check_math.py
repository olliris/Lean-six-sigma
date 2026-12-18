"""Recompute the original quantitative series from numbers in the prompts."""
from pathlib import Path
import json,re,statistics as st
from math import ceil,sqrt,hypot,prod
def expected(j,v):
 a,b,c,d,e,f=(v+[0]*6)[:6]
 if j<136:return 1e6*c/(a*b)
 if j<142:return a*b*c/1e4
 if j<152:return a/b
 if j<157:return a*b*c/60
 if j<163:return st.stdev(v[:3])
 if j<169:return st.mean(v)
 if j<180:return a*b/100
 if j<185:return ceil((a*c/b)**2)
 if j<190:return a*b*c
 if j<195:return b-a
 if j<200:return hypot(a,b)
 if j<208:return min(c-a,b-c)/(3*d)
 if j<214:return (b-a)/(6*c)
 if j<219:return 100*a/b
 if j<224:return b/sqrt(a)
 if j<230:return (b-e)*sqrt(a)/c
 if j<235:return (c/(a-1))/(d/(b-a))
 if j<240:return b*c/a
 if j<245:return (a-b)*100/a
 if j<250:return ceil(a*b*(1+c/100)/d)
 if j<255:return a*b*c/1e4
 if j<260:return a+b*c
 if j<264:return 2**a*b
 if j<269:return a+b*c
 if j<274:return b+c*e
 if j<279:return a+3*sqrt(a*(100-a)/b)
 if j<284:return a+c*(b-a)
 return a/b
qs=json.loads(Path(__file__).with_name('course.json').read_text())['questions']
def nums(s):return [float(x.replace(',','.')) for x in re.findall(r'\d+(?:,\d+)?',re.sub(r'(?<=\d) (?=\d{3}\b)', '', s.replace(' ','')))]
for j in range(128,289):
 q=next(q for q in qs if q['id']==f'LSS-{j:03}')
 v=nums(q['stem'])
 z=expected(j,v)
 eps=.50001*10**(- (0 if j<136 or 180<=j<190 or 245<=j<250 or 260<=j<264 else 3 if 195<=j<200 or 269<=j<274 else 2))
 hits=[i for i,o in enumerate(q['options']) if abs(nums(o)[0]-z)<eps and not o.startswith(('-','−'))]
 assert hits==[q["answer"]], (j,z,v,q["options"],q["answer"])
print('161 calculations')
cases={'D04':100*10/120,'D05':5*(3+9),'D08':12/(100*4),'D09':30*8+10*50,'D10':140*60/420,'D12':3+max(6,4+3)+2,'M02':3/6*100,'M03':sum(t-5 for t in [2,4,4,6,9]),'M04':10*.1*.9,'M05':round(100*20/(36+20)),'M08':(5-1)/(90-10),'M09':round(100*6*sqrt(5)/30,1),'M10':10/(3*4),'M11':(1-.05**.001)*100,'M12':8*7*6,'A02':12/sqrt(144),'A03':100-80,'A05':3/(8/4),'A06':round(100*48/84,1),'A08':100-36/2,'A09':(90+80-85-70)/2,'A10':5/20,'A11':.1+.2,'I01':.8*(4-3)+.2*(2-5),'I02':ceil(36*15/60*1.2/5),'I03':336/420*100,'I04':st.correlation([1,2,3],[2,4,3]),'I06':(10+24-14-12)/4,'I07':14-20,'C03':25-1,'C04':next(t for t in [8.6,8.4,4.1,.3] if t>2.114*4),'C05':min([50,150],key=lambda n:sqrt(.07*.93/n)),'C06':max(0,2+7-10-.5),'C07':18*(1500-500)-12000,'C08':100*12/192,'C10':max(1,3,20)}
vals={'Case-'+k:v for k,v in cases.items()}
from math import exp
for q,v in zip([q for q in qs if q['id'].startswith('Field-') and q['id'].endswith(('-2','-3')) and len(q['options'])==4],[100*(72+68-76)/80,100*30/50,None,100*exp(-.2),100*.9**3*.1,6-1,(-2+5)/3,1+4+5-6,2/2**7,.03/sqrt(.09/400),12-(8+2*3),100*(1.2-1),.75*12+.25*20,2+3*sqrt(2/8)],strict=True):
 if v!=None:vals[q['id']]=v
for k,z in vals.items():
 q=next(q for q in qs if q['id']==k)
 s=q['options'][q['answer']].replace('−','-').replace(' ','').replace(',','.')
 assert abs(float(re.search(r'-?[0-9]+(?:\.[0-9]+)?',s)[0])-z)<.00501,(k,s,z)
print(len(vals),'additional numeric answer checks')
# Principal numeric results of labs 1–8.
assert 90-500*.07==55
pe=.8*.84+.2*.16
assert round((.88-pe)/(1-pe),3)==.595
assert round(1/(6*hypot(.14,.15)),3)==.812
x=[-4,-2,-5,-1,-3,-2,-4,-3,-5,-1]
assert round(st.mean(x)*sqrt(10)/st.stdev(x),3)==-6.364
assert round(.12/sqrt(.12*.88/100),2)==3.69
assert [(14+8-20-18)/2,(18+8-20-14)/2,(20+8-14-18)/2]==[-8,-4,-2]
assert round(.08+3*sqrt(.08*.92/100),4)==.1614
assert 88*.25*12*60-2000==13840
print('8 lab checkpoints')
# Balanced additive Gage R&R, constructed from the raw readings in M09.
cells=[[[9,11],[11,13]],[[19,21],[21,23]],[[29,31],[31,33]]]
grand=st.mean(v for part in cells for op in part for v in op)
parts=[st.mean(sum(part,[])) for part in cells]
ops=[st.mean(v for part in cells for v in part[j]) for j in range(2)]
ms=sum((v-parts[i]-ops[j]+grand)**2 for i,part in enumerate(cells) for j,op in enumerate(part) for v in op)/8
opvar=(6*sum((v-grand)**2 for v in ops)-ms)/6
partvar=(4*sum((v-grand)**2 for v in parts)/2-ms)/4
assert (ms,opvar,partvar)==(1.5,1.75,99.625)
print('GRR',100*sqrt((ms+opvar)/(ms+opvar+partvar)),20*sqrt(ms+opvar),40*sqrt(ms+opvar))
transfer=[(.9-.6)/.4,48*16/(64*3),round(12*sum((x/2-3.5)**2*2 for x in (3,7,11))/42,2),sum((x-8)**2 for x in (4,8,12))/4,2+4,2*(25/10+25/40),32+2*hypot(3,4),(1+10/2)**2,max(0,14-11,14+12-22,14+12+8-33,14+12+8+13-44),16*(.5**2+.25**2)]
assert round((.9-.716)/(1-.716),3)==.648 and 54/2/(6/6)==27
assert round(12*85.5/42-21,3)==3.429 and round(122/3-36,3)==4.667
assert 1+3==4 and round(sum(36/n for n in (6,54,14,126)),3)==9.524
assert round(40+2*hypot(2,6),2)==52.65 and ((sqrt(9)+sqrt(25))/2)**2==16
assert round(50+9*sqrt(.2/1.8*(1-.8**4)),2)==52.31
from itertools import accumulate
assert list(accumulate([22,19,24,23,22],lambda c,x:max(0,c+x-21),initial=0))==[0,1,0,3,5,6]
for q,val in zip([q for q in qs if q['id'].startswith('Transfer-')],transfer,strict=True):
 hits=[j for j,o in enumerate(q['options']) if abs(val-nums(o)[0]*(-1 if o.startswith('−') else 1))<.00001]
 assert hits==[q['answer']],(q['id'],val,hits)
print('10 transfer questions + case checkpoints OK')

assert round(2500/300,2)==8.33 and round(500/300,2)==1.67
assert (15/20,15/50,15/100)==(.75,.3,.15)
assert (2+max(5,3)+2,2+5+3+2)==(9,12)
assert 12/800*1e6==15000 and 171/200==.855
assert (420/70,420/7,420/6)==(6,60,70)
assert st.variance([2,4,4,6,9])==7
assert round(1-st.NormalDist().cdf(2),5)==.02275
n=1.96**2*.25/.05**2
assert (ceil(n),ceil(ceil(n)/.8),round(n/(1+(n-1)/600),2))==(385,482,234.44)
assert round(exp(-.75),4)==.4724 and round(2*.8*.2*.8,3)==.256
assert [ceil(2*(1.96+.84)**2*36/d**2) for d in (3,1.5)]==[63,251]
assert round(4*6**2/10,1)==14.4 and round(5*sqrt(1.04),2)==5.10
assert 180*2/480==.75 and (11-9)-(8-12)==6
assert round(sqrt(29/3),2)==3.11
mr=st.mean([2,1,2])
assert [round(11.5+i*3*mr/1.128,2) for i in [-1,1]]==[7.07,15.93]
assert round(mr*3.267,2)==5.45
assert [round(.2+3*sqrt(.2/n),2) for n in (20,80)]==[.5,.35]
se=sqrt((.2*.8+.12*.88)/150)
assert [round(100*(.08+i*1.96*se),2) for i in [-1,1]]==[-.25,16.25]
print('Guided Lean examples OK')

# Additional numerical cases from the reading guide
from math import erfc,gamma
assert (8+5)/20==.65 and 4500-3000*.2+400==4300
assert round(5*.5+2*.3+.2,1)==3.3 and round(3*.5+4*.3+5*.2,1)==3.7
v=[2,3,4,5,6,7,8,20]
assert st.quantiles(v)==[3.25,5.5,7.75] # exclusive interpolation, different convention
assert [st.median(v[:4]),st.median(v),st.median(v[4:])]==[3.5,5.5,7.5]
assert st.mean(v)==6.875 and st.mean(v[:-1])==5
assert [round(sum(b/1.1**t for t in (1,2,3))-12000,2)for b in (5000,4800)]==[434.26,-63.11]
assert 24/500==.048 and 50/14<5
def odd_chi_tail(x,df):
 z=x/2
 return erfc(sqrt(z))+sum(z**(j+.5)*exp(-z)/gamma(j+1.5) for j in range((df-1)//2))
assert round(odd_chi_tail(16.7333,11),6)==.116016
assert abs(odd_chi_tail(24.996,15)-.05)<.00001
assert 15*6**2/4**2==33.75
assert st.linear_regression([1,2,3,4],[3,4,6,7])==(1.4,1.5)
assert round(st.correlation([1,2,3,4],[3,4,6,7])**2,2)==.98
assert round(((1.645*.3+.842*sqrt(.05*.95))/.05)**2,2)==183.34
assert (100-3*6/sqrt(9),100+3*6/sqrt(9))==(94,106)
assert round(.2*10+.8*(.2*13+.8*10),2)==10.48
assert round(6*.8**3*.2**2,5)==.12288
assert (9*6+30)/10==8.4 and round(100*(1-.95**5),2)==22.62
print('Book exercises, numerical cases and chi-square tails OK')

from statistics import NormalDist
from math import isclose
N=NormalDist()
assert round(N.inv_cdf(.995)+1.5,3)==4.076
assert 5/1000*150000==750
for z,dpm,y in [(4.3,2550,99.745),(4.2,3460,99.654),(4.1,4550,99.534),(4,6210,99.379),(3.9,8190,99.181)]:
 consistent=round((100-y)*10000)
 assert consistent==(4660 if z==4.1 else dpm)
 assert round(N.cdf(1.5-z)*1e6)=={4.3:2555,4.2:3467,4.1:4661,4:6210,3.9:8198}[z]
from decimal import Decimal as Dec
for dpm,cost in zip(['690000','308000','66800','6200','233','3.4'],['888720000','396704000','86038400','7985600','300104','4379.2']):
 assert Dec('36.8')*Dec(dpm)*35==Dec(cost)
assert Dec('51.4')*233==Dec('11976.2') and Dec('51.4')*300==15420
assert round(28537*365*233/1e6,2)==2426.93
assert round(28537*365*3.4/1e6,2)==35.41
assert round(51.4*3.4,2)==174.76
assert 300104-4379.2==295724.8
assert 12/8000*1e6==1500 and 4/800==.5*6/600
assert [(n*600-5500,n*250-800)for n in [10,20]]==[(500,1700),(6500,4200)]
assert 2*233==466 and (9000-7000,6000-3000)==(2000,3000)
print("Ch.1 · tables, rates, case economics OK")


from fractions import Fraction
assert (16-10)/2==3 and 2/1000==2000/1e6
assert (20-18)/20==.10 and 18/900==20/1000==20000/1e6
assert 40_000*.005*25==5000 and (10_000/500,12_000/800)==(20,15)
assert (12000-10000)/10000==.2 and (20-15)/20==.25
assert 3*100+20*8-4*100==60
assert (30/50,30/40,20/50,10/40)==(.6,.75,.4,.25)
assert (100-80)*4==80 and (1000-800)*4==800
assert 600*10*8/2/60==400
assert round(Fraction(400*5*10,60),2)==Fraction(33333,100) and round(400*5*10*52/60,2)==17333.33
assert 6.5*5*10==325 and 60*3/60==3 and 60*4==240
assert 20-6*3==2 and 6*5-20==10
print("CSSC ch. 2–5 · rates, work in progress, valuation and shortage checks passed")



def cssc_ch6_9():
    from statistics import stdev,pstdev,variance,pvariance
    from math import isclose
    x=[67,68,73,74,81,85,88,88,90,90,90,93,94,98,99]
    assert sum(x)==1278 and pvariance(x)==99.76 and round(pstdev(x),3)==9.988 and round(stdev(x),3)==10.339
    assert round(stdev([2,3.5,2.3,2,2.5,3.1,2.2,3.2,4]),3)==.720
    assert round(pstdev([4,10,16]),3)==4.899 and stdev([4,10,16])==stdev([6,12,18])==6
    m=[18012,13245,10215,4548,2154,1423,526]
    assert sum(m)==50123 and round(100*sum(m[:3])/sum(m),2)==82.74
    assert round(2e6/900)==2222 and 9/50==.18 and round(10/12,3)==.833
    assert round(100*.90*80/95*65/85,2)==57.96 and round(100*580/643,2)==90.20 and round(100*(545/643)*(580/590),2)==83.32
    assert sum([50*2,30*4,15*20,5*5])==545 and round(30000/545,2)==55.05
    assert 8/20==.4 and 12/200==.06 and 8/200==.04 and 12e6/(200*4)==15000
    assert stdev([4,6,8])==2 and round(8e6/300)==26667 and isclose(90*.8*.96,69.12) and 400*12/60*40==3200
    assert 48/400==.12 and 48-400*.05==28 and round(15000/108000*100-7,2)==6.89 and isclose(15000-.07*108000,7440) and 4*372000==1488000
    assert 9+max(4,7)+2==18 and 9+4+7+2==22 and 12+30-25-4==13
    assert 192/200==.96 and 190/200==.95 and (600+300+20*15/60*40+2*150)/20000==.07 and 600/(180-120)==10
cssc_ch6_9()



# CSSC Green v2.0, pp. 127–177. Original classroom checks against printed examples.
from fractions import Fraction as _Frac
def _check_cssc_10_13():
    assert 6+5-(40-28-4)==3
    assert [sum(x)for x in [(1,8,9,10),(5,5,4,6),(10,2,2,2)]]==[28,20,16]
    assert [[w*a+b+c for a,b,c in [(5,2,3),(3,5,4)]] for w in (1,3)]==[[10,12],[20,18]]
    weights=(3,4,3,3,1,5,5,3,4,3,5,3,5,2,5)
    responses=(2,5,3,5,4,5,4,3,4,3,3,1,2,5,2)
    assert [sum(w for w,x in zip(weights,responses) if x==r) for r in range(1,6)]==[3,13,14,10,14]
    score=sum(_Frac(w*r,3)for w,r in zip(weights,responses))/sum(_Frac(w,3)for w in weights)
    assert score==_Frac(181,54) and round(float(score),2)==3.35
    assert round(59.4/18.1,2)==3.28
    assert sum(k*w for k,w in enumerate([4,8,12,8,4],1))==108==3*sum([4,8,12,8,4])
    assert len(set(range(1,4))|set(range(2,7)))==6
    assert 5+max(5,1)+10==20
    assert [max(3+6+2,3+n+2)for n in (4,6,7)]==[11,11,12]
    assert 11-2-4-3==2
    assert 1800+1000+900==3700 and 3700+20*80==5300
    assert 4000-3700==300 and 5300-4000==1300
    assert [x/200 for x in (192,198,30,18)]==[.96,.99,.15,.09]
    assert (30-18)/30==.4 and (30-18)/200==.06
    assert 24/120==.2 and 120*.1==12 and (24-12)/4==3 and 24/4==6
    print('CSSC 10–13 · selection, schedule, charter and performance checked')
_check_cssc_10_13()
assert 90/500 == .18 and 3+5-2==6



from statistics import median
assert 8*10*7==560 and 9*1*2==18 and (8*4*6,8*4*2)==(192,64)
assert (800*5/50+200*15/50)/1000==.14 and 100/20==5
assert 8.5-.25*(8.5-5)==7.625 and 5+(8.5-5)/1.25==7.8
trials='PPPFP PPPPP PPPPP FPFFF PPPPP FFFFP FPPFF PPPFF FFFFF PPPPP'.split()
assert sum(len(set(t[1:]))==1 for t in trials)==5
for col,expected in [(1,(9,8,17)),(3,(8,7,16))]:
 pairs=[(t[0],t[col:col+2])for t in trials]
 assert (sum(s[0]==s[1] for v,s in pairs),sum(s==v*2 for v,s in pairs),sum(s.count(v)for v,s in pairs))==expected
rates=[100*x/y for x,y in zip([105,95,125,140,215,200,190,245,225,270,285,250],[3500,2200,2500,2800,3000,2900,2700,3300,3100,3700,4000,4200])]
assert round(median(rates),5)==6.96679 and round(1400/300,2)==4.67 and round(100*.95**20,2)==35.85
print('Ch14 FMEA, bias, R&R and baseline OK')



def _cssc15_17():
    from statistics import median,quantiles,correlation,linear_regression,NormalDist
    from math import prod
    den=[3512,2779,1575,1142,945,847,702,502,1241]
    assert sum(den)==13245 and round(sum(den[:2])*100/sum(den),2)==47.50
    c=[9.9,10.2,11.6,12.7,13.8,13.4,13.4,13.9,15.2,15.8,15.7,16.2,16.7,18.9,19.4,20.1,29]
    a=[4.1,4.1,4.5,4.6,4.7,7.5,8.3,8.9,9.7,9.8,10.1,11.6,13.5,13.7,14.8,14.9,15]
    q1,m,q3=quantiles(c,method='exclusive')
    assert [round(x,3)for x in (q1,m,q3,q3+1.5*(q3-q1))]==[13.05,15.2,17.8,24.925]
    assert median(a)==9.7 and quantiles(a)[2]-quantiles(a)[0]>q3-q1
    x=[9,8,4,7,2,6,1,8,5,4,3,7,9,5,1,5,6,7,4,2,9,5,4,8,2]
    y=[10,4,9,7,8,7,9,9,14,10,12,7,9,4,9,7,8,14,13,10,12,12,8,6,10]
    assert (sum(x),sum(y),median(x),median(y))==(131,228,5,9) and (sum(y)-sum(x))/25==3.88
    z=list(range(200,476,25))
    ratings=[1,1.2,2.2,2.4,4,5,5.2,6.2,8,8.9,9.5,10]
    slope,b=linear_regression(z,ratings)
    assert round(correlation(z,ratings),3)==.992 and round(slope,5)==.03572 and round(b,3)==-6.756 and round(slope*25,3)==.893
    assert [prod(v) for v in [(5,7,7),(3,1,5),(7,3,3),(10,7,7),(8,6,7),(6,9,6),(8,5,7)]]==[245,15,63,490,336,324,280]
    assert round(50000/13000,2)==3.85
    disc=[v/1.05**t for t,v in enumerate([-40000,13000,28000,43000])]
    assert round(sum(disc),2)==34922.79 and round(sum(disc[:3]),2)==-2222.22
    assert round(2*NormalDist().cdf(-3),5)==.00270
    assert round(min(5-4.2,4.2-3)/(.25*3),2)==1.07 and round((5-3)/(.25*6),2)==1.33
_cssc15_17()
assert 8*6*5==240 and 8*3*2==48
assert round(3*1.33,2)==3.99
assert 500*15*45/60==5625
assert 9*4*5==180<216==6*6*6



def _cssc18_19():
    from statistics import NormalDist,mean,stdev,median
    from bisect import bisect_left
    from math import isclose,comb
    from collections import Counter
    # Totals and ordering of the charts, pp. 233–249.
    assert 34 / 10 == 3.4 and round(100*34/sum([10,5,2,9,34,7,3]),2)==48.57
    assert [a+b for a,b in zip([35,40,57,90,42,77,57,45,72,64,98,89,77,54],[43,49,50,28,107,70,48,45,25,21,80,109,68,3])]==[78,89,107,118,149,147,105,90,97,85,178,198,145,57]
    assert [sum(t) for t in [(7,3,0),(1,1,1),(5,8,2)]]==[10,3,15]
    assert (round(400/24,1),round(400/12,1))==(16.7,33.3)
    assert round(800/17)==47 and (41+64)/sum([14,18,41,64,12,4,3,7,23,18])==105/204
    assert 30*360/60==180 and 3/100>10/500
    x=[24.1,25.2,24.7,28.3,27.1,26.4,25.4,21.4,24.5,23.5,27.5,29.5,24.5,26.8]
    assert isclose(sum(x),358.9) and round(stdev(x),4)==2.115
    assert [round(mean(x)+k*stdev(x),4)for k in [-3,-2,0,3]]==[19.2907,21.4057,25.6357,31.9807]
    assert isclose(comb(6,2)/comb(20,2),30/380)
    def bins(data,edges):
        c=Counter(bisect_left(edges,z)for z in data)
        return [c[j]for j in range(len(edges)+1)]
    assert bins([-8,-5,-2,0,1,2,5,9],[-5,0,5,10])==[2,2,3,1,0]
    assert bins([-5,-10,17,8,1,-2,3,10,-3,-13,5,12,41,48,-25,-5,43,36,4,-27,1,34,4,-7,-14],range(-30,51,10))==[0,2,3,5,8,2,0,2,3,0]
    # Published observations, CSSC Green v2.0 pp. 269–270, for numerical replication only.
    mass=[56.1,38.2,47.1,48.1,60.1,45.8,33.4,49.2,53.1,41.8,19.2,49.3,49.0,61.8,42.4,53.2,61.6,20.8,55.2,57.5,48.8,28.9,33.8,53.2,58,47.3,51.4,61.5,58.9,60.4,30.7,52.5,40.7,44.8,54.6,61.6,31,52.7,47.5,26.3,71.3,61.8,51.9,43.9,50,47.4,61.9,51.8,50.4,61]
    assert len(mass)==50 and round(sum(mass),1)==2438.9 and median(mass)==50.2
    assert mean(mass)==48.778 and round(stdev(mass),6)==11.444013
    edges=range(10,76,5)
    obs=bins(mass,edges)
    assert obs==[0,0,1,1,2,4,1,5,11,10,5,9,0,1,0]
    model=NormalDist(mean(mass),stdev(mass))
    cdf=[0]+[model.cdf(z)for z in edges]+[1]
    expected=[50*(b-a)for a,b in zip(cdf,cdf[1:])]
    contributions=[(a-b)**2/b for a,b in zip(obs,expected)]
    assert round(sum(contributions[:-1]),4)==16.7333
    assert round(sum(expected[:-1]),4)==49.4514 and sum(t<5 for t in expected[:-1])==9
    assert round(expected[7],4)==7.4561 and round(contributions[7],4)==.8091
    assert round(expected[-1],4)==.5486
    m=NormalDist(48.778,11.444)
    assert round(m.pdf(50),5)==.03466 and round(m.cdf(50.5)-m.cdf(49.5),5)==.03465
    assert round(m.cdf(50),5)==.54252 and round(m.inv_cdf(.2),4)==39.1465 and round(m.inv_cdf(.8),4)==58.4095
    assert [round(100*(2*NormalDist().cdf(z)-1),2)for z in range(1,4)]==[68.27,95.45,99.73]
_cssc18_19()
print('CSSC ch. 18–19 · charts, proportions, Xbar, histograms, 50 raw observations, tails and quantiles OK')
from statistics import NormalDist as _cssc19norm
assert round(_cssc19norm(40,5).inv_cdf(.8),2)==44.21
assert sum(0 < n <= 5 for n in (0,1,5,6,8,12))==2
assert round((8+2+0+5)/25,2)==.60 and 48-(-27)==75



def check_cssc_ch20_21():
    from math import exp, comb, log, sqrt, factorial
    from statistics import NormalDist, correlation, linear_regression, mean
    ys=[[30,35,37,40,41,48,57,55,59,62,63,65],[70,68,63,62,55,47,42,41,38,36,31,25],[35,48,75,25,50,34,48,31,24,41,71,55],[30,31,38,24,35,49,45,59,42,65,64,59]]
    t=list(range(1,13))
    assert [round(correlation(t,y),4)for y in ys]==[.9812,-.9898,.1078,.8606]
    slope,b=linear_regression(t,ys[0])
    ss=sum((y-b-slope*x)**2 for x,y in zip(t,ys[0]))
    assert [round(slope,5),round(b,5),round(ss,3),round(sqrt(ss/10),3)]==[3.34965,27.56061,62.184,2.494]
    assert [round(b+slope*x,2) for x in [5,25]]==[44.31,111.30]
    assert [round((y-b)/slope,2) for y in [40,50]]==[3.71,6.70]
    assert round(1-(1-correlation(t,ys[0])**2)*11/10,5)==.95896
    assert round(correlation(t,ys[2])**2,4)==.0116
    x=[1,2,3,4];y=[8,6,7,3]
    assert sum(a*b for a,b in zip(x,y))==53 and sum((a-mean(x))**2 for a in x)==5
    assert sum((a-mean(y))**2 for a in y)==14
    assert round(correlation(x,y),3)==-.837 and linear_regression(x,y)==(-1.4,9.5)
    assert round(7-(9.5-1.4*3),1)==1.7 and correlation([-1,0,1],[1,0,1])==0
    assert 12-(8+2*3)==-2
    assert round(NormalDist(2,2).cdf(0)*100,2)==15.87
    assert round(log(2)*2,3)==1.386 and round(exp(-.5)-exp(-1.5),5)==.38340
    assert round(4*exp(.125),2)==4.53 and round(4*exp(NormalDist().inv_cdf(.95)*.5),2)==9.10
    assert round(1000*sqrt(-log(.9)),2)==324.59 and round(100*4/(8*7),2)==7.14
    assert (10-8)/(10-2)==.25 and 2/(2+8)==.2 and 3*2==6
    binom=lambda k,p:comb(20,k)*p**k*(1-p)**(20-k)
    assert [round(binom(k,.05),5)for k in (0,1,4)]==[.35849,.37735,.01333]
    p0,p1=[binom(k,.00621)for k in (0,1)]
    assert [round(v,5)for v in [p0,p1,1-p0,1-p0-p1]]==[.88286,.11034,.11714,.00680]
    assert mean([5,8,5,5,4,7,4,12,3,6,9,9,7,3,6,5,7,6,4,5,5,2,4,7,6])==5.76
    ps=[exp(-10)*10**k/factorial(k)for k in range(16)]
    assert round(ps[15],5)==.03472 and round(1-sum(ps[:15]),5)==.08346 and round(100*(1-sum(ps)),2)==4.87
    assert round(.9**3*.1,4)==.0729 and round(comb(3,2)*.1**3*.9,4)==.0027 and 3/.1==30
    assert 1000*.001*5000/2-1500==1000 and 1000*.1*30==3000
    print('CSSC ch. 20–21 · Pearson, regression, distributions and costs OK')
check_cssc_ch20_21()



def cssc_ch22_23_checks():
    from math import comb, sqrt, isclose, ceil
    from statistics import NormalDist
    def tail(n,k,p):
        return sum(comb(n,j)*p**j*(1-p)**(n-j) for j in range(k,n+1))
    assert round(tail(142,38,.2),5)==.03130 and round(38/142*100,2)==26.76
    assert round((175-168)*sqrt(500)/2.2,2)==71.15
    assert round(1-.95**12,4)==.4596
    assert (15-13)/(4/sqrt(16))==2
    assert 4*7+3*22==94 and 40*41//2-94==726 and round(tail(52,33,.5),4)==.0352
    assert round(100*33/52,2)==63.46
    assert ceil((1.96*4)**2)==62 and 43*26==1118 and 2*106==212
    z=NormalDist().inv_cdf
    assert [ceil(((z(.975)+z(P))/diff)**2)for diff in [.5,1,2]for P in [.8,.9]]==[32,43,8,11,2,3]
    assert [round(((z(.95)*sqrt(.08*.92)+z(P)*sqrt(.03*.97))/.05)**2,2)for P in [.8,.9]]==[139.15,176.81]
    assert [round(1-tail(140,k+1,p),4)for k,p in [(5,.08),(6,.08),(5,.03)]]==[.0284,.0629,.7552]
    assert round(2*((z(.95)+z(.8))*5.83/2)**2,2)==105.07
    try:
        from scipy.stats import t,nct
    except ImportError:
        print('CSSC ch.22–23 · SciPy absent, tests t non centraux ignorés')
        return
    a,b=[(ss-s*s/34)/33/34 for ss,s in [(7860,468),(6440,436)]]
    se=sqrt(a+b)
    df=(a+b)**2/((a*a+b*b)/33)
    test=(468-436)/34/se
    assert round(df,2)==62.09 and round(test,4)==.6621 and round(t.sf(test,df),4)==.2552
    assert round((468-436)/34-t.ppf(.95,df)*se,2)==-1.43
    def power(n,d,g):
        df=g*(n-1)
        return nct.sf(t.ppf(.95,df),df,d*sqrt(n/g)/(2.2 if g==1 else 5.83))
    for g,targets in [(1,[122,168,32,43,9,12]),(2,[1682,2330,421,583,106,147])]:
        for n,(delta,p) in zip(targets,[(d,p)for d in [.5,1,2]for p in [.8,.9]]):
            assert power(n-1,delta,g)<p<=power(n,delta,g)
    assert power(35,1.1,1)<.9<=power(36,1.1,1)
    assert [round(power(18,d,1),4)for d in [.5,1.1,2]]==[.2361,.6521,.9799]
    assert [round(power(34,d,2),4)for d in [1,2]]==[.1724,.4033]
    print('CSSC ch. 22–23 · Welch, proportions, rank sums, power and sample sizes OK')
cssc_ch22_23_checks()



def cssc_ch24_25():
    from statistics import mean, stdev
    from math import sqrt, gamma, pi
    from itertools import accumulate
    # Student survival probability, numerically integrated without external libraries
    def sf(t,df):
        h=abs(t)/2000
        norm=gamma((df+1)/2)/(sqrt(df*pi)*gamma(df/2))
        return .5-norm*h*sum((1+(h*(k+.5))**2/df)**(-(df+1)/2) for k in range(2000))
    assert (14+12+15+11+10)/5==12.4 and (25+10+13+15+9)/5==14.4
    # Derived sufficient statistics of 10 groups, CSSC pp. 390–391
    means=[62,72,59,65,57,64,53,53,64,60]
    ranges=[5,16,5,5,8,4,2,7,4,7]
    assert sum(means)==609 and sum(ranges)==63 and max(ranges)==16
    x=sum(means)/50
    r=mean(ranges)
    assert round(x-.577*r,3)==8.545 and round(x+.577*r,3)==15.815 and round(2.114*r,2)==13.32
    assert (abs(24-16),abs(16-15))==(8,1) and round(3.267*43/21,2)==6.69
    assert 25-1==24
    p=43/2000
    assert round(p+3*sqrt(p*(1-p)/100),4)==.065
    diff=[2,2,3,-2,-3,-1,1,-1,-1,2,1,-1,1,1,1,-1,5,-2,-1]
    backlog=list(accumulate(diff))
    assert backlog[-1]==179-173==6 and backlog[16]==9
    se=stdev(diff)/sqrt(len(diff))
    assert round(mean(diff)/se,3)==.688 and round(2*sf(mean(diff)/se,18),3)==.500
    assert (round(mean(diff)-se*2.100922,2),round(mean(diff)+se*2.100922,2))==(-.65,1.28)
    a,b=4.0,6.35
    v,w=2.76**2/23,3.11**2/23
    t=(a-b)/sqrt(v+w)
    df=(v+w)**2/((v*v+w*w)/22)
    assert round(t,2)==-2.71 and round(sf(t,df),3)==.005
    c=296/21
    assert (round(c-3*sqrt(c),2),round(c+3*sqrt(c),2))==(2.83,25.36)
    assert round(26/115,3)==.226 and round(900/115,2)==7.83
    assert 15/250==.5*12/100 and (80+50+35)/200==.825
    print('CSSC ch. 24–25 · charts, hourly backlog and Welch OK')
cssc_ch24_25()


# The first block in this file recalculates the entire original LSS-128 to LSS-288 series.
for item in qs:
 if re.fullmatch('LSS-[0-9]{3}',item['id']) and 128<=int(item['id'][4:])<=288:
  assert len(set(item['reasons']))==4,item['id']
  assert item['reasons'][item['answer']]==item['explanation'],item['id']


def _pending_d_checks():
    from math import isclose
    assert round(60/9,2)==6.67 and round(60/7,2)==8.57 and 100-80==20
    assert round((6+4)/(90+6+20+4)*100,2)==8.33
    assert 5*9+3==48 and 5*3+3*9==42 and 5*10==50 and 5*12==60
    assert 12/(100*4)==0.03 and 60*2+30*8+10*50==860 and 30*8+10*50==740
    assert 140*60/420==20 and round(60/3.5,2)==17.14
    assert (72+68-(80-4))/80==.8 and isclose((72/80)*(68/80),.765)
    assert (100-1)/100==.99 and 0/1==0
_pending_d_checks()
print('Define · D02 to D15 reviewed question calculations OK')


def _pending_m_checks():
    from math import isclose,exp,sqrt,comb,perm
    assert (10*10+90*20)/100==19 and (4*10+200)/5==48
    assert isclose(3*.8,2.4) and comb(10,3)==120 and 1.6/.8==2
    assert sum(x<18 for x in (11,12,12,18,21,29))/6==.5
    assert sum(x-5 for x in (2,4,4,6,9))==0 and sum((x-5)**2 for x in (2,4,4,6,9))==28
    assert 10*.1*.9==.9 and round(100*(100*.2)/(900*.04+100*.2),2)==35.71
    assert 8*3+2*9==42 and 8*9+2*1==74
    assert ((95-90)-(11-10))/(90-10)==.05
    assert round(600*sqrt(5)/30,1)==44.7 and round(100*sqrt(5/21),1)==48.8
    assert round(10/12,2)==.83 and round((1-.05**.001)*100,3)==.299
    assert perm(8,3)==336 and comb(8,3)==56
    assert round(20/(6*sqrt(3**2+4**2)),2)==.67 and round(20/18,2)==1.11
    assert round(100*exp(-.002*100),2)==81.87 and round(100*.9**3*.1,2)==7.29
    assert isclose((45/50-.6)/.4,.75)
_pending_m_checks()
print('Measure · M01 to M15 reviewed question calculations OK')


def _analyze_audit():
    from math import isclose, sqrt
    assert (21-1)==20 and 12/sqrt(144)==1 and 3/(8/4)==1.5
    assert round(4800/(48+36),1)==57.1 and (100-12+100-24)/2==82
    assert round(100*((9/10+80/100)-(85/100+7/10))/2,1)==7.5
    assert round(100*(89-92)/110,2)==-2.73 and 5/20==.25
    assert isclose(.1+.2,.30) and isclose(.1+.2-.1*.2,.28)
    assert round(sqrt(4**2/16+10**2/25),2)==2.24
    assert sum([1,4,5])-3*4/2==4 and 2/128==.015625
    assert round((.13-.1)/sqrt(.13*.87/400),2)==1.78 and isclose((52/400-.1)/sqrt(.1*.9/400),2)
    assert (48/3)/(64/16)==4
    assert round(12/(6*7)*sum(x*x/2 for x in (3,7,11))-3*7,2)==4.57
    assert 12/(4*3*4)*sum(x*x for x in (4,8,12))-3*4*4==8
    assert sum(i for i,x in enumerate(sorted([8,-1,-5,3],key=abs),1) if x>0)==6
    assert sum((x-y)**2/y for x,y in [(15,10),(35,40),(5,10),(45,40)])==6.25
_analyze_audit()


def _phase_ic_review():
 from math import sqrt,ceil,isclose
 from statistics import correlation
 assert round((18-6)*100/18,1)==66.7 and isclose(.8*(4-3)+.2*(2-5),.2)
 assert ceil(36*15/60*1.2/5)==3 and 336/420==.8
 assert isclose(correlation([1,2,3],[2,4,3]),.5)
 assert (10-14-12+24)/4==2 and (14-20)-(18-18)==-6
 assert round(1-(1-.0027)**370,2)==.63 and 8.4<4*2.114<8.6
 assert round(3*sqrt(.07*.93/150),4)==.0625 and round(3*sqrt(.07*.93/50),4)==.1082
 assert max(0,2+7-10-.5)==0 and 18*(1500-500)-12000==6000
 assert 12/(200-8)==.0625 and 3-1==2 and 20-1==19
 assert 32+2*sqrt(3**2+4**2)==42 and (1+.5*10)**2==36
 assert 16*(.5**2+.25**2)==5
_phase_ic_review()

