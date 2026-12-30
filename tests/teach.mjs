// Teach me on my own cube: the order of the stages, then the real screens.
// Run with: node tests/teach.mjs [folder for pictures]. ONLY=<part of a name> runs one.
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
import '../learn.js';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],{CubeLearn:L}=globalThis;
// The same separate cube as tests/learn.mjs: stickers are points in space, and a turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
function turn(s,m){const [axis,on,n]=layer[m[0]],times=n*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4;for(let k=times;k--;){const out=s.slice();points.forEach((p,i)=>{if(on(p))out[at.get(spin[axis](p).join())]=s[i]});s=out}return s}
const go=(s,moves)=>moves.reduce(turn,s),solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),rules=L.lessons({points,turn,solved}),own=rules.own;
let seed=11;const random=()=>(seed=seed*16807%2147483647)/2147483647,pick=l=>l[random()*l.length|0],mix=n=>Array.from({length:n},()=>pick([...'URFDLB'])+pick(['',"'",'2']));
const plain=s=>points.every((p,i)=>{const k=p.findIndex(v=>Math.abs(v)===2),q=[0,0,0];q[k]=p[k];return s[i]===s[at.get(q.join())]});
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');let b=await readFile(new URL(n,root));
 // The game keeps its workings to itself. The copy served here has a window into them.
 if(n==='quest.js'){const text=b.toString(),at='function learnGo(';assert.equal(text.split(at).length,2);b=text.replace(at,'window.peek=code=>eval(code);'+at)}s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const MIX="R U2 F' L2 D B' R2 U F D2 L' B U'".split(' '),back=l=>[...l].reverse().map(m=>m.endsWith('2')?m:m.length===2?m[0]:m+"'");
const cubeOf=await (async()=>{const p=await browser.newPage();await p.addScriptTag({content:await readFile(new URL('cube-check.js',root),'utf8')});const f=async m=>p.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),m),out={mixed:await f(MIX),easy:await f(['R','U',"F'"]),done:await f([])};await p.close();return out})();
const entry=(id,cube,moves,name=id)=>({id,date:Date.now(),cube,name,best:{entered:back(moves),moves:back(moves),hold:{U:'U',F:'F'}},excluded:2,attempts:[]});
const open=async({size=[390,844],list=[entry('s1',cubeOf.mixed,MIX,'<b>Tricky</b>')],mine,calm=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1,reducedMotion:calm?'reduce':'no-preference'}),errors=[],asked=[];
 await context.addInitScript(([list,mine])=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(list.length)localStorage.setItem('cubeQuest.scrambles.v1',JSON.stringify({version:1,entries:list}));if(mine)localStorage.setItem('cubeQuest.teach.v1',mine)},[list,mine]);
 // Where the game keeps each sticker, as this file's points.
 await context.addInitScript(()=>Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){const plan=v.lessons;v.lessons=kit=>{window.kitPoints=kit.points.map(p=>p.join());return plan(kit)};Object.defineProperty(window,'CubeLearn',{value:v})}}));
 const p=await context.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>asked.push(new URL(r.url()).pathname));const start=async()=>{await p.goto(url);await p.waitForSelector('.versus')};await start();
 const t={p,asked,start,tap:s=>p.tap(`#solo [data-do=${s}]`),has:s=>p.locator(`#solo [data-do=${s}]`).count().then(n=>n>0),text:()=>p.innerText('#solo'),shot:n=>shots&&p.screenshot({path:`${shots}/teach-${n}.png`}),
  kept:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.teach.v1'))),helped:()=>p.evaluate(()=>CubeLibrary.backup().entries.map(e=>e.seen)),up:()=>p.tap('#dailyLaunch'),
  // Press the big button until this stage is over.
  stage:async()=>{for(let n=0;n<60;n++){if(await t.has('learnNext'))return;if(await t.has('learnReady')){await t.tap('learnReady');await p.waitForTimeout(370);continue}const b=p.locator('#solo [data-do=learnMineDid]:enabled');if(await b.count())await b.tap();await p.waitForTimeout(40);await p.waitForFunction(()=>document.querySelector('#solo [data-do=learnNext],#solo [data-do=learnMineDid]:enabled,#solo [data-do=learnReady]'))}throw Error('stage never ends: '+await t.text())},
  // Past the page that says what the next job is. A double tap there doesn't count as a turn, so wait a moment.
  ready:async()=>{if(await t.has('learnReady')){await t.tap('learnReady');await p.waitForTimeout(370)}},
  settled:()=>p.waitForFunction(()=>document.querySelector('.learnParty,#solo [data-do=learnNext],#solo [data-do=learnReady],#solo [data-do=learnMineDid]:enabled')),
  fits:async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nothing sticks out'),done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return t};
const tests={
 'any cube, held any way: each stage finishes, none comes twice, and it ends solved':()=>{
  const holds=['','x','x2',"x'",'z',"z'"];let most=0;
  for(let n=0;n<600;n++){
   let s=go(solved,[...mix(n%4?25:n%25),...[pick(holds),pick(['','y','y2',"y'"])].filter(Boolean)]),last=-1,turns=0;
   for(let k=0;k<9;k++){
    const m=own.upright(s);if(m)s=turn(s,m);assert.equal(s[at.get('0,2,0')],'Y');
    const skill=own.stage(s),now=own.stages.indexOf(skill);if(!skill)break;assert(now>last,skill+' after '+own.stages[last]);last=now;const start=s;
    // Stop as soon as it's done, as the game does, not at the end of a run of turns.
    while(!own.done(skill,s)){const {moves}=rules[skill].advise(s,start,4);assert(moves.length,skill+' is stuck');for(const m of moves){s=turn(s,m);turns++;if(own.done(skill,s))break}assert(turns<400,'too long')}
   }
   assert.equal(own.stage(s),'');assert(plain(s));most=Math.max(most,turns)}
  console.log('   longest: '+most+' turns')},
 'a saved cube, from Learn’s first page to solved':async()=>{
  const t=await open();await t.tap('learn');assert.match(await t.text(),/Teach me on my own cube/);await t.shot('learn');await t.tap('learnMine');assert.match(await t.text(),/one you’ve saved[^]*<b>Tricky<\/b>/);await t.shot('choose');
  await t.tap('learnMineCube0');assert.match(await t.text(),/Start\s*Daisy · step 1 of 8[^]*yellow on top and green facing you/);assert.deepEqual(await t.helped(),[undefined].map(()=>(false)),'looking isn’t help');await t.shot('page');await t.fits();
  await t.tap('learnMineGo');assert.deepEqual(await t.helped(),[true]);await t.fits();await t.shot('play');
  let names=[];for(let n=0;n<8&&!await t.p.locator('.learnParty').count();n++){names.push(await t.p.innerText('#soloHeading'));await t.stage();if(n===0)await t.shot('stage-done');await t.tap('learnNext')}
  assert.deepEqual(names.slice(0,3),['Daisy','White cross','White corners']);assert.match(await t.text(),/You solved your cube!/);await t.shot('end');assert.equal((await t.kept()).skill,'');
  assert(plain([...(await t.kept()).start]),'really solved');assert.equal(await t.p.evaluate(()=>single.backup().learn),undefined,'being led through it doesn’t count as learning');
  await t.p.tap('#dailyLaunch');assert.match(await t.text(),/Teach me on my own cube/);await t.tap('learnMine');assert.match(await t.text(),/Put my cube in/);await t.done()},
 'one job at a time: said first, then lined up, then the sequence, and only one button is yellow':async()=>{
  const t=await open({size:[412,800]}),look=()=>t.p.evaluate(()=>{const q=s=>document.querySelector('#solo '+s),all=s=>[...document.querySelectorAll('#solo '+s)],plain=l=>l.innerText.replace(/ ×\d+$| \d+ of \d+$/,'');return {stage:document.querySelector('#soloHeading').innerText,intro:!!q('[data-do=learnReady]'),title:q('.learnSay b').innerText.replace(/\s+/g,' '),words:q('.learnSay p').innerText.replace(/\s+/g,' '),ringed:peek('lesson').ring?.length||0,rows:all('.trailRow').map(r=>[r.querySelector('b').innerText,[...r.querySelectorAll('li')].map(plain).join(' ')]),now:all('.trailNow').length,at:all('.trailRow li').findIndex(l=>l.className==='trailNow'),name:q('.trailNow')?.innerText,button:q('[data-do=learnMineDid]')?.innerText,top:Math.round(q('.learnDid').getBoundingClientRect().top),bottom:q('[data-do=learnMineLost]').getBoundingClientRect().bottom,keys:all('.turnKeys,.learnGrip,.learnNow').length}});
  await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');let job=null,steps=0;const jobs=[];
  while(!await t.p.locator('.learnParty').count()){
   if(await t.has('learnNext')){await t.tap('learnNext');job=null;continue}
   const v=await look();assert.equal(v.keys,0,'no turn keys');assert(v.bottom<=800,'all on the screen: '+v.bottom);
   if(v.intro){
    assert.equal(v.now,0);assert(v.title&&v.words);if(!['Yellow cross','Match the edges','Corners home'].includes(v.stage))assert(v.ringed>=2,'the piece is ringed: '+v.stage);
    jobs.push({...v});job={rows:JSON.stringify(v.rows),at:-1};await t.ready();continue}
   assert(job,'every job is introduced');steps++;assert.equal(v.now,1);assert.equal(JSON.stringify(v.rows),job.rows,'the path stays put');assert(v.at>=job.at,'and the marker never goes back');job.at=v.at;
   if(/cube/.test(v.name))assert.match(v.button,/turned the cube/);else assert(v.button.includes(v.name.split(' ')[0]),v.name+' | '+v.button);
   await t.tap('learnMineDid');await t.settled();if(!await t.p.locator('#solo .trailNow,#solo [data-do=learnReady]').count())await t.p.waitForSelector('.learnParty,#solo [data-do=learnNext]')}
  assert(steps>40);const middle=jobs.filter(v=>v.stage==='Middle layer');assert(middle.length>=2);
  // The middle layer's sequence is always the same four things, one way or the other, with the lining up kept apart from it.
  const way=v=>v.rows.at(-1)[1],ways=["U Righty ⟲ cube Lefty","U′ Lefty ⟳ cube Righty"];middle.forEach((v,n)=>{
   assert(ways.includes(way(v)),way(v));const seen=middle.slice(0,n).map(way);
   if(!n)assert.match(v.words,/one sequence/);else if(seen.includes(way(v))){assert.equal(v.rows.at(-1)[0],'Same again');assert.match(v.words,/Same sequence again|stuck|wrong place/)}else{assert.equal(v.rows.at(-1)[0],'The mirror');assert.match(v.words,/the mirror|wrong place/)}});
  // A petal is white. It's told apart by its other colour.
  assert.match(jobs[0].title,/^(First|Next) petal: the white and \w+ edge$/);assert(jobs.filter(v=>v.stage==='Daisy').slice(1).every(v=>/^Next petal: the white and \w+ edge$/.test(v.title)));for(const v of jobs.filter(v=>v.stage==='White cross'))assert.match(v.title+' '+v.words,/the white and (\w+) petal .*match its \1 side to the \1 centre/i);
  assert.match(jobs.filter(v=>v.stage==='White corners')[1].words,/Same again|wrong place/);await t.done()},
 'a corner is finished once it’s started, on any cube':async()=>{
  // Following each path to its end puts in the piece that was named, and nothing already in is lost for good.
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  const seen=await t.p.evaluate(code=>peek('(()=>{'+code+'})()'),`
   let seed=5;const rnd=n=>(seed=seed*16807%2147483647)%n,own=learnAll.own,out={cubes:0,jobs:0,stuck:0,long:0,bad:[]};
   for(let n=0;n<150;n++){
    let s=[...solved];for(let k=0;k<25;k++)s=turn(s,'RLUDFB'[rnd(6)]+['',"'"][rnd(2)]);out.cubes++;
    let last='';for(let g=0;g<9;g++){
     const up=own.upright(s);if(up)s=turn(s,up);const stage=own.stage(s);if(!stage){last='solved';break}
     skill=stage;lesson={mine:true,stage,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...s],target:'',goal:4,path:null,turns:[],pos:0,chain:null,done:false};
     for(let j=0;j<20&&!own.done(stage,learnNow());j++){
      const r=learnRoute();if(!r){out.bad.push(['no way on',stage]);break}const {job}=r,before=own.pieces(stage,learnNow());out.jobs++;if(job.out)out.stuck++;
      for(const p of job.parts)for(const m of p.name?learnPattern(p.name):Array(p.size).fill(p.m)){lesson.turns.push(m);const q=lesson.turns.length<job.to&&learnRoute();if(q&&(q.job.from!==job.from||q.job.to!==job.to||q.job.parts.length!==job.parts.length))out.bad.push(['the path changed',stage])}
      out.long=Math.max(out.long,job.parts.length);if(lesson.turns.length!==job.to)out.bad.push(['length',stage]);
      const now=own.pieces(stage,learnNow());if(before.length+now.length&&!job.out&&!(now.includes(job.colours)&&now.length>before.length))out.bad.push(['not in',stage,job.colours,before.length,now.length]);
      const [a,b]=learnJobWords(r);if(!a||!b||/undefined|NaN/.test(a+b))out.bad.push(['words',stage,a,b])}
     if(!own.done(stage,learnNow())){out.bad.push(['never done',stage]);break}s=learnNow()}
    if(last!=='solved')out.bad.push(['not solved'])}
   return {...out,bad:out.bad.length,some:out.bad.slice(0,5)}`);
  console.log('   '+JSON.stringify(seen));assert.equal(seen.bad,0);assert(seen.stuck>5);await t.done()},
 'trying one yourself: the turns are hidden, there if wanted, and the picture catches up':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');let tried=0,peeked=0;
  for(let n=0;n<200&&!await t.p.locator('.learnParty').count();n++){
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   if(await t.has('learnMineTry')){const k=(await t.kept()).turns.length;await t.tap('learnMineTry');assert.match(await t.text(),/Your turn/);assert.equal(await t.p.locator('#solo .learnTrail').count(),0,'no turns shown');await t.fits();if(!tried)await t.shot('try');await t.p.waitForTimeout(370);
    if(++tried%4===2){await t.tap('learnMineShow');assert.equal(await t.p.locator('#solo .trailNow').count(),1);assert.equal((await t.kept()).turns.length,k);peeked++;await t.p.waitForTimeout(370)}
    else{await t.tap('learnMineIn');await t.p.waitForTimeout(60);continue}}
   if(await t.has('learnReady')){await t.ready();continue}
   await t.tap('learnMineDid');await t.settled();if(!await t.p.locator('#solo .trailNow,#solo [data-do=learnReady]').count())await t.p.waitForSelector('.learnParty,#solo [data-do=learnNext]')}
  assert(tried>5&&peeked);assert.match(await t.text(),/You solved your cube!/);assert(plain([...(await t.kept()).start]),'really solved');await t.done()},
 'turning the picture turns the cube, and any other turn isn’t made':async()=>{
  const t=await open({calm:false});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  const next=()=>t.p.evaluate(()=>document.querySelector('#solo .trailNow')?.innerText||''),drag=async(dx,x=.5,y=.55)=>{const b=await t.p.locator('#solo .viewport canvas').boundingBox();const X=b.x+b.width*x,Y=b.y+b.height*y;await t.p.mouse.move(X,Y);await t.p.mouse.down();for(let k=1;k<=6;k++)await t.p.mouse.move(X+dx*k/6,Y);await t.p.mouse.up();await t.p.waitForTimeout(700)};
  let cubes=0,wrong=0;for(let n=0;n<60&&cubes<4;n++){
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   if(await t.has('learnReady')){
    // Two quick taps are one: the second would land on the next button.
    const k=(await t.kept()).turns.length;await t.p.evaluate(()=>{document.querySelector('#solo [data-do=learnReady]').click();document.querySelector('#solo [data-do=learnMineDid]').click()});await t.p.waitForTimeout(400);assert.equal((await t.kept()).turns.length,k);continue}
   const now=await next(),turns=(await t.kept()).turns.length;
   if(!/cube/.test(now)){
    // The keyboard and a swipe both say no to a turn that isn't next.
    if(wrong++<3){await t.p.keyboard.press('b');await t.p.waitForTimeout(250);assert.equal((await t.kept()).turns.length,turns);assert.match(await t.text(),/Not that one/)}
    await t.tap('learnMineDid');await t.p.waitForTimeout(800);continue}
   cubes++;const way=now.startsWith('⟳')?1:-1;
   // A small nudge is only a look, the wrong way isn't it, and the right way is. It works on the cube or beside it.
   await drag(18*way);assert.equal((await t.kept()).turns.length,turns,'a small drag');await drag(-120*way);assert.equal((await t.kept()).turns.length,turns);assert.match(await t.text(),/The other way/);
   await drag(120*way,cubes%2?.5:.06,cubes%2?.55:.92);const made=(await t.kept()).turns;assert.equal(made.length,turns+1,'the cube was turned');assert.equal(made.at(-1),way>0?"y'":'y');
   if(/×2/.test(now)){assert.match(await next(),/cube/);await drag(120*way);assert.equal((await t.kept()).turns.length,turns+2)}
   assert.doesNotMatch(await next(),/cube/)}
  assert.equal(cubes,4);await t.done()},
 'go back one, and leaving part way through a piece, keep the same path':async()=>{
  const t=await open(),path=()=>t.p.evaluate(()=>[...document.querySelectorAll('.trailRow li')].map(l=>(l.className==='trailNow'?'*':'')+l.innerText).join('|'));await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  let checked=0;const kinds=new Set;for(let n=0;n<130&&!await t.p.locator('.learnParty').count();n++){
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   await t.ready();const before=await path(),{turns}=await t.kept(),first=await t.p.evaluate(()=>peek('lesson.ready===lesson.turns.length'));await t.tap('learnMineDid');await t.settled();if(!await t.p.locator('#solo .trailNow,#solo [data-do=learnReady]').count()){await t.p.waitForSelector('#solo [data-do=learnNext],.learnParty');continue}
   const after=await path(),made=(await t.kept()).turns;
   if(n%3===0){await t.tap('undo');await t.ready();assert.equal(await path(),before,'back to where it was');assert.deepEqual((await t.kept()).turns,turns);await t.p.waitForTimeout(first?370:0);await t.tap('learnMineDid');await t.settled();assert.equal(await path(),after)}
   if(n%4===0){await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineGo');assert.equal(await path(),after,'the same after leaving');assert.deepEqual((await t.kept()).turns,made);checked++;kinds.add(await t.p.innerText('#soloHeading'))}}
  assert(await t.p.locator('.learnParty').count(),'solved');assert(checked>12);assert(kinds.size>3,[...kinds].join());await t.done()},
 'leave at any point and come back to the same turn':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.ready();await t.tap('learnMineDid');await t.p.waitForTimeout(300);
  const before=await t.kept();assert(before.turns.length>0);await t.start();assert.deepEqual(await t.kept(),before);await t.tap('learn');assert.match(await t.text(),/Carry on with my cube\s*Daisy · step 1 of 8/);
  await t.tap('learnMine');assert.match(await t.text(),/Carry on\s*Daisy/);await t.tap('learnMineGo');assert.deepEqual((await t.kept()).turns,before.turns);assert(!await t.p.locator('#solo [data-do=undo]:disabled').count());
  // Out by the ×, to the lesson and back again.
  await t.tap('learn');assert.match(await t.text(),/My own cube/);await t.tap('learnMineLesson');assert.match(await t.text(),/Daisy[^]*Carry on with my cube/);await t.tap('learnMine');await t.tap('learnMineGo');await t.stage();
  // Shut after a stage is finished but before Next: the next stage is already waiting.
  await t.start();await t.tap('learn');assert.match(await t.text(),/White cross · step 2 of 8/);await t.done()},
 'typing a cube in needs no solver, and a solved one says so':async()=>{
  const t=await open({list:[]});await t.tap('learn');await t.tap('learnMine');assert.doesNotMatch(await t.text(),/saved/);await t.tap('learnMineScan');await t.p.waitForSelector('.cs-menu');assert.match(await t.text(),/Put your cube in/);await t.shot('put-in');assert.doesNotMatch(await t.text(),/Race the computer|My scrambles|30 MB/);
  await t.p.click('text=Back to Learn');assert.match(await t.text(),/My own cube/);await t.tap('learnMineScan');await t.p.waitForSelector('.cs-menu');
  // Changing the language keeps the page for what it was opened for, and Back goes to Learn.
  await t.p.evaluate(()=>document.querySelector('#language').click());assert.match(await t.p.innerText('#dailyLaunch'),/Learn/);await t.up();assert.match(await t.text(),/Put my cube in/);
  const names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},type=async moves=>{
   await t.tap('learnMineScan');await t.p.click('text=Type in the colours');const c=await t.p.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),moves);
   while(await t.p.locator('.cs-colours').count()){const [,q,r,k]=(await t.p.getAttribute('.cs-sq.on','aria-label')).match(/^(.+), row (\d), column (\d)/);await t.p.click('.cs-colours button[aria-label="'+names[c['URFDLB'.indexOf({Top:'U','Right side':'R',Front:'F',Bottom:'D','Left side':'L',Back:'B'}[q])*9+3*(r-1)+(k-1)]]+'"]')}
   if(await t.p.locator('text=Yes, it matches').count())await t.p.click('text=Yes, it matches')};
  await type([]);await t.p.waitForSelector('text=already solved');await t.shot('already');
  await type(MIX);assert.match(await t.text(),/Start\s*Daisy · step 1 of 8/);
  // Typed with green in front, then turned over to put yellow on top. The picture has to be that same cube.
  const typed=go(solved,MIX),want=go(typed,['x2','y2']),{start}=await t.kept(),kit=await t.p.evaluate(()=>window.kitPoints);
  assert.deepEqual([...start],kit.map(p=>want[at.get(p)]),'the same cube, held as it says');
  assert(!t.asked.some(n=>/worker\.js|\.wasm|table/.test(n)),'no solver downloaded');await t.done()},
 'a saved cube’s own page, and one that’s nearly done':async()=>{
  const t=await open({list:[entry('s1',cubeOf.easy,['R','U',"F'"],'Easy')]});await t.tap('realCube');await t.p.click('.cs-menu:last-of-type >> text=Open');await t.p.click('.cs-shelf [data-id=s1]');await t.shot('saved');await t.p.click('text=Teach me on this cube');
  assert.match(await t.text(),/My own cube\s*Saved as “Easy”/);await t.tap('learnMineGo');assert.deepEqual(await t.helped(),[true]);for(let n=0;n<9&&!await t.p.locator('.learnParty').count();n++){await t.stage();await t.tap('learnNext')}
  assert.match(await t.text(),/You solved your cube!/);
  // A race on it now counts as helped.
  assert.equal(await t.p.evaluate(()=>{CubeLibrary.record('s1',{kind:'race',at:Date.now(),ms:9000,target:8000,won:false});return CubeLibrary.get('s1').attempts[0].helped}),true);await t.done()},
 'from the solver’s answer to being taught, and saving it afterwards counts as helped':async()=>{
  const t=await open({list:[]});await t.tap('realCube');await t.p.click('text=Type in the colours');const names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},c=await t.p.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),MIX),type=async()=>{
   while(await t.p.locator('.cs-colours').count()){const [,q,r,k]=(await t.p.getAttribute('.cs-sq.on','aria-label')).match(/^(.+), row (\d), column (\d)/);await t.p.click('.cs-colours button[aria-label="'+names[c['URFDLB'.indexOf({Top:'U','Right side':'R',Front:'F',Bottom:'D','Left side':'L',Back:'B'}[q])*9+3*(r-1)+(k-1)]]+'"]')}
   if(await t.p.locator('text=Yes, it matches').count())await t.p.click('text=Yes, it matches');await t.p.waitForSelector('text=Teach me to solve it',{timeout:30000})};
  await type();await t.shot('answer');await t.p.click('text=Teach me to solve it');assert.match(await t.text(),/My own cube[^]*Daisy · step 1 of 8/);await t.tap('learnMineGo');await t.ready();await t.tap('learnMineDid');
  await t.start();await t.tap('realCube');await t.p.click('text=Type in the colours');await type();await t.p.click('text=/^Save/ >> nth=0');await t.p.waitForTimeout(400);if(!(await t.helped()).length){const b=t.p.locator('#solveHost button:has-text("Save")').last();await b.click();await t.p.waitForTimeout(300)}
  assert.deepEqual(await t.helped(),[true]);await t.done()},
 'knowing the quicker ways: they’re used, every cube still ends solved, and in fewer turns':()=>{
  const use={corner:'facing',yellow:'bend'},solve=(s,quick)=>{let turns=0;for(let k=0;k<9;k++){const m=own.upright(s);if(m)s=turn(s,m);const stage=own.stage(s),past=[],start=s,rule=rules[quick&&use[stage]||stage];if(!stage)break;while(!own.done(stage,s)){const {moves}=rule.advise(s,start,4,past);assert(moves.length,stage+' is stuck');for(const m of moves){s=turn(s,m);past.push(m);if(!'xy'.includes(m[0]))turns++;if(own.done(stage,s))break}assert(past.length<200,'too long: '+stage)}}assert(plain(s));return turns};
  let usual=0,quick=0;for(let n=0;n<500;n++){const s=go(solved,mix(25));usual+=solve(s);quick+=solve(s,true)}console.log('   on average '+Math.round(usual/500)+' turns, or '+Math.round(quick/500)+' the quicker way');assert(quick<usual*.9)},
 'on screen, a known quicker way is taken':async()=>{
  const t=await open();await t.p.evaluate(()=>{const b=single.backup();b.learn={best:{facing:{step:5,kept:0,memory:20000},bend:{step:5,kept:0,memory:20000}},log:{}};single.restore?.(b)});
  assert(await t.p.evaluate(()=>single.backup().learn.best.facing.memory),'both are known');
  await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');let names=[],said='';for(let n=0;n<8&&!await t.p.locator('.learnParty').count();n++){names.push(await t.p.innerText('#soloHeading'));said+=await t.text();await t.stage();await t.tap('learnNext')}
  assert(names.includes('The quick corner'),names.join());assert(!names.includes('White corners'));assert.match(await t.text(),/You solved your cube!/);await t.done()},
 'an all-yellow top is finished in one go by someone who knows how':async()=>{
  // The quick finish, for a cube held with white on top: turned over, F and B change places.
  const moves="R' B R' F2 R B' R' F2 R2".split(' ');
  const t=await open({list:[entry('s1',await (async()=>{const p=await browser.newPage();await p.addScriptTag({content:await readFile(new URL('cube-check.js',root),'utf8')});const c=await p.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),moves);await p.close();return c})(),moves)]});
  await t.p.evaluate(()=>{const b=single.backup();b.learn={best:{finish:{step:5,kept:0,memory:20000}},log:{}};single.restore(b)});
  await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');assert.match(await t.text(),/Corners home · step 7 of 8/);await t.tap('learnMineGo');assert.match(await t.text(),/The quick finish|All yellow on top/);await t.stage();await t.tap('learnNext');assert.match(await t.text(),/You solved your cube!/);await t.done()},
 'help counts however the cube was put in, but only once it has started':async()=>{
  const names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},sides={Top:'U','Right side':'R',Front:'F',Bottom:'D','Left side':'L',Back:'B'};
  const type=async t=>{await t.p.click('text=Type in the colours');while(await t.p.locator('.cs-colours').count()){const [,q,r,k]=(await t.p.getAttribute('.cs-sq.on','aria-label')).match(/^(.+), row (\d), column (\d)/);await t.p.click('.cs-colours button[aria-label="'+names[cubeOf.mixed['URFDLB'.indexOf(sides[q])*9+3*(r-1)+(k-1)]]+'"]')}if(await t.p.locator('text=Yes, it matches').count())await t.p.click('text=Yes, it matches')};
  const save=async t=>{await t.p.waitForSelector('text=Teach me to solve it',{timeout:30000});await t.p.click('text=/^Save/ >> nth=0');await t.p.waitForTimeout(400);if(!(await t.helped()).length){await t.p.locator('#solveHost button:has-text("Save")').last().click();await t.p.waitForTimeout(300)}};
  const byMoves=async t=>{await t.start();await t.tap('realCube');await t.p.click('text=Type or paste moves');await t.p.fill('.cs-shelf textarea',MIX.join(' '));await t.p.fill('.cs-shelf input','Typed');await t.p.click('.cs-shelf form button');await t.p.waitForSelector('.cs-shelf [data-entry]')};
  // A saved cube, put in again by its colours. A second cube is left alone.
  let t=await open({list:[entry('s2',cubeOf.easy,['R','U',"F'"])]});await byMoves(t);await t.up();await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineScan');await type(t);await t.p.waitForSelector('[data-do=learnMineGo]');
  assert.deepEqual(await t.helped(),[false,false],'looking isn’t help');await t.tap('learnMineGo');assert.deepEqual(await t.helped(),[false,true]);
  assert.equal(await t.p.evaluate(()=>{const {id}=CubeLibrary.backup().entries[1];CubeLibrary.record(id,{kind:'race',at:Date.now(),ms:9000,target:8000,won:false});return CubeLibrary.get(id).attempts[0].helped}),true);await t.done();
  // From the solver: looked at, left, and saved later. Then the same with Start pressed and nothing turned.
  for(const start of [false,true]){
   t=await open({list:[]});await t.tap('realCube');await type(t);await t.p.waitForSelector('text=Teach me to solve it',{timeout:30000});await t.p.click('text=Teach me to solve it');await t.p.waitForSelector('[data-do=learnMineGo]');if(start)await t.tap('learnMineGo');
   await t.start();await t.tap('realCube');await type(t);await save(t);assert.deepEqual(await t.helped(),[start],'started: '+start);
   await t.p.evaluate(()=>localStorage.removeItem('cubeQuest.scrambles.v1'));await byMoves(t);assert.deepEqual(await t.helped(),[start],'typed as moves, started: '+start);await t.done()
  }
 },
 'my cube looks different, and use another':async()=>{
  const t=await open();t.p.on('dialog',d=>{throw Error('system pop-up: '+d.message())});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.tap('learnMineLost');assert.match(await t.text(),/That happens to everyone/);await t.shot('lost');await t.tap('learnMine');assert.match(await t.text(),/My own cube/);
  assert.match(await t.text(),/Saved as “/);const had=await t.kept();await t.tap('learnMineNew');assert.match(await t.p.innerText('#confirmBox'),/lose your place on this one. The cube itself stays saved/);await t.shot('another');
  await t.p.tap('#confirmBox [data-close]');assert.deepEqual(await t.kept(),had,'Cancel changes nothing');await t.tap('learnMineNew');await t.p.tap('#ok');assert.match(await t.text(),/Put my cube in/);assert.equal(await t.kept(),null);await t.done()},
 'damaged or foreign saves are ignored':async()=>{
  const ok={version:1,puzzle:'3x3',id:null,name:'',cube:cubeOf.easy,skill:'daisy',start:'x',turns:[]};
  for(const mine of ['nope','null','[]',JSON.stringify(ok),JSON.stringify({...ok,start:'R'.repeat(54)}),JSON.stringify({...ok,puzzle:'2x2'}),JSON.stringify({...ok,turns:['Q']})]){const t=await open({mine});await t.tap('learn');assert.match(await t.text(),/Teach me on my own cube/);await t.tap('learnMine');assert.match(await t.text(),/Put my cube in/);await t.done()}},
 'small phones, with the turns moving':async()=>{
  const t=await open({size:[320,640],calm:false});await t.tap('learn');await t.fits();await t.tap('learnMine');await t.tap('learnMineCube0');await t.fits();await t.tap('learnMineGo');await t.fits();await t.shot('small');
  await t.ready();await t.fits();
  // Two quick presses are one.
  const n=(await t.kept()).turns.length;await t.p.evaluate(()=>{const b=document.querySelector('#solo [data-do=learnMineDid]');b.click();document.querySelector('#solo [data-do=learnMineDid]')?.click()});await t.p.waitForTimeout(900);assert((await t.kept()).turns.length>n);await t.stage();await t.fits();await t.done()}
};
// PART=1/3, 2/3 and 3/3 between them run everything, for a machine that's busy or in a hurry.
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number);
let bad=0,ran=0;for(const [k,[name,run]] of Object.entries(tests).entries()){if(k%parts!==part-1||process.env.ONLY&&!name.includes(process.env.ONLY))continue;ran++;try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,600))}}
console.log(bad?bad+' failed':ran+' passed');await browser.close();server.close();process.exit(bad?1:0);
