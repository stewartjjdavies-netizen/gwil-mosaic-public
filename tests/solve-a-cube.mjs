// Solve a Cube: that each cube is as kind as its level says, by having the lessons solve every one, then the real screens.
// Run: node tests/solve-a-cube.mjs. ONLY=<part of a name> runs some of it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import '../learn.js';import '../two/advice.js';import * as two from '../two/model.mjs';import '../cube-check.js';import '../games/solve-a-cube-bank.js';import '../games/solve-a-cube.js';
const {CubeLearn:L,CubeCheck:C,SolveACube:G}=globalThis,inverse=ms=>ms.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'");
// The same separate cube as tests/learn.mjs: stickers are points in space, and a turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]},sides={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]},perm={};
const join=(a,b)=>b.map(i=>a[i]);for(const m in sides){const [axis,on,n]=sides[m];let p=points.map((_,i)=>i);for(let k=n;k--;){const o=p.slice();points.forEach((q,i)=>{if(on(q))o[at.get(spin[axis](q).join())]=p[i]});p=o}perm[m]=p;perm[m+'2']=join(p,p);perm[m+"'"]=join(join(p,p),p)}
const turn=(s,m)=>perm[m].map(i=>s[i]),solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),A=L.lessons({points,turn,solved}),R=L.Righty.join(' '),F=L.Lefty.join(' ');
// Solved the lessons' way, from mixed with white on top: how many turns each part takes, and which hands the middle layer needs.
function lessonSolve(path,held=''){
 let s=['x2',...held?[held]:[]].reduce(turn,path.reduce(turn,solved));const o={};
 for(const id of ['cross','corner','middle','yellow','edges','place','twist']){
  const from=s,done=[];let n=0;for(;;){const a=A[id].advise(s,from,4,done);if(!a.moves.length){assert.equal(a.say,'done',id);break}for(const m of a.moves){s=turn(s,m);done.push(m);if(!'xyz'.includes(m[0]))n++}assert(done.length<600)}
  o[id]=n;if(id==='middle'){let x=' '+done.filter(m=>!'xyz'.includes(m[0])).join(' ')+' ';o.right=o.left=0;for(;;){const r=x.indexOf(' '+R+' '),l=x.indexOf(' '+F+' ');if(r<0&&l<0)break;const first=l<0||r>=0&&r<l,k=x.indexOf(' '+(first?F:R)+' ',first?r:l);o[first?'right':'left']++;x=k<0?'':x.slice(k+(first?F:R).length+1)}}
 }
 return o
}
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'},root=new URL('../',import.meta.url);let server,browser,url;
const start=async()=>{const {chromium}=createRequire(import.meta.url)('playwright');server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);await new Promise(r=>server.once('listening',r));browser=await chromium.launch();url='http://127.0.0.1:'+server.address().port+'/index.html'};
const main0='cubeQuest.game.solveACube.v1',key=main0;
const open=async({seed,width=390,lang,puzzle='3x3'}={})=>{const key=puzzle==='3x3'?main0:main0.replace('.v1','.'+puzzle+'.v1');const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await context.newPage(),errors=[];p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([key,seed,lang])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}));if(seed!==undefined&&!sessionStorage.seeded){sessionStorage.seeded=1;localStorage.setItem(key,typeof seed==='string'?seed:JSON.stringify(seed))}},[key,seed,lang]);
 const go=async()=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');assert.equal(await p.evaluate(puzzle=>cubeHost.go('solveACube',{puzzle}),puzzle),true);await p.waitForSelector('[data-act=any]')};await go();
 return {p,go,saved:()=>p.evaluate(k=>JSON.parse(localStorage[k]),key),tap:async a=>{await p.click('[data-act='+a+']')},turns:async ms=>{for(const m of ms)for(let i=0;i<(m[1]==='2'?2:1);i++){await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(12)}await p.waitForTimeout(60)},done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const tests={
 'every cube is really mixed up, none is there twice, and each is as kind as its level says':()=>{
  const all=Object.values(G.lists).flat(),cubes=all.map(p=>C.replay(C.solved,p));assert.equal(new Set(cubes).size,all.length);assert(G.lists.easy.length>=150&&G.lists.medium.length>=150&&G.lists.hard.length>=150);
  for(const p of all){const ms=p.split(' ');assert(ms.length>=15&&ms.length<=22,p);assert(ms.every((m,i)=>!i||m[0]!==ms[i-1][0]),p)}
  for(const level in G.lists)for(const p of G.lists[level]){
   const o=lessonSolve(p.split(' '));
   if(level==='easy'){assert(o.cross<=9,p);assert.equal(o.place+o.twist,0,p);assert.notEqual(!o.right,!o.left,p);assert(['y','y2',"y'"].some(h=>{const q=lessonSolve(p.split(' '),h);return !q.place&&!q.twist}),p)}
   else if(level==='medium'){assert(o.right&&o.left,p);assert.equal(o.twist,0,p)}
   else assert(o.right&&o.left&&o.place&&o.twist,p)}
 },
 'the way to a cross is counted right':()=>{
  // Checked against walking outwards from the cube, one turn at a time, comparing the cross alone.
  const names=[...'URFDLB'].flatMap(f=>[f,f+'2',f+"'"]),pairs=[[7,19],[5,10],[1,46],[3,37],[28,25],[32,16],[34,52],[30,43],[23,12],[21,41],[50,39],[48,14]],only=(s,f)=>pairs.map(([a,b])=>s[a]===f||s[b]===f?s[a]+s[b]:'..').join('');let seed=5;const random=()=>(seed=seed*16807%2147483647)/2147483647;
  const walk=(cube,f)=>{const want=only(C.solved,f);let edge=[cube];const seen=new Set([only(cube,f)]);for(let n=0;n<4;n++){if(edge.some(s=>only(s,f)===want))return n;const next=[];for(const s of edge)for(const m of names){const q=C.replay(s,[m]),k=only(q,f);if(!seen.has(k)){seen.add(k);next.push(q)}}edge=next}return edge.some(s=>only(s,f)===want)?4:5};
  for(let i=0;i<8;i++){const path=G.mix(random).slice(0,1+i),cube=C.replay(C.solved,path);for(const f of 'UFD')assert.equal(Math.min(5,G.crossIn(cube,f)),walk(cube,f),path+' '+f)}
 },
 'a quicker colour is only pointed out when it was much quicker, and noticed if they used it':()=>{let seed=9,n=0;const random=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<400;i++){const path=G.mix(random),cube=C.replay(C.solved,path),q=G.quickStart(path,[],['R','F','D','L','B']);if(!q)continue;n++;assert(q.n<=4&&q.n>0&&G.crossIn(cube,'U')>=q.n+2&&!q.spotted&&G.crossIn(cube,q.f)===q.n)}
  assert(n>20,n);const names=[...'URFDLB'].flatMap(f=>[f,f+'2',f+"'"]);let path,q;do{path=G.mix(random);q=G.quickStart(path,[],['F'])}while(!q);let s=C.replay(C.solved,path);const way=[];while(G.crossIn(s,'F')){const d=G.crossIn(s,'F'),m=names.find(m=>G.crossIn(C.replay(s,[m]),'F')<d);way.push([m]);s=C.replay(s,[m])}assert.equal(G.quickStart(path,way,['F']).spotted,true)},
 'every word is in all five languages':()=>{for(const [k,v] of Object.entries(G.words)){const w=v.split('|');assert.equal(w.length,5,k);const marks=x=>(x.match(/\{\d\}/g)||[]).sort().join();assert(w.every(x=>x.trim()&&marks(x)===marks(w[0])),k)}},
 'a solve can be left and carried on, and ends with the time, the moves and a way to keep it':async()=>{const g=await open(),p=g.p;await g.tap('easy');await p.waitForSelector('.solveArena');const {path}=(await g.saved()).run,way=inverse(path);
  await g.turns(["U"]);await p.click('[data-do=undo]');await p.waitForTimeout(60);assert.equal((await g.saved()).run.turns.length,0,'Undo is free');await g.turns(way.slice(0,8));await p.waitForTimeout(400);const was=(await g.saved()).run;await g.go();await g.tap('carryOn');await p.waitForSelector('.solveArena');assert.deepEqual((await g.saved()).run.turns,was.turns);assert((await g.saved()).run.ms>=was.ms);
  await g.turns(way.slice(8));await p.waitForSelector('[data-act=another]');const text=await p.innerText('.gamePage');assert(text.includes('Cube solved!')&&text.includes('\n'+way.length+'\n'),text);const after=await g.saved();assert.equal(after.run,null);assert.equal(after.done.easy.n,1);assert(after.done.easy.ms>300);
  await g.tap('keep');assert.equal(await p.innerText('[data-act=keep]'),'✓ Saved in My Scrambles');assert.equal(await p.isDisabled('[data-act=keep]'),true);const e=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.length,1);assert.equal(e[0].mine.turns.length,way.length);assert.equal(e[0].attempts[0].moves,way.length);
  assert.equal(await p.evaluate(({cube,mine})=>CubeCheck.solves(cube,mine.turns),e[0]),true);await g.done()},
 'after a few solves the slow way the coach suggests a lesson, once, and Learn keeps it':async()=>{
  const g=await open(),p=g.p,coach='cubeQuest.coach.v1',miss={facing:[1,0],bend:[0,0],finish:[0,0],daisy:true,paired:false};
  const again=async solves=>{await p.evaluate(([k,v])=>{if(v)localStorage[k]=JSON.stringify(v)},[coach,solves&&{version:1,solves,told:''}]);await g.go();await g.tap('easy');await p.waitForSelector('.solveArena');await g.turns(inverse((await g.saved()).run.path));await p.waitForSelector('[data-act=another]')},kept=()=>p.evaluate(k=>JSON.parse(localStorage[k]),coach);
  // Unwinding the mix-up isn't a method, so it teaches the coach nothing.
  await again([miss,miss]);assert.equal(await p.locator('[data-act=lesson]').count(),0);assert.equal((await kept()).solves.length,2);
  await again([miss,miss,miss]);assert.equal(await p.innerText('[data-act=lesson]'),'Learn has a quicker way for you to try ›');assert.equal((await kept()).told,'facing');
  await g.tap('lesson');await p.waitForSelector('#solo[data-phase=learnSkill]');assert.match(await p.innerText('#solo'),/The quick corner/);
  await again();assert.equal(await p.locator('[data-act=lesson]').count(),0,'said once');
  await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.waitForSelector('#solo[data-phase=learn]');assert.match(await p.innerText('[data-do=learnCoach]'),/Picked for you: The quick corner/);await p.click('[data-do=learnCoach]');await p.waitForSelector('#solo[data-phase=learnCoach]');assert.match(await p.innerText('#solo'),/The quick corner\s+You often do five Rightys/);
  // Something unreadable is the same as nothing.
  await p.evaluate(k=>localStorage[k]='{"version":1,"solves":7,"told":"x"}',coach);await again();assert.equal(await p.locator('[data-act=lesson]').count(),0);await g.done()},
 'the Coach page says what it knows, points to lessons, and says how to teach it more':async()=>{
  const g=await open(),p=g.p,none=[0,0],v=(o={})=>({facing:none,bend:none,finish:none,daisy:false,direct:!o.daisy,paired:true,twisted:false,...o}),slow=v({facing:[2,0],bend:[1,0],daisy:true,paired:false,twisted:true});
  const at=async solves=>{await p.evaluate(s=>localStorage['cubeQuest.coach.v1']=JSON.stringify({version:1,solves:s,told:''}),solves);await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.click('[data-do=learnCoach]');await p.waitForSelector('#solo[data-phase=learnCoach]');return p.innerText('#solo')};
  let s=await at([]);assert.match(s,/I don’t know you yet\s+Do one of these, and I’ll learn from it/);assert(!/mastered|noticed|Next steps/.test(s),s);assert.equal(await p.locator('[data-do=learnCoachSolve],[data-do=learnRate]').count(),2);
  s=await at([slow]);assert.match(s,/You make a daisy before the white cross\s+1 of 1 solve\n/);assert.match(s,/I’ve seen 1 solve\. 2 more, and I can pick lessons/);assert(!/mastered|Next steps/.test(s),s);
  s=await at([slow,slow,slow,v({daisy:true,paired:false,twisted:true})]);assert.match(s,/You use five Rightys when a white corner faces the front\s+3 of 3 solves/);assert.match(s,/You twist the last corners one by one\s+4 of 4 solves/);assert.match(s,/Next steps\s+The quick corner[\s\S]+Cubers call it: white corner inserts/);assert(!/mastered/.test(s),s);assert(!/know enough|Nothing to suggest/.test(s),s);assert.equal(await p.locator('[data-do^=learnOpen]').count(),3);
  await p.locator('[data-do^=learnOpen]').first().click();await p.waitForSelector('#solo[data-phase=learnSkill]');await p.click('#dailyLaunch');await p.waitForSelector('#solo[data-phase=learn]');assert.match(await p.innerText('[data-do=learnCoach]'),/Picked for you: The quick/);
  s=await at([v(),v(),v()]);assert.match(s,/Things you’ve mastered\s+✓ You go straight to the white cross\s+every time\s+✓ You put white corners and their edges in together\s+every time/);assert(!/What I’ve noticed/.test(s),s);assert.match(s,/Nothing to suggest yet\s+I’ve watched your last 3 solves/);assert(!/twist the last corners/.test(s),s);
  // Two solves, or one lapse, isn't mastery.
  s=await at([v(),v()]);assert(!/mastered/.test(s),s);s=await at([v(),v(),v(),v({daisy:true})]);assert.match(s,/noticed\s+You go straight to the white cross\s+3 of 4 solves/);
  // Rate me counts as knowing something, and points to where to start.
  await at([]);await p.click('[data-do=learnRate]');await p.click('[data-do=learnRateNever]');await p.waitForSelector('#solo[data-phase=play]');
  s=await at([]);assert.match(s,/Rate me says to start with Daisy/);assert.match(s,/Next steps\s+Daisy/);assert.match(s,/I don’t know enough yet\s+Do one of these/);
  await p.click('[data-do=learnCoachSolve]');await p.waitForSelector('[data-act=easy]');await g.done()},
 'agreeing keeps a lesson first, turning one down stops it, and neither counts as learnt':async()=>{
  const g=await open(),p=g.p,key='cubeQuest.coach.v1',slow={facing:[2,0],bend:[1,0],finish:[0,0],daisy:true,paired:false,twisted:true},kept=()=>p.evaluate(k=>JSON.parse(localStorage[k]),key);
  const learn=async()=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.waitForSelector('[data-do=learnCoach]')},page=async()=>{await learn();await p.click('[data-do=learnCoach]');await p.waitForSelector('#solo[data-phase=learnCoach]')},titles=()=>p.locator('.coachAdvice [data-do^=learnOpen] b').allInnerTexts(),about=n=>p.locator('.coachAdvice').filter({hasText:n});
  await p.evaluate(([k,s])=>localStorage[k]=JSON.stringify({version:1,solves:[s,s,s],told:'facing'}),[key,slow]);await page();const first=await titles();assert.equal(first.length,3);
  await about(first[2]).locator('[data-do^=learnCoachYes]').click();assert.equal((await titles())[0],first[2]);assert.equal(await about(first[2]).locator('[aria-pressed=true]').innerText(),'✓ You agree');
  await learn();assert((await p.innerText('[data-do=learnCoach]')).includes('Picked for you: '+first[2]));await p.click('[data-do=learnCoach]');
  await about(first[0]).locator('[data-do^=learnCoachNo]').click();const then=await titles();assert(!then.includes(first[0])&&then.length===3,then);assert((await p.innerText('[data-do=learnCoachAgain]')).includes(first[0]));
  // It's still so after another solve, and saying so changed no lesson.
  await g.go();await g.tap('easy');await p.waitForSelector('.solveArena');await g.turns(inverse((await g.saved()).run.path));await p.waitForSelector('[data-act=another]');assert.deepEqual(Object.values((await kept()).said).sort(),['no','yes']);assert.equal((await kept()).solves.length,3);
  await learn();assert(!/✓ (Followed|From memory|Remembered)/.test(await p.innerText('#solo')));await p.click('[data-do=learnCoach]');
  await p.click('[data-do=learnCoachAgain]');assert((await titles()).includes(first[0])||(await titles()).length===3);assert.equal(await p.locator('[data-do=learnCoachAgain]').count(),0);
  await about(first[2]).locator('[data-do^=learnCoachYes]').click();assert.equal(await p.locator('.coachAdvice [aria-pressed=true]').count(),0,'tapping again takes it back');
  // Nonsense in the save is ignored.
  await p.evaluate(([k,s])=>localStorage[k]=JSON.stringify({version:1,solves:[s,s,s],told:'',said:{facing:7,zz:'yes',bend:'no'}}),[key,slow]);await page();assert(!(await titles()).includes('The quick L'));await g.done()},
 'a lesson turned down isn’t pushed anywhere else, and one agreed to stays until it’s learnt':async()=>{
  const g=await open(),p=g.p,none=[0,0],note={facing:[1,0],bend:none,finish:none,daisy:false,paired:true,twisted:false};
  const learn=async()=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.waitForSelector('[data-do=learnCoach]')},rated=place=>p.evaluate(place=>{const k='studio3.single.v1',d=JSON.parse(localStorage[k]);d.learn={...d.learn,rate:{place,day:'2026-12-31',at:1}};localStorage[k]=JSON.stringify(d)},place),coach=async()=>{await learn();await p.click('[data-do=learnCoach]');await p.waitForSelector('#solo[data-phase=learnCoach]')};
  await p.evaluate(n=>localStorage['cubeQuest.coach.v1']=JSON.stringify({version:1,solves:[n,n,n],told:'facing'}),note);await learn();await p.click('[data-do=learnRate]');await p.click('[data-do=learnRateNever]');await p.waitForSelector('#solo[data-phase=play]');await learn();await rated('');
  await coach();await p.locator('.coachAdvice').filter({hasText:'The quick corner'}).locator('[data-do^=learnCoachNo]').click();await learn();
  assert(!/quick corner/i.test(await p.locator('.hubLead').allInnerTexts().then(l=>l.join('\n'))),'still pushed on Learn');assert(await p.locator('.hubList button',{hasText:'The quick corner'}).count(),'still in the list');
  // A beginner who's agreed to a lesson keeps it after the third solve.
  await rated('cross');await p.evaluate(()=>{const v=JSON.parse(localStorage['cubeQuest.coach.v1']);v.said={cross:'yes'};localStorage['cubeQuest.coach.v1']=JSON.stringify(v)});await coach();const s=await p.innerText('#solo');assert.match(s,/Next steps\s+White cross[\s\S]*You agree[\s\S]*The quick corner/);assert(!/Nothing to suggest/.test(s));
  // Theirs is one of the three, not a fourth.
  await p.evaluate(()=>{const v=JSON.parse(localStorage['cubeQuest.coach.v1']),n={facing:[0,0],bend:[1,0],finish:[0,0],daisy:true,direct:false,paired:false,twisted:true};v.solves=[n,n,n];localStorage['cubeQuest.coach.v1']=JSON.stringify(v)});await coach();
  const cards=await p.locator('.coachAdvice b').allInnerTexts();assert.equal(cards.length,3,cards.join(', '));assert.equal(cards[0],'White cross');await g.done()},
 'saving never replaces a solution of yours without saying so, and is all or nothing':async()=>{const g=await open(),p=g.p,main='cubeQuest.scrambles.v1',more='cubeQuest.scrambles.more.v1';
  await g.tap('easy');await p.waitForSelector('.solveArena');const run=await g.saved(),way=inverse(run.run.path),note=()=>p.innerText('[data-old]'),label=()=>p.innerText('[data-act=keep]'),shelf=()=>p.evaluate(k=>localStorage[k],main);
  const again=async(turns=way)=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(([k,v])=>{localStorage[k]=v;cubeHost.go('solveACube',{puzzle:'3x3'})},[key,JSON.stringify(run)]);await g.tap('carryOn');await p.waitForSelector('.solveArena');await g.turns(turns);await p.waitForSelector('[data-act=another]')};
  // `nth` write to a key fails, as on a full phone.
  const full=(k,nth=1)=>p.evaluate(([k,nth])=>{const real=Storage.prototype.setItem;let n=0;Storage.prototype.setItem=function(a,b){if(a===k&&++n===nth)throw new DOMException('full','QuotaExceededError');return real.call(this,a,b)};window.room=()=>{Storage.prototype.setItem=real;return n}},[k,nth]);
  await g.turns(way);await p.waitForSelector('[data-act=another]');assert.equal(await note(),'');
  // Full: nothing is written and it says so. Then there's room, and there is one attempt.
  const before=await shelf();await full(main);await g.tap('keep');assert.match(await label(),/Couldn’t save/);assert.equal(await shelf(),before);assert.equal(await p.isDisabled('[data-act=keep]'),false);assert.equal(await p.evaluate(()=>room()),1,'one write, so there is no half-saved cube');
  await g.tap('keep');assert.match(await label(),/Saved/);let [e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.attempts.length,1);
  // The player renames it, gives it a heart, and has an older, helped solution of their own to it.
  await p.evaluate(id=>{const b=CubeLibrary.backup();b.entries[0].name='Kitchen cube';localStorage.clear();localStorage.setItem('cubeQuest.firstMosaic.v1','1');CubeLibrary.restore(b);CubeLibrary.favour(id,true);CubeLibrary.keepMine(id,{turns:[...CubeLibrary.get(id).mine.turns,'R','R\''],helped:true,at:1000})},e.id);const n=way.length+2,warning='This replaces the '+n+'-move solution you saved before.';
  await again();assert.equal(await note(),warning);[e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.mine.at,1000);assert.equal(e.mine.helped,true,'nothing changes until they tap');
  // Full again: the old one is still there.
  const had=await shelf();await full(main);await g.tap('keep');assert.match(await label(),/Couldn’t save/);assert.equal(await shelf(),had);await p.evaluate(()=>room());
  await g.tap('keep');assert.match(await label(),/Saved/);assert.equal(await note(),'');let all=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(all.length,1);[e]=all;assert.deepEqual([e.name,e.fav,e.mine.turns.length,e.mine.helped,e.attempts.length],['Kitchen cube',true,way.length,false,2]);
  // The very same turns: nothing to replace, and the date it was first saved stays.
  const first=e.mine.at;await again();assert.equal(await note(),'');await g.tap('keep');assert.match(await label(),/Saved/);[e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.mine.at,first);assert.equal(e.attempts.length,3);
  // Another tab saves a solution while this page is open: the first tap only warns.
  await again();await p.evaluate(id=>CubeLibrary.keepMine(id,{turns:[...CubeLibrary.get(id).mine.turns,'U','U\''],at:2000}),e.id);await g.tap('keep');assert.equal(await note(),warning);assert.equal(await label(),'Save my solution');[e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.mine.at,2000);assert.equal(e.attempts.length,3);
  await g.tap('keep');[e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.mine.turns.length,way.length);assert.equal(e.attempts.length,4);
  // Room for the cubes but not their second copy: the cube is saved.
  await again();await p.evaluate(([id,k])=>{CubeLibrary.favour(id,false);localStorage.removeItem(k)},[e.id,more]);await full(more);await g.tap('keep');assert.match(await label(),/Saved/);await p.evaluate(()=>room());assert.equal((await p.evaluate(()=>CubeLibrary.backup().entries))[0].attempts.length,5);
  // Once they've seen its answer, it counts as helped.
  await p.evaluate(ks=>ks.forEach(k=>localStorage.removeItem(k)),[main,more]);await again();await g.tap('keep');[e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.mine.helped,false);await p.evaluate(id=>CubeLibrary.seen(id),e.id);await again();await g.tap('keep');[e]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(e.attempts.at(-1).helped,true);await g.done()},
 'own cube made from the turns shown, timed, and kept apart from the ones on screen':async()=>{
  const g=await open({seed:{version:1,run:null,done:{easy:{n:2,ms:61000}},used:{}}}),p=g.p,state=()=>p.getAttribute('.rt','data-state'),time=async l=>{await p.waitForSelector('.rt[data-state=run]');await p.waitForTimeout(700);await p.mouse.click(30,30);await p.waitForSelector('.rt[data-state=done]');await p.waitForSelector('[data-act=solved]:enabled')};
  assert.match(await p.innerText('[data-act=easy]'),/Solved 2[^]*1:01/);await g.tap('real');assert.doesNotMatch(await p.innerText('[data-act=easy]'),/Solved/,'a real cube starts its own count');
  for(const l of ['easy','any']){
   await g.tap(l);await p.waitForSelector('.rtCup');const {path}=(await g.saved()).run;assert.equal(await p.locator('.rtTurns').isVisible(),false);
   await g.tap('reveal');assert.deepEqual(await p.locator('.rtTurns li').allInnerTexts(),path);assert.match(await p.innerText('[data-act=reveal]'),/Hide/);await g.tap('reveal');assert.equal(await p.locator('.rtTurns').isVisible(),false);
   await g.tap('start');await time(l);await g.tap('solved');await p.waitForSelector('[data-act=another]');assert.equal(await p.locator('[data-act=keep]').count(),0);
   if(l==='any'){await g.tap('keepTime');assert.match(await p.innerText('[data-act=keepTime]'),/✓/);assert.equal(await p.isDisabled('[data-act=keepTime]'),true);const [e,...more]=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(more.length,0);assert.equal(e.real.length,1);assert(e.real[0].ms>=500);assert.equal(C.replay(e.cube,e.best.entered),C.solved);assert.equal(e.attempts.length,0)}
   await g.tap('levels')
  }
  const s=await g.saved();assert.deepEqual(s.done,{easy:{n:2,ms:61000}});assert.deepEqual(Object.keys(s.real),['easy','any']);assert(s.real.easy.n===1&&s.real.easy.ms>=500&&s.real.easy.ms<9000);assert.equal(s.run,null);
  await g.go();assert.equal(await p.getAttribute('[data-act=real]','aria-pressed'),'true','it remembers');assert.match(await p.innerText('[data-act=easy]'),/Solved 1[^]*Best \d\.\d\d/);await g.tap('screen');assert.match(await p.innerText('[data-act=easy]'),/Solved 2[^]*1:01/);await g.tap('easy');await p.waitForSelector('.solveArena');
  // From a cube on the screen to the same one by hand, and back again.
  const {path}=(await g.saved()).run;await g.turns(['R']);await g.tap('own');await p.waitForSelector('.rtCup');await g.tap('reveal');assert.deepEqual(await p.locator('.rtTurns li').allInnerTexts(),path);await p.click('[data-do=gameBack]');await p.waitForSelector('.solveArena');assert.equal((await g.saved()).run.turns.length,1);await g.done()},
 'the cup lifts only while it’s held':async()=>{
  const g=await open(),p=g.p,up=()=>p.evaluate(()=>document.querySelector('.rtCup').classList.contains('up'));await g.tap('real');await g.tap('easy');await p.waitForSelector('.rtCup');const r=await p.locator('.rtCup').boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
  assert.equal(await up(),false);await p.mouse.move(x,y);await p.mouse.down();assert.equal(await up(),true);await p.mouse.move(x,y+300);assert.equal(await up(),true);await p.mouse.up();assert.equal(await up(),false,'even let go of somewhere else');
  await p.mouse.move(x,y);await p.mouse.down();await p.evaluate(()=>document.querySelector('.rtCup').dispatchEvent(new PointerEvent('pointercancel',{pointerId:1})));assert.equal(await up(),false);await p.mouse.up();
  // A second finger can't put it down, and can't keep it up.
  const finger=(type,pointerId)=>p.evaluate(([type,pointerId])=>document.querySelector('.rtCup').dispatchEvent(new PointerEvent(type,{pointerId,bubbles:true})),[type,pointerId]);
  for(const end of ['pointerup','pointercancel','lostpointercapture']){await finger('pointerdown',7);await finger('pointerdown',8);await finger(end,8);assert.equal(await up(),true,end);await finger(end,7);assert.equal(await up(),false,end)}
  await p.focus('.rtCup');await p.keyboard.down(' ');assert.equal(await up(),true);await p.keyboard.up(' ');assert.equal(await up(),false);await p.keyboard.down('Enter');await p.evaluate(()=>document.activeElement.blur());assert.equal(await up(),false);await p.keyboard.up('Enter');
  // The cup hides the whole cube, and the cube is the one the turns make.
  assert(await p.evaluate(()=>{const c=document.querySelector('.rt canvas'),d=c.getContext('2d').getImageData(0,0,760,760).data;for(let i=3;i<d.length;i+=4)if(d[i])return true}));await g.done()},
 'the clock: cancelled, stopped by mistake, carried on, and asleep':async()=>{
  const g=await open(),p=g.p,state=()=>p.getAttribute('.rt','data-state'),until=s=>p.waitForSelector('.rt[data-state='+s+']');await g.tap('real');await g.tap('easy');await p.waitForSelector('.rtCup');
  await g.tap('start');assert.equal(await p.innerText('.rtClock'),'3');await p.mouse.click(40,700);assert.equal(await state(),'set');await p.waitForTimeout(1200);assert.equal(await state(),'set','a count that was cancelled never starts the clock');
  // Tapped from inside the page the moment the clock starts, so a busy computer can't make it late.
  const soon=p.evaluate(()=>new Promise(r=>{const el=document.querySelector('.rt'),o=new MutationObserver(()=>{if(el.dataset.state!=='run')return;o.disconnect();el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,isPrimary:true,button:0}));r(el.dataset.state)});o.observe(el,{attributes:true})}));
  await g.tap('start');assert.equal(await soon,'run','too soon to be a solve');await p.waitForTimeout(650);await p.mouse.click(195,600);await p.mouse.click(195,600);await p.mouse.click(195,545);assert.equal(await state(),'done','one tap never answers the question too');
  const shown=parseFloat(await p.innerText('.rtClock'));await p.waitForSelector('[data-act=carry]:enabled');await p.waitForTimeout(900);await g.tap('carry');await p.waitForTimeout(200);await p.keyboard.press('Tab');assert.equal(await state(),'run');await p.keyboard.press('x');await until('done');assert(parseFloat(await p.innerText('.rtClock'))>shown+1.4,'carrying on counts the time in between');
  await p.waitForSelector('[data-act=again]:enabled');await g.tap('again');assert.equal(await state(),'set');assert.equal((await g.saved()).real.easy,undefined);
  // A phone that sleeps can stop one clock, so the other is believed.
  await g.tap('start');await until('run');await p.evaluate(()=>{const was=Date.now.bind(Date),hide=v=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>v});document.dispatchEvent(new Event('visibilitychange'))};hide(true);Date.now=()=>was()+60000;hide(false)});await p.waitForTimeout(600);await p.mouse.click(40,700);await until('done');assert.match(await p.innerText('.rtClock'),/^1:0\d\.\d\d$/);
  await p.waitForSelector('[data-act=again]:enabled');await g.tap('again');await g.tap('start');await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});assert.equal(await state(),'set','leaving during the count puts it back');
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false})});await g.tap('start');await until('run');await p.evaluate(()=>document.querySelector('#solo [data-do=gameBack]').click());assert.equal(await state(),'run');await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('#solo [data-do=gameBack]').click());assert.equal(await state(),'done','Back stops it rather than losing it');await p.evaluate(()=>document.querySelector('#solo [data-do=gameBack]').click());assert.equal(await state(),'set');await p.click('[data-do=gameBack]');await p.waitForSelector('[data-act=easy]');
  await p.waitForTimeout(3300);assert.deepEqual((await g.saved()).real,{});await g.done()},
 'open twice, neither one loses what the other has done':async()=>{
  const g=await open({seed:{version:1,run:null,done:{easy:{n:2,ms:61000}},used:{}}}),a=g.p,b=await a.context().newPage();b.setDefaultTimeout(9000);
  const start=async p=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('solveACube',{puzzle:'3x3'}));await p.waitForSelector('[data-act=easy]')},tap=(p,k)=>p.click('[data-act='+k+']'),real=async p=>{await tap(p,'real');await tap(p,'easy');await tap(p,'start');await p.waitForSelector('.rt[data-state=run]');await p.waitForTimeout(650);await p.mouse.click(30,30);await p.click('[data-act=solved]');await p.waitForSelector('[data-act=another]')};
  await start(b);await real(a);const was=await a.evaluate(k=>localStorage[k],key);assert.equal(JSON.parse(was).real.easy.n,1);
  await b.click('[data-do=gameBack]');await b.waitForSelector('.newHome [data-action]');assert.equal(await a.evaluate(k=>localStorage[k],key),was,'leaving without playing writes nothing');
  // Both playing: each adds to what's there.
  await start(b);await real(b);await tap(a,'another');await tap(a,'onScreen');await a.waitForSelector('.solveArena');const way=inverse((await g.saved()).run.path);await b.bringToFront();await tap(b,'levels');await real(b);
  const mid=await g.saved();assert(mid.real.easy.n>=2);await a.bringToFront();await g.turns(way);await a.waitForSelector('[data-act=another]');const end=await g.saved();assert.deepEqual([end.done.easy.n,end.real.easy.n,end.used.easy.length],[3,mid.real.easy.n,mid.used.easy.length]);
  // A cube finished in one isn't brought back by the clock in the other.
  await tap(a,'levels');await tap(a,'screen');await tap(a,'easy');await a.waitForSelector('.solveArena');await g.turns(['U']);await start(b);await tap(b,'carryOn');await b.waitForSelector('.solveArena');const {run}=await g.saved();
  for(const m of inverse([...run.path,'U']))for(let i=0;i<(m[1]==='2'?2:1);i++){await b.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await b.waitForTimeout(12)}await b.waitForSelector('[data-act=another]');
  await a.bringToFront();await a.waitForTimeout(300);await a.click('[data-do=gameBack]');await a.waitForSelector('[data-act=easy]');assert.equal((await g.saved()).run,null);assert.equal((await g.saved()).done.easy.n,4);assert.equal(await a.locator('[data-act=carryOn]').count(),0);
  await a.reload();await a.waitForSelector('.newHome [data-action]');const file=await a.evaluate(()=>savedProgress.backup().games.solveACube);assert.deepEqual([file.done.easy.n,file.real.easy.n],[4,mid.real.easy.n]);await g.done()},
 'a game left open behind another can’t take back turns or time':async()=>{
  const go=async p=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('solveACube',{puzzle:'3x3'}));await p.click('[data-act=carryOn]');await p.waitForSelector('.solveArena')},run={level:'any',path:['U','F','D2'],ms:2000,turns:[{turns:['R'],cost:1}]};
  // The other one takes the turn back and plays another.
  const g=await open({seed:{version:1,run,done:{},used:{}}}),a=g.p;await a.click('[data-act=carryOn]');await a.waitForSelector('.solveArena');const b=await a.context().newPage();b.setDefaultTimeout(9000);
  await go(b);await b.keyboard.press('Control+z');await b.waitForTimeout(200);await b.keyboard.press('l');await b.waitForTimeout(700);await b.click('[data-do=gameBack]');await b.waitForSelector('[data-act=easy]');
  const mine=(await g.saved()).run;assert.deepEqual(mine.turns.map(v=>v.turns.join()),['L']);await a.bringToFront();await a.click('[data-do=gameBack]');await a.waitForSelector('[data-act=easy]');assert.deepEqual((await g.saved()).run,mine);
  // The same turns in both, but longer spent in one.
  await a.click('[data-act=carryOn]');await a.waitForSelector('.solveArena');await a.evaluate(([k])=>{const v=JSON.parse(localStorage[k]);v.run.ms=90000;localStorage[k]=JSON.stringify(v)},[key]);
  await a.click('[data-do=gameBack]');await a.waitForSelector('[data-act=easy]');assert.equal((await g.saved()).run.ms,90000);await g.done()},
 'a backup joins real cubes on their own, and older saves still open':()=>{
  const a={version:1,run:null,done:{easy:{n:2,ms:9000}},used:{},real:{easy:{n:1,ms:30000}},way:'real'},b={version:1,run:null,done:{easy:{n:5,ms:12000}},used:{},real:{easy:{n:4,ms:41000},hard:{n:1,ms:90000}}},j=G.join(a,b);
  assert.deepEqual(j.done,{easy:{n:5,ms:9000}});assert.deepEqual(j.real,{easy:{n:4,ms:30000},hard:{n:1,ms:90000}});assert.equal(j.way,'real');assert.deepEqual(G.join(j,b),j);assert.deepEqual(G.join(undefined,a),G.read(a));
  for(const bad of [{path:[['R2']],turns:[]},{path:['U'],turns:[{turns:[['R']],cost:1}]}])assert.deepEqual(G.join(null,{...b,run:{level:'any',ms:0,...bad}}),{...G.read(b),run:null},'a turn that isn’t a word is dropped, and the rest is kept');
  for(const z of ['2x2','pyraminx'])assert.equal(G.join(null,{version:1,done:{},used:{},run:{level:'any',path:[['R']],turns:[],ms:0}},z),null,z)
  const old=G.read({version:1,run:null,done:{easy:{n:1}},used:{}});assert.deepEqual([old.real,old.way],[{},'screen']);assert.deepEqual(G.read({version:1,run:null,done:{},used:{},real:{easy:{n:-1},medium:{n:2,ms:'x'},nope:{n:1}},way:'x'}).real,{medium:{n:2}})},
 'the 2×2 cubes suit their levels, going by how the 2×2 lessons solve them':()=>{const {advise}=globalThis.TwoAdvice(L),lists=G.puzzles['2x2'].lists,seen=new Set();
  for(const l of ['easy','medium','hard']){assert.equal(lists[l].length,48);let last=0;for(const text of lists[l]){const ms=text.split(' '),cube=two.replay(two.solved,ms),done=[],o={layer:0,place:0,twist:0};assert.equal(ms.length,11);assert(ms.every(m=>/^[URF][2']?$/.test(m)));assert(!seen.has(cube));seen.add(cube);
   for(let k=0;k<300;k++){const a=advise(cube,done);if(a.say==='solved')break;assert(a.moves.length);for(const m of a.moves){done.push(m);if(!'xyz'.includes(m[0]))o[a.stage||'twist']++}}
   assert.match(two.replay(cube,done),/^(?:(.)\1{3}){6}$/);const all=o.layer+o.place+o.twist;assert(all>=last,'the kindest first');last=all;
   if(l==='easy')assert(o.layer<=22&&(!o.twist||o.place<=2)&&all<=46);if(l==='medium')assert(o.layer<=26&&o.place>2&&o.twist&&all>46&&all<=62);if(l==='hard')assert(o.layer>=26&&o.place>=17&&o.twist>=28&&all>62)}}},
 'a 2×2 and a Pyraminx are solved, timed and carried on like the 3×3, each with results of its own':async()=>{
  const turn=async(g,z,ms)=>{for(const m of ms)for(let i=0;i<(m[1]==='2'?2:1);i++){if(z==='pyraminx')await g.p.click('[data-turn="'+m+'"]');else await g.p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await g.p.waitForTimeout(15)}await g.p.waitForTimeout(60)};
  const undo=(z,ms)=>z==='pyraminx'?ms.slice().reverse().map(m=>m[1]?m[0]:m+"'"):inverse(ms);
  await Promise.all(['2x2','pyraminx'].map(async z=>{const g=await open({puzzle:z}),p=g.p;assert.equal(await p.locator('.gameRow').count(),z==='2x2'?4:1);await g.tap('any');await p.waitForSelector(z==='2x2'?'.solveArena':'.pyrBoard');
   const {run}=await g.saved(),way=undo(z,run.path),press=way.flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m]);await turn(g,z,press.slice(0,3));await p.click('[data-do=undo]');await p.waitForTimeout(60);assert.equal((await g.saved()).run.turns.length,2);
   await g.go();await g.tap('carryOn');await p.waitForSelector('[data-do=undo]:enabled');await p.click('[data-do=undo]');await p.waitForTimeout(60);
   // A 2×2 finished facing another way is just as solved.
   const last=way.at(-1),n=last[1]==='2'?2:1;await turn(g,z,press.slice(1,-n));await turn(g,z,z==='2x2'?[{U:'D',R:'L',F:'B'}[last[0]]+(last[1]||'')]:[last]);
   await p.waitForSelector('[data-act=another]');assert.match(await p.innerText('.gamePage'),new RegExp('Moves\\s+'+way.length));assert.equal(await p.locator('[data-act=next],[data-act=keepTime]').count(),0);
   await g.tap('levels');await g.tap('real');await g.tap('any');await p.waitForSelector('.rtCup');assert.deepEqual(await p.locator('.rtTurns li').allTextContents(),(await g.saved()).run.path);
   assert(await p.evaluate(()=>{const c=document.querySelector('.rt canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i])return true}));
   await g.tap('start');await p.waitForSelector('.rt[data-state=run]');await p.waitForTimeout(650);await p.mouse.click(30,30);await g.tap('solved');await p.waitForSelector('[data-act=another]');
   const s=await g.saved();assert.deepEqual([s.done.any.n,s.real.any.n],[1,1]);assert.deepEqual(await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('cubeQuest.game.'))),['cubeQuest.game.solveACube.'+z+'.v1']);
   const file=await p.evaluate(()=>savedProgress.backup().games);assert.equal(file['solveACube@'+z].real.any.n,1);assert.deepEqual(G.join(s,s,z),G.join(s,undefined,z));await g.done()}))},
 'the same cube doesn’t come round again until they’ve all been used':async()=>{const n=G.lists.easy.length,g=await open({seed:{version:1,run:null,done:{},used:{easy:[...Array(n-1).keys()]}}});await g.tap('easy');await g.p.waitForSelector('.solveArena');assert.equal((await g.saved()).run.path.join(' '),G.lists.easy[n-1]);await g.p.click('[data-do=gameBack]');await g.tap('easy');await g.p.waitForSelector('.solveArena');assert.equal((await g.saved()).used.easy.length,1);await g.done()},
 'a damaged save never stops it opening, or hands over a solved cube':async()=>{const run={level:'easy',path:['R'],ms:5,turns:[]};for(const seed of ['{',null,{version:9},{version:1,run:{...run,path:['X']}},{version:1,run:{...run,turns:[{turns:["R'"],cost:1}]}},{version:1,run:{...run,ms:-1}},{version:1,run:{...run,path:[['R']]}},{version:1,run:{...run,turns:[{turns:[],cost:1}]}},{version:1,run:7,done:{easy:{n:-2}},used:{easy:'x'}}]){const g=await open({seed});assert.equal(await g.p.locator('[data-act=carryOn]').count(),0,JSON.stringify(seed));await g.tap('any');await g.p.waitForSelector('.solveArena');await g.done()}},
 'every page fits a small phone in every language':async()=>{await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({width:320,lang}),p=g.p,fits=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,lang);await fits();await g.tap('hard');await p.waitForSelector('.solveArena');await fits();await g.tap('own');await p.waitForSelector('.rtCup');await g.tap('reveal');await fits();await g.tap('start');await fits();await p.waitForSelector('.rt[data-state=run]');await fits();await p.waitForTimeout(600);await p.mouse.click(20,20);await p.waitForSelector('[data-act=solved]:enabled');await fits();const seen=await p.innerText('.rt');if(lang)assert.doesNotMatch(seen,/Solved|carry|Start/,lang);await g.tap('solved');await fits();await g.done()}))}
};
const list=Object.entries(tests).filter(([n],i)=>n.includes(process.env.ONLY||'')&&(!process.env.PART||i%+process.env.PART.split('/')[1]===process.env.PART.split('/')[0]-1));let bad=0;const run=async([name,f])=>{try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+'\n'+(e.stack||e).toString().slice(0,900))}};
if(list.some(([,f])=>f.constructor.name==='AsyncFunction'))await start();
for(const t of list.filter(([,f])=>f.constructor.name!=='AsyncFunction'))await run(t);const slow=list.filter(([,f])=>f.constructor.name==='AsyncFunction');for(let i=0;i<slow.length;i+=3)await Promise.all(slow.slice(i,i+3).map(run));
await browser?.close();server?.close();process.exit(bad?1:0);
