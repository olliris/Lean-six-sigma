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
const mem={},els={},get=id=>els[id]??={value:'',textContent:id==='dataset'?dataset:'',focus(){},scrollIntoView(){},events:{},addEventListener(t,fn){(this.events[t]??=[]).push(fn)},style:{},classList:{toggle(){}}};
let backup;
function boot(){
 const ctx=vm.createContext({document:{getElementById:get,addEventListener(){},createElement(){return {click(){}}}},
 window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v},clearInterval(){},setInterval(){},setTimeout(){},confirm(){return true},alert(m){throw Error(m)},Blob,URL:{createObjectURL(b){backup=b;return 'blob:test'}},console,assert});
 vm.runInContext(src,ctx);
 return s=>lean?ctx.evaluate(s):vm.runInContext(s,ctx)
}
(async()=>{
 let ev=boot();
 ev('assert.equal(guidedUnits.length,68);assert.equal(new Set(guidedUnits.map(u=>u.id)).size,68);assert(D.lessons.every(l=>guidedById[l.id]&&GUIDED_INTROS[l.id]));assert(guidedUnits.every(u=>u.title));assert(guidedUnits.findIndex(u=>u.id==="C02")<guidedUnits.findIndex(u=>u.id==="M10"));assert(guidedUnits.findIndex(u=>u.id==="A06")<guidedUnits.findIndex(u=>u.id==="M09"));assert(guidedUnits.findIndex(u=>u.id==="A02")<guidedUnits.findIndex(u=>u.id==="A03"));show("Guided");assert(root.innerHTML.includes("Se lever"));guidedRender("F01",0);assert(root.innerHTML.includes("pourcentage"));guidedAction("guided-step","F01:2");guidedAction("guided-answer","F01:0");assert(!guidedDone("F01"));guidedAction("guided-done","F01");assert(!guidedDone("F01"));guidedAction("guided-answer","F01:1");guidedAction("guided-done","F01");assert(guidedDone("F01"));assert.equal(guidedNext().id,"F02");assert(!S.read.F01);guidedUnits.filter(u=>lessonById[u.id]).forEach(u=>{const pages=guidedPages(u.id);pages.forEach((p,i)=>{guidedRender(u.id,i);assert(root.innerHTML.includes(esc(u.title)));assert(root.innerHTML.includes(esc(p[0])))})});guidedRender("D01",guidedPages("D01").length-1);guidedAction("guided-done","D01");assert(!guidedDone("D01"));guidedAction("guided-quiz","D01");assert.equal(S.level,"G");assert(S.session.ids.every(id=>byId[id].lesson==="D01"));for(let id of S.session.ids)record(id,true);S.session=null;guidedAction("guided-done","D01");assert(guidedDone("D01"));assert(S.read.D01);assert.equal(guidedNext().id,"D02");assert(JSON.parse(localStorage.getItem(key)).guided.F01.done);S.guided={};S.read={};S.answers={};save();show("Home")');
 ev('show("Resources");assert(root.innerHTML.includes("Se lever"));assert(root.innerHTML.includes("Sprinter"));assert(root.innerHTML.includes("edu-3-2"));assert(!root.innerHTML.includes("<iframe"));assert.equal(resourceItems.length,12)');
 ev('root.events.change.find(fn=>String(fn).includes("eduCheck"))({target:{dataset:{eduCheck:"edu-0-0"},checked:true}});assert(S.eduResources["edu-0-0"]);assert($("edu-progress").textContent.startsWith("1/12"));reader("M03");assert(root.innerHTML.includes("data-action=\\"resource\\""));show("Resources")');
 ev('root.events.click.find(fn=>String(fn).includes("edu-video"))({target:{closest(){return {dataset:{action:"edu-video",id:"edu-0-0-video-0:Ba8ZyAmffAM"}}}}});assert($("edu-0-0-video-0").innerHTML.includes("youtube-nocookie.com/embed/Ba8ZyAmffAM"))');
 ev('assert(S.eduResources["edu-0-0"]);show("Home")');
 for(const level of lean?["Y","G"]:["certificate","diploma"]){
  ev('setLevel("'+level+'");catalog();findStudy("a");dashboard();home();assert(root.innerHTML.includes("launch"))');
  const paths=ev('outcomeIndex()');
  assert.equal((paths.match(/data-learn="lesson"/g)||[]).length,lean?(level==='Y'?149:253):(level==='certificate'?27:58));
  for(const m of paths.matchAll(/data-value="([^"]+)"/g))assert(ev('currentList().some(l=>l.id==='+JSON.stringify(m[1])+')'));
  ev('currentList().forEach(l=>{reader(l.id);assert(root.innerHTML.includes("step-3"));assert.equal(resumeId(currentList()),l.id);for(let t of l.master||[])assert(root.innerHTML.includes(safe(t.title)))})');
 }
 assert.equal(d.reading.length,lean?25:40);
 assert(d.reading.every(r=>r.ids.every(id=>ls.some(l=>l.id===id))));
 assert.equal(new Set(ls.filter(l=>l.master).map(l=>lean?l.id:l.topic)).size,lean?62:58);
 ev('for(const [id,m] of Object.entries(models)) if(currentList().some(l=>l.id===id)){reader(id);assert(root.innerHTML.includes("projection"));for(let x=m[2];x<=m[3];x+=m[5])assert(!/NaN|Infinity|undefined/.test(readModel(id,x)))}');
 const books=ls.flatMap(l=>(l.book||[]).map((b,j)=>({id:l.id,j,b})));
 assert.equal(books.length,118);
 for(const {id,j,b} of books){
  ev('home()');
  assert(ev('root.innerHTML.includes(safe('+JSON.stringify(b.title)+'))'));
  ev('root.events.click[0]({target:{closest(){return {dataset:{learn:"book",value:"'+id+':'+j+'"}}}}})');
  assert(ev('root.innerHTML.includes("reading-'+id+'-'+j+'")'));
  assert(ev('root.innerHTML.includes(safe('+JSON.stringify(b.answer)+'))'));
 }
 assert.equal(qs.length,514);
 for(const q of qs.filter(x=>["C6-10-A", "C6-10-B", "C6-11-A", "C6-11-B", "C6-12-A", "C6-12-B", "C6-12-C", "C6-13-A", "C6-13-B", "C6-15-A10", "C6-15-C07", "C6-15-I01", "C6-15-I07", "C6-18-A", "C6-18-B", "C6-18-C", "C6-18-D", "C6-19-A", "C6-19-B", "C6-19-C", "C6-19-D", "C6-2-A", "C6-2-B", "C6-2-C", "C6-2-D", "C6-2-E", "C6-2-F", "C6-20-R", "C6-20-X", "C6-21-B", "C6-21-C", "C6-21-L", "C6-21-N", "C6-21-P", "C6-21-U", "C6-22-A", "C6-22-B", "C6-23-A", "C6-23-B", "C6-23-C", "C6-23-D", "C6-23-E", "C6-24-A", "C6-24-B", "C6-24-C", "C6-24-D", "C6-24-E", "C6-25-A", "C6-25-B", "C6-25-C", "C6-25-D", "C6-25-E", "C6-3-A", "C6-3-B", "C6-3-C", "C6-3-D", "C6-5-A", "C6-5-B", "C6-6-V", "C6-7-P", "C6-7-Y", "C6-8-O", "C6-8-S", "Case-A01", "Case-A02", "Case-A03", "Case-A04", "Case-A05", "Case-A06", "Case-A07", "Case-A08", "Case-A09", "Case-A10", "Case-A11", "Case-C01", "Case-C02", "Case-C03", "Case-C04", "Case-C05", "Case-C06", "Case-C07", "Case-C08", "Case-C09", "Case-C10", "Case-D01", "Case-D02", "Case-D03", "Case-D04", "Case-D05", "Case-D06", "Case-D07", "Case-D08", "Case-D09", "Case-D10", "Case-D11", "Case-D12", "Case-I01", "Case-I02", "Case-I03", "Case-I04", "Case-I05", "Case-I06", "Case-I07", "Case-I08", "Case-M01", "Case-M02", "Case-M03", "Case-M04", "Case-M05", "Case-M06", "Case-M07", "Case-M08", "Case-M09", "Case-M10", "Case-M11", "Case-M12", "Case-M13", "Field-A01-1", "Field-A02-1", "Field-A03-1", "Field-A03-2", "Field-A04-1", "Field-A05-1", "Field-A06-1", "Field-A07-1", "Field-A07-2", "Field-A07-3", "Field-A08-1", "Field-A08-2", "Field-A09-1", "Field-A10-1", "Field-A11-1", "Field-A12-1", "Field-A12-2", "Field-A13-1", "Field-A13-2", "Field-C01-1", "Field-C02-1", "Field-C02-2", "Field-C03-1", "Field-C04-1", "Field-C05-1", "Field-C05-2", "Field-C06-1", "Field-C06-2", "Field-C07-1", "Field-C08-1", "Field-C09-1", "Field-C10-1", "Field-D01-1", "Field-D01-2", "Field-D02-1", "Field-D02-2", "Field-D03-1", "Field-D04-1", "Field-D04-2", "Field-D05-1", "Field-D05-2", "Field-D06-1", "Field-D07-1", "Field-D08-1", "Field-D08-2", "Field-D09-1", "Field-D10-1", "Field-D11-1", "Field-D12-1", "Field-D13-1", "Field-D14-1", "Field-D14-2", "Field-D14-3", "Field-D15-1", "Field-D15-2", "Field-D15-3", "Field-I01-1", "Field-I02-1", "Field-I03-1", "Field-I04-1", "Field-I04-2", "Field-I05-1", "Field-I05-2", "Field-I06-1", "Field-I06-2", "Field-I07-1", "Field-I08-1", "Field-I09-1", "Field-I09-2", "Field-M01-1", "Field-M01-2", "Field-M02-1", "Field-M03-1", "Field-M03-2", "Field-M04-1", "Field-M05-1", "Field-M06-1", "Field-M07-1", "Field-M08-1", "Field-M09-1", "Field-M10-1", "Field-M11-1", "Field-M12-1", "Field-M13-1", "Field-M14-1", "Field-M14-2", "Field-M14-3", "Field-M15-1", "Field-M15-2", "LSS-001", "LSS-002", "LSS-003", "LSS-004", "LSS-005", "LSS-006", "LSS-007", "LSS-008", "LSS-009", "LSS-010", "LSS-011", "LSS-012", "LSS-013", "LSS-014", "LSS-015", "LSS-016", "LSS-017", "LSS-018", "LSS-019", "LSS-020", "LSS-021", "LSS-022", "LSS-023", "LSS-024", "LSS-025", "LSS-026", "LSS-027", "LSS-028", "LSS-029", "LSS-030", "LSS-031", "LSS-032", "LSS-033", "LSS-034", "LSS-035", "LSS-036", "LSS-037", "LSS-038", "LSS-039", "LSS-040", "LSS-041", "LSS-042", "LSS-043", "LSS-044", "LSS-045", "LSS-046", "LSS-047", "LSS-048", "LSS-049", "LSS-050", "LSS-051", "LSS-052", "LSS-053", "LSS-054", "LSS-055", "LSS-056", "LSS-057", "LSS-058", "LSS-059", "LSS-060", "LSS-061", "LSS-062", "LSS-063", "LSS-064", "LSS-065", "LSS-066", "LSS-067", "LSS-068", "LSS-069", "LSS-070", "LSS-071", "LSS-072", "LSS-073", "LSS-074", "LSS-075", "LSS-076", "LSS-077", "LSS-078", "LSS-079", "LSS-080", "LSS-081", "LSS-082", "LSS-083", "LSS-084", "LSS-085", "LSS-086", "LSS-087", "LSS-088", "LSS-089", "LSS-090", "LSS-091", "LSS-092", "LSS-093", "LSS-094", "LSS-095", "LSS-096", "LSS-097", "LSS-098", "LSS-099", "LSS-100", "LSS-101", "LSS-102", "LSS-103", "LSS-104", "LSS-105", "LSS-106", "LSS-107", "LSS-108", "LSS-109", "LSS-110", "LSS-111", "LSS-112", "LSS-113", "LSS-114", "LSS-115", "LSS-116", "LSS-117", "LSS-118", "LSS-119", "LSS-120", "LSS-121", "LSS-122", "LSS-123", "LSS-124", "LSS-125", "LSS-126", "LSS-127", "LSS-128", "LSS-129", "LSS-130", "LSS-131", "LSS-132", "LSS-133", "LSS-134", "LSS-135", "LSS-136", "LSS-137", "LSS-138", "LSS-139", "LSS-140", "LSS-141", "LSS-142", "LSS-143", "LSS-144", "LSS-145", "LSS-146", "LSS-147", "LSS-148", "LSS-149", "LSS-150", "LSS-151", "LSS-152", "LSS-153", "LSS-154", "LSS-155", "LSS-156", "LSS-157", "LSS-158", "LSS-159", "LSS-160", "LSS-161", "LSS-162", "LSS-163", "LSS-164", "LSS-165", "LSS-166", "LSS-167", "LSS-168", "LSS-169", "LSS-170", "LSS-171", "LSS-172", "LSS-173", "LSS-174", "LSS-175", "LSS-176", "LSS-177", "LSS-178", "LSS-179", "LSS-180", "LSS-181", "LSS-182", "LSS-183", "LSS-184", "LSS-185", "LSS-186", "LSS-187", "LSS-188", "LSS-189", "LSS-190", "LSS-191", "LSS-192", "LSS-193", "LSS-194", "LSS-195", "LSS-196", "LSS-197", "LSS-198", "LSS-199", "LSS-200", "LSS-201", "LSS-202", "LSS-203", "LSS-204", "LSS-205", "LSS-206", "LSS-207", "LSS-208", "LSS-209", "LSS-210", "LSS-211", "LSS-212", "LSS-213", "LSS-214", "LSS-215", "LSS-216", "LSS-217", "LSS-218", "LSS-219", "LSS-220", "LSS-221", "LSS-222", "LSS-223", "LSS-224", "LSS-225", "LSS-226", "LSS-227", "LSS-228", "LSS-229", "LSS-230", "LSS-231", "LSS-232", "LSS-233", "LSS-234", "LSS-235", "LSS-236", "LSS-237", "LSS-238", "LSS-239", "LSS-240", "LSS-241", "LSS-242", "LSS-243", "LSS-244", "LSS-245", "LSS-246", "LSS-247", "LSS-248", "LSS-249", "LSS-250", "LSS-251", "LSS-252", "LSS-253", "LSS-254", "LSS-255", "LSS-256", "LSS-257", "LSS-258", "LSS-259", "LSS-260", "LSS-261", "LSS-262", "LSS-263", "LSS-264", "LSS-265", "LSS-266", "LSS-267", "LSS-268", "LSS-269", "LSS-270", "LSS-271", "LSS-272", "LSS-273", "LSS-274", "LSS-275", "LSS-276", "LSS-277", "LSS-278", "LSS-279", "LSS-280", "LSS-281", "LSS-282", "LSS-283", "LSS-284", "LSS-285", "LSS-286", "LSS-287", "LSS-288", "Trace-C1-A", "Trace-C1-B", "Trace-C1-C", "Trace-C1-D", "Trace-C1-E", "Trace-C1-F", "Trace-C1-G", "Trace-C1-H", "Trace-C1-I", "Trace-C1-J", "Transfer-A06-2", "Transfer-A07-3", "Transfer-A07-4", "Transfer-A07-5", "Transfer-A08-6", "Transfer-C06-10", "Transfer-C06-9", "Transfer-I04-7", "Transfer-I05-8", "Transfer-M09-1"].includes(x.id))){
  assert.equal(q.reasons.length,q.options.length);
  const c=ev('contrast('+JSON.stringify(q)+')');
  q.reasons.forEach((v,j)=>{if(j!==q.answer)assert(c.includes(ev('safe('+JSON.stringify(v)+')')))});
 }
 const focus=lean?'M10':'M2-L04';
 ev('reader("'+focus+'")');
 ev('root.events.input[0]({target:{id:"study-note",value:"<test>"}})');
 ev('root.events.input[0]({target:{id:"whatif",dataset:{model:"'+focus+'"},value:"16"}})');
 assert(ev('$("projection").innerHTML.includes("'+(lean?'1.33':'Shortfall')+'")'));
 ev('root.events.click[0]({target:{closest(){return {dataset:{learn:"star",value:"'+focus+'"}}}}})');
 ev=boot();
 ev('assert.equal(resumeId(currentList()),"'+focus+'");assert(S.bookmarks["'+focus+'"]);reader("'+focus+'");assert(root.innerHTML.includes("&lt;test&gt;"))');
 ev('S.notes={sample:"test"};S.bookmarks={sample:true};S.large=true;save()');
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
 assert.equal(ev('Object.keys(S.answers).length'),1);assert.equal(ev('S.session'),null);assert(ev('S.large&&S.notes.sample==="test"&&S.bookmarks.sample'));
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
 ev(`for(const q of D.questions){
   for(let j=0;j<q.options.length;j++){
    S.answers={};
    ${lean?'makeSession([q],null,[])':'S.session=makeSession([q])'};
    assert.equal(new Set(S.session.order[q.id]).size,q.options.length);
    answer(j);
    assert.equal(S.answers[q.id].n,1);
    assert.equal(S.answers[q.id].c,Number(j===q.answer),q.id);
    assert(root.innerHTML.includes(safe(q.explanation)),q.id);
    answer((j+1)%q.options.length);
    assert.equal(S.answers[q.id].n,1);
   }
 }`);
 console.log('Verified every option and score',qs.reduce((s,q)=>s+q.options.length,0));
 console.log('PASS',ls.length,qs.length);
})().catch(err=>{console.error(err);process.exitCode=1});
