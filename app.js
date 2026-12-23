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
 Guided:'<path d="M3 19h6v-5h6V9h6V4M3 19v-5M21 4h-5"/>',Resources:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
 Home:'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',Courses:'<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2"/><path d="M8 7h6"/>',Practice:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
 Exams:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>',Labs:'<path d="M9 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4A1.5 1.5 0 0 0 20 19l-5-10V3M8 3h8"/>',Cards:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/>',
 Formulas:'<path d="M4 4h16v16H4zM8 9h8M12 13v6M9 16h6"/>',History:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',Sources:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 More:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',Moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 Star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',Book:'<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2"/>',Case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 Pencil:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',Target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',Chart:'<path d="M3 3v18h18"/><path d="M7 15l4-5 4 3 5-7"/>',Flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',Sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'};
const icon=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||''}</svg>`;
const navLabels={Home:"Tableau de bord",Guided:"Apprendre pas à pas",Courses:"Cours complet",Practice:"QCM",Exams:"Examens blancs",Labs:"Ateliers",Cards:"Glossaire et flashcards",Formulas:"Formulaire",History:"Historique",Sources:"Sources",Resources:"Vidéos & statistiques"};
const navBtn=(id,label,cls="")=>`<button class="${cls}${page===id?" active":""}" data-action="nav" data-id="${id}"${page===id?' aria-current="page"':''}>${icon(id)}<span>${esc(label)}</span></button>`;
function nav(){
 $("nav").innerHTML=Object.entries(navLabels).map(([id,label])=>navBtn(id,label)).join("");
 const tabs={Home:"Accueil",Guided:"Apprendre",Practice:"QCM",Exams:"Examens"},more=!tabs[page];
 const tb=$("tabbar");if(tb)tb.innerHTML=Object.entries(tabs).map(([id,label])=>navBtn(id,label)).join("")+`<button class="${more?"active":""}" data-more aria-haspopup="dialog">${icon("More")}<span>Plus</span></button>`;
 const sl=$("sheetlist");if(sl)sl.innerHTML=["Courses","Labs","Cards","Formulas","History","Sources","Resources"].map(id=>navBtn(id,navLabels[id])).join("")+`<button data-theme-toggle>${icon("Moon")}<span>Mode clair / sombre</span></button>`;
 const sp=$("sidephases");if(sp)sp.innerHTML=`<div class="sidehead">Phases DMAIC · ${S.level==="Y"?"Yellow":"Green"}</div>`+phases.map(p=>{const ls=lessons().filter(l=>l.phase===p);return ls.length?`<button class="sidelink" data-action="phase" data-id="${p}">${esc(D.phases[p].split(" — ")[0])}<span>${ls.filter(l=>S.read[l.id]).length}/${ls.length}</span></button>`:""}).join("");
}
function show(p){if(S.session?.exam&&!S.session.finished&&['green','yellow'].includes(S.session.examKey)){page='Exams';nav();return renderQuestion()}clearInterval(timer);timer=null;page=p;nav();setSession(false);const routes={Home:home,Guided:guidedOverview,Courses:catalog,Practice:practice,Exams:examPage,Labs:labs,Cards:cards,Formulas:formulas,History:history,Sources:sources,Resources:learningResources};(routes[p]||home)();window.scrollTo(0,0)}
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
 <div><span class="kicker">Nouveau · parcours guidé</span><small>Depuis zéro · neuf paliers</small><h2>${esc(guidedNext().title)}</h2>
 ${button(guidedState().current?"Continuer mon apprentissage →":"Commencer depuis zéro →","guided-open",guidedNext().id,"go")}
 ${button("Voir les 68 unités","nav","Guided")}
 </div><div class="dial" style="--pct:${pct(guidedCount(),guidedUnits.length)}%" role="img" aria-label="${pct(guidedCount(),guidedUnits.length)} % du parcours guidé"><div><strong>${pct(guidedCount(),guidedUnits.length)}%</strong>${guidedCount()} / ${guidedUnits.length} unités</div></div></section>
 <div class="actions">${act('lesson','Reprendre le cours complet DMAIC',id)} ${button("Sommaire complet","nav","Courses")} ${button("Vidéos MIT / NPTEL et NIST","nav","Resources")}</div>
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
 <div class="topline"><h2>Réviser par phase DMAIC</h2>${act('catalog',tr('Search all lessons','Rechercher un cours'))}</div>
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
 [tr('Understand','Comprendre'),goal+lessonReadings(l)+(french?l.theory:[l.theory]).map(para).join('')+figure+interactive(l)+optional(tr('Going further','Approfondissement')+' · '+(l.master||[]).length,deep)+optional(tr('Book studies','Études du manuel et lecture critique')+' · '+(l.book||[]).length,bookNotes(l))+resourceLessonLink(l.id)],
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
 <h1>${safe(l.title)}</h1>${button("Revenir au parcours guidé","guided-open",l.id)}<p class="meta">${safe(l.id)} · ${tr('Lesson','Leçon')} ${j+1}/${m.lessons.length} · ${safe(m.title)} · ${items.length} ${tr('questions','QCM')}${S.read[l.id]?' · ✓ '+tr('Studied','Étudiée'):''}</p>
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
 <div class="actions">${wrong?button(`Refaire les ${wrong} erreurs`,"retrywrong","","primary"):""}${button("Accueil","nav","Home",wrong?"":"primary")}${button("Nouvelle session","nav",ex?"Exams":"Practice")}${!ex&&guidedById[guidedState().current]?button("Reprendre mon parcours guidé","guided-open",guidedState().current,"primary"):""}</div></section>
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
/* Ressources universitaires : compléments originaux, liens officiels vérifiés au 23-12-2026. */
const EDU_RESOURCES=[{"title":"Se lever · Les fondamentaux","intro":"Commence avec des données concrètes et le fonctionnement d'un processus. Pas de test statistique à ce stade.","items":[{"title":"Lean : voir le flux et les attentes","ids":["D02","D04","D10"],"videos":[["MIT · Value Stream Mapping Basics","https://ocw.mit.edu/courses/16-660j-introduction-to-lean-six-sigma-methods-january-iap-2012/resources/value-stream-mapping-basics/","Ba8ZyAmffAM"],["NPTEL · Lecture 1 : Brief overview of the course","https://www.nptel.ac.in/courses/110105123/lesson/317476"]],"objective":"Identifier ce que le client attend, le travail utile et les délais de transfert.","theory":"Une cartographie du flux suit une demande depuis son arrivée jusqu'à sa clôture. Sépare le temps de travail du temps d'attente ; le délai total n'est pas nécessairement égal au temps de travail. Commence par observer le processus réel.","example":"Un ordre de maintenance fictif attend 180 min, prend 20 min à préparer et 40 min à exécuter. Délai = 240 min ; temps de traitement = 60 min, soit 25 % du délai.","exercise":"Si l'attente baisse de 60 min et le travail reste identique, quel est le délai ? Quelle part est consacrée au traitement ?","answer":"180 min ; 60/180 = 33,3 %. L'amélioration du délai ne prouve pas une baisse du coût du travail."},{"title":"Mesurer la dispersion avant de comparer","ids":["M02","M03"],"videos":[["NPTEL · Lecture 22 : Fundamentals of statistics","https://www.nptel.ac.in/courses/110105123/lesson/354036"]],"nist":[["§1.3.5.6 · Measures of Scale","https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm"]],"objective":"Calculer et interpréter moyenne, médiane, étendue et écart-type.","theory":"Deux séries peuvent avoir la même moyenne mais une fiabilité très différente. La variance d'échantillon utilise n−1 au dénominateur ; l'écart-type est sa racine carrée et conserve l'unité d'origine. Un histogramme aide à repérer asymétrie et valeurs atypiques.","example":"Délais de trois interventions fictives : 10, 12, 14 min. Moyenne 12 ; somme des écarts au carré 4+0+4=8 ; variance 8/2=4 ; écart-type 2 min.","exercise":"Compare A = 10, 12, 14 à B = 4, 12, 20. Même moyenne ? Quel écart-type d'échantillon pour B ?","answer":"Moyenne 12 dans les deux cas. B : (64+0+64)/2=64 ; s=8 min. B est quatre fois plus dispersée."}]},{"title":"Marcher · Comprendre les mécanismes","intro":"Travaille les distributions, la fiabilité des mesures et l'incertitude avant de tirer des conclusions.","items":[{"title":"Distribution normale et scores z","ids":["M04","M05"],"videos":[["NPTEL · cours complet, semaine 4, lecture 23 : Probability theory","https://www.nptel.ac.in/courses/110105123?tab=lessons"]],"nist":[["§1.3.6.6.1 · Normal Distribution","https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm"]],"objective":"Relier une mesure à une position dans une distribution.","theory":"z=(x−μ)/σ exprime le nombre d'écarts-types séparant x de la moyenne μ. Sous un modèle normal, environ 68 % des valeurs sont à ±1σ, 95 % à ±1,96σ. Un histogramme et un graphique Q-Q permettent d'évaluer si cette hypothèse est plausible ; un délai asymétrique ne suit pas forcément une loi normale.","example":"Dans un modèle fictif de durée moyenne 30 min et écart-type 5 min, 40 min correspond à z=2. Sous normalité, environ 2,28 % des valeurs dépassent 40 min.","exercise":"Quelle est la valeur z pour 20 min ? La probabilité est-elle exactement connue sans hypothèse de distribution ?","answer":"z=−2. Non : le z-score est calculable mais une probabilité de queue nécessite un modèle ou une estimation empirique."},{"title":"MSA : distinguer variation du processus et variation de mesure","ids":["M08","M09"],"videos":[["NPTEL · Lecture 21 : Measurement systems analysis: Gage R&R study","https://www.nptel.ac.in/courses/110105123/lesson/354035"]],"nist":[["§2.4.1 · Gauge R&R, issues","https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm"]],"objective":"Distinguer répétabilité, reproductibilité et biais.","theory":"Répétabilité : variation lors de répétitions dans les mêmes conditions. Reproductibilité : variation liée à un changement d'opérateur ou de condition spécifiée. Un plan croisé mesure les mêmes pièces par plusieurs opérateurs ; si les pièces sont détruites par la mesure, il faut un autre plan. Un instrument peut être précis mais biaisé.","example":"Des mesures répétées fictives par A donnent 100,0 ; 100,1 ; 99,9. B mesure 101,0 ; 101,1 ; 100,9. Les séries sont serrées, mais leurs centres diffèrent : chercher un effet opérateur ou procédure.","exercise":"Pourquoi ne suffit-il pas de comparer les moyennes des deux opérateurs sur des équipements différents ?","answer":"L'effet équipement serait confondu avec l'effet opérateur. Utiliser un plan adapté, des pièces communes si possible, ordre aléatoire et référence de mesure."},{"title":"Intervalles de confiance : la précision d'une estimation","ids":["M05","A02","A03"],"nist":[["§1.3.5.2 · Confidence Limits for the Mean","https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"]],"objective":"Comprendre l'erreur standard et l'intervalle de confiance.","theory":"Pour n observations indépendantes, l'erreur standard de la moyenne est s/√n. Lorsque σ est inconnue et que les hypothèses du test t sont appropriées, l'intervalle bilatéral à 95 % vaut moyenne ± t critique × s/√n. Le 95 % caractérise la procédure répétée, pas la probabilité d'un intervalle déjà calculé.","example":"25 ordres fictifs : moyenne 20 min, s=5 min. Erreur standard 1 min. t critique à 24 degrés de liberté ≈ 2,064. Intervalle [17,94 ; 22,06] min.","exercise":"Avec n=100 et s=5, que devient l'erreur standard ? Pourquoi l'intervalle se resserre-t-il ?","answer":"5/10=0,5 min. Davantage d'observations indépendantes réduisent l'incertitude sur la moyenne, sans forcément réduire la dispersion du processus."}]},{"title":"Courir · Appliquer les statistiques","intro":"Résous les exercices sans regarder la correction. Vérifie les hypothèses avant de choisir un outil.","items":[{"title":"Capabilité : Cp, Cpk et limites de spécification","ids":["M10","M13"],"videos":[["NPTEL · semaine 5 : Process capability analysis, lectures 24–27","https://www.nptel.ac.in/courses/110105123?tab=lessons"]],"nist":[["§6.1.6 · What is Process Capability?","https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm"]],"objective":"Séparer la dispersion de l'effet du décentrage.","theory":"Pour un processus stable et une distribution adaptée, Cp=(USL−LSL)/(6σ) ; Cpk est le minimum des deux distances moyenne-vers-limite divisées par 3σ. USL/LSL sont des spécifications, non des limites de contrôle. Préciser comment σ est estimé et contrôler la normalité ou choisir une méthode non normale.","example":"Donnée fictive de délai : LSL 8, USL 12, μ 10,5, σ 0,5. Cp=4/3=1,33 ; Cpk=min(1,5/1,5 ; 2,5/1,5)=1.","exercise":"Que deviennent Cp et Cpk si μ=10 et σ reste 0,5 ?","answer":"Cp=1,33 ; Cpk=1,33. Le centrage s'améliore, la dispersion n'a pas changé."},{"title":"Tests d'hypothèses et décision","ids":["A03","A04","A05"],"videos":[["NPTEL · Lecture 28 : Hypothesis testing: Fundamentals","https://www.nptel.ac.in/courses/110105123/lesson/384575"],["NPTEL · Lecture 31 : Two Population, Minitab Application","https://www.nptel.ac.in/courses/110105123/lesson/384578"]],"nist":[["§7.2.2.1 · Confidence interval approach","https://www.itl.nist.gov/div898/handbook/prc/section2/prc221.htm"]],"objective":"Relier H0, la valeur p, l'incertitude et l'effet pratique.","theory":"Fixe avant l'analyse la question, le seuil α et le plan de collecte. Un test t à un échantillon emploie t=(moyenne−μ0)/(s/√n). Si p≤α, rejet de H0 sous les hypothèses. Une absence de significativité n'établit pas l'égalité ; la taille d'effet et la précision comptent aussi.","example":"Reprends n=25, moyenne=20, s=5. Pour H0: μ=18, t=2. Au seuil bilatéral 5 %, |t|<2,064 : ne pas rejeter H0.","exercise":"Si l'on compare les mêmes équipes avant/après un changement, quel type de comparaison envisager ?","answer":"Un test apparié si les observations peuvent réellement être associées et les différences répondent aux hypothèses. Sinon, définir un plan indépendant ou un modèle adéquat."},{"title":"ANOVA : trois méthodes ou plus","ids":["A06"],"videos":[["NPTEL · semaine 7 : One-Way ANOVA et Two-Way ANOVA, lectures 34–35","https://www.nptel.ac.in/courses/110105123?tab=lessons"]],"nist":[["§1.3.5.4 · One-Factor ANOVA","https://www.itl.nist.gov/div898/handbook/eda/section3/eda354.htm"]],"objective":"Comprendre la comparaison de la variation entre groupes à celle au sein des groupes.","theory":"L'ANOVA à un facteur teste l'égalité des moyennes à partir de F=MS entre groupes / MS résiduel. Les conditions classiques comprennent indépendance, normalité des résidus et variance comparable entre groupes. Un résultat significatif ne précise pas quels groupes diffèrent : prévoir les comparaisons adaptées et contrôler leur multiplicité.","example":"Trois équipes fictives : A=9,10,11 ; B=11,12,13 ; C=13,14,15. Moyenne globale=12. Somme des carrés entre groupes=24, résiduelle=6 ; degrés de liberté 2 et 6 ; F=12.","exercise":"Pourquoi une différence significative entre équipes ne prouve-t-elle pas que l'équipe cause le retard ?","answer":"Des facteurs comme la difficulté des ordres et les horaires peuvent être confondus. Concevoir une comparaison contrôlée ou ajustée et rechercher des preuves causales."},{"title":"Régression : expliquer, prédire et vérifier","ids":["A09","I04","I05"],"videos":[["NPTEL · Lecture 32 : Correlation and Regression Analysis","https://nptel.ac.in/courses/110105123/lesson/384579"]],"nist":[["§4.1.4.1 · Linear Least Squares Regression","https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm"],["§4.4.3.1 · Least Squares","https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm"]],"objective":"Interpréter pente, résidus et limites de prédiction.","theory":"Les moindres carrés minimisent la somme des résidus au carré. Le graphique des résidus permet de repérer une relation mal spécifiée, une variance non constante ou une dérive. La corrélation mesure l'association linéaire et n'implique pas la causalité.","example":"Modèle fictif : durée=8+2×nombre de pièces remplacées. Pour 3 pièces, prévision 14 min. Si durée observée=17, résidu=3 min.","exercise":"Pourquoi ne pas utiliser ce modèle pour 50 pièces si l'échantillon ne contient que 0 à 5 pièces ?","answer":"Il s'agit d'une extrapolation hors du domaine observé. La relation peut changer ; valider sur de nouvelles données représentatives."}]},{"title":"Sprinter · Piloter et maîtriser","intro":"Combine les outils sur des problèmes complexes. Choisis la méthode, justifie ton choix, puis vérifie la décision.","items":[{"title":"DOE : tester des facteurs et leurs interactions","ids":["I06","I07"],"nist":[["§5.1.1 · What is experimental design?","https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm"]],"objective":"Concevoir un essai à deux facteurs, avec répartition aléatoire et répétitions.","theory":"Un plan factoriel 2² teste les quatre combinaisons de deux facteurs binaires. Une interaction existe quand l'effet de A dépend du niveau de B. Des répétitions indépendantes permettent d'estimer l'erreur ; randomiser l'ordre limite les effets de tendance.","example":"Essai fictif sur environnement de test : formulaire ancien/nouveau, rappel absent/présent. Temps moyens 20,18 (ancien), 16,10 (nouveau). Effet du rappel : −2 min ancien, −6 min nouveau.","exercise":"Peut-on conclure statistiquement sur l'interaction avec une seule mesure par combinaison ?","answer":"On peut calculer un contraste descriptif de différence d'effets (−4 min), mais sans répétitions ou hypothèse supplémentaire, le plan saturé n'estime pas l'erreur résiduelle."},{"title":"SPC : surveiller sans confondre cible et limites","ids":["C02","C03","C04","C05","C06"],"videos":[["MIT · Six Sigma Basics","https://ocw.mit.edu/courses/16-660j-introduction-to-lean-six-sigma-methods-january-iap-2012/resources/six-sigma-basics/","c6-ybCfU6Zc"],["NPTEL · Lecture 49 : Statistical Process Control – Control Charts for Variables","https://nptel.ac.in/courses/110105123/lesson/384596"]],"nist":[["§6.3.1 · What are Control Charts?","https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm"]],"objective":"Détecter des causes spéciales et sélectionner une carte cohérente.","theory":"Les limites de contrôle décrivent la variation attendue du processus selon une estimation de référence. Une carte I-MR suit les mesures individuelles, Xbar-R des sous-groupes rationnels, p des proportions avec dénominateur. Un point hors limites peut signaler une cause spéciale ; vérifier la qualité des données et investiguer sans corriger aveuglément une variation commune.","example":"Une proportion de dossiers incomplets suit une ligne centrale p=0,08, avec des lots de 100. Limite haute p+3√(p(1−p)/n)≈0,1614 ; limite basse tronquée à 0.","exercise":"Un lot affiche 18 dossiers incomplets sur 100. Quelle décision ?","answer":"18 % dépasse 16,14 % : investiguer une cause spéciale selon le plan de réaction. Vérifier d'abord les hypothèses binomiales, la stabilité de la référence et les données."},{"title":"A3 et projet DMAIC intégrateur","ids":["A12","C07","C08"],"videos":[["MIT · A3 Thinking","https://ocw.mit.edu/courses/16-660j-introduction-to-lean-six-sigma-methods-january-iap-2012/resources/a3-thinking/","z1KloN7Ub0M"],["NPTEL · Lecture 63 : Six Sigma: Summary of key concepts","https://www.nptel.ac.in/courses/110105123/lesson/384610"]],"objective":"Combiner mesure fiable, analyse des causes, pilote et contrôle durable.","theory":"Un A3 raconte le problème, la situation actuelle, la cible, les causes étayées, les contre-mesures, les responsabilités et le suivi. Utilise DMAIC pour structurer un projet de maintenance ; les méthodes statistiques ne remplacent ni les règles de sécurité ni l'autorisation du sponsor.","example":"Projet fictif : réduire les retours de work orders incomplets. Définir les défauts, mesurer une référence, valider l'accord entre contrôleurs, stratifier par type d'ordre, tester un formulaire en environnement autorisé, surveiller la proportion avec une carte adaptée.","exercise":"Quels indicateurs et preuves exiger avant de généraliser la solution ?","answer":"Référence comparable, taux de défaut et délais, volume, composition des ordres, incertitude et effets indésirables ; résultats du pilote, procédure, responsable du suivi et plan de réaction."}]}];
const resourceItems=EDU_RESOURCES.flatMap((group,gi)=>group.items.map((item,ii)=>({...item,key:'edu-'+gi+'-'+ii})));
function resourceLessonLink(id){
 const related=resourceItems.filter(r=>r.ids.includes(id));
 if(!related.length)return '';
 return '<div class="notice"><b>Aller plus loin avec les ressources universitaires</b><div class="actions">'+related.map(r=>button(r.title,'resource',r.key)).join('')+'</div></div>';
}
function learningResources(){
 const checked=S.eduResources||{};
 const total=resourceItems.length,done=resourceItems.filter(r=>checked[r.key]).length;
 root.innerHTML='<div class="academy"><h1>Vidéos & statistiques</h1><p>Parcours complémentaire en quatre étapes. Les contenus écrits restent accessibles sans vidéo. Les cas EAM sont fictifs. Les vidéos sont en anglais ; les explications et exercices sont en français.</p><section class="panel"><h2>Progression des compléments</h2><p id="edu-progress">'+done+'/'+total+' compléments travaillés</p><p class="muted">Ce suivi est distinct des scores et de la maîtrise des cours. Ouvre les leçons associées et résous les exercices avant de cocher.</p><div class="actions"><a class="link-button" target="_blank" rel="noopener noreferrer" href="https://ocw.mit.edu/courses/16-660j-introduction-to-lean-six-sigma-methods-january-iap-2012/video_galleries/lecture-videos/">MIT OCW · toutes les vidéos</a><a class="link-button" target="_blank" rel="noopener noreferrer" href="https://www.nptel.ac.in/courses/110105123?tab=lessons">NPTEL · 63 leçons</a><a class="link-button" target="_blank" rel="noopener noreferrer" href="https://www.itl.nist.gov/div898/handbook/">NIST · manuel complet</a></div></section>'+EDU_RESOURCES.map((group,gi)=>'<section class="panel"><h2>'+esc(group.title)+'</h2><p>'+esc(group.intro)+'</p>'+group.items.map((r,ii)=>{
 let id='edu-'+gi+'-'+ii, ls=r.ids.filter(id=>lessonById[id]&&(S.level==='G'||lessonById[id].level==='Y'));
 return '<details id="'+id+'"><summary>'+esc(r.title)+'</summary><p><b>Objectif :</b> '+esc(r.objective)+'</p><p><b>Prérequis :</b> '+(ls.length?ls.map(id=>button(id+' · '+lessonById[id].title,'lesson',id)).join(' '):'Disponible dans le parcours Green Belt. Sélectionne ce niveau sur l’accueil pour ouvrir les leçons.')+'</p><h3>Comprendre</h3><p>'+esc(r.theory)+'</p><div class="worked"><b>Exemple commenté</b><p>'+esc(r.example)+'</p></div>'+(r.videos||[]).map((v,vi)=>'<section><h3>'+esc(v[0])+'</h3><p class="muted">Anglais · '+(v[0].startsWith('MIT')?'MIT OpenCourseWare, 16.660J (2012).':'IIT Kharagpur / NPTEL, Prof. Jitesh J. Thakkar, cours Six Sigma.')+'</p>'+(v[2] ? '<div id="'+id+'-video-'+vi+'">'+button('Charger le lecteur vidéo','edu-video',id+'-video-'+vi+':'+v[2])+'</div>':'<p>Le lecteur est disponible sur la page officielle NPTEL ; ouvre la leçon correspondante.</p>')+'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(v[1])+'">Ouvrir la vidéo sur le site universitaire ↗</a></p></section>').join('')+'<h3>À toi de jouer</h3><p>'+esc(r.exercise)+'</p><details><summary>Voir la correction</summary><p>'+esc(r.answer)+'</p></details>'+(r.nist?.length?'<h3>Références NIST/SEMATECH</h3>'+r.nist.map(n=>'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(n[1])+'">'+esc(n[0])+' ↗</a></p>').join(''):'')+'<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" data-edu-check="'+id+'" '+(checked[id]?'checked':'')+' style="width:22px;min-height:22px;margin:0"> Complément travaillé</label></details>';
 }).join('')+'</section>').join('')+'</div>';
}
root.addEventListener('change',e=>{
 const id=e.target.dataset?.eduCheck;
 if(!id||!resourceItems.some(r=>r.key===id))return;
 S.eduResources??={};S.eduResources[id]=e.target.checked;save();
 const p=$('edu-progress');if(p)p.textContent=resourceItems.filter(r=>S.eduResources[r.key]).length+'/'+resourceItems.length+' compléments travaillés';
});
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-action="resource"],[data-action="edu-video"]');if(!b)return;
 if(b.dataset.action==='resource'){show('Resources');const d=$(b.dataset.id);if(d){d.open=true;d.scrollIntoView({block:'start'})}}
 if(b.dataset.action==='edu-video'){
 const [target,vid]=b.dataset.id.split(':');
 if(!resourceItems.some(r=>(r.videos||[]).some(v=>v[2]===vid)))return;
 const box=$(target);if(box)box.innerHTML='<iframe title="Vidéo universitaire MIT" src="https://www.youtube-nocookie.com/embed/'+esc(vid)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:8px"></iframe>';
 }
});

/* Guided study: prerequisite order, independent of DMAIC and certification filters. */
const FOUNDATIONS = [
 ["F01","Compter, diviser, calculer un pourcentage","Un nombre brut ne suffit pas pour comparer deux ateliers. Divise le nombre de cas concernés par le nombre total de cas, puis multiplie par 100.","Sur 40 ordres, 6 sont incomplets : 6 ÷ 40 = 0,15, soit 15 %. Sur 100 ordres, 15 incomplets représentent aussi 15 %.","8 dossiers incomplets sur 50 : quel pourcentage ?",["8 %","16 %","62,5 %"],1,"8 ÷ 50 × 100 = 16 %."],
 ["F02","Comparer une situation avant et après","Une différence entre deux taux se mesure en points de pourcentage. Une réduction relative compare la baisse à la valeur de départ.","Le taux de retours passe de 20 % à 15 % : baisse de 5 points, ou 5 ÷ 20 = 25 % de réduction relative.","Un taux passe de 10 % à 8 %. Quelle est sa réduction relative ?",["2 %","20 %","80 %"],1,"(10 − 8) ÷ 10 = 0,20 ; baisse de 2 points et de 20 % relativement."],
 ["F03","Lire un tableau et une série dans le temps","Une ligne représente une observation. Une colonne contient une caractéristique. Mets toujours les observations dans l'ordre réel avant de chercher une évolution.","Lundi : 3 défauts sur 30 ; mardi : 4 sur 80. Mardi a plus de défauts, mais un taux plus faible (5 % contre 10 %).","Quel jour présente le taux le plus élevé ?",["Lundi","Mardi","Impossible de comparer"],0,"3/30 = 10 %, contre 4/80 = 5 %. Les volumes importent."],
 ["F04","Moyenne, valeur centrale et dispersion","La moyenne additionne puis divise. La médiane est la valeur du milieu après tri (ou la moyenne des deux centrales si le nombre de données est pair). La dispersion décrit à quel point les valeurs sont éloignées les unes des autres.","Durées : 2, 4, 6 minutes. Moyenne 4, médiane 4, étendue 6 − 2 = 4 minutes.","Quelle série est plus dispersée : A = 4, 5, 6 ; B = 1, 5, 9 ?",["A","B","Les deux pareil"],1,"Même moyenne (5), mais étendue de 2 pour A et de 8 pour B."],
 ["F05","Comprendre les symboles et les calculs","Une lettre représente un nombre : n est souvent le nombre d'observations. Un carré multiplie un nombre par lui-même ; une racine carrée inverse ce calcul pour les valeurs positives. Σ veut dire additionner.","Si n=3 et les écarts sont −2, 0, 2, la somme des carrés est 4 + 0 + 4 = 8. La racine carrée de 9 vaut 3.","Si la moyenne des carrés des écarts vaut 16, quelle est sa racine carrée ?",["8","4","256"],1,"4 × 4 = 16. L'écart-type est la racine carrée de la variance."],
 ["F06","Probabilité, population et échantillon","Une probabilité va de 0 (impossible) à 1 (certain). La population est l'ensemble qui t'intéresse ; l'échantillon est la partie réellement observée. Une estimation peut varier d'un échantillon à l'autre.","Tu contrôles 20 dossiers sur 200. Deux présentent un défaut : fréquence observée 10 %. Ce n'est pas une certitude que toute la population a exactement 10 % de défauts.","Que représentent les 20 dossiers ?",["La population entière","L'échantillon","Une preuve de causalité"],1,"Les 20 dossiers sont l'échantillon. Les 200 constituent la population étudiée."]
];
const GUIDED_GROUPS=[
 ["Se lever · Les outils de base","Repartir de zéro : calculer et lire des données sans jargon.","F01 F02 F03 F04 F05 F06"],
 ["Découvrir le métier Lean Six Sigma","Voir un processus, ses clients, ses pertes et les décisions d'un projet.","D01 D02 D04 D05 D03 D10 D09 D06 D07 D12 D13 D15"],
 ["Marcher · Mesurer et décrire","Collecter correctement, résumer les données et comprendre la variation.","M01 M02 M03 M04 D08 M05 M08 A01 C02"],
 ["Contrôler la variation et la performance","Distinguer ce que le client exige de ce que le processus produit réellement.","C03 C04 C05 M10 M11 M13 C10"],
 ["Comprendre les preuves statistiques","Passer d'une observation à une conclusion prudente : du sample aux tests.","M12 A02 A03 A04 A05 A08 A07 A06 A13 M09"],
 ["Courir · Chercher les causes","Relier les données à un mécanisme et éliminer les fausses pistes.","M06 M07 A09 I04 I05 A11 A10 D11 A12"],
 ["Construire et tester des solutions","Améliorer le flux, expérimenter et vérifier les résultats avant de déployer.","I01 I02 I03 I06 I08 I07 D14 I09"],
 ["Sprinter · Piloter et conserver le gain","Approfondir la fiabilité, les signaux faibles et la pérennisation.","M14 M15 C06 C01 C09 C07"],
 ["Projet intégrateur et préparation finale","Rassembler les outils dans un seul cas et se préparer aux examens.","C08"]
];
const GUIDED_INTROS={
 D01:"Imagine un ordre de travail qui attend trois jours et revient parce qu'une information manque. Lean cherche à supprimer l'attente inutile ; Six Sigma cherche à rendre le résultat fiable. Retenons d'abord ce contraste avant les sigles.",
 D02:"Suis un équipement depuis son arrivée jusqu'à sa remise en service. Qu'est-ce qui le fait avancer ? Qu'est-ce qui le fait attendre ? Certaines étapes de sécurité sont indispensables, même sans créer directement de valeur pour le client.",
 D04:"Un processus est une suite d'étapes entre un besoin et un résultat. Dessine réception → préparation → travail → contrôle → livraison. SIPOC et VSM sont deux façons de décrire ce même système à des niveaux différents.",
 D05:"Un utilisateur dit : « Je veux mon matériel rapidement et prêt à l'emploi ». Transforme cette attente en critères mesurables : délai, complétude, résultat du contrôle. C'est l'idée du CTQ.",
 D03:"Si le bon outil est introuvable, l'opérateur perd du temps. Organiser son emplacement puis conserver la méthode évite de répéter cette perte ; les 5S donnent une démarche pour y parvenir.",
 D10:"Si 60 demandes arrivent pendant 6 heures disponibles, il faut en traiter environ une toutes les 6 minutes pour suivre la demande. Ce rythme nécessaire n'est pas la durée réelle du travail.",
 D08:"Un dossier peut comporter plusieurs erreurs. Compter les dossiers défectueux n'est donc pas la même chose que compter les défauts. Définis d'abord l'unité, le défaut et l'occasion de faire une erreur.",
 D09:"Les erreurs ont un coût : refaire un dossier, rechercher une pièce, gérer un retour. Le Pareto classe les catégories par importance ; il aide à choisir une priorité, sans prouver sa cause.",
 D06:"Un problème vaut la peine d'être traité si l'écart, le besoin et le périmètre sont clairs. Une charte est le contrat de départ du projet, pas une liste de solutions imposées.",
 D07:"Sur un projet, une personne décide, une réalise, d'autres sont consultées ou informées. Écris qui fait quoi pour éviter une responsabilité diffuse.",
 D12:"Si le contrôle final dépend de l'installation, il ne peut pas commencer avant elle. Le chemin critique est la chaîne de tâches qui limite la date de fin du projet.",
 D13:"Si tu connais le câble débranché qui cause une panne, corrige-le. Si des pannes répétées ont une cause inconnue, enquête. Si le service n'existe pas, conçois-le. C'est le choix de méthode.",
 D15:"Un fournisseur livre au magasin ; celui-ci approvisionne l'atelier. Un gain local peut déplacer les problèmes vers le service suivant. Regarde le résultat de bout en bout.",
 M01:"Deux personnes peuvent compter différemment un même retard. Avant de collecter des chiffres, écris précisément ce qui est compté, quand et comment.",
 M02:"Le type de panne est une catégorie ; le nombre de pannes est un comptage ; la durée est une mesure. Le type de donnée détermine comment l'afficher et l'analyser.",
 M03:"Deux équipes peuvent avoir une moyenne de 10 minutes mais des délais très différents. Mesurer le centre ET la dispersion évite de confondre rapidité et régularité.",
 M12:"Avant une probabilité complexe, compte les possibilités : deux choix d'outil et trois choix de formulaire donnent six combinaisons. L'ordre des choix peut parfois compter.",
 M04:"Imagine les durées de 100 interventions. Leur forme peut être symétrique, asymétrique ou comporter plusieurs groupes. Une distribution est un modèle de cette répartition ; elle n'est pas nécessairement normale.",
 M05:"Mesurer les 20 premiers dossiers du lundi peut donner une image différente d'un mélange de tous les horaires. La sélection des observations détermine ce que tu peux conclure.",
 M08:"Une balance peut donner toujours la même valeur et pourtant se tromper de 1 kg. Répéter une mesure indique sa régularité ; une référence aide à vérifier sa justesse.",
 A01:"Ne mélange pas immédiatement les ordres urgents et programmés. Compare leurs groupes et regarde les graphiques avant de chercher un test sophistiqué.",
 C02:"Une durée varie naturellement d'un jour à l'autre. Un changement lié à un outil en panne est différent. Une carte de contrôle aide à distinguer un signal inhabituel du bruit habituel.",
 C03:"Quand tu as une durée par intervention, observe les durées dans leur ordre puis les différences entre observations voisines. La carte I-MR sert à ce type de situation.",
 C04:"Si tu peux mesurer plusieurs pièces produites dans des conditions proches, regroupe-les. La variation à l'intérieur du groupe aide à interpréter celle entre groupes.",
 C05:"Pourcentage de dossiers incomplets, nombre de défauts : ce ne sont pas des durées. Sélectionne une carte pour les données comptées et tiens compte du nombre d'occasions.",
 M10:"Un processus stable peut être régulièrement trop lent. La stabilité répond à « prévisible ? » ; la capabilité à « compatible avec les exigences ? ». Ne confonds pas limites de contrôle et spécifications.",
 M11:"Une situation initiale (baseline) doit dire quand, quoi et comment tu as mesuré. Elle sert de référence pour une comparaison loyale, pas seulement de chiffre à améliorer.",
 M13:"Deux processus peuvent avoir la même dispersion mais des moyennes différentes. Certains indices ajoutent le décentrage ou la distance à une cible : ce sont des réponses à des questions différentes.",
 C10:"La médiane d'un groupe résiste mieux à une valeur extrême que sa moyenne. Une carte de médianes peut être utile lorsque ses conditions sont adaptées.",
 A02:"Imagine que tu tires plusieurs échantillons de 20 dossiers. Chaque moyenne obtenue est un peu différente. Cette variation des moyennes est le point de départ de l'inférence : estimer la population à partir d'une partie.",
 A03:"Une baisse observée peut être un vrai effet ou simplement le hasard de l'échantillonnage. Un test quantifie à quel point les données sont compatibles avec une hypothèse précise ; il ne donne pas une certitude absolue.",
 A04:"Pour choisir un test, pose d'abord quatre questions : quel type de donnée, combien de groupes, comparaison de quoi, et les mesures sont-elles liées ? Le nom du test vient ensuite.",
 A05:"Compare la différence observée à l'incertitude de son estimation. Si les mêmes équipements sont mesurés deux fois, les paires doivent être conservées. Si les groupes sont indépendants, c'est un autre calcul.",
 A08:"Sur 100 dossiers, 12 sont incomplets ; ailleurs 8 sur 100. On compare ici des proportions, pas des moyennes de durée. Tiens compte de la taille des échantillons.",
 A07:"Si les données sont des rangs ou si le modèle classique ne convient pas, certaines méthodes travaillent sur le classement des valeurs. Elles ont elles aussi des hypothèses.",
 A06:"Comparer trois équipes deux à deux sans précaution augmente les risques de fausse alerte. L'ANOVA compare la variation entre groupes à celle à l'intérieur des groupes.",
 A13:"Si un modèle prévoit 50 dossiers de chaque catégorie et que tu en observes 70 et 30, tu peux évaluer l'écart entre effectifs attendus et observés.",
 M09:"Mesure les mêmes pièces avec plusieurs opérateurs et plusieurs répétitions. Tu peux alors estimer quelle part de variation vient des pièces ou du système de mesure. La notion de variance et l'ANOVA deviennent ici utiles.",
 M06:"Une erreur de formulaire peut venir de l'interface, de la formation, de la méthode ou d'autre chose. Le diagramme causes-effets organise ces pistes ; les 5 pourquoi les explorent sans démontrer à eux seuls la cause.",
 M07:"Demande comment un processus peut échouer, ce qui en résulterait et comment le détecter. La FMEA sert à prioriser ces risques, sans remplacer les obligations de sécurité.",
 A09:"Les interventions longues utilisent parfois plus de pièces. Cela ne prouve pas que le nombre de pièces cause le délai : la gravité de la panne pourrait expliquer les deux.",
 I04:"Si une intervention exige plus de pièces, sa durée peut augmenter. La régression est une droite qui résume cette relation ; l'écart entre une observation et la droite est un résidu.",
 I05:"La durée dépend peut-être aussi de l'urgence et de l'équipement. Une régression multiple examine plusieurs facteurs ensemble, sans garantir qu'ils sont des causes.",
 A11:"Compare ce qui existe à ce que tu veux obtenir. Un arbre de défaillances part du problème et décrit comment des événements peuvent contribuer à sa survenue.",
 A10:"À cette étape, ne choisis plus une solution sur intuition. Résume les causes possibles, les preuves, les doutes restants et la prochaine décision.",
 D11:"Quand une équipe produit 30 idées, commence par les regrouper, les organiser et choisir ce qu'il faut examiner. Les outils de management rendent ce travail collectif plus clair.",
 A12:"Distingue contenir immédiatement un problème, réparer les dossiers et supprimer la cause de répétition. Une méthode structurée attribue les actions et vérifie leur efficacité.",
 I01:"Une bonne solution doit agir sur une cause étayée. Compare plusieurs idées sur le résultat attendu, les risques, le coût et la faisabilité.",
 I02:"Produire davantage en avance peut remplir des files d'attente. Le flux tiré déclenche le travail selon le besoin réel ; Kanban aide à limiter ce qui est en cours.",
 I03:"Observe les changements entre deux tâches et ce qui peut être préparé à l'avance. Mesure ensuite l'efficacité sans confondre disponibilité, vitesse et qualité.",
 I06:"Pour tester un formulaire et un rappel, essaie les quatre combinaisons, plutôt que changer tout en même temps. Une interaction existe si l'effet d'un changement dépend de l'autre.",
 I08:"Vérifie une idée dans un environnement limité avant de promettre un gain réel. Une preuve de concept répond à la faisabilité ; le pilote vérifie ensuite la performance.",
 I07:"Écris ce qui sera considéré comme un succès avant l'essai. Compare de façon équitable avec le départ, surveille les effets indésirables et organise le retour en arrière.",
 D14:"Un outil d'IA peut proposer des groupes de défauts, mais il peut se tromper. Contrôle chaque proposition sur les données et les règles qui s'appliquent.",
 I09:"Pour prévoir un délai lundi, n'utilise que ce que tu sais lundi. La date de clôture future ne peut pas servir d'entrée à une prévision honnête.",
 M14:"Un équipement ne tombe pas toujours en panne au même âge. La fiabilité représente la probabilité de rester en service au-delà d'une durée donnée, selon le modèle et les conditions étudiés.",
 M15:"Au lieu de prévoir combien de dossiers seront conformes sur dix essais, on peut demander combien d'essais seront nécessaires avant le premier conforme. Ce sont deux questions distinctes.",
 C06:"Une petite dérive quotidienne peut être peu visible sur une carte classique. D'autres cartes accumulent ou pondèrent les signaux pour détecter les changements persistants.",
 C01:"Si la nouvelle méthode ne fonctionne que quand le chef de projet est présent, le gain n'est pas durable. Standardise, rends l'erreur plus difficile et prévois une réaction aux écarts.",
 C09:"Un signal visuel doit conduire à une action définie. Andon signale l'anomalie ; Jidoka traduit l'idée de l'arrêter et de la traiter avant qu'elle ne se propage.",
 C07:"Avant de quitter le projet, précise qui regarde quel indicateur, à quelle fréquence et ce qu'il doit faire en cas d'écart. Transfère la responsabilité et vérifie le bénéfice.",
 C08:"Reprends tout le fil : un ordre incomplet, une définition commune, des mesures fiables, une cause vérifiée, une solution testée et un contrôle qui reste en place. Tu dois maintenant choisir les outils toi-même."
};
const GUIDED_BRIDGES={
 D08:["Exemple : 100 dossiers, 4 dossiers incomplets et 6 champs manquants. Il y a 4 unités défectueuses mais 6 défauts. Si chaque dossier a 5 champs à vérifier, tu as 500 occasions définies et 6/500 × 1 000 000 = 12 000 DPMO.","Sigma désigne aussi l’écart-type : une unité de dispersion, comme tu viens de le voir. Ici, un niveau sigma est un indicateur conventionnel de performance, pas une mesure directe de durée."],
 D09:["Coût de prévention : éviter une erreur. Coût d’évaluation : vérifier avant livraison. Coût d’échec : devoir réparer. Additionne ces postes sans compter deux fois la même charge.","Imagine 30 retours pour champs manquants, 10 pour pièces et 5 pour dates. Classe 30, 10, 5 ; le cumul des deux premières catégories est 40/45 = 89 %."],
 M02:["Une variable est une caractéristique qui change d’une observation à l’autre. Nominale = nom sans classement ; ordinale = ordre ; discrète = comptage ; continue = mesure."],
 M03:["Essaie 2, 4, 9. Somme 15, moyenne 5, médiane 4, étendue 7. Le quartile découpe des données triées en fractions ; Q1 et Q3 encadrent approximativement les 50 % du milieu.","Écart à la moyenne : soustrais 5 à chaque valeur. Pour −3, −1 et +4, les carrés valent 9, 1 et 16. Additionne : 26. Pour un échantillon de 3 valeurs, divise par 2, puis prends la racine : √13 ≈ 3,61. Le résultat conserve l’unité d’origine."],
 M04:["Supposons deux contrôles indépendants : 1 chance sur 10 de défaut à chaque contrôle. Les deux défauts simultanés ont une probabilité de 0,1 × 0,1 = 0,01. « Sachant B » signifie que l’on restreint l’observation aux cas où B est vrai.","Lis chaque famille séparément. Normale : durée en cloche ; binomiale : compte de dossiers défectueux dans un nombre fixé ; Poisson : incidents par exposition ; exponentielle et Weibull : temps avant événement. μ (mu) = moyenne de population ; σ (sigma) = écart-type de population ; p = probabilité de succès ; λ (lambda) = nombre moyen attendu pour une exposition en Poisson. Avec μ=20, σ=5 et x=30, z=(30−20)/5=2.","Un histogramme montre la forme des données ; un Q-Q compare leurs quantiles à ceux d’une distribution. Un test de normalité cherche des écarts au modèle ; ses détails seront repris après l’inférence."],
 M05:["Tirage simple = tirer des dossiers au hasard. Stratifié = tirer dans chaque famille. Par grappes = tirer des groupes entiers, par exemple des équipes.","Avant les calculs, retiens : une précision demandée plus fine exige généralement davantage d’observations. E est la marge d’erreur visée ; alpha est le risque de fausse alerte fixé pour un test ; la puissance est la probabilité de détecter un effet spécifié lorsqu’il existe. Ces notions seront détaillées au palier des tests."],
 M12:["Avec A, B, C, choisir deux sans ordre donne AB, AC, BC. Avec ordre, AB et BA comptent séparément. La factorielle 3! vaut 3 × 2 × 1 = 6.","Les degrés de liberté comptent les informations indépendantes restantes après estimation des paramètres. Les distributions t, khi-deux et F sont des références pour les calculs à venir : retiens leurs rôles avant leurs détails."],
 C02:["Imagine une série de points autour d’une ligne moyenne. Les limites de contrôle indiquent une amplitude habituelle estimée ; elles ne sont PAS les limites d’acceptation du client."],
 C03:["MR signifie moving range, étendue mobile : pour 10, 12, 11 les différences absolues sont 2 et 1 ; leur moyenne vaut 1,5. CL = ligne centrale ; LCL/UCL = limites basse/haute de contrôle."],
 C04:["Un sous-groupe pourrait être trois mesures d’une même période. Calcule sa moyenne et son étendue (R), puis compare les groupes. S désigne leur écart-type."],
 C05:["p = proportion de dossiers défectueux ; np = nombre de dossiers défectueux ; c = nombre de défauts ; u = défauts par unité. Choisis selon ce que tu as compté."],
 M10:["USL = limite supérieure de spécification, LSL = limite inférieure ; elles viennent du besoin, pas des données.","Imagine une largeur autorisée de 12−8=4 et σ=0,5 : Cp=4/(6×0,5)=1,33. Si la moyenne est 11, la distance à la limite supérieure n’est plus que 1 : Cpk=1/(3×0,5)=0,67. Le processus doit être stable et le modèle adapté."],
 A02:["Si chaque dossier varie avec un écart-type de 10 et si tu tires 25 dossiers indépendants, l’incertitude estimée de la moyenne est 10/√25=2. Elle est différente de la dispersion individuelle.","Un intervalle donne une estimation et une marge d’incertitude calculée. Un niveau de 95 % caractérise la méthode répétée, pas la certitude d’une valeur particulière."],
 A03:["H0 est l’hypothèse de référence, par exemple aucune différence. H1 est l’alternative. Alpha est la limite de risque de rejet à tort de H0 ; beta le risque de ne pas rejeter sous une alternative spécifiée. La valeur p mesure la compatibilité des données avec H0 via le test, pas la probabilité que H0 soit vraie."],
 A05:["t = différence observée ÷ erreur standard. Exemple : différence 4 min, erreur standard 2 min, t=2. Il faudra comparer à la distribution de référence, en tenant compte des degrés de liberté."],
 A06:["ANOVA signifie analyse de variance. Exemple : si chaque équipe est très régulière mais que leurs moyennes sont éloignées, le rapport de variation entre équipes à la variation résiduelle augmente. Le test F quantifie ce contraste."],
 M09:["Répétabilité = même opérateur, mêmes conditions ; reproductibilité = changement d’opérateur ou de condition. Une composante de variance est une part estimée de la dispersion au carré. Ici les σ représentent des écarts-types calculés à partir de ces composantes."],
 I04:["β0 est la valeur prédite pour X=0 ; β1 la variation prédite de Y lorsque X augmente d’une unité ; ε représente l’erreur réelle non observée. Le résidu est la différence observé − prédit."],
 I06:["Facteur = ce que tu changes ; niveau = réglage choisi ; réponse = ce que tu mesures. Tester ancien/nouveau formulaire et rappel oui/non donne 2 × 2 = 4 combinaisons."],
 M14:["R(t) signifie probabilité de dépasser le temps t sans première défaillance. F(t) = probabilité cumulée de défaillance avant ou à t. Leur somme vaut 1 sous ce modèle."],
 C06:["CUSUM additionne les écarts selon une règle ; EWMA donne davantage de poids aux données récentes via une moyenne pondérée. Ces outils viennent après la carte de contrôle classique."]
};
const guidedUnits=GUIDED_GROUPS.flatMap(([stage,goal,ids],gi)=>ids.split(' ').map(id=>({id,gi,stage,goal,title:lessonById[id]?.title||FOUNDATIONS.find(f=>f[0]===id)?.[1]})));
const guidedById=Object.fromEntries(guidedUnits.map(u=>[u.id,u]));
function guidedState(){if(!S.guided||typeof S.guided!=='object'||Array.isArray(S.guided))S.guided={};return S.guided}
function guidedEntry(id){let g=guidedState();if(!g[id]||typeof g[id]!=='object')g[id]={step:0};return g[id]}
function guidedScore(id){let qs=D.questions.filter(q=>q.lesson===id);return {total:qs.length,seen:qs.filter(q=>S.answers[q.id]).length,ok:qs.filter(q=>S.answers[q.id]?.last===true).length}}
function guidedDone(id){const e=guidedState()[id];return !!e?.done}
function guidedRecommended(){return guidedUnits.find(u=>!guidedDone(u.id))||guidedUnits[guidedUnits.length-1]}
function guidedNext(){let u=guidedById[guidedState().current];return u&&!guidedDone(u.id)?u:guidedRecommended()}
function guidedCount(){return guidedUnits.filter(u=>guidedDone(u.id)).length}
function guidedOverview(){
 const next=guidedNext(),n=guidedCount();
 root.innerHTML=`<div class="academy"><h1>Apprendre pas à pas</h1><p>Le parcours conseillé part de zéro. Il suit les prérequis, pas l'ordre DMAIC. Les exemples sont fictifs, inspirés de la maintenance et des services.</p><section class="launch"><div><small>${n} / ${guidedUnits.length} unités terminées</small><h2>${esc(next.title)}</h2>${button(guidedState().current?"Reprendre / continuer":"Commencer depuis zéro","guided-open",next.id,"go")}</div><div class="dial" style="--pct:${pct(n,guidedUnits.length)}%"><div><strong>${pct(n,guidedUnits.length)}%</strong> parcours</div></div></section><p>Travaille une notion à la fois, sans regarder la correction avant d'avoir essayé. Tu peux revenir en arrière ou ouvrir un autre chapitre à tout moment. La validation est un repère de travail, pas une certification.</p>${GUIDED_GROUPS.map(([title,goal],gi)=>{let us=guidedUnits.filter(u=>u.gi===gi);return `<details class="panel" ${gi===next.gi?'open':''}><summary>${esc(title)} · ${us.filter(u=>guidedDone(u.id)).length}/${us.length}</summary><p>${esc(goal)}</p><div class="outline">${us.map(u=>button((guidedDone(u.id)?'✓ ':u.id===next.id?'→ ':'')+u.title,'guided-open',u.id,u.id===next.id?'primary':'')).join('')}</div></details>`}).join('')}<section class="panel"><h2>Réviser librement</h2><p>Le cours intégral, les études de référence, les exercices, vidéos et examens restent disponibles dans leur format original.</p><div class="actions">${button("Cours complet DMAIC","nav","Courses")}${button("Vidéos et statistiques","nav","Resources")}${button("Ateliers","nav","Labs")}${button("Examens blancs","nav","Exams")}</div></section></div>`;
}
function guidedPages(id){
 const f=FOUNDATIONS.find(x=>x[0]===id),l=lessonById[id],para=s=>'<p>'+esc(s)+'</p>',check=(q,a)=>para(q)+'<details><summary>Voir la correction après avoir essayé</summary>'+para(a)+'</details>';
 if(f)return [
 ["Comprendre",para(f[2])],
 ["Exemple guidé",'<div class="worked">'+para(f[3])+'</div>'],
 ["Vérifier",para(f[4])+f[5].map((x,i)=>button(x,'guided-answer',id+':'+i,'')).join(' ')+(guidedEntry(id).answer===undefined?'':`<div class="notice"><b>${guidedEntry(id).answer===f[6]?'Correct.':'À revoir.'}</b>${para(guidedEntry(id).answer===f[6]?f[7]:'Reviens à l’exemple puis essaie à nouveau.')}</div>`)]
 ];
 const theory=l.theory.map((p,i)=>["Cours · notion "+(i+1)+" / "+l.theory.length,(GUIDED_BRIDGES[id]?.[i]?'<div class="worked"><b>En langage simple</b>'+para(GUIDED_BRIDGES[id][i])+'</div>':'')+para(p)]);
 return [
 ["L’idée avant les formules",'<div class="worked">'+para(GUIDED_INTROS[id])+'</div><p><b>Objectif :</b> '+esc(l.guide.title)+'</p>'],
 ...theory,
 ["Exemple commenté",'<div class="worked">'+para(l.example)+'</div>'+interactive(l)],
 ["À toi de jouer",check(l.exercise,l.solution)+(l.workshop?'<h3>Cas pratique</h3>'+check(l.workshop.prompt,l.workshop.solution):'')+'<p>Fais le calcul ou note ton raisonnement avant d’ouvrir la correction.</p>'],
 ["Approfondir",'<p>La matière complète fait partie du parcours. Approfondis maintenant à ton rythme, après l’exemple et l’exercice.</p>'+ (l.master||[]).map(t=>'<details><summary>'+esc(t.title)+'</summary>'+t.body.map(para).join('')+'<small>'+esc(t.ref)+'</small>'+check(t.ask,t.answer)+'</details>').join('')+(l.book||[]).map(b=>'<details><summary>Étude · '+esc(b.title)+'</summary><small>'+esc(b.ref)+'</small>'+b.body.map(para).join('')+check(b.ask,b.answer)+'</details>').join('')+resourceLessonLink(id)+ '<div class="actions">'+button("Ouvrir le chapitre intégral (notes, schémas, études)","guided-full",id)+'</div>'],
 ["Vérifier et retenir",'<p>Explique avec tes propres mots : à quoi sert cet outil, quand l’utiliser, et quelle erreur éviter ?</p><p>Fais ensuite les QCM du chapitre. Le parcours Green inclut aussi les questions Green de certains chapitres Yellow.</p>'+ (()=>{let q=guidedScore(id);return '<p><b>'+q.seen+'/'+q.total+' questions traitées · '+q.ok+'/'+q.total+' correctes à la dernière tentative</b></p>'})()+'<div class="actions">'+button("Faire les QCM (Yellow + Green)","guided-quiz",id,"primary")+(guidedScore(id).seen>guidedScore(id).ok?button("Refaire les erreurs","guided-missed",id):'')+'</div><p class="muted">Objectif conseillé : toutes les questions traitées et au moins 80 % justes (dernières réponses). Tu peux continuer librement, mais l’unité reste à consolider si ce seuil n’est pas atteint.</p>']
 ];
}
function guidedRender(id,step){
 if(!guard())return;
 const u=guidedById[id];if(!u)return guidedOverview();
 clearInterval(timer);timer=null;page='Guided';nav();setSession(false);
 const e=guidedEntry(id),pages=guidedPages(id),i=Number.isInteger(step)?Math.max(0,Math.min(step,pages.length-1)):Math.max(0,Math.min(Number(e.step)||0,pages.length-1)),last=i===pages.length-1,score=guidedScore(id),f=FOUNDATIONS.find(x=>x[0]===id),can=f?e.answer===f[6]:score.total===score.seen&&score.ok/score.total>=.8;
 e.step=i;guidedState().current=id;save();
 const next=guidedUnits[guidedUnits.indexOf(u)+1],prev=guidedUnits[guidedUnits.indexOf(u)-1];
 root.innerHTML=`<div class="academy"><div class="topline">${button("← Tout le parcours","nav","Guided")}<small>${esc(u.stage)}</small></div><article class="panel reading"><div class="eyebrow">Unité ${guidedUnits.indexOf(u)+1}/${guidedUnits.length} · étape ${i+1}/${pages.length}</div><h1>${esc(u.title)}</h1>${bar(pct(i+1,pages.length))}<h2>${esc(pages[i][0])}</h2>${pages[i][1]}<div class="actions">${i?button("← Étape précédente","guided-step",id+':'+(i-1)):prev?button("Unité précédente","guided-open",prev.id):''}${!last?button("Continuer →","guided-step",id+':'+(i+1),"primary"):can&&!e.done?button("Valider et continuer →","guided-done",id,"primary"):e.done?'<span class="tag">✓ Terminée</span>':''}${last&&next?button("Unité suivante (sans valider)","guided-open",next.id):''}${last&&!next?button("Voir le parcours","nav","Guided"):''}</div></article><p class="muted">Une étape à la fois. Si une notion reste floue, reviens à l'exemple avant de poursuivre.</p></div>`;
 window.scrollTo(0,0);
}
function guidedAction(a,value){
 if(!guard())return;
 const [id,n]=value.split(':');if(!guidedById[id])return;
 const e=guidedEntry(id),l=lessonById[id],f=FOUNDATIONS.find(x=>x[0]===id),q=guidedScore(id);
 if(a==='guided-open')guidedRender(id);
 if(a==='guided-step')guidedRender(id,Number(n));
 if(a==='guided-answer'&&f&&[0,1,2].includes(Number(n))){e.answer=Number(n);save();guidedRender(id,2)}
 if(a==='guided-done'&&(f?e.answer===f[6]:q.seen===q.total&&q.ok/q.total>=.8)){
  if(l&&!confirm("As-tu étudié les notions, essayé les exercices sans regarder la correction et travaillé les approfondissements ?"))return;
  e.done=true;e.completedAt=Date.now();if(l)S.read[id]=true;save();
  const next=guidedUnits[guidedUnits.findIndex(u=>u.id===id)+1];if(next)guidedRender(next.id);else show('Guided');
 }
 if(a==='guided-full'&&l){if(l.level==='G')S.level='G';save();reader(id)}
 if(a==='guided-quiz'&&l){S.level='G';save();startPractice('','all','','all',id)}
 if(a==='guided-missed'&&l){S.level='G';save();startPractice('','missed','','all',id)}
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-action^="guided-"]');if(b)guidedAction(b.dataset.action,b.dataset.id)});


root.addEventListener("click",dispatch);
save();show("Home");
})();
