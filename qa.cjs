// Node functional regression test. The browser DOM and storage are simulated.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(__dirname);
const lean=fs.existsSync('course.json'),read=k=>fs.readFileSync(k,'utf8');
const d=JSON.parse(read(lean?'course.json':'iam_study.json')),html=read('index.html');
const dataset=html.match(/<script [^>]+application\/json[^>]*>(.*?)<\/script>/s)[1];
assert.deepEqual(JSON.parse(dataset),d);
let src=lean?read('app.js').replace('save();show("Home");','globalThis.evaluate=(expr)=>eval(expr);save();show("Home");'):html.split('</script><script>')[1].split('</script>')[0];
if(!lean)assert.equal(read('index.template.html').replace('__DATA__',dataset),html);
const qs=d.questions,ls=lean?d.lessons:d.modules.flatMap(m=>m.lessons);
assert.equal(new Set(qs.map(q=>q.id)).size,qs.length);
assert.equal(new Set(ls.map(l=>l.id)).size,ls.length);
for(const q of qs){
 assert(ls.some(l=>l.id===q.lesson));
 assert.equal(new Set(q.options).size,q.options.length);
 assert(q.options[q.answer]&&q.explanation);
 if(q.reasons)assert.equal(q.reasons.length,q.options.length)
}
const mem={},els={},get=id=>els[id]??={value:'',textContent:id==='dataset'?dataset:'',addEventListener(){},style:{},classList:{toggle(){}}};
let backup;
function boot(){
 const ctx=vm.createContext({document:{getElementById:get,addEventListener(){},createElement(){return {click(){}}}},
 window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v},clearInterval(){},setInterval(){},setTimeout(){},confirm(){return true},alert(m){throw Error(m)},Blob,URL:{createObjectURL(b){backup=b;return 'blob:test'}},console,assert});
 vm.runInContext(src,ctx);
 return s=>lean?ctx.evaluate(s):vm.runInContext(s,ctx)
}
(async()=>{
 let ev=boot();
 const drills=ls.flatMap(l=>l.drills||[]);
 assert.equal(drills.length,10);
 for(const l of ls.filter(l=>l.drills)){
   ev(lean?`openLesson("${l.id}")`:'openModule("M6")');
   for(const c of l.drills)assert(ev('root.innerHTML').includes(c.title));
 }
 assert.equal(qs.filter(q=>q.id.startsWith("Transfer-")).length,10);
 for(const p of (lean?['Home','Courses','Practice','Exams','Labs','Cards','Formulas','History','Sources']:['Home','Syllabus','Practice','Mock exam','Flashcards','History','Sources']))ev('show("'+p+'")');
 ev(lean?'D.lessons.forEach(l=>{openLesson(l.id);assert(root.innerHTML.includes("Cas de synthèse"))})':'modules().forEach(m=>{openModule(m.id);assert(root.innerHTML.includes("Decision exercise"))})');
 if(lean)ev('Object.values(calcDefs).forEach(c=>assert(c.run(Object.fromEntries(c.fields.map(([k,t,v])=>[k,v])))))');
 ev(lean?'startPractice("","all","","all","D01")':'lessonQuiz("M1-L01")');
 ev('flag();answer(0);answer(1);assert.equal(S.answers[S.session.ids[0]].n,1);assert(S.marks[S.session.ids[0]]);finish(false);exportProgress()');
 let json=await backup.text();ev('S.answers={};save()');
 await ev('importProgress({text:async()=>'+JSON.stringify(json)+'})');
 assert.equal(ev('Object.keys(S.answers).length'),1);assert.equal(ev('S.session'),null);
 for(const [k,e] of Object.entries(d.exams)){
 const start=lean?'startExam("'+k+'")':'setLevel("'+k+'");startExam()';
 ev(start);
 const session=ev('S.session');assert.equal(session.end-session.start,e.minutes*60000);
 const first=new Set(session.ids);
 assert.equal(first.size,session.ids.length);
 for(const id of first)assert.equal(session.order[id].length,qs.find(q=>q.id===id).options.length);
 if(k.startsWith('cssc'))assert(qs.some(q=>first.has(q.id)&&q.options.length===2));
 ev('flag();move(1);move(-1);save()');ev=boot();
 assert.equal(ev('S.session.end'),session.end);
 ev('for(const id of S.session.ids)S.session.answers[id]='+ (lean?'byId':'qm')+'[id].answer;finish(false)');
 const r=ev('S.history[0]');assert.equal(r.total,r.correct);assert.equal(r.ids.length,r.total+(e.extra||0));
 for(const [p,n] of Object.entries(e.weights))assert.equal(r.counts[p].total,n);
 if(!lean)assert(r.pass);
 ev(start);const overlap=ev('S.session.ids').filter(x=>first.has(x)).length;
 ev('S.session.end=Date.now()-1;answer(0);assert(S.history[0].timed);assert.equal(S.history[0].correct,0)');
 console.log(k,r.total,'scored;',r.ids.length,'drawn;',overlap,'repeated on next draw');
 }
 if(!lean)ev('setLevel("diploma");startExam();let n=0;for(let id of S.session.ids)if(qm[id].module!=="M12"||n++<2)S.session.answers[id]=qm[id].answer;finish(false);assert(!S.history[0].pass);assert.equal(S.history[0].correct,67)');
 else ev('$("extra-yellow").checked=true;startExam("yellow");assert.equal(S.session.end-S.session.start,150*60000);abandon();$("extra-green").checked=true;startExam("green");assert.equal(S.session.end-S.session.start,225*60000);abandon()');
 ev('exportProgress()');json=await backup.text();ev('S.history=[]');await ev('importProgress({text:async()=>'+JSON.stringify(json)+'})');
 ev=boot();assert.equal(ev('S.history.length'),lean?12:5);
 console.log('PASS',ls.length,qs.length);
})().catch(err=>{console.error(err);process.exitCode=1});
