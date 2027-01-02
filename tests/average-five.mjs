// Average of Five in Full Solve, and finishing one that's already a DNF, on all three puzzles.
// Run: node tests/average-five.mjs. ONLY=<part of a name> runs some of it. PICTURES=<folder> keeps what each page looks like.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import '../cube-check.js';import '../games/solve-a-cube-bank.js';import '../games/solve-a-pyraminx-bank.js';import '../games/solve-a-cube.js';
const {SolveACube:G}=globalThis,{chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const server=createServer(async(q,r)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(n,root));r.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),all=['3x3','2x2','pyraminx'],inverse=ms=>ms.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'");
const open=async(z,{width=390,height=844,lang}={})=>{
 const key='cubeQuest.game.solveACube'+(z==='3x3'?'':'.'+z)+'.v1',c=await browser.newContext({viewport:{width,height},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(l)localStorage.setItem('studio2.settings',JSON.stringify(l==='cy'?{cy:true}:{lang:l}))},lang);
 const g={p,act:k=>p.click('[data-act='+k+']'),saved:()=>p.evaluate(k=>JSON.parse(localStorage[k]||'{}'),key),put:f=>p.evaluate(([k,f])=>{const v=JSON.parse(localStorage[k]);Function('v',f)(v);localStorage[k]=JSON.stringify(v)},[key,f]),
  go:async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(z=>cubeHost.go('solveACube',{puzzle:z}),z);await p.waitForSelector('[data-act=five]')},
  // Fifteen seconds to look, or a longer solve, without waiting for it.
  skip:ms=>p.evaluate(ms=>{const was=performance.now.bind(performance);performance.now=()=>was()+ms;document.dispatchEvent(new Event('visibilitychange'))},ms),
  turns:async ms=>{for(const m of ms){if(z==='pyraminx')await p.evaluate(m=>document.querySelector('.pyrKeys [data-turn="'+m+'"]').click(),m);else for(let i=0;i<(m[1]==='2'?2:1);i++)await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(15)}},
  rows:()=>p.$$eval('.fiveRows li strong',l=>l.map(e=>e.textContent)),log:set=>p.evaluate(s=>SolveLog.five(s),set),mine:()=>p.evaluate(async z=>(z==='3x3'?CubeLibrary:z==='2x2'?(await import('./two/shelf.mjs')).shelf(localStorage):PyraminxSaved.shelf(localStorage)).list(),z),
  shot:async n=>{if(process.env.PICTURES){await p.waitForTimeout(200);await p.screenshot({path:process.env.PICTURES+'/'+n+'-'+z+(lang?'-'+lang:'')+'.png',fullPage:true})}},done:async()=>{assert.deepEqual(errors,[]);await c.close()}};
 // One of the five, from the cup to the end. `more` is how much longer it takes.
 g.screen=async(n,more=0)=>{const path=(await g.saved()).five.goes[n-1].path;await p.click('.rtCup');await g.skip(15000);await p.waitForSelector('.rtSmall');if(more)await g.skip(more);await g.turns(inverse(path));await p.waitForSelector('.fiveRows')};
 g.real=async(more=0,wait='.fiveRows')=>{await p.click('[data-act=mixed]',{timeout:30000});await p.click('.rtCup');await g.skip(15300);await p.waitForSelector('.rt[data-state=run]');if(more)await g.skip(more);await p.waitForTimeout(650);await p.mouse.click(40,40);await p.click('[data-act=solved]:enabled');await p.waitForSelector(wait)};
 await g.go();return g};
const each=f=>Promise.all(all.map(async z=>{try{await f(z)}catch(e){e.message=z+': '+e.message;throw e}}));
const tests={
 'the best and worst are left out, and one DNF is the worst':()=>{const go=(ms,penalty)=>({at:1,...ms?{ms}:{},...penalty?{penalty}:{}}),avg=(...l)=>G.averageOf(l);
  assert.deepEqual(avg(go(10000),go(20000),go(30000),go(40000),go(50000)),{ms:30000,out:[0,4]});assert.deepEqual(avg(go(10000),go(0,'dnf'),go(30000),go(40000),go(50000)),{ms:40000,out:[0,1]});
  assert.equal(avg(go(10000),go(9000,'dnf'),go(0),go(40000),go(50000)).ms,Infinity);assert.equal(avg(go(10000,'plus2'),go(11000),go(12500),go(13000),go(9000)).ms,11830);assert.equal(avg(go(1),go(2),go(3),go(4),{}),null);
  assert.equal(avg(go(10009),go(10009),go(10009),go(10009),go(10009)).ms,10000,'a time counts to the hundredth that’s shown')},
 'five on screen, stopping in the middle, with one given up and then finished':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('screen');await g.shot('start');await g.act('begin');
  let s=await g.saved();assert.equal(s.five.goes.length,5);assert.equal(new Set(s.five.goes.map(v=>v.path.join())).size,5);assert(!s.five.goes.some(v=>v.at),'none has been seen');const {set}=s.five;
  await g.screen(1);await g.shot('first');assert.equal((await g.rows()).filter(t=>t!=='–').length,1);await g.act('go');await g.screen(2,20000);await g.act('stop');await p.waitForSelector('[data-act=go]');assert.match(await p.innerText('[data-act=go]'),/Solve 3 of 5/);
  // Closed and opened again.
  await g.go();await p.waitForSelector('.fiveRows');await g.shot('middle');assert.equal((await g.rows()).filter(t=>t!=='–').length,2);await g.act('go');
  // The third's given up after a turn, and finished anyway.
  const way=inverse((await g.saved()).five.goes[2].path);await p.click('.rtCup');await g.skip(15000);await p.waitForSelector('.rtSmall');await g.turns(way.slice(0,1));await p.click('[data-do=gameBack]');assert.match(await p.innerText('.gamePage, #solo'),/It’ll be a DNF/);await g.act('end');await p.waitForSelector('[data-act=finish]');assert.equal((await g.saved()).five.goes[2].penalty,'dnf','written down at once');await g.shot('anyway');
  await g.act('finish');await g.turns(way.slice(1));await p.waitForSelector('.fiveRows');assert.match((await g.rows())[2],/^DNF \(\d+\.\d\d\)$/);await g.shot('dnf');
  await g.act('go');await g.screen(4,5000);await g.act('go');await g.screen(5,40000);await g.shot('end');const rows=await g.rows();assert(!rows.includes('–'));assert.equal(await p.locator('.fiveRows .leftOut').count(),2);assert.match(await p.innerText('.fiveAverage'),/^\d+\.\d\d$/);
  s=await g.saved();const log=await g.log(set);assert.deepEqual(log.map(r=>[r.place,r.mode,r.surface,r.penalty,r.outcome,r.ms>0,!!r.turns]),[1,2,3,4,5].map(n=>[n,'competition','screen',n===3?'dnf':undefined,'solved',true,true]));
  const said=await p.evaluate(l=>SolveLog.average(l),log);assert.equal(said.status,'complete');// The history keeps thousandths. Here each time is cut to a hundredth and then the average's rounded to one, so they can be 15 apart at most.
  assert(Math.abs(said.averageMs-G.averageOf(s.five.goes).ms)<=15,JSON.stringify([said,s.five.goes.map(g=>[g.ms,g.penalty])]));assert.deepEqual(s.comp.screen,{},'not one of the levels’ results');assert.equal(Object.keys(s.comp.own).length,5,'each go is used');assert.equal((await g.mine()).length,5);
  await g.act('begin');await p.waitForSelector('[data-act=begin]');assert.match(await p.innerText('[data-act=begin]'),/another five/);await g.done()}),
 'five on a real one, with a +2 and a DNF that can be put right':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('real');await g.act('begin');const {set}=(await g.saved()).five;
  await g.real(10000);await g.act('plus2');let s=await g.saved();assert.equal(s.five.goes[0].penalty,'plus2');assert.match((await g.rows())[0],/ \(\+2\)$/);await g.shot('real');const c=Object.values(s.comp.own)[0].real;assert(Math.abs(c.ms-s.five.goes[0].ms-2000)<10);
  await g.act('go');await g.real(20000);await g.act('dnf');assert.match((await g.rows())[1],/^DNF \(/);s=await g.saved();assert.equal(Object.values(s.comp.own).filter(v=>v.real.ms).length,1);await g.act('fine');assert.match((await g.rows())[1],/^\d+\.\d\d$/);await g.act('dnf');
  for(const ms of [12000,13000,14000]){await g.act('go');await g.real(ms)}s=await g.saved();const avg=G.averageOf(s.five.goes);assert.equal(avg.out[1],1);await p.waitForTimeout(700);
  const log=await g.log(set);assert.deepEqual(log.map(r=>[r.place,r.penalty,r.surface]),[[1,'plus2','real'],[2,'dnf','real'],[3,undefined,'real'],[4,undefined,'real'],[5,undefined,'real']]);assert(Math.abs((await p.evaluate(l=>SolveLog.average(l),log)).averageMs-avg.ms)<=15,'they can be 15 apart at most, as above');await g.done()}),
 'closing the game in the middle of one is a DNF, and it can’t be had again':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('screen');await g.act('begin');await p.waitForSelector('.rtCup');await p.click('[data-do=gameBack]');assert(!(await g.saved()).five.goes[0].at,'the cup hadn’t been lifted');
  await g.act('begin').catch(()=>{});await p.click('.rtCup');await p.waitForTimeout(300);await g.go();await p.waitForSelector('.fiveRows');assert.equal((await g.rows())[0],'DNF');const f=(await g.saved()).five;assert.equal(f.goes[0].penalty,'dnf');await p.waitForTimeout(500);const log=await g.log(f.set);assert.deepEqual(log.map(r=>[r.place,r.penalty,r.outcome]),[[1,'dnf','ended']]);assert.match(await p.innerText('[data-act=go]'),/Solve 2 of 5/);
  await g.act('go');await p.click('.rtCup');await p.click('[data-do=gameBack]');await g.act('end');await p.waitForSelector('.fiveRows');assert.deepEqual((await g.rows()).slice(0,2),['DNF','DNF']);
  // Ending the five keeps what was done, and the next is a new one.
  await g.act('stop');await g.act('ask');await g.act('stay');await g.act('ask');await g.act('drop');assert.equal((await g.saved()).five,null);assert.equal((await g.mine()).length,1);assert.equal((await g.log(f.set)).length,2);await g.done()}),
 'one given up is written down at once, and once only, whether or not it’s finished':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('screen');await g.act('begin');const five=async()=>(await g.saved()).five,wait=async(n,ok)=>{for(let i=0;i<40;i++){const l=await g.log((await five()).set);if(l.length===n&&(!ok||ok(l)))return l;await p.waitForTimeout(100)}return g.log((await five()).set)};
  const giveUp=async()=>{await p.click('.rtCup');await g.skip(15000);await p.waitForSelector('.rtSmall');await g.turns([z==='pyraminx'?'U':'R']);await p.click('[data-do=gameBack]');await g.act('end');await p.waitForSelector('[data-act=finish]')};
  await giveUp();assert.deepEqual((await wait(1)).map(r=>[r.place,r.penalty,r.outcome,r.ms]),[[1,'dnf','ended',undefined]]);
  // Closed there, and opened twice: it's one DNF, and nothing more is written.
  await g.go();await p.waitForSelector('.fiveRows');await p.waitForTimeout(600);await g.go();await p.waitForTimeout(600);assert.equal((await wait(1)).length,1);
  // Finished after all: the same one, now with its time and its turns.
  await g.act('go');const path=(await five()).goes[1].path;await giveUp();await g.act('finish');await g.turns([z==='pyraminx'?"U'":"R'",...inverse(path)]);await p.waitForSelector('.fiveRows');const l=await wait(2,l=>l[1].ms);assert.deepEqual(l.map(r=>[r.place,r.penalty,r.outcome]),[[1,'dnf','ended'],[2,'dnf','solved']]);assert(l[1].ms>0&&l[1].turns&&l[1].moves);
  // One the history never got is written down the next time it's opened, and one only the history has is filled in.
  await p.evaluate(id=>SolveLog.remove(id),l[0].id);await g.go();await p.waitForSelector('.fiveRows');const m=await wait(2);assert.deepEqual(m.map(r=>[r.place,r.penalty]),[[1,'dnf'],[2,'dnf']]);assert.equal(m[0].at,(await five()).goes[0].at);
  await g.put('delete v.five.goes[1].at;delete v.five.goes[1].ms;delete v.five.goes[1].penalty');await g.go();await p.waitForFunction(()=>/Solve 3 of 5/.test(document.querySelector('[data-act=go]')?.textContent));assert.equal((await five()).goes[1].ms,l[1].ms);await g.done()}),
 'putting a real one right never touches an older time for the same one':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('real');await g.act('begin');await p.waitForSelector('[data-act=mixed]',{timeout:30000});
  const own=()=>g.saved().then(s=>s.comp.own);
  await g.real(1000);const key=Object.keys(await own())[0];await g.act('stop');
  // The next is one that was done as a competition before.
  await g.put("v.five.goes[1].path=v.five.goes[0].path;v.comp.own['"+key+"']={real:{n:1,at:1700000000000,ms:12345}}");await g.go();await g.act('go');await g.real(2000);const old={real:{n:1,at:1700000000000,ms:12345}};assert.deepEqual((await own())[key],old);
  await g.act('plus2');assert.deepEqual((await own())[key],old);await g.act('dnf');assert.deepEqual((await own())[key],old);assert.match((await g.rows())[1],/^DNF \(/);
  // One that was put there just now does go with it.
  await g.act('go');await g.real(1000);const mine=async()=>{const o=await own();return o[Object.keys(o).find(k=>k!==key)].real},first=(await mine()).ms;await g.act('plus2');assert.equal((await mine()).ms,Math.floor(first/10)*10+2000);await g.act('dnf');assert.equal((await mine()).ms,undefined);await g.done()}),
 'open twice, one page never takes away what was done in the other':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('screen');
  // Begin here was shown before the other had begun.
  const other=await p.context().newPage();await other.goto(url);await other.waitForSelector('.newHome .ch-door');await other.evaluate(z=>cubeHost.go('solveACube',{puzzle:z}),z);await other.click('[data-act=five]');await other.click('[data-act=screen]');await other.click('[data-act=begin]');await other.click('.rtCup');await other.waitForTimeout(300);const five=(await g.saved()).five;assert(five.goes[0].at);
  await p.bringToFront();await g.act('begin');await p.waitForSelector('.fiveRows');const now=(await g.saved()).five;assert.equal(now.set,five.set);assert(now.goes[0].at);
  // And End was about a five with less done.
  await g.act('ask');await other.goto(url);await g.put('v.five.goes[1].at=5;v.five.goes[1].ms=9000');await g.act('drop');await p.waitForSelector('[data-act=go]');assert.equal((await g.saved()).five.goes[1].ms,9000);assert.match(await p.innerText('[data-act=go]'),/Solve 3 of 5/);await g.act('ask');await g.act('drop');assert.equal((await g.saved()).five,null);await other.close();await g.done()}),
 'an ordinary Competition one can be finished after it’s given up, and has no result':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('competition');await g.act('screen');await g.act('any');await g.act('begin');await p.click('.rtCup');await g.skip(15000);await p.waitForSelector('.rtSmall');
  await p.evaluate(()=>0);await g.turns([z==='pyraminx'?'U':'R']);await p.click('[data-do=gameBack]');await g.act('stay');await p.click('[data-do=gameBack]');await g.act('end');await p.waitForSelector('[data-act=finish]');await p.click('[data-do=gameBack]');await g.act('over');assert.match(await p.innerText('#solo'),/Attempt ended/);assert.deepEqual((await g.saved()).comp.screen,{});await g.done()}),
 'a practice time can be left out of My Stats, and a Competition one can’t':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('practice');await g.act('real');await g.act('any');await g.act('begin');const log=()=>p.evaluate(z=>SolveLog.latest(z,'real'),z);
  const go=async()=>{await g.act('start');await p.waitForSelector('.rt[data-state=run]',{timeout:15000});await p.waitForTimeout(650);await p.mouse.click(40,40);await p.click('[data-act=solved]:enabled');await p.click('.tally:enabled')};await go();await p.waitForSelector('.tally[aria-checked=false]:enabled');assert.deepEqual((await log()).map(r=>r.counted),[false]);await g.shot('tally');
  await g.act('tally');await p.waitForSelector('.tally[aria-checked=true]:enabled');assert.deepEqual((await log()).map(r=>r.counted),[true]);
  // The same from My Scrambles, without the clock: there's no time, so there's nothing to ask.
  await g.go();await g.act('competition');await g.act('any');await g.act('begin');await g.real(1000,'.gameNumbers');assert.equal(await p.locator('.tally').count(),0);await g.done()}),
 'a backup has the five in it, and the one being done here stays':()=>{const set=n=>'00000000-0000-4000-8000-00000000000'+n,path=['R','U'],go=(at,ms)=>({path,...at?{at}:{},...ms?{ms}:{}}),save=(n,...goes)=>({version:1,five:{set:set(n),way:'screen',goes:[...goes,...Array(5-goes.length).fill(go())]}});
  const a=save(1,go(5,100)),b=save(2,go(6,200));assert.equal(G.join(a,b).five.set,set(1));assert.equal(G.join(null,b).five.set,set(2));assert.equal(G.join(save(1),b).five.set,set(2));{const whole=save(1,go(5,100),go(5,100),go(5,100),go(5,100),go(5,100));assert.equal(G.join(whole,b).five.set,set(2),'one that can still be done comes before a finished one');assert.equal(G.join(whole,save(2,...whole.five.goes)).five.set,set(1))}assert.deepEqual(G.join(a,save(1,go(5,100),go(7,300))).five.goes.map(v=>v.ms),[100,300,undefined,undefined,undefined]);
  for(const bad of [{...a.five,goes:a.five.goes.slice(1)},{...a.five,set:'x'},{...a.five,way:'both'},{...a.five,goes:[{path:['Q']},...a.five.goes.slice(1)]},{...a.five,goes:[{path,ms:5},...a.five.goes.slice(1)]},{...a.five,goes:[{path,at:1,ms:5,penalty:'plus2'},...a.five.goes.slice(1)]}])assert.equal(G.read({version:1,five:bad}).five,null,JSON.stringify(bad))},
 'a backup made before a +2 puts the other times back and keeps the +2':()=>each(async z=>{const g=await open(z),{p}=g;await g.act('five');await g.act('real');await g.act('begin');const {set}=(await g.saved()).five;
  await g.real(10000);await p.waitForTimeout(700);
  const {positionId,scramble}=(await g.log(set))[0],other=await p.evaluate(async([puzzle,positionId,scramble])=>(await SolveLog.add({puzzle,positionId,scramble,surface:'real',mode:'practice',ms:45670,at:1790000000000})).id,[z,positionId,scramble]);
  const box=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');await p.waitForSelector('#backupBox[open]')};await box();
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]),text=await readFile(await d.path(),'utf8');assert.equal(JSON.parse(text).solves.count,2);
  // Put right since, and another time taken away.
  await g.go();await g.act('go');await g.real(2000);await g.act('stop');await g.put("v.five.goes[0].penalty='plus2'");const first=(await g.log(set)).find(r=>r.place===1);await p.evaluate(async r=>{await SolveLog.change(r,{penalty:'plus2'})},first);await p.evaluate(id=>SolveLog.remove(id),other);
  const corrected=(await g.log(set)).find(r=>r.place===1);assert.equal(corrected.penalty,'plus2');assert.notEqual(corrected.id,first.id);
  for(let n=0;n<2;n++){await box();await p.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(text)});await p.waitForSelector('#confirmBox[open]');await p.click('#ok');await p.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent));
   const now=await g.log(set);assert.deepEqual(now.map(r=>[r.place,r.penalty]),[[1,'plus2'],[2,undefined]]);assert.equal(now[0].id,corrected.id);const every=await p.evaluate(z=>SolveLog.latest(z,'real',50),z);assert.equal(every.length,3);assert.equal(every.filter(r=>r.ms===45670).length,1)}
  const five=(await g.saved()).five;assert.equal(five.set,set);assert.equal(five.goes[0].penalty,'plus2');assert(five.goes[1].at);await g.done()}),
 'a five from another phone agrees with the history here, whichever was put right':()=>each(async z=>{
  const g=await open(z),{p}=g;await g.act('five');await g.act('real');await g.act('begin');const {set}=(await g.saved()).five;await g.real(10000);
  const box=async q=>{await q.goto(url);await q.waitForSelector('.newHome .ch-door');await q.evaluate(()=>cubeHost.go('settings'));await q.click('#openBackup');await q.waitForSelector('#backupBox[open]')};
  const out=async h=>{await box(h.p);const [d]=await Promise.all([h.p.waitForEvent('download'),h.p.click('#backup')]);return readFile(await d.path(),'utf8')};
  const into=async(h,text)=>{await box(h.p);await h.p.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(text)});await h.p.waitForSelector('#confirmBox[open]');await h.p.click('#ok');await h.p.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent))};
  // Settled once the page for it has been opened: what it says, what's kept, the history, and My Scrambles.
  const agree=async(h,want)=>{await h.go();await h.p.waitForSelector('.fiveRows');await h.p.waitForTimeout(700);const s=await h.saved(),rows=await h.log(set);assert.equal(s.five.set,set);assert(!s.five.goes.some(v=>v.file));
   assert.deepEqual(s.five.goes.filter(v=>v.at).map(v=>v.penalty),want);assert.deepEqual(rows.map(v=>v.penalty),want);assert.deepEqual(s.five.goes.filter(v=>v.at).map(v=>v.ms),rows.map(v=>v.ms));
   const shown=await h.rows(),marks=want.map(v=>v==='plus2'?/\(\+2\)$/:v==='dnf'?/^DNF/:/^[\d:.]+$/);marks.forEach((m,i)=>assert.match(shown[i],m));
   const kept=Object.values(s.comp.own).map(v=>v.real);assert.equal(kept.length,want.length);for(const r of rows){const c=kept.find(c=>Math.abs(c.at-r.at)<1000&&(r.penalty==='dnf'?!c.ms:!!c.ms));assert(c,'My Scrambles has it');if(r.penalty!=='dnf'){const n=Math.floor(r.ms/10)*10+(r.penalty?2000:0);assert(c.ms===n||!r.penalty&&c.ms===r.ms,JSON.stringify([c,r]))}}};
  await g.p.waitForTimeout(400);const a=await out(g);
  // +2 on the first and a DNF on the second, as they're pressed.
  await g.go();await g.act('go');await g.real(2000);await g.act('dnf');await p.waitForTimeout(400);
  const first=(await g.log(set))[0];await g.put("const q=v.five.goes[0];q.penalty='plus2';for(const c of Object.values(v.comp.own))if(c.real.ms)c.real.ms=Math.floor(q.ms/10)*10+2000");await p.evaluate(r=>SolveLog.change(r,{penalty:'plus2'}),first);await agree(g,['plus2','dnf']);const b=await out(g);
  // A phone with the version before had the first's time in its history, and no five. Then the later backup's put in, twice.
  const old=JSON.parse(a),key=(await p.evaluate(()=>Object.keys(localStorage).find(k=>k.startsWith('cubeQuest.game.solveACube'))));const strip=v=>{if(v&&typeof v==='object'){delete v.five;for(const k in v)if(typeof v[k]==='string'&&v[k].includes('"five"')){const w=JSON.parse(v[k]);strip(w);v[k]=JSON.stringify(w)}else strip(v[k])}};strip(old);
  const h=await open(z);await into(h,JSON.stringify(old));assert.equal((await h.log(set)).length,1);assert(!(await h.saved()).five,key);await into(h,b);await agree(h,[undefined,'dnf']);await into(h,b);await agree(h,[undefined,'dnf']);
  // It can be gone on with there, and a new result goes in both.
  await h.act('go');await h.real(3000);await h.act('plus2');await h.p.waitForTimeout(500);await agree(h,[undefined,'dnf','plus2']);await h.done();
  // The other way round: the +2 was here first, and a backup from before it comes later.
  const k=await open(z);await into(k,b);await agree(k,['plus2','dnf']);await into(k,a);await agree(k,['plus2','dnf']);
  // One that was put right here when the history couldn't be changed is put right there the next time.
  await k.put("v.five.goes[0].penalty='dnf';for(const c of Object.values(v.comp.own))delete c.real.ms");await agree(k,['dnf','dnf']);await k.done();await g.done()}),
 'a backup from before one was put right changes nothing in a five that’s finished':()=>each(async z=>{for(const penalty of ['dnf','plus2']){
  const g=await open(z),{p}=g;await g.act('five');await g.act('real');await g.act('begin');const {set}=(await g.saved()).five;
  // The first four are already done. The fifth's backed up from another tab while its result is showing, and then put right.
  await g.put('v.five.goes.slice(0,4).forEach((q,i)=>{q.at=1790000000000+i*60000;q.ms=20000+i*1000})');await g.go();await p.waitForTimeout(700);await g.act('go');await g.real(10000);await p.waitForTimeout(400);
  const box=async q=>{await q.goto(url);await q.waitForSelector('.newHome .ch-door');await q.evaluate(()=>cubeHost.go('settings'));await q.click('#openBackup');await q.waitForSelector('#backupBox[open]')},q=await p.context().newPage();await box(q);
  const [d]=await Promise.all([q.waitForEvent('download'),q.click('#backup')]),text=await readFile(await d.path(),'utf8');await q.close();
  await g.act(penalty);await p.waitForTimeout(500);const row=(await g.log(set)).find(r=>r.place===5),was=Object.values((await g.saved()).comp.own)[0].real;assert.equal(row.penalty,penalty);assert.equal(was.ms,penalty==='dnf'?undefined:Math.floor(row.ms/10)*10+2000);
  // Another five's begun, so this one isn't on its page any more.
  await g.act('begin');await p.waitForSelector('[data-act=begin]');await g.act('begin');await g.real(1000);const five=(await g.saved()).five;assert.notEqual(five.set,set);
  for(let n=0;n<2;n++){await box(p);await p.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(text)});await p.waitForSelector('#confirmBox[open]');await p.click('#ok');await p.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent));
   const now=await g.saved();assert.deepEqual(Object.values(now.comp.own).map(v=>v.real).find(c=>c.at===was.at),was);assert.deepEqual(now.five,five);assert.deepEqual((await g.log(set)).map(r=>r.penalty),[...Array(4).fill(undefined),penalty])}
  // And what My Scrambles says of it.
  await p.goto(url);await p.waitForSelector('.newHome .ch-door');const name=await p.evaluate(([z,id])=>ScrambleNames.saved(z,id),[z,Object.entries((await g.saved()).comp.own).find(([,v])=>v.real.at===was.at)[0]]);await p.evaluate(z=>cubeHost.go('myScrambles',{puzzle:z}),z);await p.locator('.cs-shelf >> text='+name).first().click();await p.waitForTimeout(300);
  await p.getByText(penalty==='dnf'?/No time/:(was.ms/1000).toFixed(2)).first().waitFor({timeout:6000});await g.done()}}),
 'it fits a small phone in every language':async()=>{for(const lang of [undefined,'cy','es','zh-Hans','ja']){const g=await open('3x3',{width:320,height:568,lang}),{p}=g,fits=async()=>assert.deepEqual(await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,[...document.querySelectorAll('#solo button')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent)]),[false,[]],lang);
  await fits();await g.act('five');await fits();await g.shot('small');await g.act('screen');await g.act('begin');await g.screen(1);await fits();await g.act('stop');await fits();await g.act('ask');await fits();await g.done()}}
};
let bad=0;for(const [name,f] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+String(e.stack).slice(0,1100))}}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
