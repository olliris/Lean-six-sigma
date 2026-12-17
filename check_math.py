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
def nums(s):return [float(x.replace(',','.')) for x in re.findall(r'\d+(?:,\d+)?',s.replace('\u202f',''))]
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
