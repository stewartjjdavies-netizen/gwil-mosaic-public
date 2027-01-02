// The home screen's two cubes and Par Five Solve. Run: node tests/home.mjs [folder for screenshots]
import {ink,labels,pressIn} from './enter-kit.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',png:'image/png'}[n.split('.').pop()]||'text/plain');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),key='studio3.single.v1';
const day=Math.floor(Date.now()/864e5);
// Results that leave cube n as the next one to play.
const upTo=n=>({[key]:{records:{},drawing:'GGGGGGGGG',solves:{[day]:[0,1,2,3,4].map(i=>i<n?{m:i+1,h:0}:null)}}});
const FIXED="D' | B' D | U2 F' U | R' D R' F2 | U L2 B D B2";
async function player({seed={},width=360,height=740,motion='reduce',time}={}){
 const context=await browser.newContext({viewport:{width,height},timezoneId:'UTC',locale:'en-GB',serviceWorkers:'block',reducedMotion:motion}),errors=[];context.setDefaultTimeout(6000);
 if(time)await context.clock.install({time});
 await context.addInitScript(seed=>{if(localStorage.getItem('cubeQuest.firstMosaic.v1'))return;localStorage.setItem('cubeQuest.firstMosaic.v1','1');for(const [k,v] of Object.entries(seed))localStorage.setItem(k,JSON.stringify(v))},seed);
 const tab=async()=>{const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>{errors.push('system pop-up: '+d.message());d.accept()});await page.goto(url);await page.waitForSelector('.versus');
  const t={page,context,errors,tap:s=>page.click(`#solo [data-do=${s}]`),mystery:async()=>{await page.click('#solo [data-do=pickPicture]');await page.click('#topics [data-category="Mystery build"]')},text:()=>page.innerText('#solo'),solves:async()=>(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)).solves,
   way:(i,d=day)=>page.evaluate(([i,d])=>daySolves(d)[i].path,[i,d]),
   turn:async m=>{for(let k=m[1]==='2'?2:1;k;k--)await page.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase())},
   solve:async i=>{for(const m of await t.way(i))await t.turn(m);await page.waitForSelector('.stageWin')}};return t};
 return {tab,context,errors,close:()=>context.close()}
}
// An independent cube: 54 stickers as points in space, and every position within three turns of solved.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const spin={R:([x,y,z])=>[x,z,-y],L:([x,y,z])=>[x,-z,y],U:([x,y,z])=>[-z,y,x],D:([x,y,z])=>[z,y,-x],F:([x,y,z])=>[y,-x,z],B:([x,y,z])=>[-y,x,z]},on={R:p=>p[0]>0,L:p=>p[0]<0,U:p=>p[1]>0,D:p=>p[1]<0,F:p=>p[2]>0,B:p=>p[2]<0};
const at=p=>points.findIndex(q=>q.every((v,i)=>v===p[i]));
const moves=Object.fromEntries([...'RLUDFB'].flatMap(f=>{const one=points.map(p=>on[f](p)?at(spin[f](p)):at(p)),go=(s,k)=>{while(k--){const n=[];one.forEach((to,i)=>n[to]=s[i]);s=n}return s};return [[f,s=>go(s,1)],[f+"'",s=>go(s,3)],[f+'2',s=>go(s,2)]]}));
const done=points.map(p=>['ROWYGB'[2*p.findIndex(v=>Math.abs(v)===2)+(p.some(v=>v===-2)?1:0)]][0]);
const near=new Map([[done.join(''),0]]);let edge=[done];for(let d=1;d<=3;d++){const n=[];for(const s of edge)for(const f of Object.values(moves)){const t=f(s),k=t.join('');if(!near.has(k)){near.set(k,d);n.push(t)}}edge=n}
const distance=s=>{let front=[s],seen=new Set([s.join('')]);if(near.has(s.join('')))return near.get(s.join(''));for(let d=1;d<=3;d++){const n=[];let best;for(const x of front)for(const f of Object.values(moves)){const t=f(x),k=t.join('');if(near.has(k))best=Math.min(best??9,d+near.get(k));if(!seen.has(k)){seen.add(k);n.push(t)}}if(best!==undefined&&best<=d+3)return best;front=n}};
const tests={
 'the independent cube has the known number of positions':async()=>assert.equal(near.size,1+18+243+3240),
 'five cubes a day, each exactly 1 to 5 moves from solved':async()=>{
  const p=await player(),t=await p.tab(),days=[...Array(25)].map((_,k)=>20816+k*37),all=await t.page.evaluate(d=>d.map(daySolves),days);let n=0;
  for(const five of all)five.forEach(({start,path},i)=>{assert.equal(path.length,i+1);assert.equal(distance(start),i+1);assert.equal(path.reduce((s,m)=>moves[m](s),start).join(''),done.join(''));n++});
  assert.equal(n,125);assert(new Set(all.map(f=>f[4].start.join(''))).size===25);assert.deepEqual(await t.page.evaluate(d=>daySolves(d),days[0]),all[0]);
  // These five must never change, or saved results would belong to different cubes.
  assert.equal(all[0].map(x=>x.path.join(' ')).join(' | '),FIXED);await p.close()},
 'the two cubes run at once, in reverse of each other, with one click a turn':async()=>{
  const p=await player({motion:'no-preference'});await p.context.addInitScript(()=>{window.clicks=[];const s=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){clicks.push(performance.now());return s.apply(this,a)}});
  const t=await p.tab(),pair=()=>t.page.$$eval('.versus canvas',c=>c.map(x=>x.toDataURL()));await t.page.waitForTimeout(5600);const [mixed,solved]=await pair();assert.notEqual(mixed,solved);
  await t.page.click('.versus canvas');await t.page.evaluate(()=>{window.clicks=[];window.frames=[]});const [a,b]=await pair();assert.equal(a,solved);assert.equal(b,mixed);
  await t.page.evaluate(()=>new Promise(r=>{const t0=performance.now(),f=()=>{const [a,b]=[...document.querySelectorAll('.versus canvas')].map(c=>c.toDataURL().length);frames.push([a,b]);performance.now()-t0<5400?requestAnimationFrame(f):r()};f()}));
  assert(await t.page.evaluate(()=>new Set(frames.map(f=>f[0])).size>12&&new Set(frames.map(f=>f[1])).size>12));assert.deepEqual(await pair(),[mixed,solved]);const n=await t.page.evaluate(()=>clicks.length);assert.equal(n,5);
  await t.tap('solves');await t.page.click('#dailyLaunch');await t.page.waitForTimeout(1500);await t.page.evaluate(()=>document.querySelector('#language').click());const mid=(await pair())[0];assert.notEqual(mid,mixed,'a redraw doesn’t cut it short');assert.deepEqual(p.errors,[]);await p.close()},
 'with reduced motion the cubes stay still':async()=>{const p=await player(),t=await p.tab(),get=()=>t.page.$eval('.versus canvas',c=>c.toDataURL()),a=await get();await t.page.waitForTimeout(700);await t.page.click('.versus canvas');await t.page.waitForTimeout(400);assert.equal(await get(),a);await p.close()},
 'fewest moves earns a crown, extra moves can be improved, and it is all kept':async()=>{
  const p=await player(),t=await p.tab();await t.tap('solves');await t.tap('cube0');const [one]=await t.way(0),f=one[0],o={R:'L',L:'R',U:'D',D:'U',F:'B',B:'F'}[f];
  await t.turn(o);await t.tap('undo');assert.match(await t.text(),/Moves 2/,'Undo counts as a move');await t.turn(o);await t.turn(f==='R'?'U':'R');await t.tap('reset');assert.match(await t.text(),/Moves 0/);
  await t.turn(o);await t.turn(one);await t.turn(o+"'");await t.page.waitForSelector('.stageWin');assert.match(await t.text(),/Moves 3\s*Fewest possible: 1/);assert(!(await t.text()).includes('👑'));assert.deepEqual((await t.solves())[day][0],{m:3,h:0});
  await t.tap('againCube');await t.solve(0);assert.match(await t.text(),/Fewest moves!/);assert.deepEqual((await t.solves())[day][0],{m:1,h:0});
  await t.tap('nextCube');
  // Turning back by hand counts, as Undo does.
  await t.turn('R');await t.turn('U');await t.turn("U'");await t.turn("R'");await t.solve(1);assert.match(await t.text(),/Moves 6/);assert.doesNotMatch(await t.text(),/Fewest moves!/);assert.deepEqual((await t.solves())[day][1],{m:6,h:0});await t.tap('againCube');await t.solve(1);assert.match(await t.text(),/Fewest moves!/);assert.deepEqual((await t.solves())[day][1],{m:2,h:0});
  await t.page.reload();await t.page.waitForSelector('.versus');assert.match(await t.text(),/Put a mixed-up cube right\.\s*▶ Daily\s*2 \/ 5/);assert.match(await t.text(),/1 day/);await t.tap('dailyStats');await t.page.click('#scoreHub [data-do="parFiveSolve@3x3"]');assert.match(await t.page.innerHTML('#scoreHub .solveDay'),/👑[\s\S]*👑/);assert.deepEqual(p.errors,[]);await p.close()},
 'clues, from any way of holding it, cost the crown but still count':async()=>{
  const p=await player({seed:upTo(2)}),t=await p.tab();await t.tap('solves');await t.tap('cube2');await t.tap('clue');assert.match(await t.text(),/3 to go/);
  const [a,...rest]=await t.way(2);await t.turn(a);assert(!/to go/.test(await t.text()));await t.tap('clue');assert.match(await t.text(),/2 to go/);await t.tap('undo');
  // A middle layer turn moves the centres. It counts as two.
  await t.turn('M');await t.tap('clue');assert.match(await t.text(),/[1-5] to go/);await t.tap('undo');
  for(const m of 'RUFRUFRUF')await t.turn(m);await t.tap('clue');assert.match(await t.text(),/More than 6|[56] to go/);await t.tap('reset');
  await t.solve(2);assert.match(await t.text(),/You used a clue/);assert(!(await t.page.innerText('.stageHero')).includes('👑'));assert.deepEqual((await t.solves())[day][2],{m:3,h:1});
  await t.tap('nextCube');for(const k of [3,4]){await t.solve(k);if(k===3)await t.tap('nextCube')}await t.page.click('.questStart');await t.tap('cube2');await t.solve(2);assert(!(await t.page.innerText('.stageHero')).includes('👑'),'leaving and coming back doesn’t hide a clue');assert.deepEqual(p.errors,[]);await p.close()},
 'watching the solution shows a real one, and that cube stays marked':async()=>{
  const p=await player({seed:upTo(3)}),t=await p.tab();await t.tap('solves');await t.tap('cube3');await t.turn('R');await t.tap('showSolve');await t.page.waitForSelector('#cubeLesson[open]');assert.deepEqual(await t.page.$$eval('#cubeLesson .route span',s=>s.map(x=>x.textContent)),await t.way(3));
  await t.page.click('button[data-pace=step]');for(let i=0;i<4;i++){await t.page.click('#lessonPlay');await t.page.click('#lessonPlay')}assert.match(await t.page.textContent('#lessonDo'),/Solved!/);await t.page.click('#lessonClose');
  assert.match(await t.text(),/Moves 0/);await t.solve(3);assert.match(await t.text(),/Solution viewed/);assert.deepEqual((await t.solves())[day][3],{m:0,h:2});await t.page.click('.stageTop [data-do=solves]');await t.page.click('#dailyLaunch');assert.match(await t.text(),/Put a mixed-up cube right\.\s*▶ Daily\s*3 \/ 5/);await p.close()},
 'help is remembered after a reload, over an earlier result and in a tab that was already open':async()=>{
  const crown=async t=>(await t.page.innerText('.stageHero')).includes('👑'),open=async(t,i)=>{await t.tap('solves');await t.tap('cube'+i)};
  // An earlier score stays, but the four moves just shown can't replace it.
  let p=await player({seed:{[key]:{records:{},drawing:'GGGGGGGGG',solves:{[day]:[{m:1,h:0},{m:2,h:0},{m:3,h:0},{m:8,h:0},{m:5,h:0}]}}}}),t=await p.tab();await open(t,3);await t.tap('showSolve');await t.page.click('#lessonClose');await t.solve(3);
  assert.match(await t.text(),/Solution viewed/);assert(!await crown(t));assert.deepEqual((await t.solves())[day][3],{m:8,h:0});await p.close();
  // A clue, then a reload, and then the same again from a backup on another device.
  p=await player({seed:upTo(1)});t=await p.tab();const b=await p.tab();await open(b,1);await open(t,1);await t.tap('clue');assert.match(await t.text(),/2 to go/);await t.page.reload();await t.page.waitForSelector('.versus');const file=await t.page.evaluate(()=>single.backup());
  await open(t,1);await b.solve(1);assert.match(await b.text(),/You used a clue/);assert(!await crown(b));
  await t.solve(1);assert(!await crown(t));assert.deepEqual((await t.solves())[day][1],{m:2,h:1});
  const q=await player({seed:upTo(1)}),c=await q.tab();await c.page.evaluate(f=>{single.restore(f);single.restore(f)},file);await open(c,1);await c.solve(1);assert(!await crown(c));assert.deepEqual((await c.solves())[day][1],{m:2,h:1});await q.close();
  // Watched in one tab while the other is part way through.
  await open(b,2);await open(t,2);await t.tap('showSolve');await t.page.click('#lessonClose');await b.solve(2);assert.match(await b.text(),/Solution viewed/);assert(!await crown(b));assert.deepEqual((await b.solves())[day][2],{m:0,h:2});
  // A crown earned first is safe from anything done afterwards.
  {const w=await player({seed:upTo(5)}),x=await w.tab();await open(x,0);await x.tap('showSolve');await x.page.click('#lessonClose');await x.solve(0);assert(!await crown(x));assert.deepEqual((await x.solves())[day][0],{m:1,h:0});await x.tap('solves');assert.match(await x.text(),/👑 5/);await w.close()}
  // Damaged notes are dropped and nothing else is.
  const r=await player({seed:{[key]:{records:{},drawing:'GGGGGGGGG',solves:{[day]:[{m:1,h:0},null,null,null,null]},solveHelp:{[day]:[9,'x',2],bad:[1],[day-1]:'no'}}}}),d=await r.tab();assert.deepEqual(await d.page.evaluate(()=>single.backup().solveHelp),{[day]:[0,0,2,0,0]});assert.deepEqual((await d.solves())[day][0],{m:1,h:0});
  assert.deepEqual([...p.errors,...q.errors,...r.errors],[]);await r.close();await p.close()},
 'all five in a row, one after another':async()=>{
  const p=await player(),t=await p.tab();await t.tap('solves');await t.page.click('.questStart');for(let i=0;i<5;i++){assert.match(await t.text(),new RegExp('Solve it\\s+in '+(i+1)));await t.solve(i);if(i<4)await t.tap('nextCube')}
  assert.match(await t.text(),/5 \/ 5/);await t.page.click('.questStart');assert.match(await t.text(),/All five solved! · 👑 5/);if(shots)await t.page.screenshot({path:shots+'/all-five.png'});await t.page.click('#dailyLaunch');assert.match(await t.text(),/✓ 5 \/ 5/);assert.deepEqual(p.errors,[]);await p.close()},
 'either daily keeps the streak':async()=>{
  const row=(...a)=>[0,1,2,3,4].map(i=>a[i]||null),p=await player({seed:{[key]:{records:{},drawing:'GGGGGGGGG',official:{[day-1]:[5000,0,0,0,0],[day-3]:[4000,0,0,0,0]},solves:{[day-2]:row({m:1,h:0}),[day-4]:row({m:0,h:2})}}}}),t=await p.tab();assert.match(await t.text(),/3 days/);
  await t.tap('solves');await t.tap('cube0');await t.solve(0);await t.page.click('.stageTop [data-do=solves]');await t.page.click('#dailyLaunch');assert.match(await t.text(),/4 days/);await p.close()},
 'two tabs and a backup only ever add':async()=>{
  const p=await player(),a=await p.tab(),b=await p.tab();await a.tap('solves');await b.tap('solves');await a.tap('cube0');await a.solve(0);await b.page.waitForSelector('#solo [data-do=cube1]');await b.tap('cube1');await b.solve(1);let s=await b.solves();assert.deepEqual([s[day][0],s[day][1]],[{m:1,h:0},{m:2,h:0}]);await a.tap('solves');assert.match(await a.text(),/2 \/ 5 · 👑 2/);
  const file=await a.page.evaluate(()=>single.backup());assert(file.solves[day][1]);
  const q=await player({seed:{[key]:{records:{},drawing:'GGGGGGGGG',solves:{[day]:[{m:3,h:0},null,{m:4,h:1},null,null]}}}}),c=await q.tab();await c.page.evaluate(f=>single.restore(f),file);s=await c.solves();assert.deepEqual(s[day],[{m:1,h:0},{m:2,h:0},{m:4,h:1},null,null]);
  // An older backup has nothing to add.
  delete file.solves;await c.page.evaluate(f=>single.restore(f),file);assert.deepEqual((await c.solves())[day],s[day]);await p.close();await q.close()},
 'damaged results lose only themselves':async()=>{
  const p=await player({seed:{[key]:{records:{3:{}},drawing:'RRRGGGGGG',official:{[day-1]:[5000,0,0,0,0]},solves:{[day]:[{m:0,h:0},{m:2,h:0},'x',{m:99999,h:1},{m:5,h:7}],bad:[1],[day-1]:'no'}}}}),t=await p.tab();await t.tap('solves');await t.tap('cube0');await t.solve(0);const s=await t.solves();assert.deepEqual(s,{[day]:[{m:1,h:0},{m:2,h:0},null,null,null]});
  assert.equal(await t.page.evaluate(k=>JSON.parse(localStorage.getItem(k)).drawing,key),'RRRGGGGGG');assert.deepEqual(p.errors,[]);await p.close()},
 'empty days and a wrong clock can’t push out real results':async()=>{
  const empty={},ahead={};for(let i=1;i<=366;i++){empty[day+i]=[];ahead[day+i]=[{m:1,h:0}]}
  for(const extra of [empty,ahead]){const p=await player({seed:{[key]:{records:{},drawing:'GGGGGGGGG',solves:{[day]:[{m:1,h:0}],[day-3]:[{m:1,h:0}],...extra}}}}),t=await p.tab();await t.tap('solves');await t.tap('cube1');await t.solve(1);const s=await t.solves();assert.deepEqual(s[day].slice(0,2),[{m:1,h:0},{m:2,h:0}]);assert(s[day-3]);assert(Object.keys(s).length<=366);await p.close()}},
 'a new day brings new cubes, and a cube finished late belongs to its own day':async()=>{
  const p=await player({time:new Date((day+1)*864e5-60000)}),t=await p.tab();await t.tap('solves');await t.tap('cube0');await p.context.clock.runFor(120000);const w=await t.way(0);for(const m of w)await t.turn(m);await p.context.clock.runFor(800);await t.page.waitForSelector('.stageWin');assert.deepEqual((await t.solves())[day][0],{m:1,h:0});
  await t.tap('solves');assert.match(await t.text(),/How far can you get today/);await p.close()},
 'one button always goes up a level, and the game opens on Home':async()=>{
  const p=await player(),t=await p.tab(),seen=s=>t.page.isVisible(s),up=async(...says)=>{for(const s of says){assert.equal(await t.page.innerText('#dailyLaunch span:last-child'),s);await t.page.click('#dailyLaunch')}};
  assert(!await seen('#sizeBox'));await t.tap('mosaics');assert(!await seen('#large'));await t.tap('carryOn');assert(await seen('#grid')&&!await seen('#large'));await up('Mosaic');assert(await seen('.mosaicShelf'));await up('Home');assert(await seen('.versus'));
  await t.tap('faces');await t.tap('ownFace');assert(await seen('.faceCanvas')&&await seen('#solo [data-do=ink0]'));await up('One Face');assert(await seen('.hubList'));await up('Home');
  await t.tap('dailyFive');assert(await seen('[data-do=daily0]'));await up('Home');await t.tap('learn');await t.tap('learnGo');assert(!await seen('#sizeBox'));await t.page.click('#solo .bar button');await up('Learn');await up('Home');await t.tap('solves');await t.tap('cube0');assert(!await seen('#sizeBox'));await t.page.click('#solo .bar button');assert(await seen('.questPath'));await up('Home');
  await t.tap('dailyStats');await t.page.keyboard.press('Escape');
  for(const go of [['mosaics','size9'],['mosaics','carryOn'],['faces','ownFace'],['faces','playFace']]){for(const k of go)await t.tap(k);await t.page.reload();await t.page.waitForSelector('.versus')}
  assert.deepEqual(p.errors,[]);await p.close()},
 'One Face plays the next pattern, keeps going, and counts it':async()=>{
  const p=await player(),t=await p.tab();assert.match(await t.text(),/One Face\s*0 \/ 200/);await t.tap('faces');const rows=await t.page.$$eval('#solo [data-do^=faceLevel]',b=>b.map(x=>+x.innerText.match(/\/ (\d+)/)[1]));assert.equal(rows.length,5);assert.equal(rows.reduce((a,b)=>a+b),200);
  await t.tap('playFace');assert(await t.page.isVisible('.turnKeys, .viewport canvas'));await t.page.click('#solo .bar button');assert(await t.page.isVisible('.hubList'),'leaving goes back to One Face');
  await t.tap('playFace');await t.tap('physical');await t.page.waitForSelector('.faceWin');assert.match(await t.text(),/Play next · #2/);await t.tap('playFace');await t.tap('physical');await t.page.waitForSelector('.faceWin');await t.page.click('#solo .timerOption');assert.match(await t.text(),/Easy\s*2 \/ 30/);
  await t.tap('faceLevel2');assert(await t.page.isVisible('#gallery[open]'));await t.page.click('#cards [data-pattern]');assert.equal(await t.page.getAttribute('#solo','data-phase'),'play');await t.page.click('#solo .bar button');
  await t.tap('faceLevel1');await t.page.click('#closeGallery');assert(await t.page.isVisible('.hubList'));await t.page.click('#dailyLaunch');assert.match(await t.text(),/One Face\s*2 \/ 200/);assert.deepEqual(p.errors,[]);await p.close()},
 'Mosaic: each size keeps its own board, and backing out changes nothing':async()=>{
  const p=await player(),t=await p.tab(),board=()=>t.page.evaluate(()=>[side,pixels]);await t.tap('mosaics');assert.match(await t.text(),/Gwil · 0 \/ 36/);
  await t.tap('size9');await t.tap('pickPicture');assert(await t.page.isVisible('#gallery[open]'));const before=await board();await t.page.click('#closeGallery');await t.page.waitForSelector('.mosaicShelf');assert.deepEqual(await board(),before);
  await t.tap('pickPicture');await t.page.keyboard.press('Escape');await t.page.waitForSelector('.mosaicShelf');assert.equal(await t.page.locator('#solo [data-do=myDesigns]').count(),0,'no folder with nothing in it');
  await t.tap('pickPicture');await t.page.evaluate(()=>selectPicture('Fox'));await t.page.waitForTimeout(200);assert(await t.page.isVisible('#grid'));assert(!await t.page.isVisible('.mosaicShelf'));
  await t.page.evaluate(()=>{const row=Array(9).fill(null);row[0]=row[1]={ms:1000,moves:2,help:false};localStorage.setItem('studio3.pictureRuns.v1',JSON.stringify({[pixels]:row}))});const fox=await board();await t.page.click('#dailyLaunch');assert.match(await t.text(),/Continue\s*Fox · 2 \/ 9/);
  await t.tap('size30');await t.tap('size18');assert.match(await t.text(),/Gwil · 0 \/ 36/);await t.tap('size9');assert.deepEqual(await board(),fox);assert.match(await t.text(),/Fox · 2 \/ 9/);await t.page.reload();await t.page.waitForSelector('.versus');assert.match(await t.text(),/Mosaic\s*2 \/ 9/);assert.deepEqual(p.errors,[]);await p.close()},
 'Draw your own starts blank, asks before replacing a drawing, and comes back to it':async()=>{
  const p=await player(),t=await p.tab(),ink=()=>t.page.isVisible('#palette');await t.tap('mosaics');await t.tap('drawOwn');assert(await ink());assert(await t.page.evaluate(()=>/^W+$/.test(pixels)));
  await t.page.evaluate(()=>loadBoard('R'+'W'.repeat(323),null));await t.page.click('#dailyLaunch');assert.match(await t.text(),/Your picture/);await t.tap('drawOwn');assert(await ink());assert(await t.page.evaluate(()=>pixels[0]==='R'));
  await t.page.click('#dailyLaunch');await t.tap('pickPicture');await t.page.evaluate(()=>selectPicture('Fox'));assert(await t.page.isVisible('#ask[open]'));await t.page.click('#no');await t.page.waitForSelector('.mosaicShelf');assert(await t.page.evaluate(()=>pixels[0]==='R'));assert.deepEqual(p.errors,[]);await p.close()},
 'a mystery on the Mosaic page gives nothing away':async()=>{
  const p=await player(),t=await p.tab();await t.tap('mosaics');await t.mystery();await t.page.waitForSelector('#grid');await t.page.click('#dailyLaunch');const name=await t.page.evaluate(()=>mysteries[side].name);
  // As whole words, since a mystery can be a Candle and there's a Candlebug in the gallery.
  const seen=await t.page.evaluate(()=>{const h=document.querySelector('#solo').innerHTML;return secretNames.filter(n=>new RegExp('(?<![\\p{L}])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','u').test(h))});assert(name);assert.deepEqual(seen,[],'no mystery’s name is on the page');assert.match(await t.text(),/Mystery build · 0 \/ 36/);
  const shades=()=>t.page.evaluate(()=>{const d=document.querySelector('.hubLead canvas').getContext('2d').getImageData(0,0,180,180).data,n=new Set();for(let k=0;k<36;k++){const x=k%6*30+2,y=(k/6|0)*30+2,i=4*(y*180+x);n.add([d[i],d[i+1],d[i+2]].join())}return n.size});assert.equal(await shades(),1);
  await t.tap('carryOn');assert(await t.page.evaluate(()=>!!mystery()));assert.deepEqual(p.errors,[]);await p.close()},
 'blue for Scramble, peach for Solve, and otherwise the same screen':async()=>{
  const p=await player(),t=await p.tab(),look=()=>t.page.evaluate(()=>{const paint=e=>getComputedStyle(e).backgroundColor,b=document.querySelector('.questIntro').getBoundingClientRect();return {page:paint(document.body),panel:paint(document.querySelector('.questIntro')),box:[b.x,b.y,b.width].map(Math.round),parts:[...document.querySelector('#solo').children].map(e=>e.className),inside:[...document.querySelector('.questIntro').children].map(e=>e.tagName)}});
  await t.tap('dailyFive');const a=await look();await t.page.click('#dailyLaunch');await t.tap('solves');const b=await look();assert.equal(a.page,'rgb(234, 247, 255)');assert.equal(b.page,'rgb(255, 240, 224)');assert.equal(a.panel,'rgb(255, 255, 255)');delete a.page;delete b.page;assert.deepEqual(a,b);await p.close()},
 'Play shows no drawing tools, and Paint shows them all':async()=>{
  const p=await player(),t=await p.tab(),pg=t.page,shown=()=>pg.evaluate(()=>['quick','choices','nextPicture','putBack'].filter(i=>document.getElementById(i).checkVisibility()).join());
  await t.tap('mosaics');await t.tap('size9');await t.tap('drawOwn');assert.equal(await shown(),'quick,choices');
  const at=await pg.locator('#grid').boundingBox();await pg.mouse.click(at.x+20,at.y+20);const mine=await pg.evaluate(()=>pixels);assert(!/^W+$/.test(mine));
  // Replacing a drawing by accident can be put right without going looking in Paint.
  await pg.click('#workModes button:first-child');assert.equal(await shown(),'nextPicture');await pg.evaluate(()=>selectPicture('Fox'));await pg.click('#yes');assert.equal(await shown(),'nextPicture,putBack');
  await pg.click('#putBack');assert.equal(await pg.evaluate(()=>pixels),mine);
  // A gallery picture isn't the player's to lose, so Draw your own doesn't ask.
  await pg.evaluate(()=>selectPicture('Fox'));await pg.click('#yes');await pg.click('#dailyLaunch');await t.tap('drawOwn');assert(!await pg.isVisible('#ask'));assert(/^W+$/.test(await pg.evaluate(()=>pixels)));
  // With nothing drawn there's nothing to play, so Play waits until there is.
  assert(await pg.isDisabled('#workModes button:first-child'));await pg.evaluate(()=>selectPicture('Fox'));if(await pg.isVisible('#yes'))await pg.click('#yes');if(await pg.getAttribute('#workModes button:first-child','aria-pressed')!=='true')await pg.click('#workModes button:first-child');
  await pg.click('#nextPicture');assert(await pg.isVisible('#gallery'));await pg.keyboard.press('Escape');
  await pg.click('#dailyLaunch');await pg.click('#dailyLaunch');await t.tap('faces');await t.tap('ownFace');assert(await pg.isVisible('.faceTools'));await pg.click('#workModes button:first-child');assert(!await pg.isVisible('.faceTools'));assert(!await pg.isVisible('.faceLibrary'));assert(await pg.isVisible('.findFace'));await p.close()},
 'My Cube is a page like the others, and keeps what you typed':async()=>{
  const p=await player(),t=await p.tab(),pg=t.page;await t.tap('realCube');await pressIn(pg,'colours');for(let k=0;k<9;k++)await ink(pg,'URFDLB'[k%6]);
  const typed=await labels(pg),side=()=>pg.textContent('.cs-enter .say'),was=await side();
  await pressIn(pg,'back');await pressIn(pg,'back');assert.match(await pg.innerText('[data-do=realCube]'),/Carry on/);await t.tap('solves');await pg.click('#dailyLaunch');await t.tap('realCube');await pressIn(pg,'colours');
  assert.equal(await side(),was);assert.equal(await labels(pg),typed);
  await pressIn(pg,'restart');await pg.click('#confirmBox [data-close]');assert.equal(await side(),was);await pressIn(pg,'restart');await pg.click('#ok');await pressIn(pg,'back');await pressIn(pg,'back');assert.match(await pg.innerText('[data-do=realCube]'),/Scan, solve or race/);assert.deepEqual(p.errors,[]);await p.close()},
 'fits small phones in every language':async()=>{
  await Promise.all([['en',320,568],['cy',320,568],['es',320,568],['ja',320,568],['zh-Hans',320,568]].map(async([language,width,height])=>{
   const p=await player({width,height,seed:upTo(4)}),t=await p.tab(),fit=async n=>{const bad=await t.page.evaluate(()=>[document.documentElement.scrollWidth>innerWidth&&'page',...[...document.querySelectorAll('#solo button,#solo h2,#solo p')].filter(e=>e.checkVisibility()&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)).map(e=>e.textContent)].filter(Boolean));assert.deepEqual(bad,[],language+' '+n);if(shots)await t.page.screenshot({path:`${shots}/${language}-${n}.png`})};
   if(language!=='en')await t.page.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),language);
   await fit('home');{const [a,b]=await t.page.$$eval('.half .lead',e=>e.map(x=>{const r=x.getBoundingClientRect();return [r.y,r.height].map(Math.round)}));assert.deepEqual(a,b,'the Daily buttons line up in '+language)}await t.tap('faces');await fit('one-face');await t.page.click('#dailyLaunch');await t.tap('mosaics');await fit('mosaic');
   // The picture itself, with a gallery picture and then with a mystery.
   const board=async n=>{await t.page.waitForTimeout(150);const bad=await t.page.evaluate(()=>{const r=document.querySelector('.board.panel').getBoundingClientRect(),out=[...document.querySelectorAll('#readout *,aside button')].filter(e=>e.checkVisibility()&&!e.closest('svg')).filter(e=>{const q=e.getBoundingClientRect(),inside=e.closest('#readout');return inside&&(q.right>r.right+1||q.bottom>r.bottom+1)||q.right>innerWidth||e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'}).map(e=>e.id+e.textContent);return document.documentElement.scrollWidth>innerWidth?['page',...out]:out});if(shots)await t.page.screenshot({path:`${shots}/${language}-${n}.png`});assert.deepEqual(bad,[],language+' '+n)};
   await t.page.evaluate(()=>{changeSize(9,false);selectPicture('Fox',true)});await t.page.click('#dailyLaunch');await t.tap('mosaics');await t.tap('carryOn');await board('play-picture');await t.page.click('#workModes button:last-child');await board('paint-picture');await t.page.click('#dailyLaunch');await t.mystery();await t.page.waitForSelector('#grid');await board('mystery');await t.page.click('#dailyLaunch');
   await t.page.click('#dailyLaunch');await t.tap('realCube');await t.page.waitForSelector('.cs-enter .ways');await fit('my-cube');await pressIn(t.page,'back');await t.tap('dailyStats');if(shots)await t.page.screenshot({path:`${shots}/${language}-records.png`});await t.page.keyboard.press('Escape');await t.tap('learn');await fit('learn');await t.page.click('#dailyLaunch');await t.tap('solves');await fit('list');await t.tap('cube4');await t.tap('clue');await fit('play');if(language!=='en'){const words=await t.text();assert(!/Give me|Watch the|to go|Par Five Solve|Moves/.test(words),language+' still has English: '+words)}await t.solve(4);await fit('win');await t.page.click('.questStart');await fit('done');await p.close()}))}
};
const only=process.env.ONLY;let passed=0,failed=0;const names=Object.keys(tests).filter(n=>!only||n.includes(only));
await Promise.all([0,1,2].map(async()=>{while(names.length){const n=names.shift();try{await tests[n]();passed++;console.log('ok',n)}catch(e){failed++;console.log('FAIL',n,'|',e.message.replace(/\u001b\[\d+m/g,'').split('\n').slice(0,7).join(' '))}}}));
console.log(passed+' passed');if(failed)process.exitCode=1;await browser.close();server.close();
