// Teach me on my own 2×2, in the real game. The turns it asks for are followed on a separate 2×2, the solver's own.
// Run: node tests/two-teach.mjs [folder for pictures]. PART=1/3, 2/3 and 3/3 split it. ONLY=<part of a name> runs one.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {replay,turn,solved,faces} from '../two/model.mjs';import {completed} from '../two/input.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],colour={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'};
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;let b=await readFile(new URL(n,root));
 if(n==='quest.js'){const text=b.toString(),at='function learnGo(';assert.equal(text.split(at).length,2);b=text.replace(at,'window.peek=code=>eval(code);'+at)}
 s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/index.html',browser=await chromium.launch({executablePath:process.env.CHROMIUM});
let seed=17;const rnd=n=>(seed=seed*16807%2147483647)%n,cube=(n=16)=>{let s=solved;do for(let k=0;k<n;k++)s=turn(s,'URFDLBxyz'[rnd(9)]+['',"'",'2'][rnd(3)]);while(completed(s));return s};
const open=async({size=[390,844],keep={}}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce',deviceScaleFactor:shots?2:1}),p=await context.newPage(),errors=[];
 p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(keep=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');for(const [k,v] of Object.entries(keep))localStorage.setItem(k,v)},keep);
 const start=async()=>{await p.goto(url);await p.waitForSelector('.versus');await p.evaluate(()=>peek('learnBeatFor=1e8'))};await start();
 const t={p,start,text:()=>p.innerText('#solo'),shot:n=>shots&&p.screenshot({path:shots+'/two-teach-'+n+'.png'}),
  tap:async s=>{if(await p.evaluate(()=>peek('phase')==='play'))await p.waitForFunction(()=>performance.now()-(peek('lesson?.since')||0)>360);await p.tap(`#solo [data-do=${s}]`)},
  has:s=>p.locator(`#solo [data-do=${s}]`).count(),
  // Start on a cube without typing it in.
  on:async c=>{await p.evaluate(c=>peek("mineStart({cube:'"+c+"',name:''},'2x2');openPage(learnMine)"),c)},
  // The cube on the page, as the solver writes it. Any colours, held as it's shown.
  shown:()=>p.evaluate(()=>peek('pocketAdvice().bare(lesson?learnNow():mineNow())')),
  kept:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.teach.2x2.v1'))),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return t};
// Follows every turn to the end by the game's own workings, and hands back what was on each page.
const walk=(p,at)=>p.evaluate(async at=>{
 const out=[],see=()=>{const s=document.querySelector('.learnSay');if(!s)return;const box=document.querySelector('#solo'),keys=document.querySelector('.learnTools')||document.querySelector('[data-do=learnNext]');
  out.push({stage:peek('lesson.stage'),say:s.innerText.replace(/\n+/g,' | '),low:keys?Math.round(keys.getBoundingClientRect().bottom+scrollY):0,wide:document.documentElement.scrollWidth>innerWidth,stars:peek('lesson.meet?.length||0'),beat:peek('!!lesson.beat'),
   small:peek('model=>1')&&peek('learnSeen().filter(c=>c).length'),ring:peek('lesson.ring?.length||0')})};
 const turns=[];let n=0;peek('mineGo()');
 while(peek("phase==='play'")&&n++<700){
  see();if(peek('lesson.done')){peek('learnNext()');continue}
  if(peek('!!lesson.beat')){peek('learnBeatOver()');continue}
  peek('lesson.since=-1e6');const go=document.querySelector('[data-do=learnReady]');if(go){go.click();continue}
  if(peek('learnPassed()')){peek('clearTimeout(lesson.timer)');peek('learnDone()');continue}
  const before=peek('lesson.turns.length'),m=peek('(()=>{const c=learnChain();return c.turns[c.at]?.m})()');if(!m)return {out,turns,stuck:peek('lesson.turns.join(" ")')};
  peek('xy'.includes(m[0])?'mineSpin()':'learnTurn('+JSON.stringify(m)+')');turns.push(...peek('lesson.turns.slice('+before+')'));if(at&&turns.length>=at)return {out,turns}
 }
 return {out,turns,end:peek('phase'),kept:localStorage.getItem('cubeQuest.teach.2x2.v1')}},at);
const tests={
 'any 2×2, held any way, ends solved by the turns it asks for':async()=>{
  const t=await open(),order=['corner','edges','place','twist'],seen={},most=[];
  for(let k=0;k<45;k++){
   const c=cube(k%3?16:2);await t.on(c);if(!(await t.kept()).skill){continue}const start=await t.shown(),v=await walk(t.p);
   // The page may ask for it to be held another way to begin with, but it's the same cube.
   const holds=['','x','x2',"x'",'z',"z'"].flatMap(a=>['','y','y2',"y'"].map(b=>[a,b].filter(Boolean)));assert(holds.some(h=>h.reduce(turn,c)===start),'the same cube');
   assert(!v.stuck,'stuck after '+v.stuck);assert.equal(v.end,'learnt');assert(completed(v.turns.reduce(turn,start)),'solved');
   let at=-1;for(const x of v.out){const n=order.indexOf(x.stage);assert(n>=at,x.stage);at=n;assert.equal(x.small,24,'only its own squares');assert(!/centre|cross|undefined|petal/i.test(x.say),x.say);if(/^✓ That’s .* in/.test(x.say))assert(x.beat)}
   for(const s of new Set(v.out.map(x=>x.stage)))seen[s]=(seen[s]||0)+1;if(v.out.some(x=>/just one is home/.test(x.say)))seen.one=1;for(const x of v.out)if(/all four are home:|none is home:/.test(x.say))assert.match(x.say,/home: their colours/);most.push(v.turns.filter(m=>!'xy'.includes(m[0])).length)}
  most.sort((a,b)=>a-b);console.log('   '+JSON.stringify(seen)+', turns: middle '+most[most.length>>1]+', longest '+most.at(-1));assert(seen.edges>5&&seen.one&&seen.twist>5);await t.done()},
 'every page fits small phones, and pieces going in get their star':async()=>{
  for(const size of [[360,740],[320,640]]){const t=await open({size});let low=0,say='',stars=0,beats=0;for(let k=0;k<14;k++){await t.on(cube());const v=await walk(t.p);for(const x of v.out){assert(!x.wide,x.say);if(x.low>low){low=x.low;say=x.say}if(x.beat){beats++;if(x.stars===2)stars++}}}
   console.log('   '+size.join('×')+': the lowest button ends at '+low+', '+say.slice(0,60)+'; '+stars+' of '+beats+' with a star');assert(low<=(size[0]===360?740:760),low+' '+say);assert(stars>beats*.8);await t.done()}},
 'it’s left and picked up again, and keeps apart from a 3×3':async()=>{
  const t=await open();await t.on(cube());await walk(t.p,9);const was=await t.shown(),kept=await t.kept();assert.equal(kept.puzzle,'2x2');
  await t.start();await t.p.tap('[data-do=learn]');assert.match(await t.text(),/Carry on with my 2×2[^]*of 4/);assert.match(await t.text(),/Teach me on my own cube/);await t.tap('learnTwo');assert.match(await t.text(),/My own 2×2[^]*nearest you/);assert.equal(await t.shown(),was);await t.shot('page');
  // A 3×3 started now is drawn as one, and leaves the 2×2 where it was. So does an ordinary lesson.
  await t.p.evaluate(()=>peek("mineStart({cube:'DUUBULDBFRBFRRULLLBRDFFFBLURDBFDFDRFRULBLUFDURRBLBDUDL',name:''});openPage(learnMine)"));assert.match(await t.text(),/facing you/);await t.tap('learnMineGo');assert(await t.p.evaluate(()=>peek('learnSeen()').every(c=>c)));assert.deepEqual(await t.kept(),kept);
  await t.p.evaluate(()=>peek("mineUse('2x2');skill='corner';learnGo(0)"));assert(await t.p.evaluate(()=>!peek('learnSeen()').includes('')));assert.match(await t.text(),/White corners/);
  // One finished doesn't touch the other.
  await t.p.evaluate(()=>peek("lesson=null;mineUse('2x2');openPage(learnMine)"));const v=await walk(t.p);assert.equal(v.end,'learnt');assert.match(await t.text(),/You solved your cube/);await t.shot('solved');assert.equal((await t.kept()).skill,'');assert(await t.p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.teach.v1')).skill));
  await t.tap('learn');assert.match(await t.text(),/Teach me on my own 2×2/);assert.match(await t.text(),/Carry on with my cube/);await t.done()},
 'a damaged place is ignored, and one already solved says so':async()=>{
  const ok={version:1,puzzle:'2x2',led:true,name:'',cube:solved,skill:'corner',start:'R'.repeat(54),turns:[],skips:[],begun:true};
  for(const bad of ['nope','null','[]',JSON.stringify(ok),JSON.stringify({...ok,puzzle:'3x3'}),JSON.stringify({...ok,skill:'daisy'})]){const t=await open({keep:{'cubeQuest.teach.2x2.v1':bad}});await t.p.tap('[data-do=learn]');await t.tap('learnTwo');assert.match(await t.text(),/Put my 2×2 in/);await t.done()}
  const t=await open();await t.on(turn(solved,'x'));assert.match(await t.text(),/already solved/);await t.done()},
 'by hand: from typing it in to the first corner, a wrong turn, going back, and the lesson':async()=>{
  const t=await open(),{p}=t,c=replay(solved,"R U2 F' L D2 B R'");
  await p.tap('[data-do=learn]');await t.tap('learnTwo');await t.shot('empty');await t.tap('learnMineScan');await p.waitForSelector('text=Put your 2×2 in');assert(!await p.locator('.cs-size').count());await p.click('#solveHost >> text=Back to Learn');await p.waitForSelector('[data-do=learnMineScan]');assert.match(await t.text(),/My own 2×2/);await t.tap('learnMineScan');await p.waitForSelector('text=Put your 2×2 in');await p.click('#solveHost >> text=Type in the colours');
  for(const x of [...'FRBL'].flatMap(f=>[0,1,2,3].map(i=>c[faces.indexOf(f)*4+i])))await p.click('.cs-colours [aria-label='+colour[x]+']');
  await p.click('text=Yes, it matches');await p.waitForSelector('[data-do=learnMineGo]');assert.equal((await t.kept()).cube,c);await t.tap('learnMineGo');assert.match(await t.text(),/Where you’re aiming[^]*White is finished underneath/);await t.shot('aim');await t.tap('learnReady');
  for(let n=0;n<6&&!await p.evaluate(()=>{const c=peek('learnChain()'),m=c.turns[c.at]?.m;return !document.querySelector('[data-do=learnReady]')&&m&&!'xy'.includes(m[0])});n++)await t.tap(await t.has('learnReady')?'learnReady':'learnMineDid');
  // A swipe the wrong way is sent back. The turn it asks for goes through, and can be taken back.
  const was=await t.shown(),m=await p.evaluate(()=>{const c=peek('learnChain()');return c.turns[c.at].m});
  await p.evaluate(m=>peek('learnTurn('+JSON.stringify(m.length>1?m[0]:m+"'")+')'),m);assert.match(await t.text(),/It’s gone back/);assert.equal(await t.shown(),was);
  await p.evaluate(m=>peek('learnTurn('+JSON.stringify(m)+')'),m);assert.equal(await t.shown(),turn(was,m));await t.tap('undo');assert.equal(await t.shown(),was);
  // A finger on the cube turns the layer under it.
  await p.waitForTimeout(400);const box=await p.locator('.viewport canvas').boundingBox(),tries=[[.36,.6,0,-60],[.62,.62,0,-60],[.42,.42,60,20],[.42,.42,-60,-20],[.62,.62,0,60]];let turned=false;
  for(const [x,y,dx,dy] of tries){const at=await p.evaluate(()=>peek('lesson.turns.length')),X=box.x+box.width*x,Y=box.y+box.height*y;await p.mouse.move(X,Y);await p.mouse.down();for(let k=1;k<6;k++)await p.mouse.move(X+dx*k/5,Y+dy*k/5);await p.mouse.up();await p.waitForTimeout(60);const now=await p.evaluate(()=>[peek('lesson.turns.length'),peek('lesson.miss')]);if(now[0]>at||/gone back/.test(now[1]))turned=true}
  assert(turned,'a swipe on the 2×2 is felt');
  await p.tap('#solo .bar button');await p.waitForSelector('[data-do=learnMineLost]');await t.tap('learnMineLost');assert.match(await t.text(),/turned it back/);await t.tap('learnMine');await t.tap('learnMineLesson');assert.match(await t.text(),/Righty/);await t.tap('learnGo');assert(await p.evaluate(()=>!peek('lesson.two')));await t.done()},
 'from My Cube: the answer page, and one that’s saved':async()=>{
  const t=await open(),{p}=t,c=replay(solved,"R U2 F' L D2 B R'"),type=async()=>{await p.click('#solveHost >> text=Type in the colours');for(const x of [...'FRBL'].flatMap(f=>[0,1,2,3].map(i=>c[faces.indexOf(f)*4+i])))await p.click('.cs-colours [aria-label='+colour[x]+']');await p.click('text=Yes, it matches')};
  await p.click('[data-do=realCube]');await p.click('#solveHost >> text=2×2');await p.waitForSelector('text=Solve my 2×2');await type();await p.waitForSelector('text=Teach me to solve it',{timeout:20000});await t.shot('answer');await p.click('text=Save this cube');await p.click('#solveHost >> text=Solve');await p.waitForSelector('text=Teach me to solve it',{timeout:20000});await p.click('text=Teach me to solve it');
  await p.waitForSelector('[data-do=learnMineGo]');assert.match(await t.text(),/Saved as “2×2 cube 1”/);await t.tap('learnMineNew');assert.match(await p.innerText('body'),/stays saved in My Cube/);
  await p.click('text=Choose another');await p.waitForSelector('text=Put my 2×2 in');assert.equal(await t.kept(),null);
  // My Cube opens as it always did, with both sizes to choose from.
  await p.tap('#dailyLaunch');await p.tap('#dailyLaunch');await p.click('[data-do=realCube]');await p.waitForSelector('.cs-size');await p.click('#solveHost >> text=2×2');await p.waitForSelector('text=Solve my 2×2');await t.done()}
};
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number),list=Object.entries(tests).filter(([n],k)=>k%parts===part-1&&n.includes(process.env.ONLY||''));let failed=0;
for(const [name,run] of list)try{await run();console.log('ok '+name)}catch(e){failed++;console.log('FAIL '+name+' | '+(e.stack||e))}
await browser.close();server.close();console.log(failed?failed+' failed':list.length+' passed');process.exitCode=failed?1:0;
