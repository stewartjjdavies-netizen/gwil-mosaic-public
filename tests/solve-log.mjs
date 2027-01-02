// Every Full Solve is written down on the phone, and goes in a backup. Run: node tests/solve-log.mjs. ONLY=<part of a name>, PUZZLE=<one of them>
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);await new Promise(r=>server.once('listening',r));
const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch(),back=t=>t.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'"),pictures=process.env.PICTURES;
let last;const open=async(puzzle,{seed={},lang}={})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await context.newPage(),errors=[],key='cubeQuest.game.solveACube'+(puzzle==='3x3'?'':'.'+puzzle)+'.v1';p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([seed,lang])=>{if(!sessionStorage.seeded){sessionStorage.seeded='1';localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang}));for(const k in seed)localStorage.setItem(k,seed[k])}},[seed,lang]);
 const g={p,errors,
  go:async(page='solveACube')=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(([page,puzzle])=>cubeHost.go(page,{puzzle}),[page,puzzle]);if(page==='solveACube')await p.waitForSelector('[data-act=easy]')},
  tap:a=>p.click('.gamePage [data-act="'+a+'"]'),begin:async level=>{await g.tap(level);await p.click('.gamePage:has(.ownPick) [data-act=begin]');await p.waitForSelector('[data-act=reveal]')},
  turns:async list=>{for(const m of list)if(puzzle==='pyraminx')await p.click('[data-turn="'+m+'"]');else for(let i=0;i<(m[1]==='2'?2:1);i++){await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(15)}await p.waitForTimeout(150)},
  game:()=>p.evaluate(k=>JSON.parse(localStorage[k]||'null'),key),
  // What's in My Scrambles for this puzzle, leaving out the built-in ones.
  list:()=>p.evaluate(async z=>(z==='3x3'?CubeLibrary.list().filter(e=>!e.builtIn):(z==='2x2'?(await import('./two/shelf.mjs')).shelf(localStorage):PyraminxSaved.shelf(localStorage)).list()).map(e=>({id:e.id,cube:e.cube,name:ScrambleNames.saved(z,e.cube),auto:!!e.auto,fav:!!e.fav,plays:e.attempts||[],real:e.real||[],mine:e.mine||null})),puzzle),
  log:way=>p.evaluate(([z,way])=>SolveLog.latest(z,way,50),[puzzle,way||'screen']),until:async(n,way)=>{for(let i=0;i<40;i++){const l=await g.log(way);if(l.length>=n)return l;await p.waitForTimeout(100)}return g.log(way)},
  shot:async n=>{if(pictures)await p.screenshot({path:pictures+'/'+puzzle+'_'+n+'.png',fullPage:true})},done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return last=g
};
const each=f=>async()=>{for(const z of ['3x3','2x2','pyraminx'])if(!process.env.PUZZLE||process.env.PUZZLE===z)await f(z)};
const remakes=(p,z,r)=>p.evaluate(async([z,r])=>{const P=z==='3x3'?CubeCheck:z==='2x2'?await import('./two/model.mjs'):{solved:PyraminxSaved.solved,replay:(c,t)=>PyraminxSaved.replay(c,t)},state=P.replay(P.solved,r.scramble.split(' '));return ScrambleNames.id(z,ScrambleNames.shelved(z,state))===r.positionId},[z,r]);
// What was turned, from the scramble, ends with it solved, and no turn is before the last.
const solves=(p,z,r)=>p.evaluate(async([z,r])=>{const taps=(await import('./history/attempts.mjs')).unpackTurns(z,r.turns),P=z==='3x3'?CubeCheck:z==='2x2'?await import('./two/model.mjs'):{solved:PyraminxSaved.solved,replay:(c,t)=>PyraminxSaved.replay(c,t)},end=P.replay(P.solved,[...r.scramble.split(' '),...taps.map(v=>v[0])]),n=z==='2x2'?4:9;return taps.every(([,ms],i)=>ms>=(i?taps[i-1][1]:0))&&end.match(RegExp('.{'+n+'}','g')).every(s=>s===s[0].repeat(n))},[z,r]);
const tests={
 'an on-screen solve, one on a real cube, and a Competition go are each written down once':each(async z=>{
  const g=await open(z),p=g.p;await g.go();await g.begin('easy');const way=back((await g.game()).run.path);await g.turns(way);await p.waitForSelector('.gameKept');
  let l=await g.until(1);assert.equal(l.length,1,z);let [r]=l;assert.deepEqual([r.mode,r.source,r.surface,r.outcome,r.level,r.helped,r.counted,r.ms,r.penalty],['practice','full-solve','screen','solved',0,false,true,undefined,undefined],z);assert(await solves(p,z,r),z+': its turns solve it');assert(r.moves>0);assert(await remakes(p,z,r),z+': its turns make it');assert(Math.abs(Date.now()-r.at)<60000);
  // The same one again, from My Scrambles, is the same puzzle.
  await g.go('myScrambles');await p.click('.card .open');await p.getByRole('button',{name:/Full Solve/}).first().click();await p.click('.gamePage [data-act=begin]');await p.waitForSelector('[data-act=reveal]');await p.click('[data-act=clock]');await p.waitForTimeout(300);await g.turns(way);await p.waitForSelector('.gameKept');
  l=await g.until(2);assert.equal(l.length,2,z);assert.equal(l[0].source,'my-scrambles');assert.equal(l[0].positionId,r.positionId,z+': the same one');assert.equal(await p.evaluate(([z,m])=>{const D=z==='3x3'?CubeCheck:z==='2x2'?CubeGameTwo:PyraminxSaved;return ScrambleNames.id(z,ScrambleNames.shelved(z,D.replay(D.solved,m.split(' '))))},[z,l[0].scramble]),r.positionId,z+': and its turns make it, as the Coach checks');assert(l[0].ms>=300&&l[0].ms<60000);assert(await solves(p,z,l[0]),z);assert(await remakes(p,z,l[0]));
  // On one in their hands.
  await g.go();await g.tap('real');await g.tap('easy');await p.click('.gamePage:has(.ownPick) [data-act=begin]');await p.click('[data-act=start]');await p.waitForSelector('.rt[data-state=run]');await p.waitForTimeout(700);await p.mouse.click(30,30);await p.waitForSelector('.rt[data-state=done]');await p.click('[data-act=solved]:enabled');
  l=await g.until(1,'real');assert.equal(l.length,1,z);assert.deepEqual([l[0].mode,l[0].surface,l[0].moves,l[0].level],['practice','real',undefined,0]);assert(l[0].ms>=600&&l[0].ms<20000);assert(await remakes(p,z,l[0]));await g.done()
 }),
 'a Competition go has its turns with their times, and one that’s given up is a DNF':each(async z=>{
  const g=await open(z),p=g.p;await g.go();await g.tap('screen');await g.tap('competition');await g.tap('easy');await p.click('.gamePage:has(.ownPick) [data-act=begin]');await p.click('.rtCup');
  await p.waitForFunction(()=>!!document.querySelector('#solo .rtSmall'),null,{timeout:25000});await g.turns(z==='pyraminx'?['U',"R'"]:['u','R2'].map(m=>m.toUpperCase()));await p.click('#solo [data-do=gameBack]');await p.click('[data-act=end]');
  const [r,...more]=await g.until(1);assert(!more.length);assert.deepEqual([r.mode,r.outcome,r.penalty,r.ms,r.source],['competition','ended','dnf',undefined,'full-solve'],z);
  const taps=await p.evaluate(async([z,t])=>(await import('./history/attempts.mjs')).unpackTurns(z,t),[z,r.turns]);assert(taps.length>=2,JSON.stringify(taps));assert(taps.every(([,ms],i)=>ms>0&&(!i||ms>=taps[i-1][1])),JSON.stringify(taps));assert(await remakes(p,z,r));await g.done()
 }),
 'they all go in a backup and come back, once each':async()=>{
  const g=await open('3x3'),p=g.p;await g.go();await g.begin('easy');await g.turns(back((await g.game()).run.path));await p.waitForSelector('.gameKept');const [r]=await g.until(1);await p.evaluate(id=>SolveLog.count(id,false),r.id);
  const box=async p=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');await p.waitForSelector('#backupBox[open]')};await box(p);
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]),text=await readFile(await d.path(),'utf8'),file=JSON.parse(text);assert.equal(file.solves.count,1);assert.deepEqual(file.solves.counted,[{id:r.id,counted:false}]);
  const h=await open('3x3'),q=h.p,put=async f=>{await q.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(f))})},yes=async()=>{await q.waitForSelector('#confirmBox[open]');await q.click('#ok');await q.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent))};
  await box(q);for(let i=0;i<2;i++){await put(file);await yes();await q.evaluate(()=>document.querySelector('#backupNote').textContent='');const l=await h.log();assert.equal(l.length,1);assert.deepEqual(l[0],{...r,counted:false})}
  // One that's damaged changes nothing, and a file from before there were any is still fine.
  await put({...file,solves:{...file.solves,count:9}});await q.waitForFunction(()=>/Nothing was changed/.test(document.querySelector('#backupNote').textContent));const {solves,...old}=file;await put(old);await yes();assert.equal((await h.log()).length,1);await g.done();await h.done()},
 'without anywhere to write them, a solve still ends as it should and the rest is backed up':async()=>{
  const g=await open('3x3'),p=g.p;await p.addInitScript(()=>Object.defineProperty(window,'indexedDB',{value:undefined}));await g.go();await g.begin('easy');await g.turns(back((await g.game()).run.path));await p.waitForSelector('.gameKept');assert.equal((await g.list())[0].plays.length,1);
  await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');const [d]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]);assert(JSON.parse(await readFile(await d.path(),'utf8')).scrambles);assert.match(await p.innerText('#backupNote'),/except some of the times/);await g.done()}
};
let bad=0;for(const [name,f] of Object.entries(tests))if(!process.env.ONLY||name.includes(process.env.ONLY))try{await f();console.log('ok',name)}catch(e){bad++;if(last&&pictures)await last.p.screenshot({path:pictures+'/failed.png'}).catch(()=>{});if(last)console.log(last.errors,(await last.p.innerText('#solo').catch(()=>'')).slice(0,90));console.log('FAIL',name,'\n ',(e.stack||'').slice(0,900))}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
