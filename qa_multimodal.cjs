const { chromium }=require("playwright"),assert=require("node:assert/strict"),http=require("node:http"),fs=require("node:fs"),path=require("node:path");
(async()=>{
 const srv=http.createServer((req,res)=>{const u=new URL(req.url,"http://127.0.0.1");let f=path.join(__dirname,u.pathname==="/"?"/index.html":u.pathname);if(!f.startsWith(__dirname)||!fs.existsSync(f)){res.writeHead(404);res.end();return}let ext=path.extname(f);res.setHeader("Content-Type",{".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".mp3":"audio/mpeg"}[ext]||"text/plain");fs.createReadStream(f).pipe(res)});
 await new Promise(r=>srv.listen(0,"127.0.0.1",r));
 let b=await chromium.launch({executablePath:process.env.CHROMIUM||"/usr/bin/chromium",headless:true,args:["--no-sandbox"]});
 try {
 for(let vp of [{width:390,height:844},{width:1280,height:800}]){
  const p=await b.newPage({viewport:vp});let errors=[];p.on("pageerror",e=>errors.push(String(e)));
  const base="http://127.0.0.1:"+srv.address().port;
  await p.goto(base);await p.getByRole("button",{name:"Écouter le podcast",exact:true}).click();
  await p.getByRole("heading",{name:"Podcast · professeur audio"}).waitFor();
  let published=await p.locator("audio[data-mm-audio]").count(); if(!published){assert(await p.getByText("Aucun enregistrement vérifié", {exact:false}).count());assert.equal(await p.locator("audio").count(),0)}
  await p.getByRole("button",{name:"Cours",exact:true}).first().click();await p.getByRole("heading",{name:"Compter, diviser, calculer un pourcentage"}).waitFor();
  assert(await p.getByRole("heading",{name:"Nombres, unités et opérations",exact:true}).isVisible());
  await p.getByRole("button",{name:"Poser une question / réviser",exact:true}).click();
  await p.locator("#mm-question").fill("Pourquoi diviser avant de multiplier par 100 ?");
  await p.getByRole("button",{name:"Préparer le contexte pour ChatGPT"}).click();
  assert((await p.locator("#mm-prompt").inputValue()).includes("F01"));
  assert((await p.locator("#mm-prompt").inputValue()).includes("Pourquoi diviser"));
  await p.getByRole("button",{name:"Enregistrer comme difficulté"}).click();
  assert(await p.getByText("Pourquoi diviser avant de multiplier par 100 ?",{exact:true}).isVisible());
  await p.getByRole("button",{name:"Voir toutes mes révisions"}).click();await p.getByRole("heading",{name:"Révisions personnalisées"}).waitFor();
  assert(await p.getByText("Pourquoi diviser avant de multiplier par 100 ?",{exact:true}).isVisible());
  await p.reload();await p.getByRole("button",{name:"Mes révisions",exact:true}).last().click();
  assert(await p.getByText("Pourquoi diviser avant de multiplier par 100 ?",{exact:true}).isVisible());
  await p.getByRole("button",{name:"Compris",exact:true}).click();assert(await p.getByText("Aucune difficulté ouverte.",{exact:true}).isVisible());
  if(vp.width<900){await p.getByRole("button",{name:"Plus",exact:true}).click();}await p.getByRole("button",{name:"Projet DMAIC",exact:true}).click();
  for(let stage of ["Define — cadrer","Measure — mesurer","Analyze — chercher des causes","Improve — expérimenter","Control — pérenniser"])assert(await p.getByRole("heading",{name:stage}).isVisible());
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,"horizontal overflow");
  const s=await p.evaluate(()=>JSON.parse(localStorage.getItem("lss-study-lab-v1")));
  assert(!s.guided.F01?.done);assert(!s.read.F01);assert(s.multimodal.difficulties[0].resolved);
  assert.deepEqual(errors,[]);await p.close();console.log("PASS browser",vp.width+"x"+vp.height,"navigation, mathematics, context handoff, persistent difficulties, project, no false validation.");
 }
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});
