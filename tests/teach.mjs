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
const open=async({keepAim=false,beats=false,size=[390,844],list=[entry('s1',cubeOf.mixed,MIX,'<b>Tricky</b>')],mine,calm=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1,reducedMotion:calm?'reduce':'no-preference'}),errors=[],asked=[];
 await context.addInitScript(([list,mine])=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(list.length)localStorage.setItem('cubeQuest.scrambles.v1',JSON.stringify({version:1,entries:list}));if(mine)localStorage.setItem('cubeQuest.teach.v1',mine)},[list,mine]);
 // Where the game keeps each sticker, as this file's points.
 await context.addInitScript(()=>Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){const plan=v.lessons;v.lessons=kit=>{window.kitPoints=kit.points.map(p=>p.join());return plan(kit)};Object.defineProperty(window,'CubeLearn',{value:v})}}));
 const p=await context.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>asked.push(new URL(r.url()).pathname));const start=async()=>{await p.goto(url);await p.waitForSelector('.versus');
  // The page with a whole star goes on by itself. Here it waits to be tapped, unless that's what's being tested.
  if(!beats)await p.evaluate(()=>peek('learnBeatFor=1e8'))};await start();
 const t={p,asked,start,tap:async s=>{if(['learnMineDid','learnReady','learnMineIn','learnMineShow'].includes(s))await t.waited();await p.tap(`#solo [data-do=${s}]`);if(!keepAim&&['learnMineGo','learnNext','learnMineTo'].includes(s)){for(let n=0;n<2&&await p.evaluate(()=>!!peek('lesson')&&peek('learnAiming()'));n++){await t.waited();await p.tap('#solo [data-do=learnReady]');await p.waitForTimeout(20)}}},has:s=>p.locator(`#solo [data-do=${s}]`).count().then(n=>n>0),text:()=>p.innerText('#solo'),shot:n=>shots&&p.screenshot({path:`${shots}/teach-${n}.png`}),
  kept:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.teach.v1'))),helped:()=>p.evaluate(()=>CubeLibrary.backup().entries.map(e=>e.seen)),up:()=>p.tap('#dailyLaunch'),
  // Press the big button until this stage is over.
  stage:async()=>{for(let n=0;n<60;n++){if(await t.has('learnNext'))return;if(await t.has('learnReady')){await t.tap('learnReady');await p.waitForTimeout(370);continue}const b=p.locator('#solo [data-do=learnMineDid]:enabled');if(await b.count())await b.tap();await p.waitForTimeout(40);await p.waitForFunction(()=>document.querySelector('#solo [data-do=learnNext],#solo [data-do=learnMineDid]:enabled,#solo [data-do=learnReady]'))}throw Error('stage never ends: '+await t.text())},
  // Past the page that says what the next job is. A double tap there doesn't count as a turn, so wait a moment.
  // The page after a turn of the cube won't take a tap straight away, in case it was the second of two.
  waited:()=>p.waitForFunction(()=>performance.now()-(peek('lesson?.since')||0)>360),
  ready:async()=>{if(await t.has('learnReady')){await t.waited();await t.tap('learnReady');await p.waitForTimeout(370)}},
  // The star that's just joined is shown for a moment. Tap past it.
  over:async()=>{if(await p.evaluate(()=>peek('!!lesson?.beat'))){await t.waited();await p.evaluate(()=>peek('learnBeatOver()'))}},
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
  const t=await open({size:[412,800]}),look=()=>t.p.evaluate(()=>{const q=s=>document.querySelector('#solo '+s),all=s=>[...document.querySelectorAll('#solo '+s)],plain=l=>l.innerText.replace(/ ×\d+$| \d+ of \d+$/,'');return {big:q('.learnBig small')?.innerText||'',art:q('.learnSay .pieceArt')?.getAttribute('aria-label'),stage:document.querySelector('#soloHeading').innerText,intro:!!q('[data-do=learnReady]'),title:q('.learnSay b').innerText.replace(/\s+/g,' '),words:q('.learnSay p').innerText.replace(/\s+/g,' '),ringed:(peek('lesson').ring?.length||0)+(peek('lesson').meet?.length||0),rows:all('.trailRow').map(r=>[r.querySelector('b').innerText,[...r.querySelectorAll('li')].map(plain).join(' ')]),now:all('.trailNow').length,at:all('.trailRow li').findIndex(l=>l.className==='trailNow'),name:q('.trailNow')?.innerText,button:q('[data-do=learnMineDid]')?.innerText,top:Math.round(q('.learnDid').getBoundingClientRect().top),bottom:q('[data-do=learnMineLost]').getBoundingClientRect().bottom,keys:all('.turnKeys,.learnGrip,.learnNow').length}});
  await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');let job=null,steps=0,turned=0,match='';const rules={},joined={};const jobs=[];
  while(!await t.p.locator('.learnParty').count()){
   if(await t.has('learnNext')){await t.tap('learnNext');job=null;continue}
   // The star has just joined. It's shown whole, and goes on by itself or when it's tapped.
   if(await t.p.evaluate(()=>peek('!!lesson.beat'))){joined[await t.p.innerText('#soloHeading')]=1;assert.match(await t.text(),/✓ (That’s (one|two|three|four)|The front matches)/);assert.equal(await t.p.evaluate(()=>peek('lesson.meet.length')),2);await t.ready();continue}
   const v=await look();assert.equal(v.keys,0,'no turn keys');assert(v.bottom<=800,'all on the screen: '+v.bottom);
   // Turning the whole cube is a page of its own. It says which side to bring round, and shows no turns until the letters are right.
   if(!v.intro&&!v.now){
    turned++;assert.equal(v.rows.length,0);assert.equal(v.ringed,1);const side=/Turn your .*cube .*?(\w+) is at the front\.$/.exec(v.words)[1];assert.match(v.button,/^✓ \w+ is (at the front|on top)$/);
    await t.tap('learnMineDid');await t.p.waitForTimeout(380);assert.equal(await t.p.evaluate(()=>peek("learnSide(learnNow())").toLowerCase()),side);job=null;continue}
   if(v.intro){
    assert.equal(v.now,0);assert.doesNotMatch(v.rows[0][1],/^[⟲⟳⇅]/);if(v.stage==='White cross'){
     // Asked to match only when they don't. When they do, that's shown on the picture too.
     const same=/already/.test(v.words);assert.equal(v.ringed,2,'half a star on its side and half on the centre');assert.equal(await t.p.locator('#solo .learnMatch').count(),+same);if(!same)match='due'}assert(v.title&&v.words);if(!['Yellow cross','Match the edges','Corners home'].includes(v.stage))assert(v.ringed>=2,'the piece is ringed: '+v.stage);
    jobs.push({...v});job={rows:JSON.stringify(v.rows),at:-1};await t.ready();continue}
   if(match==='due'&&v.stage==='White cross'&&/^F/.test(v.name)){assert.equal(await t.p.locator('#solo .learnMatch').count(),1,'lined up, and said so');match='seen'}
   // The two rules of the middle layer: away from where it's going, then round the way that follows from what's just been done.
   if(v.stage==='Middle layer'){
    const side=/^It belongs on the (right|left)$/.exec(v.title)?.[1];if(side){rules[side]=1;assert.match(v.words,new RegExp('opposite way: '+(side==='right'?'left':'right')));assert.match(v.big,new RegExp('opposite way: '+(side==='right'?'left':'right')));assert(v.name.startsWith(side==='right'?'U':'U′')&&v.name.length===(side==='right'?1:2));assert.equal(v.ringed,2)}
    if(/cube/.test(v.name)){const m=/^After a (Righty|Lefty), turn (left|right)$/.exec(v.title);assert(m,v.title);assert.equal(m[2],m[1]==='Righty'?'left':'right');assert.match(v.words,new RegExp('cube '+m[2]+', so .*Then do a '+(m[1]==='Righty'?'Lefty':'Righty')));rules.turn=1}}
   assert(job,'every job is introduced');steps++;assert.equal(v.now,1);assert.equal(JSON.stringify(v.rows),job.rows,'the path stays put');assert(v.at>=job.at,'and the marker never goes back');job.at=v.at;
   if(/cube/.test(v.name))assert.match(v.button,/is at the front$/);else assert(v.button.includes(v.name.split(' ')[0]),v.name+' | '+v.button);
   await t.tap('learnMineDid');await t.settled();if(!await t.p.evaluate(()=>peek('lesson.whole'))&&!await t.p.locator('#solo .trailNow,#solo [data-do=learnReady]').count())await t.p.waitForSelector('.learnParty,#solo [data-do=learnNext]')}
  assert(steps>40&&turned>8);assert.deepEqual(Object.keys(joined),['Daisy','White cross','White corners','Middle layer']);assert.equal(match,'seen');assert(rules.turn&&(rules.left||rules.right));const middle=jobs.filter(v=>v.stage==='Middle layer');assert(middle.length>=2);
  // The middle layer's sequence is always the same four things, one way or the other, with the lining up kept apart from it.
  const way=v=>v.rows.at(-1)[1],ways=["U Righty ⟲ cube Lefty","U′ Lefty ⟳ cube Righty"];middle.forEach((v,n)=>{
   assert(ways.includes(way(v)),way(v));const seen=middle.slice(0,n).map(way);
   if(!n)assert.match(v.words,/one sequence/i);else if(seen.includes(way(v))){assert.equal(v.rows.at(-1)[0],'Same again');assert.match(v.words,/Same sequence again|stuck|wrong place/)}else{assert.equal(v.rows.at(-1)[0],'The mirror');assert.match(v.words,/the mirror|wrong place/)}});
  // A petal is white. It's told apart by its other colour.
  assert.match(jobs[0].title,/^(First|Next) petal$/);assert(jobs.filter(v=>v.stage==='Daisy').slice(1).every(v=>v.title==='Next petal'));assert(jobs.filter(v=>['Daisy','White cross','White corners','Middle layer','Twist the corners'].includes(v.stage)).every(v=>v.art&&!/\b(red|green|blue|orange)\b/.test(v.title+v.words)),'a picture of the piece, and no list of its colours');for(const v of jobs.filter(v=>v.stage==='White cross')){assert.match(v.title,/^(First|Next) petal$/);assert.match(v.words,/until the star is whole|matches (the centre )?already/i)}
  assert.match(jobs.filter(v=>v.stage==='White corners')[1].words,/Same again|wrong place/);await t.done()},
 'a corner is finished once it’s started, on any cube':async()=>{
  // Following each path to its end puts in the piece that was named, and nothing already in is lost for good.
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  const seen=await t.p.evaluate(code=>peek('(()=>{'+code+'})()'),`
   let seed=5;const rnd=n=>(seed=seed*16807%2147483647)%n,own=learnAll.own,out={cubes:0,jobs:0,stuck:0,long:0,none:0,lifted:0,petals:0,turns:0,room:0,bad:[]};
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
      const [a,b]=learnJobWords(r);if(!a||!b||/undefined|NaN|: *[.,]|, *\\./.test(a+b))out.bad.push(['words',stage,a,b]);
      // What it says has to be so. Nothing to line up, nothing said about it; the path and the words agree; and it knows whether a corner is home.
      const say=b.replace(/<[^>]+>/g,''),label=job.key&&(job.again||job.known?'Same':job.mirror?'mirror':''),says=v=>{if(!v)out.bad.push(['untrue',stage,say,job.core,job.key])};
      const aligning=/line (it|them) up|get it above, then|until the star is whole|bring it (to|round)/i.test(say),moved=job.parts.slice(job.lead,job.core);if(moved.some(p=>'xy'.includes(p.m[0])))out.bad.push(['the cube turns late',stage]);if(['cross','middle','yellow','edges','twist','corner'].includes(stage)&&job.key&&!job.out&&!/way round/.test(say)&&!(job.again&&['middle','yellow','edges'].includes(stage))&&!(stage==='middle'&&job.mirror))says(aligning===moved.length>0);
      if(stage==='daisy'){const ups=job.parts.filter(p=>p.m[0]!=='y'),mid=ups.slice(0,-1);says(/make room/i.test(say)===mid.some(p=>p.m[0]==='U'));says(/to the side/.test(say)===mid.some(p=>p.m[0]!=='U'));says(/twice/.test(say)===ups.at(-1).size>1);out.petals++;out.turns+=ups.reduce((n,p)=>n+p.size,0);out.room+=mid.some(p=>p.m[0]==='U')}
      if(label)says(new RegExp(label,'i').test(a+say));if(stage==='middle'&&label!=='mirror')says(!/mirror/.test(say));if(stage==='middle'&&!job.out){const gone=!!job.parts[job.core].name;out.gone=(out.gone||0)+gone;says(/already gone the opposite way/.test(say)===gone);says(!gone||!/: opposite way,/.test(say))}
      if(stage==='place'){const at=[[-1,1],[1,1],[1,-1],[-1,-1]].filter(([x,z])=>{const here=points.map((p,k)=>[p,k]).filter(([p])=>Math.sign(p[0])===x&&p[1]>0&&Math.sign(p[2])===z&&p[0]&&p[2]).map(v=>v[1]),centre=v=>points.findIndex(p=>p.every((n,k)=>n===v[k])),sides=[centre([2*x,0,0]),centre([0,2,0]),centre([0,0,2*z])];return here.map(k=>job.start[k]).sort().join()===sides.map(k=>job.start[k]).sort().join()}).length;out.none+=!at;says(/None of them is home/.test(say)===!at)}
      if(/way round/.test(say)&&stage==='corner'&&!job.out){out.lifted++;says(own.pieces(stage,job.start).length===before.length&&!moved.some(p=>p.m[0]==='U'))}}
     if(!own.done(stage,learnNow())){out.bad.push(['never done',stage]);break}s=learnNow()}
    if(last!=='solved')out.bad.push(['not solved'])}
   return {...out,bad:out.bad.length,some:out.bad.slice(0,5)}`);
  console.log('   '+JSON.stringify(seen));assert.equal(seen.bad,0);assert(seen.stuck>5&&seen.none>5&&seen.lifted>5);await t.done()},
 'trying one yourself: the turns are hidden, there if wanted, and the picture catches up':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');let tried=0,peeked=0;
  for(let n=0;n<200&&!await t.p.locator('.learnParty').count();n++){
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   if(await t.has('learnMineTry')){const k=(await t.kept()).turns.length;await t.tap('learnMineTry');assert.match(await t.text(),/Your turn/);assert.equal(await t.p.locator('#solo .learnTrail').count(),0,'no turns shown');await t.fits();if(!tried)await t.shot('try');await t.p.waitForTimeout(370);
    // The picture waits while they work on their own cube. A key, a swipe or a drag mustn't move it, or it would be a turn ahead when they come back.
    const plan=await t.p.evaluate(()=>{return peek('learnRoute().job.to')}),box=await t.p.locator('#solo .viewport canvas').boundingBox();
    for(const key of ['u','Shift+U','r','Shift+R','l','Shift+L','f'])await t.p.keyboard.press(key);for(const [x,y] of [[.5,.55],[.35,.6],[.05,.95]]){await t.p.mouse.move(box.x+box.width*x,box.y+box.height*y);await t.p.mouse.down();await t.p.mouse.move(box.x+box.width*x+60,box.y+box.height*y);await t.p.mouse.move(box.x+box.width*x+120,box.y+box.height*y);await t.p.mouse.up()}await t.p.waitForTimeout(60);
    assert.equal((await t.kept()).turns.length,k,'nothing moved');assert.match(await t.text(),/Your turn/);
    if(++tried%4===2){await t.tap('learnMineShow');assert.equal(await t.p.locator('#solo .trailNow').count(),1);assert.equal((await t.kept()).turns.length,k);peeked++;await t.p.waitForTimeout(370)}
    else{await t.tap('learnMineIn');await t.p.waitForTimeout(60);const kept=await t.kept();if(kept.turns.length>k)assert.equal(kept.turns.length,plan,'the whole job, once');if(tried%4===3&&!await t.has('learnNext')&&!await t.p.locator('.learnParty').count()){await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineGo');assert.deepEqual((await t.kept()).turns,kept.turns);assert(await t.has('learnReady')||await t.p.evaluate(()=>peek('lesson.whole')),'carries on after leaving')}continue}}
   if(await t.has('learnReady')){await t.ready();continue}
   await t.tap('learnMineDid');await t.settled();if(!await t.p.evaluate(()=>peek('lesson.whole'))&&!await t.p.locator('#solo .trailNow,#solo [data-do=learnReady]').count())await t.p.waitForSelector('.learnParty,#solo [data-do=learnNext]')}
  assert(tried>5&&peeked);assert.match(await t.text(),/You solved your cube!/);assert(plain([...(await t.kept()).start]),'really solved');await t.done()},
 'the opening words fit the cube: nothing to do but line up, no corner home, the wrong way round, and the mirror':async()=>{
  // Each is a cube where the words were once wrong: the turns from solved, the stage and job, and what it should and shouldn't say.
  const cases=[["F' R F' U2 L D2",'Daisy',0,/./,/undefined/],['D','Match the edges',0,/right order already/,/sequence/],["B' B R' B' L R' R' L' F U D D L L' D' L'",'Corners home',0,/None of them is home yet/,/Find the corner/],["x2 R U R' U' R U R' U' D R U R' U' R U R' U' R U R' U' R U R' U' D'",'White corners',0,/wrong way round[^]*four times/,/above its gap/],["L' L' F B' D D D R' D F' B U' L' R B' L",'Middle layer',2,/The mirror brings it out/,/same sequence/i]];
  for(const [mix,stage,n,yes,no] of cases){
   const cube=await (async()=>{const t=await open(),c=await t.p.evaluate(m=>peek(`(()=>{let s=[...solved];for(const v of ${JSON.stringify(m)}.split(' '))s=turn(s,v);return s.join('')})()`),mix);await t.done();return c})(),t=await open();
   const words=await t.p.evaluate(([cube,stage,n])=>peek(`(()=>{const own=learnAll.own;let s=[...${JSON.stringify(cube)}];const up=own.upright(s);if(up)s=turn(s,up);
    for(let g=0;g<9;g++){const at=own.stage(s);if(!at)return 'solved';skill=at;lesson={mine:true,stage:at,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...s],target:'',goal:4,path:null,turns:[],pos:0,chain:null,done:false};
     for(let j=0;j<20&&!own.done(at,learnNow());j++){const r=learnRoute();if(learnTalk[at].title===${JSON.stringify(stage)}&&j===${n})return learnJobWords(r).join(' ').replace(/<[^>]+>/g,'');for(const p of r.job.parts)lesson.turns.push(...p.name?learnPattern(p.name):Array(p.size).fill(p.m))}s=learnNow()}})()`),[cube,stage,n]);
   assert.match(words,yes,mix+' | '+words);assert.doesNotMatch(words,no,mix);await t.done()}},
 'turning the picture turns the cube, it clicks into place, and any other turn isn’t made':async()=>{
  const t=await open({calm:false});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  const look=()=>t.p.evaluate(()=>({turns:peek('lesson.turns.length'),part:peek('learnRoute()?.part'),front:peek('learnSide(learnNow())'),yaw:+peek('camera.yaw').toFixed(3),want:/(\w+) is at the front/.exec(document.querySelector('.learnDid')?.innerText||'')?.[1]})),
   drag=async(dx,x=.5,y=.55)=>{const b=await t.p.locator('#solo .viewport canvas').boundingBox(),X=b.x+b.width*x,Y=b.y+b.height*y;await t.p.mouse.move(X,Y);await t.p.mouse.down();for(let k=1;k<=6;k++)await t.p.mouse.move(X+dx*k/6,Y+(k%2?5:-5));await t.p.mouse.up();await t.p.waitForTimeout(650)};
  let cubes=0,halves=0,wrong=0,looked=0;for(let n=0;n<90&&cubes<7;n++){
   await t.over();
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   if(await t.has('learnReady')){
    // Looking round before starting doesn't leave the picture askew, or the next turn would seem to be on the wrong side.
    const v=await look();if(looked++<2){await drag(90);assert.deepEqual(await look(),v)}
    // Two quick taps are one: the second would land on the next button.
    await t.waited();await t.p.evaluate(()=>{document.querySelector('#solo [data-do=learnReady]').click();document.querySelector('#solo [data-do=learnMineDid]').click()});await t.p.waitForTimeout(400);assert.equal((await look()).turns,v.turns);continue}
   const v=await look();
   if(!/[xy]/.test(v.part.m)||v.part.name){
    // The keyboard says no to a turn that isn't next.
    if(wrong++<3){await t.p.keyboard.press('b');await t.p.waitForTimeout(250);assert.equal((await look()).turns,v.turns);assert.match(await t.text(),/Not that one/)}
    await t.tap('learnMineDid');await t.p.waitForTimeout(800);continue}
   cubes++;const way=v.part.m==='y'?-1:1,half=v.part.size>1;assert(v.want);
   // A small nudge springs back. The wrong way isn't it, unless it's half way round, when either will do. It works on the cube or beside it.
   await drag(18*way);assert.deepEqual(await look(),v,'a small drag');
   if(half)halves++;else{await drag(-120*way);assert.equal((await look()).turns,v.turns);assert.match(await t.text(),/The other way\. It’s gone back/)}
   await drag(120*way*(half&&halves%2?-1:1),cubes%2?.5:.06,cubes%2?.55:.92);const z=await look();assert.equal(z.turns,v.turns+v.part.size,'the cube was turned');assert.equal(z.front,v.want,'and that side is at the front');assert.equal(z.yaw,v.yaw)}
  assert.equal(cubes,7);assert(halves,'one half way round');await t.done()},
 'a wrong turn buzzes and is seen going back, and a known sequence isn’t acted out':async()=>{
  const t=await open({calm:false});await t.p.evaluate(()=>{window.buzzed=[];navigator.vibrate=v=>{buzzed.push(v);return true}});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  // How much the picture moves by itself over a while, with nobody touching it.
  const moving=async()=>{await t.p.waitForTimeout(500);let n=0,was='';for(let k=0;k<9;k++){const now=await t.p.evaluate(()=>document.querySelector('#solo canvas').toDataURL().length+document.querySelector('#solo canvas').toDataURL().slice(-4000));if(was&&now!==was)n++;was=now;await t.p.waitForTimeout(260)}return n};
  let first,again,slip,buzz=0;for(let n=0;n<130&&slip===undefined;n++){
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   if(await t.has('learnReady')){await t.tap('learnReady');continue}
   const name=await t.p.evaluate(()=>peek('learnRoute()?.part.name'));
   if(name!=='Righty'){await t.tap('learnMineDid');await t.p.waitForTimeout(700);continue}
   if(first===undefined)first=await moving();
   else if(again===undefined)again=await moving();
   else{
    await t.p.evaluate(()=>{buzzed.length=0});const was=await t.p.evaluate(()=>peek('lesson.turns.length'));await t.p.keyboard.press('b');await t.p.waitForTimeout(200);
    assert.deepEqual(await t.p.evaluate(()=>buzzed.at(-1)),[60,70,120]);assert.match(await t.text(),/It’s gone back/);assert.equal(await t.p.locator('#solo .viewport>b').innerText(),"B",'shown, then turned back');await t.p.waitForTimeout(800);
    assert.equal(await t.p.locator('#solo .viewport>b').innerText(),'');assert.equal(await t.p.evaluate(()=>peek('lesson.turns.length')),was);slip=await moving();break}
   await t.tap('learnMineDid');await t.p.waitForTimeout(1300)}
  assert(first>2,'shown the first time: '+first);assert.equal(again,0,'still once it’s been done right');assert(slip>2,'and shown again after a slip: '+slip);await t.done()},
 'a daisy with white edges home already: counted, finished once, and never stuck':async()=>{
  const cube=await (async()=>{const p=await browser.newPage();await p.addScriptTag({content:await readFile(new URL('cube-check.js',root),'utf8')});const v=await p.evaluate(()=>CubeCheck.replay(CubeCheck.solved,['L']));await p.close();return v})(),list=[entry('l1',cube,['L'])];
  for(const calm of [true,false]){
   const t=await open({keepAim:true,list,calm});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
   assert.match(await t.text(),/One white petal round the yellow centre\. The other three white edges are already in place underneath, so they stay there/);const goal=await t.p.getAttribute('.aimEnd canvas','aria-label');assert.match(goal,/One white petal round the yellow centre\. The other three/);assert.doesNotMatch(goal,/Four/);await t.tap('learnReady');await t.waited();
   assert.match(await t.text(),/Petal 1 of 1/);assert.match(await t.text(),/This cube needs one\./);assert.doesNotMatch(await t.text(),/Four white petals/);await t.ready();for(let k=0;k<4&&!await t.has('learnMineDid');k++)await t.ready();
   for(let k=0;k<6&&!await t.p.evaluate(()=>peek('learnPassed()'));k++){await t.ready();await t.tap('learnMineDid');await t.p.waitForTimeout(30)}
   // Finished, but not shown yet. More taps and turns do nothing.
   const made=(await t.kept()).turns.join();await t.p.evaluate(()=>{for(const m of ['F','y','U'])peek("learnTurn('"+m+"')")});assert.equal(await t.p.evaluate(()=>peek('lesson.turns.join()')),made);
   const stuck=await t.kept();await t.p.waitForFunction(()=>peek('!!lesson.beat')||document.querySelector('#solo [data-do=learnNext]'));await t.over();await t.p.waitForSelector('#solo [data-do=learnNext]');assert.match(await t.text(),/The other three white edges are already in place/);assert.match(await t.text(),/Next: White cross/);
   // A save made by the version that got stuck here, with the last turn in it, opens at the next step.
   await t.p.evaluate(v=>localStorage.setItem('cubeQuest.teach.v1',JSON.stringify(v)),stuck);await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineGo');assert.match(await t.text(),/White cross/);assert.equal((await t.kept()).skill,'cross');await t.done()}
  // On any cube: at the end of every step there's nothing left to route, and every page on the way has its words.
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  const bad=await t.p.evaluate(()=>peek(`(()=>{let seed=802;const rnd=n=>(seed=seed*16807%2147483647)%n,out=[];let short=0;
   for(let n=0;n<150;n++){let s=[...solved];for(let k=0;k<20;k++)s=turn(s,'RLUDFB'[rnd(6)]+['',"'"][rnd(2)]);
    for(let g=0;g<9;g++){const own=learnAll.own,up=own.upright(s);if(up)s=turn(s,up);const at=own.stage(s);if(!at)break;skill=at;lesson={mine:true,stage:at,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...s],goal:4,path:null,turns:[],pos:0,chain:null,done:false};
     const plan=learnAimPlan(),turns=plan.groups.flatMap(v=>v.moves);if(learnRoute(turns))out.push('more after '+at+' '+n);
     if(at==='daisy'){const c=daisyCount(plan.end);if(c.petals+c.home!==4||plan.groups.length&&plan.groups.at(-1).job.got+1!==c.petals)out.push('count '+n+' '+JSON.stringify(c));if(c.home)short++}
     s=plan.end}}
   return JSON.stringify({out,short})})()`));const got=JSON.parse(bad);assert.deepEqual(got.out,[]);assert(got.short>5);await t.done()},
 'every step stops exactly where its last sequence does, so the picture is never a turn behind the cube':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  // The last turn of a Righty only moves the top, so a corner is in before it. It still has to be made.
  const got=JSON.parse(await t.p.evaluate(()=>peek(`(()=>{let seed=4;const rnd=n=>(seed=seed*16807%2147483647)%n,out={bad:[],early:0,steps:0};
   for(let n=0;n<60;n++){let s=[...solved];for(let k=0;k<25;k++)s=turn(s,'RLUDFB'[rnd(6)]+['',"'"][rnd(2)]);
    for(let g=0;g<9;g++){const own=learnAll.own,up=own.upright(s);if(up)s=turn(s,up);const at=own.stage(s);if(!at)break;out.steps++;skill=at;lesson={mine:true,stage:at,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...s],goal:4,path:null,turns:[],pos:0,chain:null,done:false};
     let q=s,name=0,all=[];for(let j=0;j<20;j++){const r=learnRoute(all);if(!r)break;const list=learnOf(r.job.parts);for(let k=0;k<list.length;k++){all=[...all,list[k]];lesson.turns=all;const last=j>=0&&k===list.length-1,over=learnPassed();if(own.done(at,learnNow())&&!last)out.early++;if(over&&!last)out.bad.push(at+' stops before '+list.slice(k+1).join(' '))}}
     if(!learnPassed())out.bad.push(at+' never ends');if(learnAimPlan().groups.flatMap(v=>v.moves).join()!==all.join())out.bad.push(at+' plan');s=learnNow()}}
   return JSON.stringify(out)})()`)));assert.deepEqual(got.bad,[]);assert(got.early>20&&got.steps>300,JSON.stringify(got));
  // And on the page: White corners, by its button, ends with the whole of the last Righty made.
  await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineGo');const turns=async()=>(await t.kept()).turns;for(let n=0;n<2;n++){await t.stage();await t.tap('learnNext')}assert.match(await t.p.innerText('#soloHeading'),/White corners/);const plan=await t.p.evaluate(()=>peek('learnAimPlan().groups.flatMap(v=>v.moves).join()'));let made='';
  for(let n=0;n<60&&!await t.has('learnNext');n++){made=(await turns()).join()||made;if(await t.has('learnReady'))await t.ready();else if(await t.p.locator('#solo [data-do=learnMineDid]:enabled').count())await t.tap('learnMineDid');await t.p.waitForTimeout(30)}
  assert.equal(await t.p.evaluate(()=>peek('lesson.turns.join()')),plan);await t.done()},
 'two half stars, on edges that touch when the piece is right, and carried there turn by turn':async()=>{
  const t=await open({beats:true});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  const got=JSON.parse(await t.p.evaluate(()=>peek(`(()=>{let seed=6;const rnd=n=>(seed=seed*16807%2147483647)%n,out={bad:[],pairs:0,none:{},hidden:0};
   const whole=l=>{const [a,b]=l,p=points[a.n],q=points[b.n];return p.every((v,k)=>v+a.d[k]===q[k])&&a.d.every((v,k)=>v===-b.d[k]||!v&&!b.d[k])&&a.a.join()===b.a.join()&&a.d.reduce((s,v,k)=>s+v*a.a[k],0)===0};
   for(let n=0;n<40;n++){let s=[...solved];for(let k=0;k<25;k++)s=turn(s,'RLUDFB'[rnd(6)]+['',"'"][rnd(2)]);
    for(let g=0;g<4;g++){const own=learnAll.own,up=own.upright(s);if(up)s=turn(s,up);const at=own.stage(s);if(!['daisy','cross','corner','middle'].includes(at))break;skill=at;lesson={mine:true,stage:at,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...s],goal:4,path:null,turns:[],pos:0,chain:null,done:false};
     for(const {moves,states,job} of learnAimPlan().groups){if(job.out){if(learnStars(job,0))out.bad.push('stars on one being taken out');continue}
      const end=turn(states.at(-1),moves.at(-1)),all=[...states,end],at0=learnMatchAt(job);
      all.forEach((q,k)=>{const l=learnStars(job,k);if(!l){out.none[at]=(out.none[at]||0)+1;return}out.pairs++;
       // One on the piece, the other where it goes; the same two colours, except a petal, which is white beside yellow.
       if(!own.find(q,job.colours).includes(l[0].n))out.bad.push(at+' not on the piece');const [x,y]=l.map(v=>q[v.n]);if(at==='daisy'?x!=='W'||y!=='Y':x!==y)out.bad.push(at+' '+x+y);
       const near=at==='cross'?k>=at0:k===all.length-1;if(near&&!whole(l))out.bad.push(at+' not whole at '+k)});
      if(at==='middle'&&at0>=0&&!whole(learnStars(job,at0,true)))out.bad.push('front not whole');
      // Carrying it on from the start gives the same place as working it out.
      if(at!=='middle'){let l=learnStars(job,0);moves.forEach((m,k)=>{l=l.map(v=>starTurn(v,m));if(JSON.stringify(l)!==JSON.stringify(learnStars(job,k+1)))out.bad.push(at+' carried')})}
      for(const m of moves)for(const v of learnStars(job,0))if(JSON.stringify(starTurn(starTurn(v,m),m,-1))!==JSON.stringify(v))out.bad.push('undone '+m)}
     s=learnAimPlan().end}}
   return JSON.stringify({...out,bad:[...new Set(out.bad)]})})()`)));console.log('   '+JSON.stringify(got));assert.deepEqual(got.bad,[]);assert.deepEqual(got.none,{});assert(got.pairs>1500);
  // It says when they meet, waits, and goes on by itself. Tapping goes on sooner. Turns made meanwhile don't count.
  await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineGo');await t.ready();for(let n=0;n<9&&!await t.p.evaluate(()=>peek('!!lesson.beat'));n++){await t.tap('learnMineDid');await t.p.waitForTimeout(20)}assert.match(await t.text(),/✓ That’s one petal/);const n=(await t.kept()).turns.length;await t.p.keyboard.press('u');assert.equal((await t.kept()).turns.length,n);await t.shot('star');
  await t.p.waitForFunction(()=>!peek('lesson.beat'));assert.match(await t.text(),/Next petal/);assert.equal((await t.kept()).turns.length,n);
  // Going back from there takes back the turn.
  await t.p.waitForTimeout(380);for(let k=0;k<12&&!await t.p.evaluate(()=>peek('!!lesson.beat'));k++){if(await t.has('learnReady'))await t.ready();else await t.tap('learnMineDid');await t.p.waitForTimeout(20)}const m=(await t.kept()).turns.length;await t.tap('undo');assert((await t.kept()).turns.length<m);assert.equal(await t.p.evaluate(()=>!!peek('lesson.beat')),false);await t.p.waitForTimeout(1600);assert(await t.has('learnMineDid'));await t.done()},
 'a lesson has nothing to do with a cube left part way':async()=>{
  // Their own cube has just skipped some stages, and hasn't been told so yet.
  const t=await open({keepAim:true});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.p.evaluate(()=>peek(`(()=>{let s=[...solved];for(const m of ['x2','U','R','U',"R'"])s=turn(s,m);mine.skill='';mineFrom(s);mineGo()})()`));
  const skips=await t.p.evaluate(()=>peek('mine.skips.join()')),said=await t.text();assert(skips,'something was skipped');assert(await t.has('learnMineLost'));const kept=JSON.stringify(await t.kept());
  for(const sk of ['daisy','cross','corner','middle']){await t.p.evaluate(sk=>{peek("skill='"+sk+"'");peek('learnGo(0)')},sk);assert.match(await t.text(),/Where you’re aiming/,sk);assert(!await t.has('learnMineLost'),sk);await t.waited();await t.tap('learnReady');assert.doesNotMatch(await t.text(),/Where you’re aiming|Already done/,sk)}
  assert.equal(JSON.stringify(await t.kept()),kept,'their own cube is as they left it');await t.p.evaluate(()=>peek('mineGo()'));assert.equal(await t.text(),said);assert.equal(await t.p.evaluate(()=>peek('mine.skips.join()')),skips);await t.done()},
 'going your own way in a lesson, then Undo or Reset, always leaves a way on':async()=>{
  const t=await open();const got=await t.p.evaluate(()=>peek(`(()=>{
   const out={steps:0,off:0,bad:[],rebased:0,undo:0};let seed=5;const rnd=n=>(seed=seed*16807%2147483647)%n;
   for(const sk of [...learnLaid]){skill=sk;const steps=rules().steps;for(let k=0;k<steps.length;k++){if(steps[k].how==='own'||steps[k].path)continue;
    for(let go=0;go<3;go++){learnGo(k);if(lesson.path)break;out.steps++;const L=lesson,on=()=>{L.since=-1e9;if(learnAiming())lesson.aim='seen';if(L.beat)learnBeatOver();const r=learnRoute();if(r&&learnIntro(r))L.ready=L.turns.length;learnPlay();return learnChain().turns[learnChain().at]?.m};
     // Some turns take an earlier layer apart. Then it says so, and to undo.
     const way=what=>{if(learnPassed()||on())return;if(L.turns.length&&/Undo/.test(document.querySelector('.learnSay').innerText)){out.undo++;return}out.bad.push([sk,k,what,L.turns.join(' ')])};
     // Two turns the lesson's way, then two of their own, then on with what it says.
     for(let n=0;n<2&&!learnPassed();n++){const m=on();if(!m)break;learnTurn(m);clearTimeout(L.timer);L.beat=null}
     for(const m of [['U','F','R'][rnd(3)],["U'","F'","R'"][rnd(3)]]){if(learnPassed())break;on();learnTurn(m);clearTimeout(L.timer);L.beat=null;way('own way')}if(L.base)out.rebased++;out.off++;
     for(let n=0;n<3&&!learnPassed();n++){const m=on();if(!m)break;learnTurn(m);clearTimeout(L.timer);L.beat=null}
     if(go===2){if(!learnPassed()){learnReset();way('reset');if(L.turns.length||L.base)out.bad.push([sk,k,'reset kept something'])}}
     else while(L.turns.length){const was=L.turns.length;learnUndo();if(L.turns.length!==was-1){out.bad.push([sk,k,'undo']);break}way('undo')}
     while(!learnPassed()&&!on()&&L.turns.length)learnUndo();
     for(let n=0;n<150&&!learnPassed();n++){const m=on();if(!m)break;learnTurn(m);clearTimeout(L.timer);L.beat=null}
     if(!learnPassed())out.bad.push([sk,k,'never finished'])}}}
   return {...out,some:out.bad.slice(0,5),bad:out.bad.length}})()`));
  console.log('   '+JSON.stringify(got));assert.equal(got.bad,0);assert(got.steps>20&&got.rebased>5,'some went right off the path');await t.done()},
 'on your own go, a petal gets a yes, aimless turns don’t, and then it shows you one':async()=>{
  const t=await open({keepAim:true}),p=t.p;
  const go=(sk,check=0)=>p.evaluate(([sk,check])=>{let s=9;Math.random=()=>(s=s*16807%2147483647)/2147483647;peek("skill='"+sk+"'");peek('learnGo(rules().steps.findIndex(v=>v.how==="own"),'+check+')')},[sk,check]);
  const look=()=>p.evaluate(()=>({...peek('({n:lesson.turns.length,hint:lesson.hint,helped:lesson.helped,stray:!!lesson.stray,meet:lesson.meet?.length||0,beat:!!lesson.beat,room:lesson.room,done:lesson.done})'),say:document.querySelector('.learnSay').innerText.replace(/\n+/g,' | '),good:!!document.querySelector('.learnSay.good'),did:document.querySelector('.learnBig i')?.innerText||'',ticks:(document.querySelector('#solo').innerText.match(/✓/g)||[]).length}));
  const spin=(list,max)=>p.evaluate(([list,max])=>{for(let n=0;n<max;n++){if(peek('lesson.hint||lesson.stray'))return n;peek('learnTurn('+JSON.stringify(list[n%list.length])+')')}return max},[list,max]);
  const right=()=>p.evaluate(()=>peek("(()=>{for(let n=0;n<40&&!lesson.got&&!learnPassed();n++)for(const m of learnRule(learnNow(),lesson.turns).moves.flatMap(m=>m.endsWith('2')?[m[0],m[0]]:[m]))learnTurn(m)})()"));
  await go('daisy');await spin(['D'],1);let v=await look();assert.deepEqual([v.did,v.good,v.ticks],['You did',false,0],'a turn is only a turn');
  await right();v=await look();assert(v.good&&v.meet===2&&/That’s one petal \| /.test(v.say),v.say);await spin(['D'],1);v=await look();assert(!v.good&&!v.meet&&/Make a daisy: 1 of 4/.test(v.say),v.say);
  // Going nowhere: no ticks on the way, then the next petal is shown, stars and all, and the go is theirs again.
  const n=await spin(['B','D',"B'",'D'],30);v=await look();assert(v.hint&&v.helped&&n<10&&!v.ticks&&/Let’s do the next one together/.test(v.say),n+v.say);
  await p.evaluate(()=>peek("(()=>{for(let n=0;n<30&&!lesson.beat;n++){lesson.ready=lesson.turns.length;learnPlay();learnTurn(learnChain().turns[learnChain().at].m)}})()"));v=await look();assert(v.beat&&v.good&&/That’s two petals/.test(v.say),v.say);
  await p.evaluate(()=>peek('learnBeatOver()'));v=await look();assert(!v.hint&&/2 of 4 \| Your go again/.test(v.say),v.say);
  // Undo and Reset count again from what's there, so the same petal gets its yes a second time.
  await p.evaluate(()=>peek('learnReset()'));await spin(['D'],1);await right();v=await look();assert(/That’s one petal/.test(v.say),v.say);await p.evaluate(()=>peek('learnUndo()'));v=await look();assert(!v.good);await right();v=await look();assert(/That’s one petal/.test(v.say),v.say);
  // A petal put in, knocked out again, and put back with a hint. That's one piece helped with, so the go is theirs again, once the job is done.
  await go('daisy');await p.evaluate(()=>peek("(()=>{lesson.start=[...'WWBWOYROYBGYRORGYGGBORWYGRGBWWOYBWRWOROBOBWOYGBGGRYBYR'];lesson.most=null;['y','y',\"F'\",'F'].forEach(m=>learnTurn(m))})()"));v=await look();assert.deepEqual([v.n,v.hint,v.helped],[4,false,false]);
  await t.tap('learnHint');assert((await look()).hint);const jobs=await p.evaluate(()=>peek("(()=>{let n=0;for(;n<30&&!lesson.beat&&lesson.hint;n++){lesson.ready=lesson.turns.length;learnPlay();const r=learnRoute();window.jobTo=r.job.to;learnTurn(learnChain().turns[learnChain().at].m)}return [lesson.turns.length,window.jobTo]})()"));
  v=await look();assert(!v.hint&&v.beat&&v.helped,v.say);assert.equal(jobs[0],jobs[1],'not before the job is finished');await p.evaluate(()=>peek('learnBeatOver()'));v=await look();assert(/1 of 4 \| Your go again/.test(v.say),v.say);
  // The right way, all through, is never interrupted, in any of these lessons.
  for(const sk of ['daisy','cross','corner','middle'])for(let k=0;k<6;k++){await go(sk);const bad=await p.evaluate(()=>peek("(()=>{for(let n=0;n<160&&!learnPassed();n++){const ms=learnRule(learnNow(),lesson.turns).moves;for(const m of ms.flatMap(m=>m.endsWith('2')?[m[0],m[0]]:[m])){learnTurn(m);if(lesson.hint||lesson.stray)return lesson.turns.join(' ')}}return learnPassed()?'':'stuck'})()"));assert.equal(bad,'',sk)}
  // A layer taken apart isn't something to be led out of, so it offers a fresh start and doesn't count it as help.
  await go('middle');await spin(['R','D','F'],40);v=await look();assert(v.stray&&!v.hint&&!v.helped&&/Press Reset/.test(v.say),v.say);await p.evaluate(()=>peek('learnReset()'));v=await look();assert(!v.stray&&!v.n);
  // When it's a check of what they remember, only the Hint button helps.
  await go('daisy',1);await spin(['B','D',"B'",'D'],30);v=await look();assert.deepEqual([v.n,v.hint,v.helped],[30,false,false]);await t.done()},
 'the star is shown whole in a lesson, between pieces and at the end':async()=>{
  const t=await open({beats:true}),on=()=>t.p.evaluate(()=>peek(`(()=>{const L=lesson;if(L.beat||L.done)return;if(learnAiming()){L.aim='seen';learnPlay()}const r=learnRoute();if(r&&learnIntro(r)){L.ready=L.turns.length;learnPlay()}const m=learnChain().turns[learnChain().at]?.m;if(m)learnTurn(m)})()`)),look=()=>t.p.evaluate(()=>peek('({beat:!!lesson.beat,done:lesson.done,stars:lesson.meet?.length||0,turns:lesson.turns.length})'));
  for(const [sk,piece] of [['daisy','petal'],['cross','petal'],['corner','corner'],['middle','edge']]){
   // A page with more than one piece still to go, if the lesson has one, and the first page.
   const step=await t.p.evaluate(sk=>peek(`(()=>{skill='${sk}';for(const [k,v] of rules().steps.entries()){if(v.how==='own'||v.path)continue;learnGo(k);const o=learnAll.own;if(o.pieces(skill,lesson.start).length<3&&skill!=='corner')return k}return -1})()`),sk);
   for(const k of [0,...step>0?[step]:[]]){await t.p.evaluate(k=>peek('learnGo('+k+')'),k);let between=0,back=0;
    for(let n=0;n<200;n++){const v=await look();if(v.done){assert.equal(v.stars,2,sk+' ends on a whole star');break}
     if(v.beat){between++;assert.equal(v.stars,2);assert.match(await t.text(),new RegExp('✓ (That’s (one|two|three|four) '+piece+'|The front matches)'));
      // Undo from the star page takes the last turn back. A wrong turn there brings no star, and the right one does. Then it goes on by itself.
      if(!back++&&await t.has('undo')){await t.tap('undo');const u=await look();assert.deepEqual([u.beat,u.turns],[false,v.turns-1]);
       await t.p.evaluate(()=>peek(`(()=>{const m=learnChain().turns[learnChain().at].m;learnTurn(['R','L','F'].find(v=>v!==m[0]))})()`));const w=await look();assert.deepEqual([w.beat,w.turns],[false,v.turns],'no star for a wrong turn');await t.p.evaluate(()=>peek('learnUndo()'));await on();assert((await look()).beat,'the star comes back')}
      await t.p.waitForFunction(()=>!peek('lesson.beat'),null,{timeout:4000});continue}
     await on();await t.p.waitForTimeout(15)}
    assert((await look()).done,sk+' finished');if(k)assert(between>0,sk+' shows the star between pieces')}}
  await t.done()},
 'a finger still looking round when the page goes on leaves the cube facing the right way':async()=>{
  for(const calm of [true,false]){
   const t=await open({beats:true,calm}),view=()=>t.p.evaluate(()=>peek('[camera.yaw,camera.pitch,!!lesson.beat]'));await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.ready();
   for(let n=0;n<9&&!(await view())[2];n++){await t.tap('learnMineDid');await t.p.waitForTimeout(20)}const made=(await t.kept()).turns.length;await t.p.waitForTimeout(180);
   const r=await t.p.locator('#solo .viewport canvas').boundingBox(),x=r.x+r.width*.33,y=r.y+r.height*.48;await t.p.mouse.move(x,y);await t.p.mouse.down();await t.p.mouse.move(x+90,y,{steps:6});const held=await view();assert(held[2]&&Math.abs(held[0]-.54)>.5,'looking round: '+held);
   await t.p.waitForFunction(()=>!peek('lesson.beat'));await t.p.waitForTimeout(150);assert.deepEqual((await view()).slice(0,2),[.54,.42],'while it’s held');await t.p.mouse.move(x+110,y);await t.p.mouse.up();await t.p.waitForTimeout(450);
   assert.deepEqual((await view()).slice(0,2),[.54,.42],'and after');assert.equal((await t.kept()).turns.length,made);await t.done()}},
 'the quick corner stays with one corner, and only calls a piece stuck when it is':async()=>{
  const t=await open(),seen=await t.p.evaluate(MIXES=>peek(`(()=>{const own=learnAll.own,out={cubes:0,jobs:0,stuck:0,bad:[]};let seed=41;const rnd=n=>(seed=seed*16807%2147483647)%n;
   for(let n=0;n<62;n++){let s=[...solved];for(const m of ${JSON.stringify(MIXES)}[n]?.split(' ')||Array.from({length:24},()=>'RLUDFB'[rnd(6)]+['',"'"][rnd(2)]))s=turn(s,m);out.cubes++;
    for(let g=0;g<9;g++){const up=own.upright(s);if(up)s=turn(s,up);const at=own.stage(s);if(!at)break;skill=at==='corner'?'facing':at;lesson={mine:true,stage:at,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...s],target:'',goal:4,path:null,turns:[],pos:0,chain:null,done:false};let was='';
     for(let j=0;j<20&&!own.done(at,learnNow());j++){const {job}=learnRoute(),now=learnNow(),say=learnJobWords({job}).join(' ');out.jobs++;
      if(at==='corner'){const low=own.find(now,job.colours).some(k=>points[k][1]<0);if(/stuck/.test(say)){out.stuck++;if(!low)out.bad.push(['not stuck',n])}
       if(job.parts.slice(job.lead,job.core).some(p=>p.m[0]==='y'))out.bad.push(['the cube turns late',n]);if(job.core-job.lead>1)out.bad.push(['lined up twice',n]);if(was===job.colours&&!/stuck/.test(was2))out.bad.push(['left half done',n]);was=job.colours;var was2=say}
      lesson.turns.push(...learnOf(job.parts))}
     if(!own.done(at,learnNow())){out.bad.push(['never done',at,n]);break}s=learnNow()}}
   return {...out,bad:out.bad.length,some:out.bad.slice(0,4)}})()`),["x2 R U R' U' y' U R U' R' y","U2 D2 F2 B' L2 U L2 R U2 L F' D2 L2 D2 F' U L' R2 U D'"]);
  console.log('   '+JSON.stringify(seen));assert.equal(seen.bad,0);await t.done()},
 'a drag that’s too short, or cut off, leaves the picture as it was':async()=>{
  for(const calm of [true,false]){
   const t=await open({calm});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.tap('learnReady');
   const look=()=>t.p.evaluate(()=>({yaw:peek('camera.yaw'),turns:peek('lesson.turns.length'),badge:document.querySelector('#solo .viewport>b').innerText})),box=await t.p.locator('#solo .viewport canvas').boundingBox();
   // Something else takes the finger over part way through a look round.
   const cut=await look();await t.p.evaluate(([x,y])=>{const v=document.querySelector('#solo .viewport'),e=(type,dx)=>v.dispatchEvent(new PointerEvent(type,{pointerId:7,isPrimary:true,button:0,buttons:1,clientX:x+dx,clientY:y,bubbles:true}));v.setPointerCapture=()=>{};e('pointerdown',0);for(let k=1;k<7;k++)e('pointermove',15*k);e('pointercancel',90)},[box.x+box.width*.03,box.y+box.height*.04]);await t.p.waitForTimeout(500);assert.equal((await look()).yaw,cut.yaw);
   for(let n=0;n<12&&!await t.p.evaluate(()=>peek('lesson.whole'));n++){if(await t.has('learnReady'))await t.tap('learnReady');else await t.tap('learnMineDid');await t.p.waitForTimeout(calm?60:700)}
   assert(await t.p.evaluate(()=>peek('lesson.whole')));const was=await look();await t.p.mouse.move(box.x+box.width/2,box.y+box.height/2);await t.p.mouse.down();await t.p.mouse.move(box.x+box.width/2+10,box.y+box.height/2);await t.p.mouse.move(box.x+box.width/2+18,box.y+box.height/2);await t.p.mouse.up();await t.p.waitForTimeout(550);
   const now=await look();assert.equal(now.turns,was.turns);assert.equal(now.yaw,was.yaw);if(calm)assert.equal(now.badge,'');await t.done()}},
 'a step that’s there already is said and shown, not just passed over':async()=>{
  const t=await open({keepAim:true,size:[360,640]});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');assert.doesNotMatch(await t.text(),/Already done/,'nothing done on a mixed cube');
  // Finish the middle layer on a cube whose yellow cross turns up by itself, then one that comes with the cross and corners in.
  const got=await t.p.evaluate(()=>peek(`(()=>{const own=learnAll.own;let seed=7;const rnd=n=>(seed=seed*16807%2147483647)%n;
   for(let n=0;n<400;n++){let s=[...solved];for(let k=0;k<25;k++)s=turn(s,'RLUDFB'[rnd(6)]+['',"'"][rnd(2)]);mine.skill='';mine.start=s.join('');mineFrom(s);
    for(let g=0;g<4;g++){skill=mine.skill;lesson={mine:true,stage:skill,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...mine.start],goal:4,path:null,turns:[],pos:0,chain:null,done:false};if(skill!=='middle'){const e=learnAimPlan().end;mineFrom(e);continue}
     mineFrom(learnAimPlan().end);if(mine.skips.join()==='yellow'){mineGo();return mine.skill}break}}})()`));
  assert.equal(got,'edges');const at=()=>t.p.evaluate(()=>({bottom:document.querySelector('#solo [data-do=learnMineLost]').getBoundingClientRect().bottom,ring:peek('lesson.ring')?.length,kept:peek('mine.skips').length}));
  assert.match(await t.text(),/Already done: Yellow cross[^]*one time in eight[^]*Next: Match the edges/);let v=await at();assert.equal(v.ring,5);assert(v.bottom<=640);await t.shot('skipped');
  // Still said after leaving at that point. Once read, it's gone for good.
  await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineGo');assert.match(await t.text(),/Already done: Yellow cross/);await t.tap('learnReady');assert.match(await t.text(),/Where you’re aiming/);assert.equal((await at()).kept,0);
  const start=await t.p.evaluate(()=>peek(`(()=>{let s=[...solved];for(const m of ['x2','U','R','U',"R'"])s=turn(s,m);mine.skill='';mineFrom(s);mineGo();return [mine.skill,mine.skips.join()]})()`));
  const said=await t.text();if(start[1]){assert.match(said,/Already done/);assert.match(said,/that’s where we start/);assert.doesNotMatch(start[1],/daisy/)}await t.done()},
 'each step starts with two cubes: this one now, and where it’s heading':async()=>{
  for(const [size,calm] of [[[360,640],false],[[320,568],true]]){
   const t=await open({keepAim:true,calm,size});await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.fits();
   assert.match(await t.text(),/Four white petals round the yellow centre\. There’s nothing to remember: we’ll do it one petal at a time/);assert.match(await t.text(),/Your cube now[^]*What we’re aiming for/);assert.doesNotMatch(await t.text(),/Watch again/);
   // Nothing moves, and turning does nothing yet.
   const look=()=>t.p.evaluate(()=>[...document.querySelectorAll('.aimPair canvas')].map(c=>c.toDataURL()).join()),was=await look();await t.p.keyboard.press('u');await t.p.waitForTimeout(calm?50:1500);assert.equal(await look(),was);assert.equal((await t.kept()).turns.length,0);
   await t.p.tap('#solo [data-do=learnReady]');assert.equal(await t.p.evaluate(()=>peek('lesson.aim')),'seen');assert.equal(await t.p.evaluate(()=>peek('camera.pitch')),.42);assert.equal((await t.kept()).turns.length,0);
   // It comes before every step, says something for each, and what it's aiming for is finished and held the same way as the cube is now.
   await t.p.evaluate(()=>{const draw=peek('renderCube');window.drawn=[];peek('renderCube=(...a)=>{drawn.push([a[1].join(""),a[4]?.ring?.length||0]);return window.was(...a)}');window.was=draw});
   const all=await t.p.evaluate(()=>peek(`(()=>{const out=[],own=learnAll.own;let s=[...lesson.start];for(let g=0;g<9;g++){const up=own.upright(s);if(up)s=turn(s,up);const at=own.stage(s);if(!at)break;skill=at;lesson={...lesson,stage:at,step:rules().steps.findIndex(v=>v.how==='coach'),start:[...s],turns:[],chain:null,done:false,ready:null,solo:null,aim:null,plan:null};drawn.length=0;learnPlay();
    const [[now],[end,ring]]=drawn,middles=faceOrder.map(f=>f[4]);out.push([at,now===s.join(''),own.done(at,lesson.plan.end),middles.every(k=>end[k]===now[k]),ring,[...end].filter(c=>c==='.').length,document.querySelector('.learnSay').innerText,document.querySelector('#solo [data-do=learnMineLost]').getBoundingClientRect().bottom]);s=lesson.plan.end}return out})()`));
   assert(all.length>=6);const grey={daisy:44,cross:40,corner:28,middle:20,yellow:16,edges:12,place:0,twist:0};
   for(const [at,same,done,held,ring,blank,said,fits] of all){assert(same&&done&&held,at);assert.match(said,/Where you’re aiming[^]*(one (petal|corner|edge) at a time|one sequence|lining up)/);assert(at==='twist'||ring>=5,at);assert(at==='daisy'?blank<=44&&blank>20:blank===grey[at],at+' grey '+blank);assert(fits<=size[1]+(size[1]<600?90:0),at+' ends at '+fits)}
   await t.done()}},
 'the finished white cross is marked, and looking round it stays put':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  for(let n=0;n<2;n++){await t.stage();if(!n)await t.tap('learnNext')}assert.match(await t.text(),/The white cross is done/);
  // Five white, and on each side its centre with the edge below, all the same colour as each other.
  const v=await t.p.evaluate(()=>peek(`(()=>{const s=learnNow(),r=lesson.ring,sides=[0,1,4,5].map(f=>[faceOrder[f][4],faceOrder[f][7]]);return {n:r.length,white:r.filter(k=>points[k][1]===-2&&s[k]==='W').length,pairs:sides.filter(p=>s[p[0]]===s[p[1]]&&p.every(k=>r.includes(k))).length,match:lesson.match}})()`));assert.deepEqual(v,{n:13,white:5,pairs:4,match:true});
  const b=await t.p.locator('#solo .viewport canvas').boundingBox(),at=()=>t.p.evaluate(()=>[peek('camera.yaw'),peek('lesson.turns.length')]),was=await at();await t.p.waitForTimeout(400);await t.p.mouse.move(b.x+b.width*.45,b.y+b.height*.6);await t.p.mouse.down();for(let k=1;k<7;k++)await t.p.mouse.move(b.x+b.width*.45+12*k,b.y+b.height*.6-8*k);await t.p.mouse.up();await t.p.waitForTimeout(450);
  const now=await at();assert.notEqual(now[0],was[0],'it can be turned to compare');assert.equal(now[1],was[1]);assert.equal(await t.p.locator('#solo .viewport>b').innerText(),'','and no side is left part turned');
  await t.tap('learnNext');assert.equal((await at())[0],.54,'square on for the next step');await t.done()},
 'go back one, and leaving part way through a piece, keep the same path':async()=>{
  const t=await open(),path=()=>t.p.evaluate(()=>[...document.querySelectorAll('.trailRow li')].map(l=>(l.className==='trailNow'?'*':'')+l.innerText).join('|'));await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');
  let checked=0;const kinds=new Set;for(let n=0;n<130&&!await t.p.locator('.learnParty').count();n++){
   if(await t.has('learnNext')){await t.tap('learnNext');continue}
   await t.ready();const before=await path(),{turns}=await t.kept();await t.waited();await t.tap('learnMineDid');await t.settled();await t.over();if(!await t.p.evaluate(()=>peek('lesson.whole'))&&!await t.p.locator('#solo .trailNow,#solo [data-do=learnReady]').count()){await t.p.waitForSelector('#solo [data-do=learnNext],.learnParty');continue}
   const after=await path(),made=(await t.kept()).turns;
   if(n%3===0){await t.tap('undo');await t.ready();assert.equal(await path(),before,'back to where it was');assert.deepEqual((await t.kept()).turns,turns);await t.waited();await t.tap('learnMineDid');await t.settled();await t.over();assert.equal(await path(),after)}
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
  const t=await open({list:[]});await t.tap('learn');await t.tap('learnMine');assert.doesNotMatch(await t.text(),/saved/);await t.tap('learnMineScan');await t.p.waitForSelector('.cs-menu');assert.match(await t.text(),/Put your cube in/);await t.shot('put-in');assert.doesNotMatch(await t.text(),/Race the computer|My Scrambles|30 MB/);
  await t.p.click('text=Back to Learn');assert.match(await t.text(),/My own cube/);await t.tap('learnMineScan');await t.p.waitForSelector('.cs-menu');
  // Changing the language keeps the page for what it was opened for, and Back goes to Learn.
  await t.p.evaluate(()=>document.querySelector('#language').click());assert.match(await t.p.getAttribute('#dailyLaunch','aria-label'),/Learn/);await t.up();assert.match(await t.text(),/Put my cube in/);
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
  const t=await open({list:[entry('s1',cubeOf.easy,['R','U',"F'"],'Easy')]});await t.tap('realCube');await t.p.click('.cs-menu:last-of-type >> text=Open');await t.p.click('.cs-shelf [data-id=s1]');await t.shot('saved');await t.p.click('.cs-shelf [data-action=teach]');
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
  let t=await open({list:[entry('s2',cubeOf.easy,['R','U',"F'"])]});await byMoves(t);for(let i=0;i<2;i++)await t.p.click('.cs-shelf [data-action=back]');await t.up();await t.start();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineScan');await type(t);await t.p.waitForSelector('[data-do=learnMineGo]');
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
