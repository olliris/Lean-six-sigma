"""Regenerate figures.js (pedagogical SVG figures) from lesson examples: python figures_build.py"""
# Generates figures.js: pedagogical SVG figures keyed by lesson id. Colours come from CSS classes.
import math, json
F={}
def T(x,y,s,cls='vz-t',anchor='middle',size=13,weight=None):
    w=f' font-weight="{weight}"' if weight else ''
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" class="{cls}" font-size="{size}"{w}>{s}</text>'
def fig(lid,title,caption,w,h,body,alt):
    F[lid]={'title':title,'caption':caption,'svg':f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{alt}">{body}</svg>'}

# D01 DMAIC
names=[('D','Define','Fixer le problème et la cible'),('M','Measure','Construire une mesure fiable'),('A','Analyze','Vérifier les causes'),('I','Improve','Tester les solutions'),('C','Control','Maintenir le résultat')]
b=''
for i,(k,n,t) in enumerate(names):
    x=8+i*132
    b+=f'<rect x="{x}" y="20" width="112" height="120" rx="12" class="vz-box"/>'
    b+=T(x+56,58,k,'vz-a',size=30,weight=700)+T(x+56,84,n,'vz-t',size=14,weight=700)
    words=t.split(' ');l1=' '.join(words[:2]);l2=' '.join(words[2:])
    b+=T(x+56,108,l1,'vz-m',size=12)+T(x+56,124,l2,'vz-m',size=12)
    if i<4:
        cx=x+122
        b+=f'<path d="M{cx-6} 80 l6 0" class="vz-line"/><rect x="{cx-5}" y="72" width="10" height="16" rx="2" class="vz-gate"/>'
b+=T(336,170,'▮ = tollgate : le sponsor vérifie les preuves et décide de poursuivre','vz-m',size=12)
fig('D01','La séquence DMAIC','Chaque phase se conclut par une revue de phase (tollgate). DMADV ou IDOV conviennent lorsque le processus est à concevoir.',672,184,b,'Cinq phases DMAIC séparées par des tollgates')

# D04 SIPOC + timeline
cols=[('S','Suppliers','Fournisseurs'),('I','Inputs','Entrées'),('P','Process','Processus'),('O','Outputs','Sorties'),('C','Customers','Clients')]
b=''
for i,(k,n,fr) in enumerate(cols):
    x=8+i*132
    b+=f'<rect x="{x}" y="10" width="120" height="54" rx="10" class="{"vz-boxa" if k=="P" else "vz-box"}"/>'+T(x+60,34,n,'vz-t',size=14,weight=700)+T(x+60,52,fr,'vz-m',size=12)
steps=['Demande','Validation','Préparation','Intervention','Vérification','Clôture']
for j,s in enumerate(steps):
    y=78+j*26
    b+=f'<rect x="272" y="{y}" width="120" height="20" rx="5" class="vz-box"/>'+T(332,y+14,s,'vz-t',size=11)
    if j<5:b+=f'<path d="M332 {y+20} v6" class="vz-line"/>'
b+=T(140,120,'Qui fournit ?','vz-m',size=12)+T(140,138,'Avec quelles entrées ?','vz-m',size=12)
b+=T(536,120,'Quels résultats ?','vz-m',size=12)+T(536,138,'Pour quels clients ?','vz-m',size=12)
# timeline
y0=256
b+=T(8,y0-10,'Ligne de temps (exemple de la leçon)','vz-t','start',12,700)
b+=f'<rect x="8" y="{y0}" width="652" height="18" rx="4" class="vz-wait"/>'
aw=652*45/900
b+=f'<rect x="8" y="{y0}" width="{aw:.1f}" height="18" rx="4" class="vz-fill"/>'
b+=T(8,y0+36,'Temps actif : 45 min','vz-a','start',12,700)+T(660,y0+36,'Délai total : 15 h ouvrées (900 min)','vz-m','end',12)
fig('D04','SIPOC puis ligne de temps','Le SIPOC fixe frontières, entrées et destinataires. La ligne de temps compare le temps actif (45 min) au délai de bout en bout (15 h ouvrées) : la VSM y ajoute stocks, flux d’information et déclencheurs.',668,300,b,'SIPOC avec six étapes de processus et ligne de temps 45 minutes actives sur 15 heures')

# D09 Pareto (illustrative)
cats=[('Donnée manquante',45),('Pièce absente',25),('Mauvais code',15),('Signature',10),('Autre',5)]
tot=sum(v for _,v in cats);x0,y0,wb,hmax=60,20,96,170
b=f'<line x1="{x0}" y1="{y0+hmax}" x2="{x0+5*wb+10}" y2="{y0+hmax}" class="vz-axis"/>'
cum=0;pts=[]
for i,(n,v) in enumerate(cats):
    x=x0+8+i*wb;h=hmax*v/45*0.92
    b+=f'<rect x="{x}" y="{y0+hmax-h:.1f}" width="{wb-16}" height="{h:.1f}" rx="4" class="vz-fill"/>'+T(x+(wb-16)/2,y0+hmax-h-6,str(v),'vz-t',size=12,weight=700)
    for k,part in enumerate(n.split(' ',1)):b+=T(x+(wb-16)/2,y0+hmax+16+k*14,part,'vz-m',size=11)
    cum+=v;pts.append((x+(wb-16)/2,y0+hmax-hmax*cum/tot,cum))
b+='<polyline points="'+' '.join(f'{px:.1f},{py:.1f}' for px,py,_ in pts)+'" class="vz-curve2"/>'
for px,py,c in pts:b+=f'<circle cx="{px:.1f}" cy="{py:.1f}" r="4" class="vz-dot2"/>'+T(px+16,py-6,f'{c} %','vz-a',size=11,weight=700)
b+=f'<line x1="{x0}" y1="{y0+hmax-hmax*0.8:.1f}" x2="{x0+5*wb+10}" y2="{y0+hmax-hmax*0.8:.1f}" class="vz-ref"/>'+T(x0-6,y0+hmax-hmax*0.8+4,'80 %','vz-m','end',11)
fig('D09','Diagramme de Pareto (données fictives)','Catégories classées par fréquence décroissante et cumul en %. 80/20 est une heuristique, pas une loi : un défaut rare mais critique reste à maîtriser.',560,240,b,'Pareto de cinq motifs avec courbe de cumul')

# M06 Ishikawa
b='<line x1="20" y1="140" x2="560" y2="140" class="vz-spine"/>'
b+='<rect x="560" y="110" width="104" height="60" rx="10" class="vz-boxa"/>'+T(612,136,'Effet précis','vz-t',size=13,weight=700)+T(612,154,'à formuler','vz-m',size=12)
top=['Méthode','Machine','Main-d’œuvre'];bot=['Matière','Mesure','Milieu']
for i,(a,c) in enumerate(zip(top,bot)):
    x=150+i*150
    b+=f'<line x1="{x-70}" y1="40" x2="{x}" y2="140" class="vz-line"/>'+T(x-70,30,a,'vz-a',size=13,weight=700)
    b+=f'<line x1="{x-70}" y1="240" x2="{x}" y2="140" class="vz-line"/>'+T(x-70,258,c,'vz-a',size=13,weight=700)
    for k in (1,2):
        yy=40+k*33;xx=x-70+70*(yy-40)/100
        b+=f'<line x1="{xx-40:.1f}" y1="{yy}" x2="{xx:.1f}" y2="{yy}" class="vz-thin"/>'
        yy2=240-k*33;xx2=x-70+70*(240-yy2)/100
        b+=f'<line x1="{xx2-40:.1f}" y1="{yy2}" x2="{xx2:.1f}" y2="{yy2}" class="vz-thin"/>'
fig('M06','Diagramme d’Ishikawa (6M)','Les six familles organisent des hypothèses à vérifier. Adapte les catégories aux services. Un fishbone ne prouve aucune cause.',672,272,b,'Diagramme en arête de poisson avec six catégories 6M')

# M04 normal 68-95-99.7, mu=10 sigma=2, x=14
x0,w,base,top_=40,560,200,30
sx=lambda v:x0+(v-3.5)/(16.5-3.5)*w
pdf=lambda v:math.exp(-0.5*((v-10)/2)**2)
def area(a,c,cls):
    p=f'M{sx(a):.1f} {base}'
    n=40
    for i in range(n+1):
        v=a+(c-a)*i/n;p+=f' L{sx(v):.1f} {base-(base-top_)*pdf(v):.1f}'
    return p+f' L{sx(c):.1f} {base} Z'
b=f'<path d="{area(4,16,"")}" class="vz-band3"/><path d="{area(6,14,"")}" class="vz-band2"/><path d="{area(8,12,"")}" class="vz-band1"/>'
p='M'+' L'.join(f'{sx(v):.1f} {base-(base-top_)*pdf(v):.1f}' for v in [3.5+i*13/120 for i in range(121)])
b+=f'<path d="{p}" class="vz-curve"/><line x1="{x0}" y1="{base}" x2="{x0+w}" y2="{base}" class="vz-axis"/>'
for k,v in enumerate([4,6,8,10,12,14,16]):
    lab=['−3σ','−2σ','−1σ','μ','+1σ','+2σ','+3σ'][k]
    b+=f'<line x1="{sx(v):.1f}" y1="{base}" x2="{sx(v):.1f}" y2="{base+5}" class="vz-axis"/>'+T(sx(v),base+20,f'{v} h','vz-t',size=12)+T(sx(v),base+36,lab,'vz-m',size=11)
b+=T(sx(10),base-24,'68 %','vz-t',size=12,weight=700)+T(sx(10),base-8,'± 1σ','vz-m',size=11)
b+=T(sx(13),base-8,'95 %','vz-m',size=11)+T(sx(15),base-8,'99,7 %','vz-m',size=11)
b+=f'<line x1="{sx(14):.1f}" y1="{top_+20}" x2="{sx(14):.1f}" y2="{base}" class="vz-ref"/>'+T(sx(14)+6,top_+28,'x = 14 h → z = 2','vz-a','start',12,700)
fig('M04','Loi normale : règle 68 – 95 – 99,7','Exemple de la leçon : délai μ = 10 h, σ = 2 h. Environ 68 %, 95 % et 99,7 % des valeurs à ±1, 2 et 3σ ; 14 h correspond à z = (14 − 10) / 2 = 2.',640,244,b,'Courbe normale moyenne 10 heures, écart-type 2 heures')

# M10 capability: LSL 8 USL 12 mu 10.5 sigma .5
x0,w=40,560;sx=lambda v:x0+(v-7.5)/5*w;base,top_=190,30
pdf=lambda v:math.exp(-0.5*((v-10.5)/0.5)**2)
p='M'+' L'.join(f'{sx(v):.1f} {base-(base-top_)*pdf(v):.1f}' for v in [9+i*3/90 for i in range(91)])
b=f'<rect x="{sx(8):.1f}" y="{top_-8}" width="{sx(12)-sx(8):.1f}" height="{base-top_+8}" class="vz-spec"/><path d="{p}" class="vz-curve"/><line x1="{x0}" y1="{base}" x2="{x0+w}" y2="{base}" class="vz-axis"/>'
for v,l in [(8,'LSL 8'),(12,'USL 12')]:b+=f'<line x1="{sx(v):.1f}" y1="{top_-14}" x2="{sx(v):.1f}" y2="{base+6}" class="vz-limit"/>'+T(sx(v),base+42,l,'vz-t',size=12,weight=700)
b+=f'<line x1="{sx(10.5):.1f}" y1="{top_}" x2="{sx(10.5):.1f}" y2="{base+6}" class="vz-line"/>'+T(sx(10.5),base+42,'μ 10,5','vz-t',size=12,weight=700)
b+=f'<line x1="{sx(10.5):.1f}" y1="{base+14}" x2="{sx(12):.1f}" y2="{base+14}" class="vz-line"/>'+T((sx(10.5)+sx(12))/2,base+28,'1,5 = 3σ','vz-a',size=12,weight=700)
b+=f'<line x1="{sx(8):.1f}" y1="{base+14}" x2="{sx(10.5):.1f}" y2="{base+14}" class="vz-thin"/>'+T((sx(8)+sx(10.5))/2,base+28,'2,5 = 5σ','vz-m',size=12)
fig('M10','Capabilité et décentrage','Exemple de la leçon : LSL = 8, USL = 12, μ = 10,5, σwithin = 0,5. Cp = 4 / 3 = 1,33 ; la marge la plus courte (1,5 vers USL) donne Cpk = 1,5 / 1,5 = 1.',640,244,b,'Distribution décentrée entre LSL 8 et USL 12')

# C03 I chart from lesson example
vals=[10,12,11,13,12];xb=11.6;mr=1.5;ucl=xb+2.66*mr;lcl=xb-2.66*mr
y=lambda v:30+(17-v)/(17-6)*190
xs=[90+i*110 for i in range(5)]
b=''
for v,l,c in [(ucl,f'UCL ≈ {ucl:.2f}'.replace('.',','),'vz-limit'),(xb,'x̄ = 11,6','vz-line'),(lcl,f'LCL ≈ {lcl:.2f}'.replace('.',','),'vz-limit')]:
    b+=f'<line x1="60" y1="{y(v):.1f}" x2="580" y2="{y(v):.1f}" class="{c}"/>'+T(586,y(v)+4,l,'vz-t','start',12,700)
b+='<polyline points="'+' '.join(f'{x},{y(v):.1f}' for x,v in zip(xs,vals))+'" class="vz-curve"/>'
for i,(x,v) in enumerate(zip(xs,vals)):b+=f'<circle cx="{x}" cy="{y(v):.1f}" r="5" class="vz-dot"/>'+T(x,y(v)-12,str(v),'vz-t',size=12)+T(x,244,f'n°{i+1}','vz-m',size=11)
fig('C03','Carte I (observations individuelles)','Exemple de la leçon : valeurs 10, 12, 11, 13, 12 ; x̄ = 11,6 ; MR̄ = 1,5 ; limites I = x̄ ± 2,66 MR̄ ≈ 7,61 et 15,59. Les limites décrivent le processus, pas les spécifications. Cinq points ne suffisent pas pour une baseline robuste.',700,256,b,'Carte individuelle de cinq points entre les limites 7,61 et 15,59')

# I04 regression Y=4+0.5X, point X=8 obs 10
sx=lambda v:60+v/16*520;sy=lambda v:220-(v/14)*190
b=f'<line x1="60" y1="220" x2="590" y2="220" class="vz-axis"/><line x1="60" y1="220" x2="60" y2="20" class="vz-axis"/>'
for v in (0,4,8,12,16):b+=T(sx(v),238,str(v),'vz-m',size=11)
for v in (0,4,8,12):b+=T(52,sy(v)+4,str(v),'vz-m','end',11)
b+=f'<line x1="{sx(0):.1f}" y1="{sy(4):.1f}" x2="{sx(16):.1f}" y2="{sy(12):.1f}" class="vz-curve"/>'
b+=f'<line x1="{sx(8):.1f}" y1="{sy(8):.1f}" x2="{sx(8):.1f}" y2="{sy(10):.1f}" class="vz-ref"/><circle cx="{sx(8):.1f}" cy="{sy(8):.1f}" r="5" class="vz-dot"/><circle cx="{sx(8):.1f}" cy="{sy(10):.1f}" r="6" class="vz-dot2"/>'
b+=T(sx(8)+12,sy(10)+4,'observé 10 h','vz-a','start',12,700)+T(sx(8)+12,sy(8)+16,'prédit 8 h','vz-t','start',12)+T(sx(8)+12,sy(9)+4,'résidu + 2 h','vz-m','start',11)
b+=T(sx(13),sy(10.5)-14,'Ŷ = 4 + 0,5 X','vz-a',size=13,weight=700)
b+=T(325,254,'X : dossiers en file','vz-m',size=11)
fig('I04','Droite de régression et résidu','Exemple de la leçon : Ŷ = 4 + 0,5 X. À X = 8, la prédiction vaut 8 h ; un dossier observé à 10 h a un résidu observé − prédit = +2 h.',620,262,b,'Droite de régression avec un résidu de plus 2 heures')

js='/* Schémas pédagogiques générés par tools/figures.py — données issues des leçons. */\nwindow.LSS_FIGURES='+json.dumps(F,ensure_ascii=False)+';\n'
open(__import__('pathlib').Path(__file__).with_name('figures.js'),'w',encoding='utf8').write(js)
print(len(js),list(F))
