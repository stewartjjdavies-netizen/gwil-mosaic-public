// The two quicker ways, and the check for people who can already solve. Run with: node tests/quick.mjs [folder for pictures]
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
import '../learn.js';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],{CubeLearn:L}=globalThis;
// The same separate cube as tests/learn.mjs: stickers are points in space, and a turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
function turn(s,m){const [axis,on,n]=layer[m[0]],times=n*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4;for(let k=times;k--;){const out=s.slice();points.forEach((p,i)=>{if(on(p))out[at.get(spin[axis](p).join())]=s[i]});s=out}return s}
const go=(s,moves)=>moves.reduce(turn,s),solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),rules=L.lessons({points,turn,solved}),{bend,facing}=rules;
let seed=11;const random=()=>(seed=seed*16807%2147483647)/2147483647,pick=l=>l[random()*l.length|0],mix=n=>Array.from({length:n},()=>pick([...'URFDLB'])+pick(['',"'",'2']));
const colour=(s,...p)=>s[at.get(p.join())],near=(p,v)=>p.every((n,k)=>Math.sign(n)===v[k]);
// Marked again from the pieces themselves: every sticker of a piece matches the centre of the face it's on.
const face=(s,p)=>{const k=p.findIndex(v=>Math.abs(v)===2),q=[0,0,0];q[k]=p[k];return colour(s,...q)},home=(s,...v)=>points.every((p,i)=>!near(p,v)||s[i]===face(s,p));
const sides=[[0,1],[1,0],[0,-1],[-1,0]],ends=[[1,1],[1,-1],[-1,-1],[-1,1]],cross=s=>colour(s,0,-2,0)==='W'&&sides.every(([x,z])=>home(s,x,-1,z)),corners=s=>ends.filter(([x,z])=>home(s,x,-1,z)).length;
const lower=s=>cross(s)&&corners(s)===4&&ends.every(([x,z])=>home(s,x,0,z)),gold=s=>sides.map(([x,z])=>colour(s,x,2,z)==='Y'),count=m=>m.filter(v=>!'Uy'.includes(v[0])).length;
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM});

const open=async({size=[390,844],calm=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1,reducedMotion:calm?'reduce':'no-preference'}),errors=[];
 // Keep each example, so the test can work out its own answer.
 await context.addInitScript(()=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){const plan=v.lessons;v.lessons=kit=>{const r=plan(kit);window.kit=kit;window.all=r;for(const c of Object.values(r))for(const k of ['make','fresh'])if(c[k]){const f=c[k];c[k]=(...a)=>{window.now=c;return window.example=f(...a)}}return r};Object.defineProperty(window,'CubeLearn',{value:v})}})});
 const p=await context.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.stack));await p.goto(url);await p.waitForSelector('.versus');
 const t={p,tap:s=>p.tap(`#solo [data-do=${s}]`),text:()=>p.innerText('#solo'),shot:n=>shots&&p.screenshot({path:`${shots}/quick-${n}.png`}),saved:()=>p.evaluate(()=>single.backup().learn),fits:async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)),
  press:async m=>{for(let n=m.endsWith('2')?2:1;n--;)await t.tap(m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]))},
  led:async()=>{for(let n=0;n<40&&!await p.locator('.learnNext').count();n++){const k=p.locator('#solo .learnNow');
   // The step can finish between seeing the lit key and pressing it, and then the key is gone. Anything else is a fault.
   if(await k.count())await k.first().tap({timeout:3000}).catch(async e=>{if(!await p.locator('.learnNext').count())throw e});await p.waitForTimeout(50)}},
  // Work it out by this lesson's rules, or by those of the lesson it belongs to, which is the long way.
  answer:(long)=>p.evaluate(long=>{const r=long?all[long]:now,{start,goal}=example,out=[];let s=start;while(!now.passed(start,s,goal))for(const m of r.advise(s,start,goal,out).moves){out.push(m);s=kit.turn(s,m);if(now.passed(start,s,goal))break}return out},long),
  alone:async(long)=>{const list=await t.answer(long);for(const m of list)await t.press(m);await p.waitForSelector('.learnNext');return list},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return t};
const tests={
 'an L: straight to the cross, and never on a line':()=>{
  let l=0,line=0;for(let n=0;n<800;n++){
   let s=bend.make({shape:n%4?'bend':'line',top:random()*4|0,turned:random()*4|0},random).start,out=[];const start=s;assert(lower(s));const g=gold(s),isLine=g[0]===g[2];assert.equal(g.filter(Boolean).length,2);
   while(!bend.passed(start,s)){const a=bend.advise(s,start,4,out);assert(a.moves.length,a.say);for(const m of a.moves){s=turn(s,m);out.push(m)}assert(out.length<12,'one go: '+out)}
   assert(lower(s)&&gold(s).every(Boolean));assert.equal(count(out),4);assert(!bend.long(out));isLine?line++:l++;
   // The near miss: the same six turns on a line only make an L.
   if(isLine){const t=go(out[0]==='F'?start:turn(start,out[0]),['F',...L.Backwards,"F'"]);assert.equal(gold(t).filter(Boolean).length,2);assert(gold(t)[0]!==gold(t)[2])}
   else{let t=start,usual=[];while(!bend.passed(start,t))for(const m of rules.yellow.advise(t,start,4,usual).moves){t=turn(t,m);usual.push(m)}assert(bend.long(usual),'the usual way is the long way')}
  }assert(l>500&&line>150)},
 'a white corner facing the front: one go backwards':()=>{
  for(let n=0;n<800;n++){const {start}=facing.fresh(n%2,random);let s=start,out=[];const was=corners(s);assert(cross(s));
   while(!facing.passed(start,s)){const a=facing.advise(s,start,4,out);assert(a.moves.length,a.say);for(const m of a.moves){s=turn(s,m);out.push(m)}assert(out.length<12,'one go: '+out)}
   assert(cross(s)&&corners(s)>was);assert.equal(count(out),2);assert(!facing.long(out));
   let t=start,usual=[];while(!facing.passed(start,t))for(const m of rules.corner.advise(t).moves){t=turn(t,m);usual.push(m);if(facing.passed(start,t))break}assert.equal(facing.long(usual),usual.filter(m=>m==='R').length>2)}},
 'stopping half way: the advice always carries on, and never goes round in circles':()=>{
  for(const [name,rule] of [['bend',bend],['facing',facing]])for(let n=0;n<600;n++){
   const start=rule.fresh(n%2,random).start;let s=start,out=[];
   // One turn at a time, asking again after each, as the screen does when the player goes their own way.
   for(let k=0;k<30&&!rule.passed(start,s);k++){const a=rule.advise(s,start,4,out),m=a.moves[0];assert(m,name+' '+a.say+' after '+out);for(const x of m.endsWith('2')?[m[0],m[0]]:[m]){s=turn(s,x);out.push(x)}}
   assert(rule.passed(start,s),name+' never ends: '+out);assert(!rule.long(out),out.join(' '))}},
 'both lessons, from the list to From memory':async()=>{
  const t=await open();await t.tap('learn');assert.match(await t.text(),/Quicker ways[^]*The quick corner\s*After White corners[^]*The quick L\s*After Yellow cross/);await t.p.locator('.learnMore').scrollIntoViewIfNeeded();await t.shot('list');
  for(const [n,own,title] of [[12,'facing','The quick corner'],[13,'bend','The quick L']]){
   await t.tap('learnOpen'+n);assert.match(await t.text(),/Learn that one first/);await t.fits();await t.shot(own);await t.tap('learnGo');
   for(let k=0;k<4;k++){if(k===0)assert.match(await t.text(),/Righty backwards/);if(k===2)assert.match(await t.text(),n===12?/Find its gap/:/You have a line/);await t.shot(own+k);await t.led();await t.fits();await t.tap('learnNext')}
   assert.match(await t.text(),/No prompts this time/);await t.shot(own+'-own');await t.alone();await t.tap('learnNext');await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);
   assert((await t.saved()).best[own].memory);await t.tap('learn');assert.match(await t.text(),new RegExp(title+'\\s*✓ From memory'))}
  await t.done()},
 'the long way finishes it but doesn’t count':async()=>{
  const t=await open();await t.p.evaluate(()=>{const b=single.backup();b.learn={best:{bend:{step:4,kept:0}},log:{}};});await t.tap('learn');await t.tap('learnOpen13');await t.tap('learnGo');for(let k=0;k<4;k++){await t.led();await t.tap('learnNext')}
  await t.alone('yellow');assert.match(await t.text(),/that was the long way/);await t.shot('long');await t.tap('learnNext');await t.alone();assert.match(await t.text(),/One more like that/);await t.tap('learnNext');await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);await t.done()},
 'someone who can solve one is shown what they take the long way':async()=>{
  const t=await open(),solver=async()=>{await t.tap('learn');await t.tap('learnRate');await t.tap('learnRate3');await t.tap('learnRateSkip');for(let k=0;k<5;k++){await t.p.evaluate(()=>0);const list=await t.p.evaluate(()=>{const {start,goal}=example,out=[];let s=start;while(!now.passed(start,s,goal))for(const m of now.advise(s,start,goal,out).moves){out.push(m);s=kit.turn(s,m)}return out});for(const m of list)if(m==='x2')await t.tap('learnOver');else await t.press(m);await t.p.waitForSelector('.learnNext');await t.tap('learnNext')}};
  await solver();assert.match(await t.text(),/You can solve a cube![^]*Is there a quicker way\?/);await t.shot('solver');await t.tap('learnRateMore');assert.match(await t.text(),/Put the white corner in[^]*the way you always do/);assert.doesNotMatch(await t.text(),/quick|backwards|long/i);await t.shot('check');await t.fits();
  await t.alone('corner');await t.tap('learnNext');assert.match(await t.text(),/Make a yellow cross/);await t.alone('yellow');await t.tap('learnNext');assert.match(await t.text(),/There’s a quicker way[^]*white corner in \d+ turns\. It can be done in 4\.[^]*yellow L in \d+ turns\. It can be done in 6\./);await t.shot('result');
  const own=async k=>Object.values((await t.saved()).log).filter(v=>v.skill===k&&v.kind==='o').map(v=>v.ok);
  assert.equal((await t.saved()).rate.place,'');assert.deepEqual([await own('facing'),await own('bend')],[[],[]],'the long way is no practice of the quick one, and no miss');
  // Each lesson still wants two of its own.
  for(const [n,k,title] of [[13,'bend',/The quick L/],[12,'facing',/The quick corner/]]){await t.tap('learnOpen'+n);assert.match(await t.text(),title);assert.doesNotMatch(await t.text(),/Learn that one first/);await t.tap('learnGo');for(let i=0;i<4;i++){await t.led();await t.tap('learnNext')}
   await t.alone();assert.match(await t.text(),/One more like that/);await t.tap('learnNext');assert.doesNotMatch(await t.text(),/From memory!/);assert(!(await t.saved()).best[k].memory);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);assert.deepEqual(await own(k),[true,true]);await t.tap('learn')}
  await t.done()},
 'and told so if they don’t':async()=>{
  const t=await open({size:[320,640]});await t.tap('learn');await t.fits();await t.p.evaluate(()=>0);await t.tap('learnRate');await t.tap('learnRate3');await t.tap('learnRateSkip');for(let k=0;k<7&&await t.p.locator('#solo [data-do=learnRateReal]').count();k++)await t.tap('learnRateReal');
  assert.match(await t.text(),/Is there a quicker way\?/);await t.tap('learnRateMore');await t.alone();await t.tap('learnNext');await t.fits();await t.alone();await t.tap('learnNext');assert.match(await t.text(),/the quick way already/);await t.fits();
  // Done the quick way without being told, so each counts as one.
  for(const k of ['facing','bend'])assert.deepEqual(Object.values((await t.saved()).log).filter(v=>v.skill===k&&v.kind==='o').map(v=>v.ok),[true]);await t.done()}
};
let bad=0,ran=0;for(const [name,run] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;ran++;try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,600))}}
console.log(bad?bad+' failed':ran+' passed');await browser.close();server.close();process.exit(bad?1:0);
