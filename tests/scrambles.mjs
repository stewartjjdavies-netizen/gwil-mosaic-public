// Saved cubes in the real game: save, solve, race, set up and solve on screen.
// Run: node tests/scrambles.mjs [folder for screenshots]. ONLY=<part of a name> runs one.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',wasm:'application/wasm'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n||'index.html',root)))}catch{s.statusCode=404;s.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
// R U F' from solved, and what the solver would have saved with it.
const cube=await (async()=>{const p=await browser.newPage();await p.addScriptTag({content:await readFile(new URL('cube-check.js',root),'utf8')});const c=await p.evaluate(()=>CubeCheck.replay(CubeCheck.solved,['R','U',"F'"]));await p.close();return c})();
const turns=['F',"U'","R'"],saved={id:'s1',date:Date.now(),cube,name:'<b>Tricky</b>',best:{entered:turns,moves:turns,hold:{U:'U',F:'F'}},excluded:2,attempts:[]};
const open=async({size=[390,844],lang,list=[saved],calm=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1,reducedMotion:calm?'reduce':'no-preference'}),p=await context.newPage(),errors=[];
 p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([lang,list])=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(list.length)localStorage.setItem('cubeQuest.scrambles.v1',JSON.stringify({version:1,entries:list}));if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}))},[lang,list]);

 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');await p.waitForSelector('.versus');
 return {p,shot:n=>shots&&p.screenshot({path:`${shots}/scrambles-${n}.png`}),shelf:async()=>{await p.click('[data-do=realCube]');await p.click('.cs-menu:last-of-type >> text=Open');await p.click('.cs-shelf [data-id=s1]')},
  tries:()=>p.evaluate(()=>CubeLibrary.get('s1').attempts),back:()=>p.waitForSelector('.cs-shelf [data-entry]'),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
// The answer is put away until it's asked for.
const solveIt=async(p,part='fewest')=>{await p.click('.cs-shelf [data-part='+part+'] summary');const show=p.locator('.cs-shelf [data-part='+part+'] [data-action=show]');if(await show.count())await show.click();await p.click('.cs-shelf [data-part='+part+'] [data-action=solve]')};
const key=async(p,...list)=>{for(const m of list)await p.keyboard.press(m.endsWith("'")?'Shift+'+m[0]:m)};
const tests={
 'pasted WCA moves set up the corresponding physical colours':async()=>{
  const g=await open({list:[]}),{p}=g;
  await p.click('[data-do=realCube]');await p.click('.cs-menu:last-of-type >> text=Open');
  await p.click('.cs-shelf [data-action=enterMoves]');await p.fill('.cs-shelf textarea',"B U R’");
  await p.fill('.cs-shelf input','Cup');await p.click('.cs-shelf form button');await g.back();
  assert.equal(await p.evaluate(()=>CubeLibrary.backup().entries[0].cube),cube);
  await p.click('.cs-shelf [data-action=setUp]');await p.waitForSelector('.cs-race .moves');
  assert.deepEqual(await p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent)),['B','U',"R'"]);
  await g.done()},
 'a cube can be saved from its answer, and opens on the list':async()=>{for(const watch of [false,true]){
  const g=await open({list:[]}),{p}=g;await p.click('[data-do=realCube]');await p.click('text=Type in the colours');
  // The same cube with green in front, which is how it's typed.
  const typed=await p.evaluate(()=>CubeCheck.replay(CubeCheck.solved,['B','U',"R'"])),names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},at=async()=>p.evaluate(()=>{const b=document.querySelector('.cs-sq.on'),a=b?.getAttribute('aria-label').match(/^(.*), row (\d), column (\d)/);return a&&'URFDLB'.indexOf({Top:'U','Right side':'R',Front:'F',Bottom:'D','Left side':'L',Back:'B'}[a[1]])*9+(a[2]-1)*3+(a[3]-1)});
  for(let k=0;k<50;k++){const i=await at();if(i===null||i===undefined)break;await p.click('.cs-colours button[aria-label='+names[typed[i]]+']')}
  await p.click('text=Yes, it matches');await p.waitForSelector('text=Save this cube',{timeout:20000});await g.shot('answer');if(watch){await p.click('text=Show me the turns');await p.click('#lessonClose')}await p.click('text=Save this cube');await g.back();
  const e=await p.evaluate(()=>CubeLibrary.get(CubeLibrary.backup().entries[0].id));assert.equal(e.seen,watch,'watching the answer before saving still counts');assert.equal(e.cube,cube);assert.equal(e.best.entered.length,3);assert(e.excluded>=2);assert(await p.evaluate(e=>CubeCheck.solves(CubeSolve.held(e.cube,e.best.hold),e.best.moves),e));await g.done()}},
 'solving it again shows the saved answer and comes back to the list':async()=>{
  const g=await open(),{p}=g;await g.shelf();await solveIt(p);await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.match(await p.innerText('#solveHost'),/3 moves[\s\S]*shortest possible[\s\S]*Back to My Scrambles/);assert.doesNotMatch(await p.innerText('#solveHost'),/Save this cube|Solve another/);
  await p.click('text=Show me the turns');assert.equal(await p.evaluate(()=>CubeLibrary.get('s1').seen),true);await p.click('#lessonClose');await p.click('text=Back to My Scrambles');await g.back();await g.done()},
 'setting it up gives the turns from a solved cube':async()=>{
  const g=await open({calm:false,list:[{...saved,scramble:"R U F'"}]}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=setUp]');await p.waitForSelector('.cs-race .moves');
  assert.deepEqual(await p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent)),['B','U',"R'"]);
  await p.click('.cs-race >> text=›');await p.waitForTimeout(170);await g.shot('setup');await p.click('.cs-race >> text=›');await p.click('.cs-race >> text=›');assert(await p.locator('.cs-race >> text=›').isDisabled());await p.waitForTimeout(500);
  // The last picture is the saved cube.
  assert(await p.evaluate(()=>{const c=document.querySelector('.cs-race').firstChild.shadowRoot.querySelector('canvas'),d=document.createElement('canvas');d.width=d.height=c.width;return c.toDataURL()!==d.toDataURL()}));
  assert.equal(await p.locator('.cs-race >> text=New race').count(),0);await p.click('.cs-race >> text=Done');await g.back();await g.done()},
 'a race on it uses the same cube and keeps the result':async()=>{
  const g=await open({list:[{...saved,scramble:"R U F'"}]}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=race]');await p.waitForSelector('.cs-race input');await p.fill('.cs-race input','30');await p.click('.cs-race .go');
  assert.deepEqual(await p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent)),['B','U',"R'"]);
  await p.waitForSelector('.cs-race .go:enabled',{timeout:20000});await p.click('.cs-race .go');await p.waitForSelector('.cs-race .stop:enabled');await p.click('.cs-race .stop');await p.waitForSelector('.cs-race >> text=You won!');
  assert.equal((await g.tries()).length,0,'not before they say');await p.click('.cs-race summary');await p.click('.cs-race >> text=Yes, save it');const [a]=await g.tries();assert.equal(a.helped,false,'the answer was only looked at afterwards');assert.equal(a.kind,'race');assert.equal(a.won,true);assert.equal(a.target,30000);assert(a.ms>=1000&&a.ms<5000);await p.click('text=Back to My Scrambles');await g.back();await g.done()},
 'solving on screen counts moves and time, and spots a match':async()=>{
  const g=await open({calm:false}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');assert.match(await p.innerText('#solo'),/Fewest possible: 3[\s\S]*0:00/);
  assert.equal(await p.locator('[data-do=clue]').count(),0);await p.waitForTimeout(1200);assert.equal(await p.innerText('.ownClock'),'0:00','the clock waits for the first turn');
  await key(p,'R');await p.waitForTimeout(1300);assert.equal(await p.innerText('.ownClock'),'0:01');await g.shot('screen');await key(p,"U'");await key(p,"B'");
  await p.waitForSelector('.stageWin');assert.match(await p.innerText('#solo'),/You matched the best!/);assert.equal(await p.innerText('.ownName'),'<b>Tricky</b>');await g.shot('matched');
  assert.equal((await g.tries()).length,0,'not before they say');await p.click('[data-do=timeYes]');const [a]=await g.tries();assert.equal(a.moves,3);assert.equal(a.helped,false);assert(a.ms>=1200&&a.ms<4000);
  assert.equal(await p.evaluate(()=>JSON.stringify([single.backup().solves||{},single.backup().solveHelp||{}])),'[{},{}]','Par Five Solve is untouched');
  // Again, the long way, after watching.
  await p.click('[data-do=ownAgain]');await p.click('[data-do=showSolve]');await p.waitForSelector('#cubeLesson[open]');await p.click('#lessonClose');await key(p,'B',"B'",'R',"U'","B'");await p.waitForSelector('.stageWin');
  assert.doesNotMatch(await p.innerText('#solo'),/You matched/);assert.match(await p.innerText('#solo'),/Solution viewed/);await p.click('[data-do=timeYes]');assert.equal((await g.tries())[1].helped,true);
  await p.click('.stageEnd[data-do=ownBack]');await g.back();for(let k=0;k<2;k++)await p.click('.cs-shelf [data-action=back]');
  // Par Five Solve still opens as itself afterwards.
  await p.click('#dailyLaunch');await p.click('#solo [data-do=solves]');await p.click('[data-do=cube0]');assert.match(await p.innerText('#solo'),/Solve it in 1/);assert.equal(await p.locator('.ownClock').count(),0);await g.done()},
 'a published scramble and its solution work letter for letter':async()=>{
  const g=await open({list:[]}),{p}=g,scramble="R' U' F D2 L2 F R2 U2 R2 B D2 L B2 D' B2 L' R' B D2 B U2 L U2 R' U' F",solution="D2 F' U2 D2 F' L2 D R2 D F B2 R' L2 F' U' D".split(' ');
  await p.click('[data-do=realCube]');await p.click('text=Type or paste moves');await p.fill('.cs-shelf textarea',scramble);await g.shot('paste');await p.click('.cs-shelf form button');await p.waitForSelector('.cs-shelf [data-entry=record-tronto]');await g.shot('record');
  await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');
  // The middle of each side you can see, on the target and on your cube: green, then red, with white on top.
  const middles=q=>p.evaluate(q=>{const c=document.querySelector(q),x=c.getContext('2d'),yaw=.54,s=q.includes('Goal')?.193:.17,name=([r,g,b])=>Math.min(r,g,b)>200?'white':g>r&&g>b?'green':r>120&&b<110&&g<90?'red':[r,g,b].join();
   // The commonest colour over the square, as there's a letter in the middle and a line round it.
   return [[0,0,1.5],[1.5,0,0],[0,1.5,0]].map(v=>{const n={};for(const a of [-.3,-.15,0,.15,.3])for(const b of [-.3,-.15,0,.15,.3]){const at=v[0]?[1.5,a,b]:v[1]?[a,1.5,b]:[a,b,1.5],X=at[0]*Math.cos(yaw)-at[2]*Math.sin(yaw),Y=Math.sin(.42)*(Math.sin(yaw)*at[0]+Math.cos(yaw)*at[2])-Math.cos(.42)*at[1],k=name(x.getImageData(c.width*(.5+s*X),c.width*(.5+s*Y),1,1).data);n[k]=(n[k]||0)+1}return Object.keys(n).sort((a,b)=>n[b]-n[a])[0]})},q);
  assert.deepEqual(await middles('.solveGoal canvas'),['green','red','white']);assert.deepEqual(await middles('.viewport canvas'),['green','red','white']);await g.shot('green');for(const m of solution){await key(p,m[0]+(m[1]==="'"?"'":''));if(m[1]==='2')await key(p,m[0])}
  await p.waitForSelector('.stageWin');assert.match(await p.innerText('#solo'),/Moves 16[^]*You matched the best!/);await g.done()},
 'the turns to set up and race make the real cube with green in front':async()=>{
  const g=await open({list:[]}),{p}=g;await p.evaluate(()=>{const f=CubeCheck.solves;window.CubeCheck={...CubeCheck,solves:(c,m)=>{window.raced=c;return f(c,m)}}});await p.click('[data-do=realCube]');await p.click('.cs-menu >> text="Race"');await p.fill('.cs-race input','30');
  await p.click('.cs-race .go');await p.waitForSelector('.cs-race .go:enabled',{timeout:20000});assert.match(await p.innerText('.cs-race h1'),/Green in front/);
  // Turn the cube the race was solved from so that green is in front, call each centre by where it is, and the letters shown should make it.
  assert(await p.evaluate(()=>{const said=[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent);return said.length===24&&CubeSolve.held(raced,{U:'U',F:'L'})===CubeCheck.replay(CubeCheck.solved,said)}));await g.shot('race');await g.done()},
 'looking at the computer’s answer after a race counts as help from then on':async()=>{
  const g=await open(),{p}=g,race=async()=>{await p.click('.cs-shelf [data-action=race]');await p.fill('.cs-race input','30');await p.click('.cs-race .go');await p.waitForSelector('.cs-race .go:enabled',{timeout:20000});await p.click('.cs-race .go');await p.waitForSelector('.cs-race .stop:enabled');await p.click('.cs-race .stop');await p.click('.cs-race >> text=Yes, save it')},back=async()=>{await p.click('text=Back to My Scrambles');await g.back()};
  await g.shelf();await race();await back();assert(!await p.evaluate(()=>CubeLibrary.get('s1').seen),'not opened, so not seen');
  await race();await p.click('.cs-race summary');await p.waitForFunction(()=>CubeLibrary.get('s1').seen);assert.deepEqual((await g.tries()).map(a=>a.helped),[false,false],'the races themselves were fair');await back();
  await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');await key(p,'R',"U'","B'");await p.waitForSelector('.stageWin');assert.doesNotMatch(await p.innerText('#solo'),/matched the best/);await p.click('[data-do=timeYes]');assert.equal((await g.tries())[2].helped,true);await g.done()},
 'looking at it in another tab counts too':async()=>{
  const g=await open(),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');await key(p,'R',"U'");await p.evaluate(()=>CubeLibrary.seen('s1'));await key(p,"B'");await p.waitForSelector('.stageWin');assert.doesNotMatch(await p.innerText('#solo'),/matched the best/);await g.done()},
 'a typed scramble has nothing to beat until it’s solved, and one turn has no time':async()=>{
  const g=await open({list:[]}),{p}=g,add=async(moves,name)=>{await p.click('.cs-shelf [data-action=enterMoves]');await p.fill('.cs-shelf textarea',moves);await p.fill('.cs-shelf input',name);await p.click('.cs-shelf form button');await g.back()};
  await p.click('[data-do=realCube]');await p.click('.cs-menu:last-of-type >> text=Open');await add("B U R' R R'",'Long');assert.doesNotMatch(await p.innerText('.cs-shelf main'),/Best found|Proven/);
  await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');assert.doesNotMatch(await p.innerText('#solo'),/Best known|Fewest possible|Watch the solution/);await key(p,'R',"U'","B'");await p.waitForSelector('.stageWin');assert.match(await p.innerText('#solo'),/Moves 3\s+0:0\d\.\d\d/);assert.doesNotMatch(await p.innerText('#solo'),/best/i);await g.shot('untested');
  await p.click('text=Back to My Scrambles >> visible=true');await g.back();await solveIt(p,'computer');await p.waitForSelector('text=Show me the turns',{timeout:20000});await p.click('text=Back to My Scrambles');await g.back();assert.match(await p.innerText('.cs-shelf main'),/Fewest possible/);assert.equal(await p.textContent('.cs-shelf .hero .seal'),'3');
  await p.click('.cs-shelf [data-action=back]');await add('B','One');await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');await p.waitForTimeout(1100);await key(p,"B'");await p.waitForSelector('.stageWin');assert.doesNotMatch(await p.innerText('#solo'),/\d:\d\d/);await p.click('text=Back to My Scrambles >> visible=true');await g.back();assert.doesNotMatch(await p.innerText('.cs-shelf main'),/Fastest|0:00/);assert.match(await p.innerText('.cs-shelf main'),/Fewest moves\s*1/);await g.done()},
 'setting up a cube doesn’t give its answer away':async()=>{
  const g=await open(),{p}=g,shown=()=>p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent)),made=m=>p.evaluate(m=>CubeSolve.held(CubeLibrary.get('s1').cube,{U:'U',F:'L'})===CubeCheck.replay(CubeCheck.solved,m),m),back=m=>m.map(x=>x.endsWith('2')?x:x.endsWith("'")?x[0]:x+"'").reverse().join(' ');
  await g.shelf();const box=p.locator('.cs-shelf [data-part=scramble] output');await box.waitFor({state:'attached',timeout:20000});const text=(await box.textContent()).split(' ');
  await p.click('.cs-shelf [data-action=setUp]');await p.waitForSelector('.cs-race .moves');const list=await shown();assert.deepEqual(list,text,'the list and the steps agree');
  assert(list.length>=8&&list.length<=25,list.join(' '));assert(await made(list),'every sticker is right');assert(!back(list).includes("R U' B'"),'the three-turn answer isn’t in it');await g.shot('disguised');
  await p.click('text=Back to My Scrambles');await g.back();await p.click('.cs-shelf [data-action=race]');await p.fill('.cs-race input','30');await p.click('.cs-race .go');assert.deepEqual(await shown(),list,'a race uses the same turns');
  // A backup keeps it. A wrong one is dropped, and a new one is worked out.
  const kept=await p.evaluate(()=>CubeLibrary.backup().entries[0].setup);assert(kept);await p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('cubeQuest.scrambles.v1'));d.entries[0].setup='R U';localStorage.setItem('cubeQuest.scrambles.v1',JSON.stringify(d))});assert.equal(await p.evaluate(()=>CubeLibrary.get('s1').setup),undefined);await g.done()},
 'a cube’s set-up never changes':async()=>{
  const five=['F',"U'",'D',"D'","R'"],g=await open({list:[{...saved,best:{entered:five,moves:five,hold:{U:'U',F:'F'}},excluded:-1}]}),{p}=g,setup=()=>p.evaluate(()=>{const e=CubeLibrary.get('s1');return [e.setup,e.scramble]});
  await g.shelf();await p.waitForFunction(()=>CubeLibrary.get('s1').setup,null,{timeout:20000});const first=await setup(),shown=await p.locator('.cs-shelf [data-part=scramble] output').textContent();
  // A shorter answer turns up.
  await p.evaluate(()=>CubeLibrary.add({cube:CubeLibrary.get('s1').cube,best:{entered:['F',"U'","R'"]},excluded:2}));assert.equal(await p.evaluate(()=>CubeLibrary.get('s1').best.entered.length),3);assert.deepEqual(await setup(),first);
  // Something else offers other turns, directly or in a backup.
  assert.equal(await p.evaluate(()=>CubeLibrary.prepared('s1',"R U F' R R'")),null);assert.deepEqual(await setup(),first);
  await p.evaluate(()=>{const d=CubeLibrary.backup();delete d.entries[0].setup;d.entries[0].scramble="R U F'";CubeLibrary.restore(d)});assert.deepEqual(await setup(),first);
  await p.reload();await g.shelf();await p.locator('.cs-shelf [data-part=scramble] output').waitFor({state:'attached'});assert.equal(await p.locator('.cs-shelf [data-part=scramble] output').textContent(),shown);await g.done()},
 'turns that couldn’t be kept are never shown':async()=>{
  const g=await open(),{p}=g,none=async()=>{await p.waitForFunction(()=>made&&!live);assert.equal(await p.locator('.cs-shelf [data-part=scramble] output').count(),0)},setup=()=>p.evaluate(()=>CubeLibrary.get('s1').setup);
  await p.evaluate(()=>{const set=Storage.prototype.setItem;window.full=true;window.made=window.live=0;
   // Counts the helpers at work, so the test waits for them and not for a clock.
   const Real=Worker;window.Worker=class extends Real{constructor(url){super(url);this.helper=String(url).includes('setup.js');if(this.helper){made++;live++}}terminate(){if(this.helper){live--;this.helper=false}super.terminate()}};Storage.prototype.setItem=function(k,v){if(full&&k==='cubeQuest.scrambles.v1')throw new DOMException('full','QuotaExceededError');return set.call(this,k,v)}});
  await g.shelf();await none();for(const k of ['setUp','race']){await p.click(`.cs-shelf [data-action=${k}]`);await p.waitForSelector('text=Couldn’t save the turns');assert.equal(await p.locator('.cs-race').count(),0);await none()}assert.equal(await setup(),undefined);
  // The same if the helper can't even start. Both work again afterwards.
  await p.evaluate(()=>{full=false;window.RealWorker=Worker;window.Worker=class{constructor(){throw new DOMException('no','SecurityError')}}});await p.click('.cs-shelf [data-action=setUp]');await p.waitForSelector('text=Couldn’t work out the turns');assert.equal(await setup(),undefined);
  await p.evaluate(()=>{window.Worker=RealWorker});await p.click('.cs-shelf [data-action=setUp]');await p.waitForSelector('.cs-race .moves');const list=await p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent).join(' '));
  await p.reload();await g.shelf();assert.equal(await p.locator('.cs-shelf [data-part=scramble] output').textContent(),list,'the same after reopening');await g.done()},
 'what’s accepted as a set-up is always there afterwards':async()=>{
  const g=await open(),{p}=g;assert.deepEqual(await p.evaluate(()=>{const id=CubeLibrary.add({cube:CubeCheck.replay(CubeCheck.solved,['R']),best:{entered:["R'"]}}),get=()=>CubeLibrary.get(id).setup;
   return [CubeLibrary.prepared(id,'R'),get()??null,CubeLibrary.prepared(id,'U R'),CubeLibrary.prepared(id,"R  U2 U2"),get(),CubeLibrary.prepared(id,'R L L2 L')]}),[null,null,null,true,'R U2 U2',null]);await g.done()},
 'a damaged route is never shown':async()=>{
  const g=await open({list:[{...saved,best:{...saved.best,entered:['R']}}]}),{p}=g;await g.shelf();
  for(const k of ['race','setUp','play']){await p.click('.cs-shelf [data-action='+k+']');assert.match(await p.innerText('#solveHost'),/Something went wrong with this cube/);assert(await p.isVisible('.cs-shelf [data-action=play]'),'the cube is still there');await p.click('.cs-shelf [data-action=back]');await p.click('.cs-shelf [data-id=s1]')}
  await solveIt(p,'computer');await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.match(await p.innerText('#solveHost'),/3 moves/);await g.done()},
 'an answer held another way round works everywhere':async()=>{
  // The solver often picks a hold with fewer back turns. Here the same three turns are made with orange in front and blue on top.
  const p0=await browser.newPage();for(const f of ['cube-check.js','solver/complete.js','solve.js'])await p0.addScriptTag({content:await readFile(new URL(f,root),'utf8')});
  const best=await p0.evaluate(([cube,turns])=>{const v={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},hold={U:'R',F:'B'},a=v[hold.U],b=v[hold.F],r=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],to=f=>{const x=v[f],d=w=>w[0]*x[0]+w[1]*x[1]+w[2]*x[2];return d(a)?d(a)>0?'U':'D':d(b)?d(b)>0?'F':'B':d(r)>0?'R':'L'};
   const moves=turns.map(m=>to(m[0])+m.slice(1)),end=CubeCheck.replay(CubeSolve.held(cube,hold),moves);if(end!==CubeCheck.solved)throw Error('test route');return {entered:turns,moves,hold}},[cube,turns]);await p0.close();
  const g=await open({list:[{...saved,best}]}),{p}=g;for(const [k,sees] of [['setUp','.cs-race .moves'],['race','.cs-race input'],['play','.solveArena']]){await g.shelf();await p.click('.cs-shelf [data-action='+k+']');await p.waitForSelector(sees);await p.goto(p.url());await p.waitForSelector('.versus')}await g.done()},
 'solving again keeps a proof with the cube':async()=>{
  const g=await open({list:[{...saved,best:{entered:['F',"U'",'D',"D'","R'"],moves:['F',"U'",'D',"D'","R'"],hold:{U:'U',F:'F'}},excluded:-1}]}),{p}=g;await g.shelf();await solveIt(p,'computer');await p.waitForSelector('text=Show me the turns',{timeout:20000});
  const e=await p.evaluate(()=>CubeLibrary.get('s1'));assert.equal(e.best.entered.length,3);assert.equal(e.excluded,2);assert.equal(e.name,saved.name);await p.click('text=Back to My Scrambles');await g.back();assert.match(await p.innerText('.cs-shelf main'),/Fewest possible/);assert.equal(await p.textContent('.cs-shelf .hero .seal'),'3');await g.done()},
 'a list that can’t be read doesn’t stop a backup of everything else':async()=>{
  const g=await open(),{p}=g;const b=await p.evaluate(()=>{localStorage.setItem('cubeQuest.scrambles.v1','{oops');return JSON.parse(JSON.stringify(savedProgress.backup()))});assert.deepEqual(Object.keys(b),['pictures','faceResults']);assert.equal(await p.evaluate(()=>localStorage.getItem('cubeQuest.scrambles.v1')),'{oops','and is left alone');await g.done()},
 'a backup carries them':async()=>{
  const g=await open(),{p}=g;const b=await p.evaluate(()=>JSON.parse(JSON.stringify(savedProgress.backup())));assert.equal(b.scrambles.entries[0].cube,cube);
  assert.equal(await p.evaluate(b=>{localStorage.removeItem('cubeQuest.scrambles.v1');if(!savedProgress.check(b))return 'empty';savedProgress.restore(b);return CubeLibrary.get('s1').cube},b),cube);
  assert.equal(await p.evaluate(()=>{const {scrambles,...old}=savedProgress.backup();savedProgress.check(old);savedProgress.restore(old);return CubeLibrary.get('s1').cube}),cube,'an older backup leaves them alone');await g.done()},
 'it fits small screens in every language':async()=>{
  for(const [lang,size] of [[undefined,[320,568]],['cy',[360,740]],['zh-Hans',[390,844]],['ja',[320,568]],['es',[844,390]]]){
   const g=await open({lang,size}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' play');await g.shot('screen-'+(lang||'en'));
   await key(p,'R',"U'","B'");await p.waitForSelector('.stageWin');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' won');await g.shot('won-'+(lang||'en'));await g.done()}},
};
const list=Object.entries(tests).filter(([n])=>n.includes(process.env.ONLY||'')),n=list.length;let bad=0;
await Promise.all([0,1,2].map(async()=>{while(list.length){const [name,run]=list.shift();try{await run();console.log('ok  ',name)}catch(e){bad++;console.log('FAIL',name,'\n    ',e.message.split('\n').slice(0,9).join('\n     '))}}}));
console.log(bad?bad+' failed':n+' passed');await browser.close();server.close();process.exit(bad?1:0);
