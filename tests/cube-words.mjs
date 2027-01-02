// The words that can be tapped in the lessons, and the list of them all. Run with: node tests/cube-words.mjs
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',svg:'image/svg+xml'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{let d=await readFile(new URL(n,root));if(n==='quest.js')d=String(d).replace('function renderCube(','window.peek=code=>eval(code);\nfunction renderCube(');s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(d)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
async function open({width=390,reduce=true}={}){
 const c=await browser.newContext({viewport:{width,height:780},serviceWorkers:'block',reducedMotion:reduce?'reduce':'no-preference'}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.waitForSelector('[data-do=learnWords]');
 return {p,done:async()=>{assert.deepEqual(errors,[]);await c.close()}}
}
const tests={
 'the list has every word that fits the cube, and each one opens with a picture and closes':async()=>{
  const {p,done}=await open({width:320});await p.click('[data-do=learnWords]');const names=await p.locator('.wordList button').allInnerTexts();assert.equal(names.length,16);
  for(const n of names){
   await p.click('.wordList button:text-is("'+n+'")');assert.equal(await p.innerText('#wordTitle'),n);
   const v=await p.evaluate(()=>{const d=document.querySelector('#wordBox');return {wide:d.scrollWidth-d.clientWidth,drawn:[...d.querySelectorAll('canvas')].every(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x)),say:d.querySelector('#wordBody>p:last-of-type').innerText.length}});
   assert(v.wide<=0&&v.drawn&&v.say>20,n+JSON.stringify(v));await p.click('#wordBody>button')
  }
  await p.click('#wordBox [data-close]');assert(!await p.evaluate(()=>document.querySelector('#wordBox').open));await done()
 },
 'home and twisted are drawn on real corners, with yellow on top':async()=>{
  const {p,done}=await open(),v=await p.evaluate(()=>peek(`(()=>{const at=points.flatMap((p,n)=>oneCorner(p)?[n]:[]),own=n=>wordBase[points.findIndex(q=>q.every((v,k)=>v===(Math.abs(points[n][k])===2?points[n][k]:0)))],read=how=>at.map(n=>cornerCube(how)[n]).join('');return {top:wordBase[points.findIndex(q=>q.join()==='0,2,0')],mine:at.map(own).join(''),home:read(),twisted:read('twisted'),away:read('away'),real:learnAll.own.pieces?1:0,
   // Which way round the three colours go, so a picture is never of a corner that couldn't be.
   turns:[0,1,2].map(k=>at.map((n,i)=>own(at[(i+k)%3])).join(''))}})()`));
  assert.equal(v.top,'Y');assert.equal(v.home,v.mine);assert.notEqual(v.twisted,v.home);assert(v.turns.includes(v.twisted));assert.notEqual([...v.away].sort().join(''),[...v.home].sort().join(''));assert(v.away.includes('Y'));await done()
 },
 'a word in a lesson is marked without changing what it says, and opens by tap or key':async()=>{
  const {p,done}=await open();
  for(let n=0;n<12;n++){
   await p.click('[data-do=learnOpen'+n+']');await p.waitForSelector('#solo[data-phase=learnSkill]');
   const v=await p.evaluate(()=>{const say=()=>[...document.querySelectorAll('.learnHow')].map(e=>e.innerText).join(),marked=say(),n=document.querySelectorAll('.word').length;for(const w of document.querySelectorAll('.word'))w.replaceWith(...w.childNodes);return {n,same:say()===marked}});assert(v.same,'lesson '+n);assert(v.n>0,'lesson '+n);
   await p.click('#dailyLaunch');await p.waitForSelector('#solo[data-phase=learn]')
  }
  await p.click('[data-do=learnOpen10]');await p.click('.word[data-word=niklas]');assert.equal(await p.innerText('#wordTitle'),'Niklas');assert.equal((await p.innerText('.wordTurns')).replace(/\s/g,''),'URU′L′UR′U′L');await p.keyboard.press('Escape');
  for(const key of ['Enter',' ']){await p.focus('.word[data-word=twisted]');await p.keyboard.press(key);assert.equal(await p.innerText('#wordTitle'),'Twisted');await p.keyboard.press('Escape')}
  assert.equal(await p.getAttribute('#solo','data-phase'),'learnSkill');await done()
 },
 'doing one from memory, nothing on the page or behind it shows how it goes':async()=>{
  const {p,done}=await open();await p.click('[data-do=learnOpen2]');await p.click('[data-do=learnGo]');await p.waitForSelector('#solo[data-phase=play]');
  const words=how=>p.evaluate(how=>peek('(()=>{const was=lesson.how;lesson.how='+JSON.stringify(how)+';const d=document.createElement("div");d.className="learnSay";d.innerHTML="<p>The corner is home. Do a Righty, that sequence, then Niklas, a Sune and a Lefty.</p>";box.append(d);markWords();const list=[...d.querySelectorAll(".word")].map(w=>w.dataset.word);if(list.includes("home")){openWord("home")}const all=!!document.querySelector("#wordBody>button");document.querySelector("#wordBox").close();d.remove();lesson.how=was;return {list,all}})()'),how);
  assert.deepEqual(await words('own'),{list:['corner','home'],all:false});// On their own cube, the same goes for one they've said they'll try themselves, until they ask for the turns.
  await p.evaluate(()=>peek('lesson.mine=true;lesson.solo=lesson.turns.length'));assert.deepEqual(await words('coach'),{list:['corner','home'],all:false});await p.evaluate(()=>peek('lesson.solo=null'));assert((await words('coach')).all);await p.evaluate(()=>peek('delete lesson.mine'));
  const led=await words('coach');assert(led.list.includes('righty')&&led.list.length===3&&led.all,JSON.stringify(led));await done()
 },
 'every picture shows some colour, on either cube, and a 2×2 leaves out what it hasn’t got':async()=>{
  const {p,done}=await open(),v=await p.evaluate(()=>peek(`(()=>{const was=mineSize,out={};for(const size of ['3x3','2x2']){mineSize=size;openWord();const keys=[...document.querySelectorAll('.wordList button')].map(b=>b.dataset.word);
    out[size]=keys.map(k=>({k,say:wordBook[k].say,lit:(wordBook[k].turns?[['',wordCube()]]:wordBook[k].pics()).map(([,s])=>learnShow(s).filter(c=>c&&c!=='.').length)}))}
   openWord('layer');const layers=document.querySelectorAll('#wordBody figure').length;openWord('home');const c=document.querySelector('#wordBody canvas'),d=document.createElement('canvas');d.width=d.height=420;c.closest('[data-home]').append(d);renderCube(d,cornerCube().map((c,n)=>points[n].includes(0)?'':c),null,0,{yaw:.62,pitch:.5,opening:true});out.same=c.toDataURL()===d.toDataURL();openWord('letters');document.querySelector('#wordBody').append(d);renderCube(d,wordCube(),null,0,{yaw:.62,pitch:.5,opening:false});out.letters=document.querySelector('#wordBody canvas').toDataURL()===d.toDataURL();out.layers=layers;mineSize=was;return out})()`));
  for(const size of ['3x3','2x2'])for(const {k,lit} of v[size])assert(lit.length&&lit.every(n=>n>0),size+' '+k+' '+lit);
  assert.equal(v['3x3'].length,16);assert.deepEqual(v['2x2'].map(w=>w.k).sort(),['corner','home','layer','lefty','letters','niklas','righty','sequence','twisted']);
  for(const {k,say} of v['2x2'])assert(!/\b(edge|centre|petal|daisy|cross)/i.test(say),k+': '+say);assert.equal(v.layers,2);assert(v.same);assert(v.letters,'no letters on the cube');await done()
 },
 // Home's own picture once took its longer name from the other languages' list.
 'in English each name, caption and explanation is just as it’s written':async()=>{
  const {p,done}=await open({width:320}),v=await p.evaluate(()=>peek(`(()=>{const was=mineSize,out=[];for(const size of ['3x3','2x2']){mineSize=size;openWord();for(const k of [...document.querySelectorAll('.wordList button')].map(b=>b.dataset.word)){
    openWord(k);const w=wordBook[k],plain=document.createElement('p');plain.innerHTML=w.say;
    out.push([[wordBook[k].name,w.turns?'':w.pics().map(([name])=>name).filter(Boolean).join(),plain.textContent],[document.querySelector('#wordTitle').textContent,[...document.querySelectorAll('#wordBody figcaption')].map(c=>c.textContent).join(),document.querySelector('#wordBody>p:not(.wordTurns)').textContent],document.documentElement.scrollWidth<=innerWidth])}}
   mineSize=was;return out})()`));
  assert.equal(v.length,25);for(const [want,got,fits] of v){assert.deepEqual(got,want);assert(fits,want[0])}await done()
 },
 'Righty plays round and round, and stops when it’s closed':async()=>{
  const {p,done}=await open({reduce:false});await p.click('[data-do=learnWords]');await p.click('[data-word=righty]');await p.waitForFunction(()=>document.querySelector('.wordTurns .now')?.innerText==='U′');await p.waitForFunction(()=>document.querySelector('.wordTurns .now')?.innerText==='R');
  await p.click('#wordBox [data-close]');await p.waitForTimeout(100);const shot=()=>p.evaluate(()=>document.querySelector('#wordBody canvas').toDataURL()),a=await shot();await p.waitForTimeout(400);assert.equal(await shot(),a);await done()
 }
};
let bad=0;const list=Object.entries(tests).filter(([n])=>n.includes(process.env.ONLY||''));
await Promise.all([0,1,2].map(async()=>{for(let t;t=list.shift();)try{await t[1]();console.log('ok   '+t[0])}catch(e){bad++;console.log('FAIL '+t[0]+'\n'+(e.stack||e))}}));
await browser.close();server.close();process.exit(bad?1:0);
