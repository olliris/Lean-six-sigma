const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
process.chdir(__dirname);
const html=fs.readFileSync("index.html","utf8"),dataset=html.match(/<script [^>]+application\/json[^>]*>(.*?)<\/script>/s)[1];
const mem={},els={},get=id=>els[id]??={value:"",textContent:id==="dataset"?dataset:"",focus(){},scrollIntoView(){},events:{},addEventListener(t,fn){(this.events[t]??=[]).push(fn)},style:{},classList:{toggle(){}}};
const context=vm.createContext({document:{getElementById:get,addEventListener(){},createElement(){return {click(){}}}},window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v},clearInterval(){},setInterval(){},setTimeout(){},confirm(){return true},alert(x){throw Error(x)},Blob,URL,console,assert});
vm.runInContext(fs.readFileSync("app.js","utf8").replace('save();show("Home");\n})();','globalThis.evaluate=(expr)=>eval(expr);save();show("Home");\n})();'),context);
const ev=s=>context.evaluate(s);
ev('assert.equal(guidedUnits.length,68);assert.equal(Object.keys(MATH_EXTRA).length,6);assert.equal(Object.keys(CASE_STAGES).length,5);assert(guidedPages("F01")[0][1].includes("Nombres")||guidedPages("F01")[0][1].includes("Additionner"));assert(guidedPages("F05").some(p=>p[1].includes("n−1")));assert.equal(mmEpisodes("F01").length,7);assert.equal(mmEpisodes("F02").length,4);assert.equal(AUDIO_EPISODES.map(e=>e.id).join(","),"F01-intro,F01-operations,F01-fractions,F01-signs,F01-proportion,F01-main,F01-revision,F02-intro,F02-variations,F02-main,F02-revision,F03-tableaux-graphiques,F03-main,F03-revision,F04-position-dispersion,F04-main,F04-revision,F05-puissances-equations,F05-variance-ecart-type,F05-main,F05-revision,F06-probabilites,F06-distributions-echantillons,F06-intervalles-confiance,F06-tests-hypotheses,F06-main,F06-revision,D01-intro,D01-main,D01-main-02,D01-main-03,D01-main-04,D01-revision,D02-intro,D02-main,D02-main-02,D02-main-03,D02-revision,D04-intro,D04-main,D04-main-02,D04-main-03,D04-revision");assert.equal(mmEpisodes("D01").length,6);show("Podcast");assert(root.innerHTML.includes("F01-introduction.mp3"));assert(!root.innerHTML.includes("src=\\"\\""));assert.equal(guidedCount(),0);assert(!S.read.F01);mmAudio("F01-intro").heard=true;mmAudio("F01-intro").position=12;save();assert.equal(guidedCount(),0);assert(!S.read.F01);assert(JSON.parse(localStorage.getItem(key)).multimodal.audio["F01-intro"].heard);mmCoach("F01");assert(root.innerHTML.includes("Code d’accès privé"));assert(mmPrompt("F01","Explique le pourcentage").includes("Compter, diviser"));assert(mmPrompt("F01","Explique le pourcentage").includes("position : 12 s"));mmState().currentEpisode="F01-main";mmAudio("F01-main").position=120;assert(mmPrompt("F01","Explique").includes("Chapitre audio :"));assert(mmPrompt("F01","Explique").includes("script de référence"));mmCoach("M03");assert(mmPrompt("M03","Explique").includes("M03"));mmState().difficulties.push({id:"test",unit:"M03",text:"Pourquoi n−1 ?",resolved:false});save();mmReview();assert(root.innerHTML.includes("Pourquoi n−1 ?"));mmCasePage();assert(root.innerHTML.includes("Define — cadrer"));assert(root.innerHTML.includes("Control — pérenniser"));assert(root.innerHTML.includes("données fictives"))');
const episodes=ev("AUDIO_EPISODES");
for(const e of episodes){assert(fs.existsSync(e.src));assert(fs.statSync(e.src).size>0);assert(e.transcript);assert(e.chapters.every(c=>c.seconds<e.duration));assert(e.chapters.every((c,i)=>!i||c.seconds>e.chapters[i-1].seconds));if(e.id.endsWith("-main")&&/^F0[1-6]$/.test(e.unit)){assert(e.duration>=300);assert.equal(e.chapters.length,({"F01":16,"F02":16,"F03":14,"F04":14,"F05":19,"F06":16})[e.unit]);assert.equal(e.transcript.split("\n\n").length,e.chapters.length);}}
console.log("PASS multimodal: "+episodes.length+" audio source(s), progress separation and persistence, maths, project, contextual prompt, review history");
ev(`{
 const events={};let label={textContent:""},playCalls=0;
 const a={dataset:{mmAudio:"F01-intro"},currentTime:0,duration:120,seeking:false,ended:false,playbackRate:1,pause(){},play(){playCalls++;return Promise.resolve()},addEventListener(n,f){events[n]=f}};
 root.querySelectorAll=()=>[a];root.querySelector=s=>s.includes("audio")?a:label;
 mmState().audio["F01-intro"]={position:14,heard:false};mmState().speed=1.5;
 mmBindAudio();assert.equal(a.playbackRate,1.5);events.loadedmetadata();assert.equal(a.currentTime,14);
 events.seeking();a.currentTime=119;events.seeked();a.ended=true;events.ended();assert(!mmAudio("F01-intro").heard);
 a.ended=false;a.currentTime=0;events.seeking();events.seeked();
 for(let t=2;t<=120;t+=2){a.currentTime=t;events.timeupdate()}
 mmState().autoplay=true;page="Podcast";a.ended=true;events.ended();
 assert(mmAudio("F01-intro").heard);assert(!guidedDone("F01"));assert(!S.read.F01);assert(root.innerHTML.includes("F01-operations.mp3"));
 assert.equal(mmState().currentEpisode,"F01-operations");assert(playCalls>=1);
 delete root.querySelectorAll;delete root.querySelector;
}`);
console.log("PASS simulated media: speed, resume, seeking not counted as listening, 90% coverage, sequential next episode, no mastery granted");

ev(`{
 const a={dataset:{mmAudio:"F01-main"},currentTime:0,readyState:0,ended:false,pause(){throw Error("unloaded")}};
 mmAudio("F01-main").position=120;root.querySelectorAll=()=>[a];mmRememberAudio();assert.equal(mmAudio("F01-main").position,120);delete root.querySelectorAll;
}`);
console.log("PASS multi-player resume: unloaded audio does not overwrite position");

ev('show("Podcast");assert(root.innerHTML.includes("Capsules de base"));assert(root.innerHTML.includes("6/6"));assert.equal(mmEpisodes("F06").length,6);assert.equal(guidedCount(),0);mmState().currentEpisode="F05-main";mmAudio("F05-main").position=300;assert(mmPrompt("F05","Explique").includes("Chapitre audio :"));assert(!S.read.F05)');
console.log("PASS six published foundation capsules, contextual chapter, independent validation");

for(const e of episodes.filter(e=>e.microSteps)){assert.equal(e.review,"technical-only");assert(e.duration>=180);assert(e.chapters.length===e.transcript.split("\n\n").length);assert(e.microSteps.every(i=>ev(`MF_LESSONS["${e.unit}"].length`)>i));ev(`guidedRender("${e.unit}",${e.microSteps[0]});assert(root.innerHTML.includes("${e.src}"));assert(root.innerHTML.includes("Micro-leçons associées"));assert(!guidedDone("${e.unit}"))`)}
console.log("PASS supplement mapping, technical review label, learning progression independent");
ev('mmPodcast("F01-fractions");assert(root.innerHTML.includes("25/25"));assert(root.innerHTML.includes("audio/F01-fractions.mp3"));assert(root.innerHTML.includes("data-action=\\"guided-step\\" data-id=\\"F01:1\\""));assert(root.innerHTML.includes("MATHS_AUDIO_COVERAGE.csv"));assert(root.innerHTML.includes("data-action=\\"mm-play\\" data-id=\\"F01-signs\\""));assert(!guidedDone("F01"))');
console.log("PASS podcast complement navigation, exact coverage count, no assessment bypass");

ev(`mmPodcast("F01-operations");assert(root.innerHTML.includes("Écouter : Compter, comprendre les unités et calculer"));assert(root.innerHTML.includes('data-action="mm-play" data-id="F01-fractions"'));assert(root.innerHTML.includes('data-action="guided-step" data-id="F01:0"'));assert(!guidedDone("F01"));mmPodcast("F02-variations");assert(root.innerHTML.includes('data-action="guided-step" data-id="F02:0"'));assert(!guidedDone("F02"))`);
console.log("PASS beginner-first sequential ordering and descriptive catalogue titles");

ev(`mmPodcast("F03-tableaux-graphiques");assert(root.innerHTML.includes("Écouter : Lire les tableaux et graphiques sans se tromper"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F03:0"'));assert(!guidedDone("F03"));mmPodcast("F04-position-dispersion");assert(root.innerHTML.includes('data-action="guided-step" data-id="F04:0"'));assert(!guidedDone("F04"))`);
console.log("PASS tables and descriptive statistics podcast mappings");

ev(`mmPodcast("F05-puissances-equations");assert(root.innerHTML.includes("audio/F05-puissances-equations.mp3"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F05:0"'));assert(!guidedDone("F05"))`);
ev(`mmPodcast("F05-variance-ecart-type");assert(root.innerHTML.includes("audio/F05-variance-ecart-type.mp3"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F05:2"'));assert(!guidedDone("F05"))`);
console.log("PASS new podcast lesson mappings");

ev(`mmPodcast("F06-probabilites");assert(root.innerHTML.includes("audio/F06-probabilites.mp3"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F06:0"'));assert(!guidedDone("F06"))`);
ev(`mmPodcast("F06-distributions-echantillons");assert(root.innerHTML.includes("audio/F06-distributions-echantillons.mp3"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F06:2"'));assert(!guidedDone("F06"))`);
console.log("PASS new podcast lesson mappings");

ev(`mmPodcast("F06-intervalles-confiance");assert(root.innerHTML.includes("audio/F06-intervalles-confiance.mp3"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F06:4"'));assert(!guidedDone("F06"))`);
ev(`mmPodcast("F06-tests-hypotheses");assert(root.innerHTML.includes("audio/F06-tests-hypotheses.mp3"));assert(root.innerHTML.includes('data-action="guided-step" data-id="F06:5"'));assert(!guidedDone("F06"))`);
console.log("PASS new podcast lesson mappings");

ev(`mmPodcast("F01-revision");assert(root.innerHTML.includes("audio/F01-revision.mp3"));assert(root.innerHTML.includes("Révision audio"));assert(root.innerHTML.includes("Révisions audio"));assert(!guidedDone("F01"));assert.equal(mmEpisodes("F01").at(-1).id,"F01-revision")`);
ev(`mmPodcast("F02-revision");assert(root.innerHTML.includes("audio/F02-revision.mp3"));assert(root.innerHTML.includes("Révision audio"));assert(root.innerHTML.includes("Révisions audio"));assert(!guidedDone("F02"));assert.equal(mmEpisodes("F02").at(-1).id,"F02-revision")`);
ev(`mmPodcast("F03-revision");assert(root.innerHTML.includes("audio/F03-revision.mp3"));assert(root.innerHTML.includes("Révision audio"));assert(root.innerHTML.includes("Révisions audio"));assert(!guidedDone("F03"));assert.equal(mmEpisodes("F03").at(-1).id,"F03-revision")`);
ev(`mmPodcast("F04-revision");assert(root.innerHTML.includes("audio/F04-revision.mp3"));assert(root.innerHTML.includes("Révision audio"));assert(root.innerHTML.includes("Révisions audio"));assert(!guidedDone("F04"));assert.equal(mmEpisodes("F04").at(-1).id,"F04-revision")`);
ev(`mmPodcast("F05-revision");assert(root.innerHTML.includes("audio/F05-revision.mp3"));assert(root.innerHTML.includes("Révision audio"));assert(root.innerHTML.includes("Révisions audio"));assert(!guidedDone("F05"));assert.equal(mmEpisodes("F05").at(-1).id,"F05-revision")`);
ev(`mmPodcast("F06-revision");assert(root.innerHTML.includes("audio/F06-revision.mp3"));assert(root.innerHTML.includes("Révision audio"));assert(root.innerHTML.includes("Révisions audio"));assert(!guidedDone("F06"));assert.equal(mmEpisodes("F06").at(-1).id,"F06-revision")`);
ev('show("Podcast");assert(root.innerHTML.includes("Révisions audio"));assert(root.innerHTML.includes("6/6"));assert(root.innerHTML.includes("25/25"))');
console.log("PASS revision players, order, count and independent mastery");

const d01=episodes.filter(e=>e.unit==="D01"); const d01main=d01.filter(e=>e.mainPart);assert.deepEqual(Array.from(d01main,e=>e.mainPart),[1,2,3,4]);assert(d01main.every(e=>e.mainParts===4&&e.review==="technical-only"));assert(d01main.reduce((n,e)=>n+e.duration,0)>=1200&&d01main.reduce((n,e)=>n+e.duration,0)<=2400);for(const e of d01){assert(e.chapters.length===e.transcript.split("\n\n").length);ev(`mmPodcast("${e.id}");assert(root.innerHTML.includes("${e.src}"));assert(!S.read.D01);assert(!guidedDone("D01"))`);}
ev('show("Podcast");assert(root.innerHTML.includes("Cours théoriques publiés"));assert(root.innerHTML.includes("Production audio suspendue"));assert(root.innerHTML.includes("3/62"));assert(root.innerHTML.includes("25/25"));assert(root.innerHTML.includes("6/6"));mmPodcast("D01-main");assert(root.innerHTML.includes(\'data-action="mm-play" data-id="D01-main-02"\'));assert(root.innerHTML.includes(\'data-action="guided-open" data-id="D01"\'))');
console.log("PASS D01 complete multipart lesson, intro/revision, next chapter, coverage and independent mastery");

const d02=episodes.filter(e=>e.unit==="D02");const d02main=d02.filter(e=>e.mainPart);assert.equal(d02.length,5);assert.deepEqual(Array.from(d02main,e=>e.mainPart),[1,2,3]);assert(d02main.every(e=>e.mainParts===3&&e.review==="technical-only"));assert(d02main.reduce((n,e)=>n+e.duration,0)>=1200&&d02main.reduce((n,e)=>n+e.duration,0)<=2400);for(const e of d02){assert(e.chapters.length===e.transcript.split("\n\n").length);ev(`mmPodcast("${e.id}");assert(root.innerHTML.includes("${e.src}"));assert(!S.read.D02);assert(!guidedDone("D02"))`);}
ev(`assert.equal(mmEpisodes("D02").length,5);mmPodcast("D02-main");assert(root.innerHTML.includes('data-action="mm-play" data-id="D02-main-02"'));assert(root.innerHTML.includes('data-action="guided-open" data-id="D02"'));mmPodcast("D01-revision");assert(root.innerHTML.includes('data-action="mm-play" data-id="D02-intro"'));show("Podcast");assert(root.innerHTML.includes("3/62"));assert(root.innerHTML.includes("25/25"));assert(root.innerHTML.includes("6/6"))`);
console.log("PASS D02 complete multipart lesson, intro/revision, sequential navigation, coverage and independent mastery");

const d04=episodes.filter(e=>e.unit==="D04");const d04main=d04.filter(e=>e.mainPart);assert.equal(d04.length,5);assert.deepEqual(Array.from(d04main,e=>e.mainPart),[1,2,3]);assert(d04main.every(e=>e.mainParts===3&&e.review==="technical-only"));assert(d04main.reduce((n,e)=>n+e.duration,0)>=1200&&d04main.reduce((n,e)=>n+e.duration,0)<=2400);for(const e of d04){assert(e.chapters.length===e.transcript.split("\n\n").length);ev(`mmPodcast("${e.id}");assert(root.innerHTML.includes("${e.src}"));assert(!S.read.D04);assert(!guidedDone("D04"))`);}
ev(`assert.equal(mmEpisodes("D04").length,5);mmPodcast("D04-main");assert(root.innerHTML.includes('data-action="mm-play" data-id="D04-main-02"'));assert(root.innerHTML.includes('data-action="guided-open" data-id="D04"'));mmPodcast("D02-revision");assert(root.innerHTML.includes('data-action="mm-play" data-id="D04-intro"'));show("Podcast");assert(root.innerHTML.includes("3/62"));assert(root.innerHTML.includes("25/25"));assert(root.innerHTML.includes("6/6"))`);
console.log("PASS D04 complete audio, sequential navigation, coverage and independent mastery");
