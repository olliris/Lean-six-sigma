const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),http=require("node:http"),path=require("node:path");
process.chdir(__dirname);
const html=fs.readFileSync("index.html","utf8"),dataset=html.match(/<script [^>]+application\/json[^>]*>(.*?)<\/script>/s)[1];
const mem={},els={},get=id=>els[id]??={value:"",textContent:id==="dataset"?dataset:"",focus(){},scrollIntoView(){},events:{},addEventListener(t,fn){(this.events[t]??=[]).push(fn)},style:{},classList:{toggle(){}}};
let alerts=[];
const ctx=vm.createContext({document:{getElementById:get,addEventListener(){},createElement(){return {click(){}}}},window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v},clearInterval(){},setInterval(){},setTimeout(){},confirm(){return true},alert(x){alerts.push(x)},Blob,URL,console,assert});
vm.runInContext(fs.readFileSync("app.js","utf8").replace('save();show("Home");\n})();','globalThis.evaluate=(expr)=>eval(expr);save();show("Home");\n})();'),ctx);
const ev=s=>ctx.evaluate(s), ids=Object.keys(ev("MF_LESSONS")), lessons=ev("MF_LESSONS");
assert.equal(ids.length,6);
assert.equal(Object.values(lessons).flat().length,25);
assert.equal(Object.values(lessons).flat().reduce((a,l)=>a+l[3].length,0),75);
assert.equal(Object.values(lessons).flat().reduce((a,l)=>a+l[4].length,0),50);
let checks=0, questionCount=0;
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const variance=(a,ddof)=>a.reduce((s,x)=>s+(x-mean(a))**2,0)/(a.length-ddof);
for(let v=0;v<7;v++){
 const t=v+1, start=100,end=100-5*(t+1);
 // Independent expected numeric calculations and expected semantic choice texts.
 const reference={
  F01:[4*(t+3)+2,((t+3)*5)/5,60*(t+.25),Math.round((t+.237)*100)/100,t/8,.5+t/8,-5,t+12,100*(t+2)/40,8*(5*(t+2))/5],
  F02:[end-start,100*(end/start-1),"Variation relative non définie ; différence calculable",3*(t+2)-4*(t+2),100*(3/4-1),t*100*1.1*.9,100*(t+1)/(20*(t+1)),"A",3/20],
  F03:[100*t/(10*t),10*t+30*t,"Vérifier si la donnée manque","Barres","[5,10[",-2,100*(t+2*t)/(10*t+40*t),"Comparer aussi par type avec des définitions stables"],
  F04:[mean([t+2,t+4,t+6]),mean([t,t+2,t+4,t+10]),t+2,mean([t+2,t+3]),t+3,10,mean([t+10,t+12])-mean([t+2,t+4]),t-mean([t,t+4,t+8]),"Non"],
  F05:[(-t-2)*(-t-2),t+3,Math.sqrt((t+2)**2/4),(3*(t+3)+2-2)/3,variance([t,t+2*(t+1)],0),Math.sqrt(variance([t,t+2*(t+2)],0)),variance([t,2*t+1,3*t+2],1),Math.sqrt(variance([t,2*t+1,3*t+2],1)),"Pour estimer la variance de population à partir d’un échantillon sous les hypothèses usuelles"],
  F06:[Array.from({length:6},(_,i)=>i+1).filter(x=>x>t%4+2).length/6,(9-t)/10,t/(2*t+1),10,(.5)**2,"0 dans ce modèle",15,"Non",1.96*(t*2)/Math.sqrt(4),"La méthode couvre le paramètre fixe environ 95 % du temps lors de répétitions sous hypothèses",t%2?"Rejeter H₀":"Ne pas rejeter H₀","Non"]
 };
 for(const id of ids){
  const q=ev(`mfQuestions("${id}",${v})`);
  if(v===0)questionCount+=q.length;
  assert.equal(q.length,reference[id].length);
  for(let i=0;i<q.length;i++){
   const a=q[i],r=reference[id][i];assert(a.topic>=0&&a.topic<lessons[id].length);
   if(a.type==="number"){assert(Math.abs(a.answer-r)<1e-8,`${id} ${v} ${i} expected ${r}, got ${a.answer}`);assert(ev(`mfCorrect(mfQuestions("${id}",${v})[${i}],${JSON.stringify(String(r))})`))}
   else assert.equal(a.options[Number(a.answer)],r);
   checks++;
  }
 }
}
assert.equal(questionCount,57);
console.log("PASS",checks,"answer keys across seven variant sets;",questionCount,"questions per full set; 25 lessons / 75 resolved examples / 50 practice prompts.");
ev(`assert.equal(mfParse(" 1,25 "),1.25);assert.equal(mfParse("3/4"),.75);assert.equal(mfParse("−3"),-3);assert(Number.isNaN(mfParse("")));assert(Number.isNaN(mfParse("1/0")));assert(Number.isNaN(mfParse("2+2")));assert(!mfCorrect(mfQuestions("F01",0)[4],"1/8"));assert(mfCorrect(mfQuestions("F01",0)[4],"0,125"));
S.guided={F01:{step:2,answer:1,done:true,completedAt:1}};mmAudio("F01-intro").heard=true;mmAudio("F01-intro").position=35;assert(!guidedDone("F01"));
guidedRender("F01");assert.equal(mfEntry("F01").legacyStep,2);assert(mfEntry("F01").legacyDone);assert.equal(guidedEntry("F01").answer,1);assert.equal(guidedEntry("F01").completedAt,1);
guidedAction("guided-done","F01");assert(!guidedDone("F01"));
guidedRender("F01",guidedPages("F01").length-1);mfAction("mf-submit","F01");assert(!mfEntry("F01").result);
{
 const m=mfEntry("F01");const q=mfQuestions("F01",m.variant);q.forEach((a,i)=>m.answers[i]=String(a.answer));m.answers[2]="-123";
 mfAction("mf-submit","F01");assert.equal(m.result.score,9);assert(!m.result.pass);guidedAction("guided-done","F01");assert(!guidedDone("F01"));
 mmReview();assert(root.innerHTML.includes("Mathématiques à consolider"));assert(root.innerHTML.includes("Comprendre les décimales"));
 mfAction("mf-retry","F01");assert.equal(m.variant,1);assert.equal(Object.keys(m.answers).length,0);assert.equal(m.history.length,1);
 mfQuestions("F01",m.variant).forEach((a,i)=>m.answers[i]=String(a.answer));mfAction("mf-submit","F01");assert(m.result.pass);assert(!guidedDone("F01"));guidedAction("guided-done","F01");assert(guidedDone("F01"));assert.equal(m.history.length,2);assert(mmAudio("F01-intro").heard);assert.equal(mmAudio("F01-intro").position,35);
 assert(JSON.parse(localStorage.getItem(key)).guided.F01.mathV2.validatedAt);
}
`);
assert(alerts.some(s=>s.includes("Réponds à toutes")));
console.log("PASS old QCM not accepted; history retained; incomplete input blocked; 90% with critical mistake fails; retest, review, persistence, audio independent.");
// Browser regression: full assessment, actual form fields, narrow mobile layout and charts.
(async()=>{
 const {chromium}=require("playwright");
 const server=http.createServer((req,res)=>{const u=new URL(req.url,"http://127.0.0.1");let f=path.join(__dirname,u.pathname==="/"?"/index.html":u.pathname);if(!f.startsWith(__dirname)||!fs.existsSync(f)){res.writeHead(404);res.end();return}const ext=path.extname(f);res.setHeader("Content-Type",{".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".mp3":"audio/mpeg"}[ext]||"text/plain");fs.createReadStream(f).pipe(res)});
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const b=await chromium.launch({executablePath:process.env.CHROMIUM||"/usr/bin/chromium",headless:true,args:["--no-sandbox"]});
 try{
  for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
   const p=await b.newPage({viewport});let errors=[];p.on("pageerror",e=>errors.push(String(e)));
   await p.goto("http://127.0.0.1:"+server.address().port);
   await p.locator('[data-action="guided-open"][data-id="F01"]').first().click();
   await p.getByText("Plan du module",{exact:false}).first().click();
   await p.locator('[data-action="guided-step"][data-id="F01:6"]').first().click();
   assert.equal(await p.locator(".mf-question").count(),10);
   assert.equal(await p.locator(".mf-feedback").count(),0);
   const questions=ev('mfQuestions("F01",0)');
   for(let i=0;i<questions.length;i++)await p.locator("#mf-answer-"+i).fill(String(questions[i].answer).replace(".",","));
   await p.reload();await p.locator('[data-action="guided-open"][data-id="F01"]').first().click();
   assert.equal(await p.locator("#mf-answer-4").inputValue(),String(questions[4].answer).replace(".",","));
   await p.getByRole("button",{name:"Remettre mes réponses",exact:true}).click();
   assert(await p.getByText("10/10 · Épreuve réussie",{exact:true}).isVisible());
   await p.getByRole("button",{name:"Valider et continuer →",exact:true}).click();
   assert(await p.getByRole("heading",{name:"Comparer une situation avant et après"}).isVisible());
   await p.getByRole("button",{name:"← Tout le parcours"}).click();
   await p.locator('[data-action="guided-open"][data-id="F03"]').first().click();
   await p.getByText("Plan du module",{exact:false}).first().click();
   await p.locator('[data-action="guided-step"][data-id="F03:1"]').first().click();
   assert.equal(await p.locator(".mf-figure").count(),3);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.deepEqual(errors,[]);
   await p.close();console.log("PASS Chromium",viewport.width, "assessment input, saved answers, marking, navigation, charts and no horizontal overflow");
  }
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
