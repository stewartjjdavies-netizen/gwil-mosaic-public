// The Coach's page for each puzzle, from solves that are written down. Run: node tests/coach-pages.mjs. PICTURES=<folder> keeps what it looks like.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import '../learn.js';import '../two/advice.js';import * as Two from '../two/model.mjs';import * as Pyr from '../pyraminx/model.mjs';import {earlyLesson} from '../pyraminx/early-lesson.mjs';import {edgeLesson} from '../pyraminx/edge-lesson.mjs';import {look} from '../coach-small.js';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
// Solves done just as Learn teaches them.
const undo=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'",whole=(s,n)=>s.match(RegExp('.{'+n+'}','g')).every(v=>v===v[0].repeat(n)),stop=(cube,turns,turn,n)=>{for(let i=0;i<turns.length;i++){cube=turn(cube,turns[i]);if(whole(cube,n))return turns.slice(0,i+1)}},advice=TwoAdvice(CubeLearn);
const fixed=turns=>{const back=[],out=[];for(const m of turns){if('xyz'.includes(m[0])){back.unshift(undo(m));continue}out.push(Two.faces[Two.replay(Two.solved,back).indexOf(m[0])>>2]+m.slice(1))}return out};
const made={'2x2':i=>{const path=Array.from({length:12},(_,k)=>'URF'[(k+(k*k*(i+3)>>2)%2+i)%3]+["","'","2"][(k*i+k)%3]),cube=Two.replay(Two.solved,path),turns=[];for(let k=0;k<250;k++){const a=advice.advise(cube,turns);if(a.say==='solved')break;turns.push(...a.moves)}return {path,turns:fixed(stop(cube,turns,Two.turn,4)),cube}},
 pyraminx:i=>{const path=Array.from({length:10},(_,k)=>'ULRB'[(k*(i%3+1)+i)%4]+(k*i%2?"'":'')),cube=Pyr.apply(Pyr.solved,path);let s=cube,turns=[];for(let k=0;k<80;k++){const a=edgeLesson(s,0);if(a.ok){if(a.solved)break;turns.push(...a.next.moves);s=Pyr.apply(s,a.next.moves)}else{const b=earlyLesson(s);if(!b.next)return {};turns.push(b.next.move);s=Pyr.turn(s,b.next.move)}}return {path,turns:stop(cube,turns,Pyr.turn,9),cube}}};
const taught=(z,ok,n)=>{const out=[];for(let i=1;out.length<n&&i<400;i++){let v;try{v=made[z](i)}catch{continue}const seen=v.turns&&look(z,v.cube,v.turns);if(seen&&ok(Object.values(seen.chances)[0])&&!out.some(w=>w.path.join()===v.path.join()))out.push(v)}assert.equal(out.length,n,z);return out};
const server=createServer(async(q,r)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(n,root));r.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
const open=async()=>{const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));await p.goto(url);await p.waitForSelector('.newHome .ch-door');
 const g={p,text:()=>p.innerText('#solo'),add:(z,v,more={})=>p.evaluate(async([z,v,more])=>(await SolveLog.add({puzzle:z,surface:'screen',mode:'practice',scramble:v.path.join(' '),cube:v.cube,ms:60000,moves:v.turns.length,taps:v.turns.map((m,i)=>[m,i*500]),...more}))?.id,[z,v,more]),
  learn:async z=>{await p.evaluate(z=>cubeHost.go('learn',{puzzle:z}),z);await p.click(z==='pyraminx'?'[data-act=coach]':'[data-do=learnCoach]');await p.waitForSelector('#solo[data-phase=learnCoach]')},says:re=>p.waitForFunction(s=>new RegExp(s).test(document.querySelector('#solo').innerText),re.source),
  shot:async n=>{if(process.env.PICTURES)await p.waitForTimeout(250),await p.screenshot({path:process.env.PICTURES+'/'+n+'.png',fullPage:true})},done:async()=>{assert.deepEqual(errors,[]);await c.close()}};return g};
const small=z=>async()=>{const g=await open(),{p}=g,long=taught(z,c=>c[0]>0&&(z!=='2x2'||!c[1]),3),[one]=long;await g.learn(z);await g.says(/I don’t know you yet/);assert.equal(await p.getAttribute('[data-do="learnCoachFor-'+z+'"]','aria-pressed'),'true');
  // Two practice ones are enough to notice, and one that's been left out isn't.
  for(const v of long.slice(0,2))assert(await g.add(z,v));const out=await g.add(z,long[2]);await p.evaluate(id=>SolveLog.count(id,false),out);await g.add(z,one,{helped:true});await p.click('[data-do="learnCoachFor-'+z+'"]');await g.says(/I’ve seen 2 solves/);assert.match(await g.text(),/2 of 2 solves/);assert.equal(await p.locator('[data-do=learnCoachLesson]').count(),0);
  await p.evaluate(id=>SolveLog.count(id,true),out);await p.click('[data-do="learnCoachFor-'+z+'"]');await g.says(/3 of 3 solves/);await g.shot('coach-'+z);
  // Somebody who puts Pyraminx edges in as they're taught always has one that goes straight in, so there's nothing to tell them.
  if(z==='2x2'){await p.click('[data-do=learnCoachLesson]');await p.waitForSelector('#solo[data-phase=learnSkill]');await p.goto(url);await p.waitForSelector('.newHome .ch-door');await g.learn(z)}else{assert.equal(await p.locator('[data-do=learnCoachLesson]').count(),0);assert.match(await g.text(),/Nothing to suggest yet/)}
  await p.click('[data-do=learnCoachSolve]');await p.waitForSelector('[data-act=competition]');assert.match(await g.text(),z==='2x2'?/2×2/:/Pyraminx/);await g.done()};
// Invented solves done the beginner's way, the same ones as tests/coach-methods.mjs: scramble, turns, where the quicker way starts, turns it took, turns it would have taken, cases.
const beginners={
 '3x3':[
  ["L2 R2 U2 L2 D2 L2 R2 F D F F2 R' F' B' B2 B' B U2 L' L' B2 R' B2 U2 R2", "R B F' L' D' B D2 L2 D2 B2 D R2 F2 D L D L' D' D B D B' D' B D B' D' B D B' D' D' F D F' D' D2 R D R' D' D L D L' D' F' D' F D D2 D' L' D' L D B D B' D' D2 D F D F' D' R' D' R D D D' B' D' B D R D R' D B R D R' D' B' R D R' D R D D R' D D L' D' L D' L' D' D' L R' B R' F F R B' R' F F R R", 79, 31, 25, ["OLL16", "Z"]],
  ["F D' F' F2 U U F' R2 R2 R F' R2 L2 F B2 F' F B' D L2 F B' B' B2 F'", "B R D F R2 D2 F2 D L2 B2 D L D L' D' D2 R D R' D' D' F D F' D' F D F' D' F D F' D' F D F' D' F D F' D' R' D' R D F D F' D' D2 D L D L' D' F' D' F D D D R D R' D' B' D' B D F D F' D F D D F' D' B' D' B D' B' D' D' B D' F' R F' L L F R' F' L L F F D' F D F' D F D D F' D B' D' B D' B' D' D' B D", 68, 43, 23, ["OLL25", "Nb"]],
  ["U' B B2 D2 B2 U2 F2 U' U F F F' L2 U' D' U F R' R2 B' U' L F F U", "B' R L' F2 D' F2 D2 L2 D2 B2 D2 R2 D' F D F' D' F D F' D' F D F' D' D R D R' D' R D R' D' R D R' D' L D L' D' D' B D B' D' D L D L' D D' R' D' R D F D F' D' D D' F' D' F D L D L' D' D D' B' D' B D R D R' B R D R' D' B' B R D R' D' B' D R D R' D R D D R' R D R' D R D D R' R' B R' F F R B' R' F F R R D R' B R' F F R B' R' F F R R D R D R' D R D D R' D L' D' L D' L' D' D' L", 80, 56, 19, ["OLL44", "Ua"]],
 ],
 '2x2':[
  ["D2 F2 R2 B' F R' L' L2 L D' L' B R2 U", "D' F D F' D' B D B' D' D R D' L' D R' D' L D R U R' U' R U R' U' R U R' U' R U R' U' D D R U R' U' R U R'", 8, 32, 19, ["sune", "adjacent-one"]],
  ["F' B' R2 L D U2 B2 B' B U' B U' U' R'", "F L F' L' B L B' L' D L D' L' D L D' L' L D R D' R' D R D' R' L D R D' R' D R D' R' D R D' R' D R D' R' L'", 15, 26, 19, ["t", "adjacent-one"]],
  ["U R F B2 L2 D2 L2 B' U' L2 L D' D2 U'", "L U L' U' U' B U B' U' U' U B U' F' U B' U' F B D B' D' B D B' D' U B D B' D' B D B' D' U U B D B' D' B D B'", 8, 33, 17, ["h", "adjacent-one"]],
 ],
 'pyraminx':[
  ["r B' l' u' R R u B R' L' l R' b' U b r B r u' l L' u' R' b' R' U B'", "u' l' b U L' L R L' R' R' U' R' U R L R L' R L R L' L R L' R L R L' U' B U B' R B' R' B", 14, 19, 6, ["mixed-left"]],
  ["u' B' L' R l' R B r L' u l b' b L' B u u L l' b r' l R u L' B b", "b B L' B' L B R B R' B' U B U' B U B U' L' R L R' B R' B' R", 10, 15, 6, ["mixed-right"]],
  ["B r U' u L' u r u L u' r' R U' u L' L u r L r' u' b' b' r' u U' U", "u' b' U' L' R' B' L' U' L U R U R' U R U R' R U R' U R U R'", 10, 11, 7, ["cycle-left"]],
 ],
};
const ways={'2x2':{title:'Quicker 2×2',known:['sune','t','h','adjacent-one']},pyraminx:{title:'Quicker last edges',known:['mixed-left','mixed-right','cycle-left']}};
const quicker=z=>async()=>{const g=await open(),{p}=g,card=p.locator('[data-do=learnCoachWay]'),again=()=>p.click('[data-do="learnCoachFor-'+z+'"]'),said=()=>p.evaluate(()=>[JSON.parse(localStorage['cubeQuest.coach.ways.v1']||'{}').said,JSON.parse(localStorage['cubeQuest.coach.v1']).said]),M=z==='2x2'?Two:Pyr,play=M.replay||M.apply;
  const list=beginners[z].map(([path,turns,,was,now])=>({path:path.split(' '),turns:turns.split(' '),cube:play(M.solved,path.split(' ')),saved:was-now})),base=Date.now()-1e6;
  for(const [i,v] of list.slice(0,2).entries())assert(await g.add(z,v,{at:base+i*1000}));await g.learn(z);await g.says(/I’ve seen \d|I don’t know/);assert.equal(await card.count(),0,'two aren’t enough');
  const last=list[2],id=await g.add(z,last,{at:base+2000});await again();await card.waitFor();assert.match(await card.innerText(),RegExp(ways[z].title));assert.match(await card.innerText(),RegExp('saved you '+last.saved+' turns on your last solve'));await g.shot('coach-way-'+z);
  // One that isn't to count isn't used here either.
  await p.evaluate(id=>SolveLog.count(id,false),id);await again();await g.says(/I’ve seen|watched|don’t know/);await p.waitForTimeout(400);assert.equal(await card.count(),0);await p.evaluate(id=>SolveLog.count(id,true),id);await again();await card.waitFor();
  // Agreed to and not, then turned down and asked for again. The 3×3's own answers stay as they are.
  await p.evaluate(()=>{const v=JSON.parse(localStorage['cubeQuest.coach.v1']||'{"version":1,"solves":[],"told":""}');v.version=1;v.said={...v.said,facing:'no'};localStorage['cubeQuest.coach.v1']=JSON.stringify(v)});
  const k=z==='2x2'?'ortega':'last-edges';await p.click('[data-do=learnCoachWayYes]');await p.waitForSelector('[data-do=learnCoachWayYes][aria-pressed=true]');assert.deepEqual(await said(),[{[k]:'yes'},{facing:'no'}]);await p.click('[data-do=learnCoachWayYes]');await p.waitForSelector('[data-do=learnCoachWayYes][aria-pressed=false]');
  await p.click('[data-do=learnCoachWayNo]');await p.waitForSelector('[data-do=learnCoachWayAgain]');assert.equal(await card.count(),0);assert.deepEqual(await said(),[{[k]:'no'},{facing:'no'}]);
  // It's still turned down after the game's been opened again, and so is asking for it back.
  const reopen=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await g.learn(z)};await reopen();await p.waitForSelector('[data-do=learnCoachWayAgain]');assert.equal(await card.count(),0);await p.click('[data-do=learnCoachWayAgain]');await card.waitFor();assert.deepEqual(await said(),[{},{facing:'no'}]);await reopen();await card.waitFor();
  // It opens the cases, and Back comes here.
  await card.click();await p.waitForSelector(z==='2x2'?'[data-act=case-sune]':'[data-act=case-flip-front]');await p.click('[data-do=gameBack]');await p.waitForSelector('#solo[data-phase=learnCoach]');await card.waitFor();
  // Once they know every case it would have used, there's nothing left to suggest.
  await p.evaluate(([z,l])=>{localStorage['cubeQuest.game.cases.'+z+'.v1']=JSON.stringify({version:1,cases:Object.fromEntries(l.map(k=>[k,{s:2,at:1}]))})},[z,ways[z].known]);await again();await g.says(/./);await p.waitForTimeout(400);assert.equal(await card.count(),0);
  // Agreed to, it stays until all of them are known.
  await p.evaluate(k=>{localStorage['cubeQuest.coach.ways.v1']=JSON.stringify({version:1,said:{[k]:'yes'}})},k);await again();await card.waitFor();assert.doesNotMatch(await card.innerText(),/saved you/);await g.done()};
// On the 3×3 the shorter lessons come first, and it's only once those are known that the whole last layer is suggested.
const bigger=async()=>{const g=await open(),{p}=g,card=p.locator('[data-do=learnCoachWay]'),again=()=>p.click('[data-do="learnCoachFor-3x3"]'),base=Date.now()-1e6;
  const list=beginners['3x3'].map(([path,turns,,was,now])=>({path:path.split(' '),turns:turns.split(' '),saved:was-now}));
  for(const v of list)v.cube=await p.evaluate(path=>ScrambleNames.shelved('3x3',CubeCheck.replay(CubeCheck.solved,path)),v.path);
  for(const [i,v] of list.entries())assert(await g.add('3x3',v,{at:base+i*1000,source:['full-solve','my-scrambles','wca'][i]}));
  const learnt=l=>p.evaluate(l=>{const d=single.backup();d.learn={best:Object.fromEntries(l.map(k=>[k,{step:6,memory:Math.floor(Date.now()/864e5)-1,kept:0}])),log:{}};single.restore(d)},l);
  await g.learn('3x3');await p.waitForFunction(()=>JSON.parse(localStorage['cubeQuest.coach.v1']||'{}').solves?.length===3);await p.waitForTimeout(400);assert.match(await g.text(),/Next steps/);assert.equal(await card.count(),0,'a shorter lesson comes first');
  // With those learnt, it says what it would have saved on the newest one.
  await learnt(['facing','bend','finish','straight','pair','gold','last']);await p.goto(url);await p.waitForSelector('.newHome .ch-door');await g.learn('3x3');await card.waitFor();assert.match(await card.innerText(),/Quicker last layer/);await g.says(RegExp('saved you '+list[2].saved+' turns on your last solve'));await g.shot('coach-way-3x3');
  await p.click('[data-do=learnCoachWayNo]');await p.waitForSelector('[data-do=learnCoachWayAgain]');await p.waitForTimeout(400);assert.equal(await card.count(),0);await g.shot('coach-way-3x3-no');await p.click('[data-do=learnCoachWayAgain]');await card.waitFor();
  await card.click();await p.waitForSelector('[data-act^=group-]');await p.click('[data-do=gameBack]');await p.waitForSelector('#solo[data-phase=learnCoach]');await card.waitFor();
  // Once all 78 are known there's nothing more to suggest.
  await p.evaluate(()=>{localStorage['cubeQuest.game.cases.v1']=JSON.stringify({version:1,cases:Object.fromEntries(CubeCases.stepsBig().flatMap(v=>v.list).map(e=>[e.id,{s:2,at:1}]))})});await again();await g.says(/Nothing to suggest yet/);await p.waitForTimeout(400);assert.equal(await card.count(),0);await g.done()};
const tests={'the 3×3’s quicker last layer comes after the shorter lessons':bigger,'the 2×2’s quicker way':quicker('2x2'),'the Pyraminx’s quicker way':quicker('pyraminx'),'the 2×2’s':small('2x2'),'the Pyraminx’s':small('pyraminx'),
 'the 3×3’s leaves out one that isn’t counted, and keeps what it knew before solves were written down':async()=>{const g=await open(),{p}=g;
  const coach=()=>p.evaluate(()=>JSON.parse(localStorage['cubeQuest.coach.v1']||'{}').solves);await p.evaluate(()=>{const s=CubeCoach.clean([1,2,3,4].map(()=>CubeCoach.note([],null)[0]).filter(Boolean));localStorage['cubeQuest.coach.v1']=JSON.stringify({version:1,solves:s,told:'',said:{facing:'no'}})});
  await g.learn('3x3');await p.click('[data-do="learnCoachFor-2x2"]');await g.says(/I don’t know you yet/);await p.click('[data-do="learnCoachFor-3x3"]');await g.says(/Rate me/);await g.shot('coach-3x3');assert.deepEqual(await coach(),[]);
  // Said by hand to have been looked at, as three whole 3×3 solves are long: what matters is which ones are asked about.
  await p.evaluate(()=>{const one={...CubeCoach.clean([{}])[0]};window.asked=[];const was=CubeCoach;window.CubeCoach={...was,look:(c,t)=>{asked.push(t.length);return {n:t.length}},note:(l,s)=>s?[...l,s]:l,clean:l=>Array.isArray(l)?l:[],suggest:()=>'',noticed:()=>[]}});
  const ids=[];for(const turns of [['R'],['R','U'],['R','U','F'],['R','U','F','L']]){const path=turns.slice().reverse().map(m=>m+"'");ids.push(await p.evaluate(async([path,turns])=>(await SolveLog.add({puzzle:'3x3',surface:'screen',mode:'practice',scramble:path.join(' '),cube:CubeCheck.replay(CubeCheck.solved,path),ms:9000,moves:turns.length,taps:turns.map((m,i)=>[m,i*100])}))?.id,[path,turns]))}assert(ids.every(Boolean));
  await p.evaluate(id=>SolveLog.count(id,false),ids[1]);await p.click('[data-do="learnCoachFor-3x3"]');await p.waitForFunction(()=>JSON.parse(localStorage['cubeQuest.coach.v1']).solves.length===3);assert.deepEqual((await coach()).map(s=>s.n),[1,3,4]);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage['cubeQuest.coach.v1']).said),{facing:'no'});await g.done()}
};
let bad=0;await Promise.all(Object.entries(tests).map(async([name,f])=>{try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+String(e.stack).slice(0,1000))}}));
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
