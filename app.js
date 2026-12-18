(function app(){
"use strict";
const D=JSON.parse(document.getElementById("dataset").textContent), $=id=>document.getElementById(id),root=$("main"),key="lss-study-lab-v1", phases="DMAIC".split(""),byId=Object.fromEntries(D.questions.map(q=>[q.id,q])),lessonById=Object.fromEntries(D.lessons.map(l=>[l.id,l]));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])), num=(x,d=1)=>Number(x.toFixed(d)).toLocaleString("fr-FR"), pct=(a,b)=>b?Math.round(a/b*100):0;
const fresh=()=>({level:"G",read:{},answers:{},marks:{},history:[],session:null,flashKnown:{}});
let S;try{S=JSON.parse(localStorage.getItem(key))||fresh()}catch{S=fresh()}if(!["Y","G"].includes(S.level)||!S.read||!S.answers||!S.marks||!Array.isArray(S.history))S=fresh();S.flashKnown??={};
if(S.session&&(!Array.isArray(S.session.ids)||S.session.ids.some(id=>!byId[id])))S.session=null;
let page="Home",timer=null,flashIndex=0,flipped=false,calcKey="dpmo",currentResult=null;
function save(){try{localStorage.setItem(key,JSON.stringify(S));$("storage-note").textContent="Progression enregistrée sur cet appareil."}catch{$("storage-note").textContent="Sauvegarde locale indisponible : exporte ta progression."}}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const eligible=q=>S.level==="G"||q.level==="Y", pool=(p="",l="")=>D.questions.filter(q=>eligible(q)&&(!p||q.phase===p)&&(!l||q.lesson===l)),lessons=()=>D.lessons.filter(l=>S.level==="G"||l.level==="Y");
function stats(qs){let seen=qs.filter(q=>S.answers[q.id]),a=seen.reduce((v,q)=>v+S.answers[q.id].n,0),c=seen.reduce((v,q)=>v+S.answers[q.id].c,0);return {total:qs.length,seen:seen.length,coverage:pct(seen.length,qs.length),accuracy:pct(c,a),attempts:a,last:pct(seen.filter(q=>S.answers[q.id].last).length,seen.length)}}
function button(label,act,id="",cls=""){return `<button class="${cls}" data-action="${act}" data-id="${esc(id)}">${esc(label)}</button>`}
function bar(n){return `<div class="bar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100"><span style="width:${Math.min(100,Math.max(0,n))}%"></span></div>`}
function stat(label,value,note=""){return `<div class="stat"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(note)}</small></div>`}
function setLevel(l){if(S.session?.exam&&!S.session.finished){alert("Termine ou abandonne l'examen en cours avant de changer de niveau.");return}S.level=l;S.session=null;save();show("Home")}
const icons={
 Home:'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',Courses:'<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2"/><path d="M8 7h6"/>',Practice:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
 Exams:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>',Labs:'<path d="M9 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4A1.5 1.5 0 0 0 20 19l-5-10V3M8 3h8"/>',Cards:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/>',
 Formulas:'<path d="M4 4h16v16H4zM8 9h8M12 13v6M9 16h6"/>',History:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',Sources:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 More:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',Moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 Star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',Book:'<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2"/>',Case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 Pencil:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',Target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',Chart:'<path d="M3 3v18h18"/><path d="M7 15l4-5 4 3 5-7"/>',Flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',Sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'};
const icon=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||''}</svg>`;
const navLabels={Home:"Tableau de bord",Courses:"Cours",Practice:"QCM",Exams:"Examens blancs",Labs:"Ateliers",Cards:"Glossaire et flashcards",Formulas:"Formulaire",History:"Historique",Sources:"Sources"};
const navBtn=(id,label,cls="")=>`<button class="${cls}${page===id?" active":""}" data-action="nav" data-id="${id}"${page===id?' aria-current="page"':''}>${icon(id)}<span>${esc(label)}</span></button>`;
function nav(){
 $("nav").innerHTML=Object.entries(navLabels).map(([id,label])=>navBtn(id,label)).join("");
 const tabs={Home:"Accueil",Courses:"Cours",Practice:"QCM",Exams:"Examens"},more=!tabs[page];
 const tb=$("tabbar");if(tb)tb.innerHTML=Object.entries(tabs).map(([id,label])=>navBtn(id,label)).join("")+`<button class="${more?"active":""}" data-more aria-haspopup="dialog">${icon("More")}<span>Plus</span></button>`;
 const sl=$("sheetlist");if(sl)sl.innerHTML=["Labs","Cards","Formulas","History","Sources"].map(id=>navBtn(id,navLabels[id])).join("")+`<button data-theme-toggle>${icon("Moon")}<span>Mode clair / sombre</span></button>`;
 const sp=$("sidephases");if(sp)sp.innerHTML=`<div class="sidehead">Phases DMAIC · ${S.level==="Y"?"Yellow":"Green"}</div>`+phases.map(p=>{const ls=lessons().filter(l=>l.phase===p);return ls.length?`<button class="sidelink" data-action="phase" data-id="${p}">${esc(D.phases[p].split(" — ")[0])}<span>${ls.filter(l=>S.read[l.id]).length}/${ls.length}</span></button>`:""}).join("");
}
function show(p){if(S.session?.exam&&!S.session.finished&&['green','yellow'].includes(S.session.examKey)){page='Exams';nav();return renderQuestion()}clearInterval(timer);timer=null;page=p;nav();setSession(false);const routes={Home:home,Courses:catalog,Practice:practice,Exams:examPage,Labs:labs,Cards:cards,Formulas:formulas,History:history,Sources:sources};(routes[p]||home)();window.scrollTo(0,0)}
function setSession(on){try{document.body?.classList?.toggle("in-session",!!on)}catch{}}
function logEvent(type,label){S.log=[{t:Date.now(),type,label},...(S.log||[]).filter(x=>!(x.type===type&&x.label===label&&Date.now()-x.t<36e5))].slice(0,40)}
function theme(){const r=document.documentElement;if(!r?.setAttribute)return;const cur=r.getAttribute("data-theme")||(typeof window.matchMedia==="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),next=cur==="dark"?"light":"dark";r.setAttribute("data-theme",next);try{localStorage.setItem("study-lab-theme",next)}catch{}}
function openSheet(open){const sh=$("more-sheet");if(!sh||!sh.setAttribute)return;if(open)sh.removeAttribute("hidden");else sh.setAttribute("hidden","")}
function globalSearch(term){catalog();const box=$("study-search");if(box){box.value=term;findStudy(term)}}
function levelButtons(){return `<div class="seg" aria-label="Niveau">${button("Yellow Belt","level","Y",S.level==="Y"?"yellow active":"yellow")}${button("Green Belt","level","G",S.level==="G"?"active":"")}</div>`}
function activeBanner(){let s=S.session;if(!s||s.finished)return "";return `<div class="notice"><b>${s.exam?"Examen en cours":"Session de QCM en cours"}</b> · ${Object.keys(s.answers).length}/${s.ids.length} réponses. <div class="actions">${button("Reprendre","resume","","primary")}${button("Abandonner","abandon")}</div></div>`}
function dashboard(){let q=stats(pool()),ls=lessons(),done=ls.filter(l=>S.read[l.id]).length;root.innerHTML=`<div class="hero"><div><div class="eyebrow">Study Lab · Yellow & Green Belt</div><h1>Lean Six Sigma</h1><p>Un parcours DMAIC progressif, des statistiques expliquées et des applications métier EAM.</p></div>${levelButtons()}</div>${activeBanner()}${reviewed(lessons(),pool(),true)}${roadmap()}<div class="stats">${stat("Chapitres étudiés",`${done}/${ls.length}`,`${pct(done,ls.length)} % du parcours`)}${stat("QCM déjà répondus",`${q.seen}/${q.total}`,`${q.coverage} % de couverture`)}${stat("Réussite cumulée",`${q.accuracy} %`,`${q.attempts} réponses`)}${stat("Dernières réponses justes",`${q.last} %`,"Sur questions déjà travaillées")}</div><section class="panel"><div class="row"><h2>Parcours de formation</h2><span class="tag">${S.level==="Y"?"Tronc commun Yellow":"Yellow + Green"}</span></div>${bar(pct(done,ls.length))}<p>Pour chaque chapitre : lis la théorie, refais l'exemple, résous l'exercice avant de révéler sa correction, puis teste-toi. Travaille les ateliers et reviens sur tes erreurs avant les examens blancs.</p><div class="actions">${button("Étudier les cours","nav","Courses","primary")}${button("Commencer les QCM","nav","Practice")}${button("Examens blancs","nav","Exams")}</div><p class="muted">Les niveaux ASQ et PeopleCert ne sont pas identiques. Les cours couvrent le tronc commun et les approfondissements Green Belt ; les examens sont des entraînements distincts, pas des examens officiels.</p></section><div class="grid">${phases.map(phaseCard).join("")}</div><section class="panel"><h2>Projet appliqué</h2><p>Utilise les ateliers fictifs pour construire une charte, valider tes mesures, analyser les causes et élaborer un plan de contrôle. Pour un projet professionnel réel, utilise des données autorisées, anonymise et valide les résultats avec le sponsor.</p>${button("Ouvrir les ateliers","nav","Labs")}</section><p class="muted">${esc(D.notice)}</p>`}
function phaseCard(p){let ls=lessons().filter(l=>l.phase===p),q=stats(pool(p)),done=ls.filter(l=>S.read[l.id]).length;return `<section class="panel phase"><div class="phase-letter">${p}</div><div class="eyebrow">${esc(D.phases[p])}</div><h3>${ls.length} chapitres</h3>${bar(pct(done,ls.length))}<small>${done}/${ls.length} étudiés · QCM ${q.seen}/${q.total}</small><div class="actions">${button("Cours","phase",p,"primary")}${button("Quiz","phasequiz",p)}</div></section>`}
function roadmap(){
 let rows=lessons().map(l=>{let qs=pool("",l.id);return {l,n:qs.length,ok:qs.filter(q=>S.answers[q.id]?.last).length}})
 return `<details class="panel"><summary>Plan de révision · ${rows.filter(r=>S.read[r.l.id]&&r.ok===r.n).length}/${rows.length} chapitres validés</summary><p>Un chapitre validé a été marqué comme étudié et chaque QCM a été réussi à la dernière tentative. Ce repère ne prédit pas ta note. Repérage pédagogique PeopleCert Green 2021 / ASQ CSSGB 2022. Un tiret indique un complément.</p>${rows.map(({l,n,ok})=>`<p>${button(l.id+' · '+l.title,'lesson',l.id)}<br><small>${esc(l.refs)} · ${S.read[l.id]?'Lu':'À lire'} · ${ok}/${n} réussis</small></p>`).join('')}</details>`}
function courses(){root.innerHTML=`<div class="row"><div><div class="eyebrow">Syllabus</div><h1>Les cinq phases DMAIC</h1></div>${levelButtons()}</div><p>Les chapitres communs restent visibles en Yellow ; certains contiennent des approfondissements de statistiques utiles pour poursuivre vers le Green. Le mode Green affiche la totalité.</p>${roadmap()}<div class="panel filters"><label for="course-phase">Phase</label><select id="course-phase"><option value="">Toutes les phases</option>${phases.map(p=>`<option value="${p}">${esc(D.phases[p])}</option>`).join("")}</select><label for="course-search">Rechercher un sujet</label><input id="course-search" type="search" placeholder="Ex. Cpk, Gage R&R, Pareto, DOE"></div><div id="course-list"></div>`;filterCourses()}
function filterCourses(){const p=$("course-phase")?.value||"",s=($("course-search")?.value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();const ls=lessons().filter(l=>(!p||l.phase===p)&&(!s||(JSON.stringify(l)).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().includes(s)));$("course-list").innerHTML=ls.length?phases.filter(x=>ls.some(l=>l.phase===x)).map(x=>`<h2 class="section-title">${esc(D.phases[x])}</h2><div class="lesson-list">${ls.filter(l=>l.phase===x).map(l=>`<div class="lesson-row"><div><span class="tag">${esc(l.id)} · ${l.level==="Y"?"Commun":"Green"}</span><h3>${esc(l.title)}</h3><small>${S.read[l.id]?"✓ Étudié":"À étudier"} · ${pool("",l.id).length} QCM</small></div>${button("Ouvrir","lesson",l.id,"primary")}</div>`).join("")}</div>`).join(""):`<p>Aucun chapitre correspondant à la recherche.</p>`}
function openLesson(id){reader(id)}
const french=true, tr=(en,fr)=>french?fr:en, bookPage=tr('Syllabus','Courses');
const shelf=()=>french?phases.map(id=>({id,title:D.phases[id],lessons:lessons().filter(l=>l.phase===id)})).filter(m=>m.lessons.length):modules();
const act=(type,label,value='',cls='')=>`<button class="${cls}" data-learn="${type}" data-value="${safe(value)}">${label}</button>`;
const countRead=ls=>ls.filter(l=>S.read[l.id]).length;
const currentList=()=>shelf().flatMap(m=>m.lessons);
const resumeId=ls=>ls.find(l=>l.id===S.reader?.[S.level])?.id||ls.find(l=>!S.read[l.id])?.id||ls[0].id;
const statusOf=l=>S.read[l.id]?'✓':S.bookmarks?.[l.id]?'★':'';
function home(){
 if(S.session?.exam&&!S.session.finished&&!french){page='Mock exam';return renderQuestion()}
 const ms=shelf(),ls=currentList(),id=resumeId(ls),l=ls.find(x=>x.id===id),m=ms.find(x=>x.lessons.includes(l)),n=countRead(ls),q=stats(pool());
 const all=pool(),missed=all.filter(x=>S.answers[x.id]&&!S.answers[x.id].last).length;
 const weak=ls.map(x=>({l:x,s:stats(all.filter(y=>y.lesson===x.id))})).filter(x=>x.s.attempts>=2).sort((a,b)=>a.s.accuracy-b.s.accuracy||b.s.attempts-a.s.attempts).slice(0,4);
 const tone=v=>v<50?'bad':v<70?'warn':'';
 const when=t=>new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
 const log=(S.log||[]).slice(0,6),hist=S.history.slice(0,4);
 const hour=new Date().getHours();
 root.innerHTML=`<section class="academy">
 <div class="topline"><div><div class="eyebrow">${S.level==='Y'?'Yellow Belt':'Green Belt'} · ${ls.length} leçons</div><h1>${hour<18?'Bonjour':'Bonsoir'}</h1></div>${levelButtons()}</div>
 ${french?activeBanner():S.session&&!S.session.finished?act('practice','Resume your practice →'):''}
 <section class="launch">
 <div><span class="kicker">${S.reader?.[S.level]?'Reprendre où tu t’es arrêté':'Commencer le parcours'}</span><small>${safe(m.title)} · ${safe(l.id)}</small><h2>${safe(l.title)}</h2>
 ${act('lesson',(S.reader?.[S.level]?tr('Resume lesson','Reprendre le cours'):tr('Start learning','Commencer le cours'))+' &nbsp; →',id,'go')}
 </div><div class="dial" style="--pct:${pct(n,ls.length)}%" role="img" aria-label="${pct(n,ls.length)} % des leçons étudiées"><div><strong>${pct(n,ls.length)}%</strong>${n} / ${ls.length} ${tr('lessons','leçons')}</div></div></section>
 <div class="kpis">
 <div class="kpi"><span>Progression globale</span><strong>${pct(n,ls.length)} %</strong>${bar(pct(n,ls.length))}</div>
 <div class="kpi"><span>Leçons terminées</span><strong>${n} <em>/ ${ls.length}</em></strong><small>${ls.length-n} à étudier</small></div>
 <div class="kpi"><span>Réussite aux QCM</span><strong>${q.attempts?q.accuracy+' %':'—'}</strong><small>${q.attempts} réponses données</small></div>
 <div class="kpi"><span>Questions traitées</span><strong>${q.seen} <em>/ ${q.total}</em></strong><small>${missed} erreur${missed>1?'s':''} à revoir</small></div>
 </div>
 <div class="cols">
 <section class="panel"><h2>Points faibles</h2>${weak.length?`<div class="weak">${weak.map(({l,s})=>`<button data-learn="lesson" data-value="${safe(l.id)}"><span class="wrow"><span>${safe(l.id)} · ${safe(l.title)}</span><b class="${s.accuracy<50?'text-bad':''}">${s.accuracy} %</b></span><span class="bar ${tone(s.accuracy)}"><span style="width:${s.accuracy}%"></span></span></button>`).join('')}</div>`:'<p class="muted">Réponds à quelques QCM : les leçons où tu réussis le moins apparaîtront ici.</p>'}
 <div class="actions">${missed?button(`Retravailler mes ${missed} erreurs`,'retryall','','primary'):''}${act('stats','Bilan détaillé →')}</div></section>
 <section class="panel"><h2>Derniers examens blancs</h2>${hist.length?hist.map((r,i)=>{const ex=D.exams[r.examKey],sc=pct(r.correct,r.total),ok=ex?.pass!=null?r.correct/r.total*100>=ex.pass:null;return `<div class="res"><span>${safe(ex?.name||'Examen')}<br><small>${when(r.date)}</small></span><span><b class="${ok===false?'text-bad':ok?'text-good':''}">${sc} %</b> ${button('Revoir','result',String(i))}</span></div>`}).join(''):'<p class="muted">Aucun examen blanc terminé pour l’instant.</p>'}
 <div class="actions">${button('Examens blancs','nav','Exams')}${button('QCM','nav','Practice')}</div></section>
 </div>
 <section class="panel"><h2>Réussite par phase</h2><div class="phasebars">${phases.map(p=>{const s=stats(pool(p));return s.total?`<div class="pbar"><span>${safe(D.phases[p].split(' — ')[1]||D.phases[p])}</span>${bar(s.attempts?s.accuracy:0)}<b>${s.attempts?s.accuracy+' %':'—'}</b></div>`:''}).join('')}</div><p class="muted" style="margin:12px 0 0">Réussite cumulée sur les questions déjà travaillées de chaque phase.</p></section>
 ${log.length?`<section class="panel"><h2>Historique d’apprentissage</h2><ul class="timeline">${log.map(e=>`<li><time>${when(e.t)}</time><span>${safe(e.label)}</span></li>`).join('')}</ul></section>`:''}
 <div class="topline"><h2>${tr('Learning path','Parcours')}</h2>${act('catalog',tr('Search all lessons','Rechercher un cours'))}</div>
 ${ls.some(l=>S.bookmarks?.[l.id]||S.notes?.[l.id])?`<details class="saved" open><summary>★ ${tr('Saved lessons & notes','Favoris et notes')}</summary><div class="outline">${ls.filter(l=>S.bookmarks?.[l.id]||S.notes?.[l.id]).map(l=>act('lesson','<span>'+safe(l.id)+'</span><strong>'+safe(l.title)+'</strong>',l.id)).join('')}</div></details>`:''}
 <div class="studygrid">${ms.map((m,i)=>{
 const r=countRead(m.lessons),a=m.lessons.find(l=>!S.read[l.id])||m.lessons[0],items=pool(m.id),b=stats(items);
 return `<section class="unit"><div class="unitmeta"><span>${french?safe(m.id):String(i+1).padStart(2,'0')}</span><small>${french?'Phase '+(i+1):m.certificate?'Certificate · Diploma':'Diploma'}</small><small>${r}/${m.lessons.length} ${tr('done','étudiées')}</small></div>
 <h3>${safe(m.title)}</h3>${bar(pct(r,m.lessons.length))}<small>${tr('Questions','QCM')} · ${b.seen}/${b.total} &nbsp; ${tr('Accuracy','Réussite')} · ${b.attempts?b.accuracy+'%':'—'}</small>
 <div>${act('lesson',tr('Study','Étudier')+' →',a.id,'solid')}${act('module',tr('Outline','Sommaire'),m.id)}${act('quiz','Quiz',m.id)}</div></section>`
 }).join('')}</div>
 <div class="topline"><h2>Étudier autrement</h2></div>${outcomeIndex()}${referenceGuide()}${bookIndex(currentList())}<p class="muted">${safe(D.notice)}</p></section>`;
}
function outline(ls,id){return ls.map(l=>act('lesson',`<span>${statusOf(l)||safe(l.id.split('-').pop())}</span> ${safe(l.title)}`,l.id,id===l.id?'here':'')).join('')}
function findStudy(term){
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const terms=norm(term.trim()).split(/\s+/);
 $('study-results').innerHTML=shelf().map(m=>{
 const hits=m.lessons.filter(l=>terms.every(t=>norm(m.title+' '+JSON.stringify(l)+' '+(S.notes?.[l.id]||'')).includes(t)));
 return hits.length?`<details ${term.trim()?'open':''}><summary>${safe(m.title)} · ${hits.length}</summary>${outline(hits)}</details>`:''
 }).join('')||tr('No result at this level.','Aucun résultat à ce niveau.');
 const gl=term.trim()?(D.glossary||[]).filter(g=>terms.every(t=>norm(g.term+' '+g.definition).includes(t))).slice(0,12):[];
 if(gl.length)$('study-results').innerHTML+=`<div class="searchhits"><h3>${tr('Glossary','Glossaire')} · ${gl.length}</h3>${gl.map(g=>`<div class="gloss"><b>${safe(g.term)}</b><p>${safe(g.definition)}</p></div>`).join('')}</div>`;
}
function catalog(){
 page=bookPage;if(french)nav();else if($('nav').querySelectorAll)for(const button of $('nav').querySelectorAll('button'))button.classList.toggle('active',button.textContent===page);
 root.innerHTML=`<div class="academy"><div class="topline"><h2>${tr('Course directory','Sommaire des cours')}</h2>${levelButtons()}</div><label>${tr('Search by concept, reference or note','Chercher une notion, une référence ou une note')}<input type="search" id="study-search" placeholder="${tr('e.g. 6.01, downtime','Ex. ANOVA, D03')}"></label>${outcomeIndex()}${referenceGuide()}${bookIndex(currentList())}<div class="outline" id="study-results"></div></div>`;
 findStudy('');window.scrollTo(0,0)
}
function reader(id){
 const ms=shelf(),ls=currentList(),l=ls.find(x=>x.id===id)||ls.find(x=>x.id===resumeId(ls)),m=ms.find(x=>x.lessons.includes(l)),i=ls.indexOf(l),j=m.lessons.indexOf(l),g=french?l:m.lessons.find(x=>x.topic===l.topic&&x.guide);
 const next=ls[i+1],prev=ls[i-1],items=pool().filter(q=>q.lesson===l.id),score=stats(items);
 page=bookPage;if(french)nav();else if($('nav').querySelectorAll)for(const button of $('nav').querySelectorAll('button'))button.classList.toggle('active',button.textContent===page);
 setSession(false);
 S.reader={...S.reader,[S.level]:l.id};logEvent('lesson','Leçon ouverte · '+l.id+' '+l.title);save();
 const para=s=>`<p>${safe(s)}</p>`,K=(ic,t)=>`<div class="k">${icon(ic,16)}${t}</div>`;
 const goal=french?`<section class="guide">${K('Target','Objectif · '+safe(l.guide.method))}<b>${safe(l.guide.title)}</b>${para(l.guide.why)}</section>`:g?path(g):'';
 const check=(q,a,label=tr('Exercise','Exercice'))=>`<div class="challenge">${K('Pencil',label)}${para(q)}<details><summary>${tr('Check your reasoning','Comparer mon raisonnement')}</summary>${para(a)}</details></div>`;
 const deep=(l.master||[]).map(t=>`<section><h3>${safe(t.title)}</h3>${t.body.map(para).join('')}<small>${safe(t.ref)}</small>${check(t.ask,t.answer,tr('Check','Question de contrôle'))}</section>`).join('');
 const drills=(l.drills||[]).map(c=>`<h3>${safe(c.title)}</h3>${check(c.prompt,c.work,tr('Drill','Entraînement chiffré'))}<details class="opt"><summary>${tr('Change the assumption','Modifier une hypothèse')}</summary>${para(c.change)}<a href="${safe(c.url)}" target="_blank" rel="noopener">${safe(c.label)}</a></details>`).join('');
 const paired=french?[]:m.lessons.filter(t=>t.topic===l.topic&&t.id!==l.id);
 const related=paired.length?'<h3>Same topic</h3>'+outline(paired):'';
 const optional=(title,body)=>body?`<details class="opt"><summary>${title}<span class="tag optional">${tr('Optional','Facultatif')}</span></summary>${body}</details>`:'';
 const fg=(window.LSS_FIGURES||{})[l.id],figure=fg?`<figure class="figure">${K('Chart','Schéma')}<b>${safe(fg.title)}</b><div class="figscroll" tabindex="0" aria-label="${safe(fg.title)}">${fg.svg}</div><figcaption>${safe(fg.caption)}</figcaption></figure>`:'';
 const sections=[
 [tr('Understand','Comprendre'),goal+lessonReadings(l)+(french?l.theory:[l.theory]).map(para).join('')+figure+interactive(l)+optional(tr('Going further','Approfondissement')+' · '+(l.master||[]).length,deep)+optional(tr('Book studies','Études du manuel et lecture critique')+' · '+(l.book||[]).length,bookNotes(l))],
 [tr('Worked example','Exemple commenté'),`<div class="worked">${K('Case',tr('Professional example','Exemple professionnel'))}${para(l.example)}</div>`+(french?'':`<h3>Exam trap</h3>${para(l.trap)}`+seminar(l))],
 [tr('Practise','À toi de jouer'),(french?check(l.exercise,l.solution)+'<h3>Cas de synthèse</h3>':'')+(l.workshop?'<h4>'+tr('Decision exercise','Mise en situation')+'</h4>'+check(l.workshop.prompt,l.workshop.solution,tr('Case','Cas')):'')+(french?diagram(l):'')+drills+related+(french?'':`<details><summary>Module case · ${safe(m.case.title)}</summary>${check(m.case.scenario,m.case.solution)}</details>`)],
 [tr('Review','Réviser'),`<div class="recap">${K('Book',tr('Consolidate','Consolider'))}<label>${tr('Explain the decision in your own words','Explique la méthode avec tes mots')}<textarea id="study-note" rows="4" placeholder="${tr('My notes…','Mes notes…')}">${safe(S.notes?.[l.id]||'')}</textarea></label><small>${tr('Notes are local and included in progress exports.','Notes locales incluses dans l’export de progression.')}</small><p>${score.seen}/${items.length} ${tr('questions attempted','QCM traités')} · ${score.attempts?score.accuracy+'%': '—'} ${tr('accuracy','de réussite')}</p><div class="actions">${act('test',tr('Test this lesson','QCM du chapitre'),l.id,'solid')}${act('done',S.read[l.id]?tr('✓ Studied · undo','✓ Étudié · annuler'):tr('Mark as studied','Marquer comme étudié'),l.id)}</div><p class="muted">${french?safe(l.refs):'IAM Syllabi v2.0 · '+safe(l.topic)+' · pp. '+safe(g?.pages||'see syllabus')} · ${act('refs',tr('Further reading','Sources'))}</p></div>`]
 ];
 const lvl=french?(l.level==='Y'?'<span class="tag lvl-y">Yellow + Green</span>':'<span class="tag lvl-g">Green Belt</span>'):`<span class="tag">${safe(l.level)}</span>`;
 root.innerHTML=`<div class="academy frame"><aside>
 ${act('catalog','☰ &nbsp; '+tr('All modules','Toutes les phases'))}
 <details class="side" ${typeof window.matchMedia==='function'&&window.matchMedia('(min-width: 900px)').matches?'open':''}><summary>${safe(m.title)} · ${countRead(m.lessons)}/${m.lessons.length}</summary>
 <div class="outline">${outline(m.lessons,l.id)}</div></details>
 </aside><article id="paper" class="${S.large?'large':''}">
 <header class="lessonhead"><div class="badges"><span class="tag">${tr('Exam syllabus','Matière d’examen')}</span>${lvl}<span class="tag mono">${french?safe(l.refs):safe(l.topic)}</span></div>
 <h1>${safe(l.title)}</h1><p class="meta">${safe(l.id)} · ${tr('Lesson','Leçon')} ${j+1}/${m.lessons.length} · ${safe(m.title)} · ${items.length} ${tr('questions','QCM')}${S.read[l.id]?' · ✓ '+tr('Studied','Étudiée'):''}</p>
 <div class="bar" role="progressbar" aria-label="${tr('Position in module','Position dans la phase')}" aria-valuenow="${pct(j+1,m.lessons.length)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct(j+1,m.lessons.length)}%"></span></div>
 <div class="lessontools">${act('size','Aa',l.id,S.large?'on':'')}${act('star',S.bookmarks?.[l.id]?'★ '+tr('Saved','Favori'):'☆ '+tr('Save','Favori'),l.id,S.bookmarks?.[l.id]?'on':'')}${act('test',tr('Quiz','QCM')+' · '+items.length,l.id)}</div></header>
 <nav class="stages" aria-label="${tr('Lesson outline','Sommaire de la leçon')}">${sections.map(([title],n)=>act('jump',(n+1)+' · '+title,n)).join('')}</nav>
 ${sections.map(([title,s],n)=>`<section class="topic" id="step-${n}"><h2><span>${n+1}</span>${title}</h2>${s}</section>`).join('')}
 <nav class="lessonnav" aria-label="${tr('Lessons','Leçons')}">${prev?act('lesson','<small>← '+tr('Previous','Précédent')+'</small>'+safe(prev.id+' · '+prev.title),prev.id):'<span></span>'}${next?act('lesson','<small>'+tr('Next lesson','Leçon suivante')+' →</small>'+safe(next.id+' · '+next.title),next.id,'solid'):act('stats',tr('Review progress','Voir le bilan'),'','solid')}</nav></article>
 <nav class="toc" aria-label="${tr('Lesson outline','Sommaire de la leçon')}"><div class="sidehead">${tr('In this lesson','Sommaire')}</div>${sections.map(([title],n)=>act('jump',title,n,n===0?'on':'')).join('')}</nav></div>`;
 window.scrollTo(0,0);watchToc()
}
let tocObserver=null;
function watchToc(){
 if(typeof IntersectionObserver!=='function'||!document.querySelectorAll)return;
 tocObserver?.disconnect();
 const btns=[...document.querySelectorAll('.toc button')];
 tocObserver=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const n=e.target.id.split('-')[1];btns.forEach(b=>b.classList.toggle('on',b.dataset.value===n))}},{rootMargin:'0px 0px -70% 0px'});
 document.querySelectorAll('#paper .topic').forEach(t=>tocObserver.observe(t));
}
root.addEventListener('input',e=>{
 if(e.target.id==='whatif')$('projection').innerHTML=readModel(e.target.dataset.model,Number(e.target.value));
 if(e.target.id==='study-search')findStudy(e.target.value);
 if(e.target.id==='study-note'){S.notes={...S.notes,[resumeId(currentList())]:e.target.value};save()}
});
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-learn]');if(!b)return;
 const v=b.dataset.value;
 switch(b.dataset.learn){
 case 'book':{
   const [id,n]=v.split(':');reader(id);
   const target=$('reading-'+id+'-'+n);
   if(target){const box=target.closest?.('details');if(box)box.open=true;target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
   break;
 }
 case 'lesson':reader(v);break;
 case 'catalog':catalog();break;
 case 'module':catalog();for(const box of $('study-results').querySelectorAll('details'))if(shelf().find(m=>m.id===v)?.title&&box.querySelector('summary').textContent.startsWith(shelf().find(m=>m.id===v).title)){box.open=true;box.scrollIntoView({block:'start'})}break;
 case 'quiz':french?startPractice(v):startPractice(v,'all');break;
 case 'test':french?startPractice('','all','','all',v):lessonQuiz(v);break;
 case 'practice':show('Practice');break;
 case 'stats':dashboard();window.scrollTo(0,0);break;
 case 'refs':show('Sources');break;
 case 'jump':$('step-'+v).scrollIntoView({block:'start'});break;
 case 'size':S.large=!S.large;$('paper').classList.toggle('large',S.large);save();break;
 case 'star':S.bookmarks={...S.bookmarks,[v]:!S.bookmarks?.[v]};save();b.textContent=S.bookmarks[v]?'★ '+tr('Saved','Favori'):'☆ '+tr('Save','Favori');break;
 case 'done':S.read[v]=!S.read[v];if(S.read[v])logEvent('done','Leçon terminée · '+v+' '+(lessonById[v]?.title||''));save();reader(v);$('step-3').scrollIntoView({block:'start'});break;
 }
});
function lessonReadings(l){
 if(!l.book?.length)return '';
 return '<div class="readlinks"><div class="k">'+icon('Book',16)+tr('Linked book studies','Études du manuel liées')+'</div><div class="outline">'+l.book.map((b,j)=>act('book','<span>↘</span><strong>'+safe(b.title)+'</strong>',l.id+':'+j)).join('')+'</div></div>';
}
function bookNotes(l){
 if(!l.book)return '';
 return l.book.map((b,j)=>`<section class="book-block" id="reading-${l.id}-${j}" tabindex="-1"><small>${safe(b.ref)}</small><h3>${safe(b.title)}</h3>${b.body.map(t=>'<p>'+safe(t)+'</p>').join('')}<div class="challenge"><strong>${safe(b.ask)}</strong><details><summary>${tr('Check your reasoning','Comparer mon raisonnement')}</summary><p>${safe(b.answer)}</p></details></div></section>`).join('')
}
function bookIndex(items){
 const entries=items.flatMap(l=>(l.book||[]).map((b,j)=>({b,l,j}))).sort((x,y)=>x.b.order-y.b.order);
 return `<details class="saved"><summary>${tr('Book exercises','Exercices du manuel et lecture critique')} · ${entries.length}</summary><p>${tr('Original exercises by reading. Select Diploma for all studies.','Exercices originaux classés par chapitre. Choisis Green pour toutes les études.')}</p><div class="outline">${entries.map(({l,b,j})=>act('book','<span>'+safe(l.id)+'</span><strong>'+safe(b.title)+'<br><small>'+safe(b.ref)+'</small></strong>',l.id+':'+j)).join('')}</div></details>`
}

function outcomeIndex(){
 const list=currentList(),groups=new Map();
 for(const l of list){
  for(const name of french?(l.outcomes||[]):[l.topic]){
   if(french&&S.level==='Y'&&Number(name.slice(1,4))>149)continue;
   if(!groups.has(name))groups.set(name,[]);
   groups.get(name).push(l);
  }
 }
 const ordered=[...groups].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true}));
 const buckets=new Map();
 for(const pair of ordered){
  const n=Number(pair[0].slice(1,4)),key=french?'CSSC · '+(n<=149?'Yellow + Green':'Green')+' · '+(Math.max(n<=149?1:150,1+Math.floor((n-1)/20)*20))+'–'+Math.min(n<=149?149:253,Math.ceil(n/20)*20):'Module '+pair[0].split('.')[0];
  if(!buckets.has(key))buckets.set(key,[]);
  buckets.get(key).push(pair);
 }
 return '<details class="saved"><summary>'+tr('Study by IAM syllabus topic','Étudier par objectif CSSC')+' · '+groups.size+'</summary><p>'+tr('Open a topic to study its lessons. Quiz results apply to the whole lesson.','Les codes B suivent l’ordre des puces du Body of Knowledge. Le score concerne la leçon entière. Un lien indique où étudier, sans certifier la couverture.')+'</p>'+[...buckets].map(([key,parts])=>'<details><summary>'+safe(key)+'</summary><div class="outline">'+parts.map(([name,lessons])=>{
  const l=lessons[0],items=pool().filter(q=>l.id===q.lesson),a=stats(items);
  const title=french?name.slice(7):l.title,code=french?name.slice(0,4):name;
  return act('lesson','<span>'+safe(code)+'</span><strong>'+safe(title)+'<br><small>'+safe(l.id)+' · '+a.seen+'/'+items.length+' '+tr('attempted','traités')+(a.attempts?' · '+a.accuracy+'%':'')+'</small></strong>',l.id)
 }).join('')+'</div></details>').join('')+'</details>';
}

function referenceGuide(){
 const ls=currentList();
 return `<details class="saved"><summary>${tr('Read by book · Anatomy v4 / GFMAM v3','Étudier par chapitre du manuel CSSC')}</summary><p>${tr('Suggested links to the course. Select Diploma for all topics.','Correspondances pédagogiques. Choisis Green Belt pour afficher tous les cours.')}</p>${D.reading.map(r=>{
 const matches=r.ids.map(id=>ls.find(l=>l.id===id)).filter(Boolean);
 return `<details><summary>${safe(r.label)} · ${safe(r.title)}</summary><div class="outline">${matches.length?outline(matches):tr('Available in Diploma','Disponible en Green Belt')}</div></details>`
 }).join('')}</details>`
}
const models={
 D04:['Attente avant restitution','minutes',0,300,250,5,x=>[[15,'Diagnostic'],[25,'Réparation'],[10,'Contrôle'],[x,'Attente']],x=>'Efficacité du cycle = 25 / ('+(50+x)+') = '+(2500/(50+x)).toFixed(2)+' %'],
 M10:['Déplacer la moyenne μ','',10,22,19,0.5,x=>[[x-10,'Distance basse'],[22-x,'Distance haute']],x=>'Cp = 1,33 · Cpk = min('+ (x-10)+', '+(22-x)+') / 4,5 = '+(Math.min(x-10,22-x)/4.5).toFixed(2)],
 M05:['Marge souhaitée','points de %',1,10,5,1,x=>[[Math.ceil(.9604/(x/100)**2),'Réponses'],[Math.ceil(Math.ceil(.9604/(x/100)**2)/.8),'Invitations']],x=>'À 95 %, p = 0,5 et 80 % de réponses. Échantillon aléatoire simple, grande population.'],
 I01:['Poids de la rapidité','%',0,100,60,1,x=>[[4+5*x/100,'Option A'],[8-2*x/100,'Option B']],x=>x>400/7?'A obtient le meilleur score.':'B obtient le meilleur score.'],
 C05:['Nombre d’ordres','',10,100,20,5,x=>[[.2,'Taux moyen'],[.2+3*Math.sqrt(.2/x),'Limite haute']],x=>'Limite haute = 0,20 + 3√(0,20 / '+x+')'],
 'M2-L04':['Protected reserve','hours',0,32,16,1,x=>[[72-x,'Available'],[64,'Required']],x=>x>8?'Shortfall · '+(x-8)+' hours':'Spare capacity · '+(8-x)+' hours'],
 'M8-L01':['Service horizon','years',1,12,4,1,x=>[[6*x,'Keep'],[15+3*x,'Replace']],x=>x===5?'Equal emissions at five years.':Math.abs(3*x-15)+' tonnes CO₂e saved by '+(x<5?'retention.':'replacement.')],
 'M12-L01':['Readiness weight','%',0,100,60,1,x=>[[40+.5*x,'Option A'],[80-.1*x,'Option B']],x=>x>200/3?'A leads on weighted score.':'B leads on weighted score.'],
 'M6-D10':['Reserve','kits',0,36,12,6,x=>[[8-x/6,'Usable weeks'],[4,'Supply time']],x=>'Last activation · '+(x<=24?'week '+(4-x/6):'already late by '+(x/6-4)+' week(s)')],
 'M6-D02':['Common event probability','%',0,20,5,1,x=>[[4,'Conditional %'],[x+(100-x)*.04,'Total %']],x=>'Two stores, each with a 20% conditional outage probability. Total = '+x+'% + '+(100-x)+'% × 0.04.']
};
function readModel(id,x){
 const a=models[id],series=a[6](x),max=Math.max(...series.map(v=>v[0]),0.001);
 const num=y=>Number(y.toFixed(3)).toLocaleString(french?'fr-FR':'en-GB');
 return '<b>'+num(x)+' '+a[1]+'</b>'+series.map(([v,label])=>`<div class="strip"><span>${safe(label)}</span><i style="width:${100*v/max}%"></i><b>${num(v)}</b></div>`).join('')+'<p>'+safe(a[7](x))+'</p>'
}
function interactive(l){
 const a=models[l.id];if(!a)return '';
 return `<div class="try"><div class="k">${icon('Sliders',16)}${tr('Explore the assumptions','Faire varier les hypothèses')}</div><label>${a[0]}<input id="whatif" data-model="${l.id}" type="range" min="${a[2]}" max="${a[3]}" step="${a[5]}" value="${a[4]}"></label><output id="projection" aria-live="polite">${readModel(l.id,a[4])}</output></div>`
}

function practice(){let q=stats(pool());root.innerHTML=`<div class="eyebrow">Entraînement actif</div><h1>QCM corrigés</h1><p>${q.seen}/${q.total} questions répondues · ${q.accuracy}% de réussite cumulée.</p>${activeBanner()}<div class="panel filters"><label for="quiz-phase">Phase</label><select id="quiz-phase"><option value="">Toutes les phases</option>${phases.map(p=>`<option value="${p}">${esc(D.phases[p])}</option>`).join("")}</select><label for="quiz-kind">Type de question</label><select id="quiz-kind"><option value="">Toutes</option><option value="concept">Concepts et cas</option><option value="calcul">Calculs</option></select><label for="quiz-count">Nombre maximum</label><select id="quiz-count"><option value="10">10</option><option value="20" selected>20</option><option value="40">40</option><option value="all">Toutes</option></select><div class="actions">${button("Toutes les questions","startpractice","all","primary")}${button("Non répondues","startpractice","unseen")}${button("Dernière réponse fausse","startpractice","missed")}${button("Favoris","startpractice","marked")}</div><p class="muted">Les choix et l'ordre des questions sont mélangés. Chaque réponse est corrigée immédiatement en mode entraînement.</p></div>`}
function guard(){if(S.session?.exam&&!S.session.finished){alert("Un examen est en cours. Reprends-le ou abandonne-le d'abord.");return false}return true}
function startPractice(p="",filter="all",kind="",limit=20,l=""){if(!guard())return;let qs=pool(p,l);if(kind)qs=qs.filter(q=>q.kind===kind);if(filter==="unseen")qs=qs.filter(q=>!S.answers[q.id]);if(filter==="missed")qs=qs.filter(q=>S.answers[q.id]&&!S.answers[q.id].last);if(filter==="marked")qs=qs.filter(q=>S.marks[q.id]);if(!qs.length){alert("Aucune question ne correspond à ces critères.");return}qs=shuffle(qs);if(limit!=="all")qs=qs.slice(0,Number(limit));makeSession(qs,null,[]);page="Practice";nav();renderQuestion()}
function makeSession(qs,examKey,unscored){const startedAt=Date.now();S.session={ids:shuffle(qs.map(q=>q.id)),order:Object.fromEntries(qs.map(q=>[q.id,shuffle(q.options.map((_,j)=>j))])),answers:{},flags:{},index:0,exam:!!examKey,examKey,unscored,level:S.level,start:startedAt,end:examKey?startedAt+D.exams[examKey].minutes*60000:null,finished:false};save()}
function examPage(){root.innerHTML=`<div class="eyebrow">Simulations chronométrées</div><h1>Examens blancs</h1>${activeBanner()}<p>Les questions sont originales, en français et mélangées. Ces scores sont des indicateurs de préparation, pas une certification. CSSC standard, PeopleCert/IASSC et ASQ CBT ont des règles différentes. Les temps sont les durées normales. Les simulations à livre ouvert permettent de revenir au cours, le temps continue à courir.</p><div class="grid">${Object.entries(D.exams).map(([k,e])=>`<section class="panel"><h2>${esc(e.name)}</h2><div class="mini-stats"><b>${Object.values(e.weights).reduce((a,b)=>a+b,0)+(e.extra||0)} QCM</b><b>${e.minutes} min</b><b>${e.pass===null?"Score brut":e.pass+"% cible"}</b></div><p>${esc(e.note)}</p>${['yellow','green'].includes(k)?`<label><input type="checkbox" id="extra-${k}"> Simuler le temps additionnel indiqué au syllabus</label>`:''}<table><thead><tr><th>Phase</th><th>Questions notées</th></tr></thead><tbody>${Object.entries(e.weights).map(([p,n])=>`<tr><td>${esc(D.phases[p])}</td><td>${n}</td></tr>`).join("")}</tbody></table>${e.extra?`<p>+ ${e.extra} questions non notées mélangées.</p>`:""}${button("Démarrer","startexam",k,"primary")}</section>`).join("")}</div>`}
function balanced(qs,n){
 const freq=new Map(),used=new Map(),result=[],remaining=shuffle(qs);
 for(const [age,r] of S.history.slice(0,6).entries())for(const id of r.ids||[])freq.set(id,2**(5-age)+(freq.get(id)||0));
 // Prefer fresh questions, then rotate between lessons and calculation families.
 function cost(q){
  return 100*(freq.get(q.id)||0)+5*(used.get(q.lesson)||0)
    +(q.family?10*(used.get(q.family)||0):0)+(q.reasons?0:1);
 }
 while(result.length<n&&remaining.length){
  let j=0;
  for(let a=1;a<remaining.length;a++)if(cost(remaining[a])<cost(remaining[j]))j=a;
  const [q]=remaining.splice(j,1);result.push(q);
  for(const key of [q.lesson,q.family])if(key)used.set(key,1+(used.get(key)||0))
 }
 return result
}
const safe=esc;
function contrast(q){
 if(!q.reasons)return "";
 return '<div class="compare">'+q.options.map((o,j)=>j===q.answer?'':'<div><b>'+safe(o)+'</b>'+safe(q.reasons[j])+'</div>').join("")+'</div>'
}
function diagram(l){
 const g=l.graph;if(!g)return "";
 const max=Math.max(...g.values);
 return `<figure class="figure"><svg class="studyfig" role="img" aria-label="${safe(g.caption)}" viewBox="0 0 340 ${g.values.length*34+8}">${g.values.map((v,j)=>`<text x="0" y="${23+j*34}">${safe(g.labels[j])}</text><rect x="119" y="${6+j*34}" width="${v/max*158}" height="22" rx="4" fill="currentColor" opacity="${j%2?.54:.83}"/><text x="284" y="${23+j*34}">${v}</text>`).join("")}</svg><figcaption>${safe(g.caption)}</figcaption></figure>`
}
function reviewed(ls,all,fr){
 const rows=ls.map(l=>{let qs=all.filter(q=>q.lesson===l.id),bad=qs.filter(q=>S.answers[q.id]?.last===false).length;return {l,bad}}).filter(x=>x.bad).sort((a,b)=>b.bad-a.bad);
 if(!rows.length)return "";
 return `<details class="panel practice-map"><summary>${fr?'Erreurs à reprendre':'Review missed questions'} · ${rows.reduce((v,r)=>v+r.bad,0)}</summary>${rows.map(({l,bad})=>fr?button(bad+' · '+l.title,'retry',l.id):`<button onclick="retry('${l.id}')">${bad} · ${safe(l.title)}</button>`).join('')}</details>`
}
function domain(q,k){
 const l=q.lesson,has=s=>s.split(" ").includes(l);
 if(!k)return q.phase;

 if(k.startsWith('cssc')){
  if(k==='csscY'&&!has("D01 D02 D03 D04 D05 D06 D07 D08 D09 D10 D11 D12 D13 D14 D15 M01 M02 M03 M06 M07 A12 I01 I02 C01 C09"))return null;
  return "T"
 }
 if(q.options.length!==4||l==='D14')return null;
 if(k==='asqY'){
  if(has("D01 D02 D03 D07 D08 D09 D13"))return "F";
  if(has("D04 D05 D06 D12 D15"))return "D";
  if(has("M01 M02 M03 M05 M08 M09"))return "M";
  if(has("M04 M06 M07 A01 A03 A09 A12 C02 I04"))return "A";
  if(has("I01 I02 C01 C07 C09 C10"))return "U";
  return null
 }
 if(k==='asq'){
  if(has("D01 D02 D03 D04 M07 D10 D13"))return "O";
  if(has("I04 I05 M06"))return "A";
  if(l==='I03')return "C";
  if(has("M14 M15 A07 A13 C06 I09"))return null;
  return q.phase
 }
 if(has("D11 D12 D15 A12 A13 I01 I03 I06 I07 I08 I09"))return null;
 if(l==='D04')return 'M';
 if(l==='I02')return 'C';
 if(k==="yellow"&&has("C02 C03 C04 C05 C06 C08 C10 M05"))return null;
 if(k==='green'&&has("M05 M14 M15"))return 'A';
 if(l==='A09')return 'I';
 return q.phase
}
function startExam(k){if(!guard())return;let ex=D.exams[k];if(!ex)return;const extended=['green','yellow'].includes(k)&&$('extra-'+k)?.checked;let selected=Object.entries(ex.weights).flatMap(([p,n])=>balanced(D.questions.filter(q=>domain(q,k)===p&&(ex.filter==="all"||q.level===ex.filter)),n));let used=new Set(selected.map(q=>q.id)),extra=ex.extra?balanced(D.questions.filter(q=>!used.has(q.id)&&domain(q,k)),ex.extra):[];let expected=Object.values(ex.weights).reduce((a,b)=>a+b,0);if(selected.length!==expected||extra.length!==(ex.extra||0)){alert("Banque de questions insuffisante.");return}if(k.startsWith("cssc")&&!selected.some(q=>q.options.length===2)){
 const tf=balanced(D.questions.filter(q=>q.options.length===2&&domain(q,k)),1)[0];if(tf)selected[selected.length-1]=tf}
 makeSession([...selected,...extra],k,extra.map(q=>q.id));if(extended){S.session.end+=(k==="green"?45:30)*60000;save()}page="Exams";nav();renderQuestion()}
function resume(){if(!S.session||S.session.finished)return;page=S.session.exam?"Exams":"Practice";nav();renderQuestion()}
function renderQuestion(){let s=S.session;if(!s||s.finished)return show(s?.exam?"Exams":"Practice");if(s.exam&&Date.now()>=s.end){finish(true);return}clearInterval(timer);timer=null;setSession(true);let id=s.ids[s.index],q=byId[id],selected=s.answers[id],answered=selected!==undefined,locked=!s.exam&&answered,done=Object.keys(s.answers).length,flagged=s.exam?s.flags[id]:S.marks[id],last=s.index===s.ids.length-1;
 root.innerHTML=`<div class="qhead"><div><div class="eyebrow">${s.exam?esc(D.exams[s.examKey].name):"Entraînement"}</div><h1>Question ${s.index+1} / ${s.ids.length}</h1></div>${s.exam?`<strong class="clock" id="clock" role="timer" aria-label="Temps restant">${icon("Exams",15)}<span></span></strong>`:""}</div>${bar(pct(done,s.ids.length))}<p class="muted">${done} répondues · ${s.ids.length-done} restantes${s.exam?` · ${Object.values(s.flags).filter(Boolean).length} à revoir`:""}</p>
 <section class="panel question"><div class="row"><span class="tag">${esc(D.phases[domain(q,s.examKey)]||D.phases[q.phase])} · ${q.kind==="calcul"?"Calcul":"Concept"}</span><button class="flagbtn ${flagged?"on":""}" data-action="flag" data-id="" aria-pressed="${!!flagged}">${s.exam?(s.flags[id]?"★ À revoir":"☆ Marquer à revoir"):(S.marks[id]?"★ Favori":"☆ Favori")}</button></div>
 <h2>${esc(q.stem)}</h2><div role="group" aria-label="Réponses">${s.order[id].map((o,i)=>`<button class="option ${selected===o?"selected":""} ${locked&&o===q.answer?"correct":""} ${locked&&selected===o&&o!==q.answer?"wrong":""}" data-action="answer" data-id="${o}" ${locked?"disabled":""} aria-pressed="${selected===o}"><span>${"ABCD"[i]}</span> ${esc(q.options[o])}</button>`).join("")}</div>
 ${locked?`<div class="feedback ${selected===q.answer?"good":"bad"}" role="status"><b>${selected===q.answer?"Correct":"Incorrect"}</b><p>Réponse : ${esc(q.options[q.answer])}</p><p>${esc(q.explanation)}</p>${contrast(q)}</div>`:""}
 ${s.exam?`<p class="examhint">Mode examen : correction et explications après la soumission.</p>`:""}
 <div class="qbar sticky">${s.index>0?button("← Précédent","move","-1"):""}${button(last?"Terminer":"Suivant →",last?"submit":"move",last?"":"1","primary grow")}</div>
 <div class="actions">${s.exam?button("Soumettre l'examen","submit"):""}${button("Abandonner","abandon")}</div></section>
 ${s.exam?`<section class="panel"><h2>Navigation</h2><p class="muted">Gris : répondue · orange : à revoir.</p><div class="qmap">${s.ids.map((qid,i)=>`<button class="${s.answers[qid]!==undefined?"answered":""} ${s.flags[qid]?"flagged":""} ${i===s.index?"current":""}" data-action="jump" data-id="${i}" aria-label="Question ${i+1}${s.answers[qid]!==undefined?", répondue":""}${s.flags[qid]?", à revoir":""}">${i+1}</button>`).join("")}</div></section>`:""}`;
 if(s.exam){function tick(){let secs=Math.max(0,Math.ceil((s.end-Date.now())/1000)),c=$("clock");if(c){const t=`${Math.floor(secs/3600)}:${String(Math.floor(secs/60)%60).padStart(2,"0")}:${String(secs%60).padStart(2,"0")}`;const sp=c.querySelector?.("span");if(sp)sp.textContent=t;else c.textContent=t}if(!secs)finish(true)}timer=setInterval(tick,1000);tick()}}
function record(id,ok){const a=S.answers[id]||{n:0,c:0,last:false};a.n++;if(ok)a.c++;a.last=ok;S.answers[id]=a}
function answer(o){let s=S.session;if(!s||s.finished)return;if(s.exam&&Date.now()>=s.end)return finish(true);let id=s.ids[s.index];if(!s.exam&&s.answers[id]!==undefined)return;s.answers[id]=o;if(!s.exam)record(id,o===byId[id].answer);save();renderQuestion()}
function flag(){let s=S.session;if(!s||s.finished)return;let id=s.ids[s.index];if(s.exam)s.flags[id]=!s.flags[id];else S.marks[id]=!S.marks[id];save();renderQuestion()}
function move(i,absolute=false){let s=S.session;if(!s)return;s.index=Math.max(0,Math.min(s.ids.length-1,absolute?i:s.index+i));save();renderQuestion();window.scrollTo(0,0)}
function submit(){let s=S.session;if(!s||s.finished)return;let un=s.ids.length-Object.keys(s.answers).length;if(s.exam&&!confirm(`Soumettre l'examen ? ${un} question(s) sans réponse seront comptées fausses si notées.`))return;finish(false)}
function finish(timed){let s=S.session;if(!s||s.finished)return;clearInterval(timer);timer=null;s.finished=true;let counts={},correct=0,total=0;for(let id of s.ids){let q=byId[id],a=s.answers[id],ok=a===q.answer,noted=!s.unscored.includes(id);if(noted){counts[domain(q,s.examKey)]??={correct:0,total:0};counts[domain(q,s.examKey)].total++;total++;if(ok){counts[domain(q,s.examKey)].correct++;correct++}}if(s.exam&&a!==undefined)record(id,ok)}
let r={date:new Date().toISOString(),examKey:s.examKey,correct,total,counts,timed,ids:s.ids,answers:s.answers,unscored:s.unscored,attempted:Object.keys(s.answers).length};if(s.exam)S.history.unshift(r);logEvent(s.exam?'exam':'quiz',(s.exam?D.exams[s.examKey].name:'Session de QCM')+' · '+pct(correct,total)+' %');save();showResult(r)}
function showResult(r){currentResult=r;setSession(false);let ex=D.exams[r.examKey],score=pct(r.correct,r.total),pass=ex?.pass!=null?r.correct/r.total*100>=ex.pass:null,wrong=r.ids.filter(id=>r.answers[id]!==byId[id].answer).length;root.innerHTML=`<div class="eyebrow">${ex?esc(ex.name):"Résultat de l'entraînement"}</div><h1>${r.correct}/${r.total} · ${score}% ${ex?.points?' · '+(4*r.correct)+'/'+ex.points+' pts simulés':''} ${pass===null?"":pass?"— seuil atteint":"— sous le seuil"}</h1>
 <section class="panel"><div class="score"><strong>${score} %</strong>${pass===null?'<span class="chip neutral">Score brut</span>':pass?`<span class="chip ok">Réussi · seuil ${ex.pass} %</span>`:`<span class="chip ko">Sous le seuil de ${ex.pass} %</span>`}</div><p>${r.timed?"Temps écoulé : soumission automatique. ":""}${r.attempted}/${r.ids.length} questions répondues. ${r.unscored.length?`${r.unscored.length} questions non notées exclues du score.`:""}</p>
 <div class="actions">${wrong?button(`Refaire les ${wrong} erreurs`,"retrywrong","","primary"):""}${button("Accueil","nav","Home",wrong?"":"primary")}${button("Nouvelle session","nav",ex?"Exams":"Practice")}</div></section>
 <section class="panel"><h2>Résultat par phase</h2><div class="tablewrap"><table><thead><tr><th>Phase</th><th>Correctes</th><th>Score</th></tr></thead><tbody>${["T","F","O",...phases,"U"].filter(p=>r.counts[p]).map(p=>{const v=pct(r.counts[p].correct,r.counts[p].total);return `<tr><td>${esc(D.phases[p])}</td><td>${r.counts[p].correct}/${r.counts[p].total}</td><td><b class="${v<50?"text-bad":""}">${v}%</b><div class="bar ${v<50?"bad":v<70?"warn":""}"><span style="width:${v}%"></span></div></td></tr>`}).join("")}</tbody></table></div><p class="muted">${ex?.pass===null?"Pour ASQ : score brut indicatif, aucune prédiction de réussite officielle.":ex?"La cible d'entraînement utilise le score non arrondi. Le résultat ne prédit pas la certification.":"Les questions sans réponse sont comptées fausses dans cette session."}</p></section>
 <section class="panel"><h2>Corrections détaillées</h2>${r.ids.map((id,i)=>{let q=byId[id],a=r.answers[id],ok=a===q.answer;return `<details class="review"><summary class="${ok?"text-good":"text-bad"}">${i+1}. ${esc(q.stem)} ${r.unscored.includes(id)?"(non notée)":""} ${ok?"✓":"×"}</summary><p>Ta réponse : ${a===undefined?"Sans réponse":esc(q.options[a])}</p><p><b>Réponse correcte :</b> ${esc(q.options[q.answer])}</p><p>${esc(q.explanation)}</p>${contrast(q)}</details>`}).join("")}</section>`;window.scrollTo(0,0)}
function startIds(ids){if(!guard())return;const qs=ids.map(id=>byId[id]).filter(Boolean);if(!qs.length)return;makeSession(qs,null,[]);page="Practice";nav();renderQuestion()}
function abandon(){if(S.session&&!S.session.finished&&confirm("Abandonner cette session ? Les réponses d'entraînement déjà données restent enregistrées ; un examen abandonné n'est pas ajouté à l'historique.")){S.session=null;save();show("Home")}}
function labs(){root.innerHTML=`<div class="eyebrow">Application à l'EAM</div><h1>Ateliers corrigés</h1><p>Les huit ateliers sont indépendants et fictifs. Travaille sur papier ou dans un tableur avant de révéler la correction. Les durées sont des suggestions pédagogiques.</p>${D.labs.map((l,i)=>`<article class="panel reading"><div class="row"><span class="tag">${esc(D.phases[l.phase])}</span><small>${l.minutes} min indicatives</small></div><h2>${esc(l.title)}</h2><p>${esc(l.brief)}</p><ol>${l.tasks.map(t=>`<li>${esc(t)}</li>`).join("")}</ol><details><summary>Afficher la correction commentée</summary><ol>${l.solution.map(t=>`<li>${esc(t)}</li>`).join("")}</ol></details></article>`).join("")}`}
function cards(){let g=D.glossary[flashIndex];root.innerHTML=`<div class="eyebrow">Mémoriser le vocabulaire</div><h1>Flashcards</h1><div class="row"><p>${flashIndex+1}/${D.glossary.length} · ${Object.values(S.flashKnown).filter(Boolean).length} mémorisées</p>${button("Aléatoire","flash-random")}</div><button class="flash" data-action="flip" aria-label="Retourner la carte"><small>${flipped?"Définition":"Terme"}</small><strong>${esc(flipped?g.definition:g.term)}</strong><small>Appuie pour retourner</small></button><div class="actions">${button("← Précédente","flash-move","-1")}${button("Retourner","flip","","primary")}${button("Suivante →","flash-move","1")}${button(S.flashKnown[g.term]?"✓ Mémorisée — annuler":"Marquer mémorisée","flash-known",g.term)}</div><section class="panel"><h2>Glossaire consultable</h2><input id="gloss-search" type="search" placeholder="Rechercher un terme"><div id="gloss-results"></div></section>`;filterGloss()}
function filterGloss(){let q=($("gloss-search")?.value||"").toLowerCase();$("gloss-results").innerHTML=D.glossary.filter(g=>(g.term+" "+g.definition).toLowerCase().includes(q)).map(g=>`<div class="gloss"><b>${esc(g.term)}</b><p>${esc(g.definition)}</p></div>`).join("")}
const calcDefs={
dpmo:{title:"DPMO et DPU",fields:[["units","Unités",200],["opp","Opportunités par unité",4],["def","Défauts",24]],run:v=>{if(![v.units,v.opp,v.def].every(Number.isInteger)||v.units<=0||v.opp<=0||v.def<0||v.def>v.units*v.opp)throw Error("Vérifie unités, opportunités et défauts.");return `DPU = ${num(v.def/v.units,4)} · DPMO = ${num(v.def/(v.units*v.opp)*1e6,0)}`}},
cap:{title:"Cp et Cpk",fields:[["lsl","LSL",8],["usl","USL",12],["mean","Moyenne",10.5],["s","σ within",0.5]],run:v=>{if(v.usl<=v.lsl||v.s<=0)throw Error("USL doit dépasser LSL et σ doit être positif.");return `Cp = ${num((v.usl-v.lsl)/(6*v.s),3)} · Cpk = ${num(Math.min((v.usl-v.mean)/(3*v.s),(v.mean-v.lsl)/(3*v.s)),3)}. Vérifie stabilité et MSA.`}},
takt:{title:"Takt et capacité",fields:[["time","Minutes nettes",420],["demand","Demande",60],["cycle","Temps par unité (min)",9]],run:v=>{if(v.time<=0||v.demand<=0||v.cycle<=0)throw Error("Saisis des valeurs positives.");return `Takt = ${num(v.time/v.demand,2)} min/unité · capacité théorique = ${num(v.time/v.cycle,2)} unités. ${v.time/v.cycle<v.demand?"Capacité théorique insuffisante.":"Capacité théorique au moins égale à la demande."}`}},
oee:{title:"OEE",fields:[["a","Disponibilité (%)",90],["p","Performance (%)",80],["q","Qualité (%)",95]],run:v=>{if(Object.values(v).some(x=>x<0||x>100))throw Error("Pourcentages de 0 à 100.");return `OEE = ${num(v.a*v.p*v.q/10000,2)} %.`}},
ttest:{title:"Statistique t à un échantillon",fields:[["n","Taille n",25],["mean","Moyenne",12],["mu","Référence H0",10],["s","Écart-type",5]],run:v=>{if(!Number.isInteger(v.n)||v.n<2||v.s<=0)throw Error("n entier ≥2, s positif.");let se=v.s/Math.sqrt(v.n);return `SE = ${num(se,3)} · t = ${num((v.mean-v.mu)/se,3)} · ddl = ${v.n-1}. Consulte les quantiles ou un logiciel pour la p-value.`}},
pchart:{title:"Limites carte p",fields:[["p","Taux de référence (%)",8],["n","Taille du lot",100]],run:v=>{if(v.p<0||v.p>100||v.n<=0||!Number.isInteger(v.n))throw Error("p de 0 à 100 et taille entière positive.");let p=v.p/100,se=Math.sqrt(p*(1-p)/v.n);return `CL = ${num(v.p,2)} % · LCL = ${num(Math.max(0,p-3*se)*100,2)} % · UCL = ${num(Math.min(1,p+3*se)*100,2)} %. Modèle binomial et stabilité à vérifier.`}},
rty:{title:"RTY de trois étapes",fields:[["a","Rendement étape 1 (%)",95],["b","Rendement étape 2 (%)",90],["c","Rendement étape 3 (%)",98]],run:v=>{if(Object.values(v).some(x=>x<0||x>100))throw Error("Pourcentages de 0 à 100.");return `RTY = ${num(v.a*v.b*v.c/10000,2)} % pour des rendements conditionnels cohérents.`}},
kanban:{title:"Kanban simplifié",fields:[["d","Demande par jour",20],["l","Délai (jours)",3],["s","Facteur sécurité (%)",20],["c","Capacité conteneur",15]],run:v=>{if(v.d<0||v.l<0||v.s<0||v.c<=0)throw Error("Valeurs invalides.");return `Nombre de conteneurs = ${Math.ceil(v.d*v.l*(1+v.s/100)/v.c)}. Modèle simplifié ; vérifier risque et variabilité.`}}
};
function formulas(){root.innerHTML=`<div class="eyebrow">Références de calcul</div><h1>Formulaire et calculateurs</h1><p>Utilise les formules en comprenant leurs hypothèses. Les calculateurs servent à l'apprentissage, pas à l'acceptation d'équipements ou à une décision de conformité.</p><section class="panel"><h2>Calculateur interactif</h2><label for="calc-select">Choisir un calcul</label><select id="calc-select">${Object.entries(calcDefs).map(([k,v])=>`<option value="${k}" ${k===calcKey?"selected":""}>${esc(v.title)}</option>`).join("")}</select><div id="calc-fields"></div><div id="calc-result" class="worked" aria-live="polite"></div></section><section class="panel"><h2>Formules essentielles</h2>${D.formulas.map(f=>`<div class="gloss"><b>${esc(f.name)}</b><p class="formula">${esc(f.formula)}</p></div>`).join("")}</section>`;renderCalc()}
function renderCalc(){let d=calcDefs[calcKey];$("calc-fields").innerHTML=`<div class="grid calc-grid">${d.fields.map(([k,label,v])=>`<div><label for="calc-${k}">${esc(label)}</label><input id="calc-${k}" type="number" step="any" value="${v}"></div>`).join("")}</div>${button("Calculer","calculate","","primary")}`;calculate()}
function calculate(){try{let d=calcDefs[calcKey],v={};for(let [k] of d.fields){let raw=$("calc-"+k).value.replace(",",".");if(raw.trim()===""||!Number.isFinite(Number(raw)))throw Error("Saisis tous les nombres.");v[k]=Number(raw)}$("calc-result").textContent=d.run(v)}catch(e){$("calc-result").textContent=e.message}}
function history(){root.innerHTML=`<div class="eyebrow">Suivi</div><h1>Historique et sauvegarde</h1><section class="panel"><h2>Examens terminés</h2>${S.history.length?`<div class="tablewrap"><table><thead><tr><th>Date</th><th>Examen</th><th>Score</th><th></th></tr></thead><tbody>${S.history.map((r,i)=>`<tr><td>${esc(new Date(r.date).toLocaleDateString("fr-FR"))}</td><td>${esc(D.exams[r.examKey]?.name||"Examen")}</td><td>${r.correct}/${r.total} (${pct(r.correct,r.total)}%)</td><td>${button("Revoir","result",String(i))}</td></tr>`).join("")}</tbody></table></div>`:"<p>Aucun examen terminé pour l'instant.</p>"}</section><section class="panel"><h2>Transférer ta progression</h2><p>La sauvegarde est locale au navigateur et à l'appareil. Exporte un fichier avant de changer d'appareil ou d'effacer le cache.</p><div class="actions">${button("Exporter JSON","export","","primary")}${button("Importer JSON","import")}${button("Réinitialiser","reset")}</div><input id="import-file" hidden type="file" accept=".json,application/json"></section>`}
function exportProgress(){let url=URL.createObjectURL(new Blob([JSON.stringify({schema:key,state:S},null,2)],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download="lean-six-sigma-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
async function importProgress(file){if(!file)return;try{let b=JSON.parse(await file.text()),v=b.state;if(b.schema!==key||!v||!["Y","G"].includes(v.level)||!v.read||!v.answers||!v.marks||!Array.isArray(v.history))throw Error("Fichier incompatible.");for(let [id,a] of Object.entries(v.answers)){if(!byId[id]||!Number.isInteger(a.n)||!Number.isInteger(a.c)||a.n<0||a.c<0||a.c>a.n||typeof a.last!=="boolean")throw Error("Progression invalide.")}for(let r of v.history)if(!D.exams[r.examKey]||!Array.isArray(r.ids)||r.ids.some(id=>!byId[id])||!r.counts||!r.answers||!Array.isArray(r.unscored)||!Number.isFinite(r.total)||r.total<=0)throw Error("Historique invalide.");if(!confirm("Remplacer la progression actuelle ?"))return;S=v;S.session=null;S.flashKnown??={};save();show("Home")}catch(e){alert("Import impossible : "+e.message)}}
function reset(){if(confirm("Effacer définitivement toute la progression sur cet appareil ?")){S=fresh();save();show("Home")}}
function sources(){root.innerHTML=`<div class="eyebrow">Références officielles</div><h1>Sources et méthode</h1><section class="panel reading"><p>${esc(D.notice)}</p><p>Ce parcours s'appuie sur le Body of Knowledge ASQ Green Belt (2022), les syllabi PeopleCert/IASSC Yellow et Green Belt v1.0 (juin 2021), et le manuel statistique NIST/SEMATECH. Les leçons et questions sont rédigées indépendamment. Les exigences d'examen et l'éligibilité peuvent évoluer.</p>${D.sources.map(s=>`<div class="gloss"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a><p>${esc(s.note)}</p></div>`).join("")}<h2>Plan de travail indicatif</h2><p>1. Define : comprendre valeur, gaspillage, charte, VOC et métriques. 2. Measure : maîtrise des définitions, statistiques, MSA et capabilité. 3. Analyze : exercices de choix et interprétation de tests. 4. Improve : Lean, régression, DOE, pilote. 5. Control : cartes SPC, plan de contrôle, standardisation et transfert.</p><p>PeopleCert recommande 16 heures de formation accréditée pour Yellow et 80 pour Green dans ses syllabi 2021. Ces durées ne décrivent pas une équivalence avec ce site : prévois du temps pour les exercices, les lectures et un projet réel.</p><div class="actions"><a class="link-button" href="AUDIT_REPORT.md">Audit et matrice</a><a class="link-button" href="study_notes.md" download>Télécharger les notes de cours</a><a class="link-button" href="course.json" download>Base de données des cours</a><a class="link-button" href="work_orders_example.csv" download>Jeu de données fictif CSV</a></div></section>`}
function dispatch(e){let b=e.target.closest("[data-action]");if(!b)return;let a=b.dataset.action,id=b.dataset.id;switch(a){case"nav":show(id);break;case"level":setLevel(id);break;case"phase":courses();$("course-phase").value=id;filterCourses();break;case"lesson":openLesson(id);break;case"read":S.read[id]=!S.read[id];save();openLesson(id);break;case"phasequiz":startPractice(id);break;case"retry":startPractice("","missed","","all",id);break;case"lessonquiz":startPractice("","all","","all",id);break;case"startpractice":startPractice($("quiz-phase").value,id,$("quiz-kind").value,$("quiz-count").value);break;case"startexam":startExam(id);break;case"resume":resume();break;case"answer":answer(Number(id));break;case"flag":flag();break;case"move":move(Number(id));break;case"jump":move(Number(id),true);break;case"submit":submit();break;case"abandon":abandon();break;case"flip":flipped=!flipped;cards();break;case"flash-move":flashIndex=(flashIndex+Number(id)+D.glossary.length)%D.glossary.length;flipped=false;cards();break;case"flash-random":flashIndex=Math.floor(Math.random()*D.glossary.length);flipped=false;cards();break;case"flash-known":S.flashKnown[id]=!S.flashKnown[id];save();cards();break;case"calculate":calculate();break;case"result":showResult(S.history[Number(id)]);break;case"export":exportProgress();break;case"retryall":startPractice("","missed","","all");break;case"retrywrong":if(currentResult)startIds(currentResult.ids.filter(id=>currentResult.answers[id]!==byId[id].answer));break;case"import":$("import-file").click();break;case"reset":reset();break}}
root.addEventListener("click",dispatch);
document.addEventListener("click",e=>{const t=e.target;if(!t?.closest)return;
 if(t.closest("[data-theme-toggle]")){theme();openSheet(false);return}
 if(t.closest("[data-more]")){openSheet(true);return}
 if(t.id==="more-sheet"){openSheet(false);return}
 if(t.closest("[data-open-search]")){globalSearch("");const box=$("study-search");box?.focus?.();return}
 if(!t.closest("#sidebar,#tabbar,#more-sheet,.mtop"))return;
 if(t.closest("[data-action]")){openSheet(false);dispatch(e)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")openSheet(false)});
document.addEventListener("submit",e=>{if(e.target?.matches?.("[data-search]")){e.preventDefault();globalSearch($("global-search").value)}});
$("global-search").addEventListener("input",e=>globalSearch(e.target.value));
root.addEventListener("input",e=>{if(e.target.id==="course-search")filterCourses();if(e.target.id==="gloss-search")filterGloss()});
root.addEventListener("change",e=>{if(e.target.id==="course-phase")filterCourses();if(e.target.id==="calc-select"){calcKey=e.target.value;renderCalc()}if(e.target.id==="import-file")importProgress(e.target.files[0])});
save();show("Home");
})();
