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
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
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
  stage:async()=>{for(let n=0;n<60;n++){if(await t.has('learnNext')||await t.has('learnMineHere'))return;const b=p.locator('#solo [data-do=learnMineDid]:enabled');if(await b.count())await b.tap();await p.waitForTimeout(40);await p.waitForFunction(()=>document.querySelector('#solo [data-do=learnNext],#solo [data-do=learnMineDid]:enabled,#solo [data-do=learnMineHere]'))}throw Error('stage never ends: '+await t.text())},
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
 'wrong turns: undo, or carry on from here':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.stage();await t.tap('learnNext');await t.stage();await t.tap('learnNext');assert.equal(await t.p.innerText('#soloHeading'),'White corners');
  // Off the lit key, one at a time, then take them back.
  const start=(await t.kept()).start;for(const k of ['side0','side2','side0'])await t.tap(k);assert.equal((await t.kept()).turns.length,3);
  for(let n=0;n<3;n++)await t.tap('undo');assert.deepEqual((await t.kept()).turns,[]);assert.equal((await t.kept()).start,start);
  const keys=['side0','side2','side2','side0','side2','side0'].filter(Boolean);for(const k of keys)if(await t.has(k))await t.tap(k);
  await t.p.waitForTimeout(700);
  if(await t.has('learnMineHere')){await t.shot('broken');await t.tap('learnMineHere')}
  // Six wrong turns on purpose. It says so once, starts again from there, and never sends anyone wrong itself.
  let lost=0;for(let n=0;n<14&&!await t.p.locator('.learnParty').count();n++){await t.stage();if(await t.has('learnMineHere')){lost++;assert.match(await t.text(),/Or carry on from here/);await t.tap('learnMineHere')}else await t.tap('learnNext')}
  assert(lost<=1,'lost '+lost);assert.match(await t.text(),/You solved your cube!/);await t.done()},
 'leave at any point and come back to the same turn':async()=>{
  const t=await open();await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.tap('learnMineDid');await t.p.waitForTimeout(300);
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
  assert.match(await t.text(),/My own cube\s*Easy/);await t.tap('learnMineGo');assert.deepEqual(await t.helped(),[true]);for(let n=0;n<9&&!await t.p.locator('.learnParty').count();n++){await t.stage();await t.tap('learnNext')}
  assert.match(await t.text(),/You solved your cube!/);
  // A race on it now counts as helped.
  assert.equal(await t.p.evaluate(()=>{CubeLibrary.record('s1',{kind:'race',at:Date.now(),ms:9000,target:8000,won:false});return CubeLibrary.get('s1').attempts[0].helped}),true);await t.done()},
 'from the solver’s answer to being taught, and saving it afterwards counts as helped':async()=>{
  const t=await open({list:[]});await t.tap('realCube');await t.p.click('text=Type in the colours');const names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},c=await t.p.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),MIX),type=async()=>{
   while(await t.p.locator('.cs-colours').count()){const [,q,r,k]=(await t.p.getAttribute('.cs-sq.on','aria-label')).match(/^(.+), row (\d), column (\d)/);await t.p.click('.cs-colours button[aria-label="'+names[c['URFDLB'.indexOf({Top:'U','Right side':'R',Front:'F',Bottom:'D','Left side':'L',Back:'B'}[q])*9+3*(r-1)+(k-1)]]+'"]')}
   if(await t.p.locator('text=Yes, it matches').count())await t.p.click('text=Yes, it matches');await t.p.waitForSelector('text=Teach me to solve it',{timeout:30000})};
  await type();await t.shot('answer');await t.p.click('text=Teach me to solve it');assert.match(await t.text(),/My own cube[^]*Daisy · step 1 of 8/);await t.tap('learnMineGo');await t.tap('learnMineDid');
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
  const t=await open();t.p.on('dialog',d=>d.accept());await t.tap('learn');await t.tap('learnMine');await t.tap('learnMineCube0');await t.tap('learnMineGo');await t.tap('learnMineLost');assert.match(await t.text(),/That happens to everyone/);await t.shot('lost');await t.tap('learnMine');assert.match(await t.text(),/My own cube/);
  await t.tap('learnMineNew');assert.match(await t.text(),/Put my cube in/);assert.equal(await t.kept(),null);await t.done()},
 'damaged or foreign saves are ignored':async()=>{
  const ok={version:1,puzzle:'3x3',id:null,name:'',cube:cubeOf.easy,skill:'daisy',start:'x',turns:[]};
  for(const mine of ['nope','null','[]',JSON.stringify(ok),JSON.stringify({...ok,start:'R'.repeat(54)}),JSON.stringify({...ok,puzzle:'2x2'}),JSON.stringify({...ok,turns:['Q']})]){const t=await open({mine});await t.tap('learn');assert.match(await t.text(),/Teach me on my own cube/);await t.tap('learnMine');assert.match(await t.text(),/Put my cube in/);await t.done()}},
 'small phones, with the turns moving':async()=>{
  const t=await open({size:[320,640],calm:false});await t.tap('learn');await t.fits();await t.tap('learnMine');await t.tap('learnMineCube0');await t.fits();await t.tap('learnMineGo');await t.fits();await t.shot('small');
  // Two quick presses are one.
  const n=(await t.kept()).turns.length;await t.p.evaluate(()=>{const b=document.querySelector('#solo [data-do=learnMineDid]');b.click();document.querySelector('#solo [data-do=learnMineDid]')?.click()});await t.p.waitForTimeout(900);assert((await t.kept()).turns.length>n);await t.stage();await t.fits();await t.done()}
};
let bad=0,ran=0;for(const [name,run] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;ran++;try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,600))}}
console.log(bad?bad+' failed':ran+' passed');await browser.close();server.close();process.exit(bad?1:0);
