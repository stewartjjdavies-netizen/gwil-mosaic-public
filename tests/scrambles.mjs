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
 await p.addInitScript(([lang,list])=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(list.length)localStorage.setItem('cubeQuest.scrambles.v1',JSON.stringify({version:1,entries:list}));if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang}))},[lang,list]);

 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');await p.waitForSelector('.versus');
 return {p,shot:n=>shots&&p.screenshot({path:`${shots}/scrambles-${n}.png`}),shelf:async()=>{await p.click('[data-do=realCube]');await p.click('.cs-menu:last-of-type >> text=Open');await p.click('.cs-shelf [data-id=s1]')},
  tries:()=>p.evaluate(()=>CubeLibrary.get('s1').attempts),back:()=>p.waitForSelector('.cs-shelf [data-entry]'),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const key=async(p,...list)=>{for(const m of list)await p.keyboard.press(m.endsWith("'")?'Shift+'+m[0]:m)};
const tests={
 'a cube can be saved from its answer, and opens on the list':async()=>{
  const g=await open({list:[]}),{p}=g;await p.click('[data-do=realCube]');await p.click('text=Type in the colours');
  const names={U:'White',R:'Blue',F:'Red',D:'Yellow',L:'Green',B:'Orange'},at=async()=>p.evaluate(()=>{const b=document.querySelector('.cs-sq.on'),a=b?.getAttribute('aria-label').match(/^(.*), row (\d), column (\d)/);return a&&'URFDLB'.indexOf({Top:'U','Right side':'R',Front:'F',Bottom:'D','Left side':'L',Back:'B'}[a[1]])*9+(a[2]-1)*3+(a[3]-1)});
  for(let k=0;k<50;k++){const i=await at();if(i===null||i===undefined)break;await p.click('.cs-colours button[aria-label='+names[cube[i]]+']')}
  await p.click('text=Yes, it matches');await p.waitForSelector('text=Save this cube',{timeout:20000});await g.shot('answer');await p.click('text=Save this cube');await g.back();
  const e=await p.evaluate(()=>CubeLibrary.get(CubeLibrary.backup().entries[0].id));assert.equal(e.cube,cube);assert.equal(e.best.entered.length,3);assert(e.excluded>=2);assert(await p.evaluate(e=>CubeCheck.solves(CubeSolve.held(e.cube,e.best.hold),e.best.moves),e));await g.done()},
 'solving it again shows the saved answer and comes back to the list':async()=>{
  const g=await open(),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=solve]');await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.match(await p.innerText('#solveHost'),/3 moves[\s\S]*shortest possible[\s\S]*Back to My scrambles/);assert.doesNotMatch(await p.innerText('#solveHost'),/Save this cube|Solve another/);
  await p.click('text=Show me the turns');assert.equal(await p.evaluate(()=>CubeLibrary.get('s1').seen),true);await p.click('#lessonClose');await p.click('text=Back to My scrambles');await g.back();await g.done()},
 'setting it up gives the turns from a solved cube':async()=>{
  const g=await open({calm:false}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=setUp]');await p.waitForSelector('.cs-race .moves');
  assert.deepEqual(await p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent)),['R','U',"F'"]);
  await p.click('.cs-race >> text=›');await p.waitForTimeout(170);await g.shot('setup');await p.click('.cs-race >> text=›');await p.click('.cs-race >> text=›');assert(await p.locator('.cs-race >> text=›').isDisabled());await p.waitForTimeout(500);
  // The last picture is the saved cube.
  assert(await p.evaluate(()=>{const c=document.querySelector('.cs-race').firstChild.shadowRoot.querySelector('canvas'),d=document.createElement('canvas');d.width=d.height=c.width;return c.toDataURL()!==d.toDataURL()}));
  assert.equal(await p.locator('.cs-race >> text=New race').count(),0);await p.click('.cs-race >> text=Done');await g.back();await g.done()},
 'a race on it uses the same cube and keeps the result':async()=>{
  const g=await open(),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=race]');await p.waitForSelector('.cs-race input');await p.fill('.cs-race input','30');await p.click('.cs-race .go');
  assert.deepEqual(await p.evaluate(()=>[...document.querySelector('.cs-race').firstChild.shadowRoot.querySelectorAll('.moves b')].map(b=>b.textContent)),['R','U',"F'"]);
  await p.waitForSelector('.cs-race .go:enabled',{timeout:20000});await p.click('.cs-race .go');await p.waitForSelector('.cs-race .stop:enabled');await p.click('.cs-race .stop');await p.waitForSelector('.cs-race >> text=You won!');
  const [a]=await g.tries();assert.equal(a.kind,'race');assert.equal(a.won,true);assert.equal(a.target,30000);assert(a.ms>=1000&&a.ms<5000);await p.click('text=Back to My scrambles');await g.back();await g.done()},
 'solving on screen counts moves and time, and spots a match':async()=>{
  const g=await open({calm:false}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');assert.match(await p.innerText('#solo'),/Fewest possible: 3[\s\S]*0:00/);
  assert.equal(await p.locator('[data-do=clue]').count(),0);await p.waitForTimeout(1200);assert.equal(await p.innerText('.ownClock'),'0:00','the clock waits for the first turn');
  await key(p,'F');await p.waitForTimeout(1300);assert.equal(await p.innerText('.ownClock'),'0:01');await g.shot('screen');await key(p,"U'");await key(p,"R'");
  await p.waitForSelector('.stageWin');assert.match(await p.innerText('#solo'),/You matched the best!/);assert.equal(await p.innerText('.ownName'),'<b>Tricky</b>');await g.shot('matched');
  const [a]=await g.tries();assert.equal(a.moves,3);assert.equal(a.helped,false);assert(a.ms>=1200&&a.ms<4000);
  assert.equal(await p.evaluate(()=>JSON.stringify([single.backup().solves||{},single.backup().solveHelp||{}])),'[{},{}]','Daily Solve is untouched');
  // Again, the long way, after watching.
  await p.click('[data-do=ownAgain]');await p.click('[data-do=showSolve]');await p.waitForSelector('#cubeLesson[open]');await p.click('#lessonClose');await key(p,'R',"R'",'F',"U'","R'");await p.waitForSelector('.stageWin');
  assert.doesNotMatch(await p.innerText('#solo'),/You matched/);assert.match(await p.innerText('#solo'),/Solution viewed/);assert.equal((await g.tries())[1].helped,true);
  await p.click('.action[data-do=ownBack]');await g.back();
  // Daily Solve still opens as itself afterwards.
  await p.click('#dailyLaunch');await p.click('#solo [data-do=solves]');await p.click('[data-do=cube0]');assert.match(await p.innerText('#solo'),/Solve it in 1/);assert.equal(await p.locator('.ownClock').count(),0);await g.done()},
 'a damaged route is never shown':async()=>{
  const g=await open({list:[{...saved,best:{...saved.best,entered:['R']}}]}),{p}=g;await g.shelf();
  for(const k of ['race','setUp','play']){await p.click('.cs-shelf [data-action='+k+']');assert.match(await p.innerText('#solveHost'),/Something went wrong with this cube/);await p.click('text=Back to My Cube');await p.click('.cs-menu:last-of-type >> text=Open');await p.click('.cs-shelf [data-id=s1]')}
  await p.click('.cs-shelf [data-action=solve]');await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.match(await p.innerText('#solveHost'),/3 moves/);await g.done()},
 'a backup carries them':async()=>{
  const g=await open(),{p}=g;const b=await p.evaluate(()=>JSON.parse(JSON.stringify(savedProgress.backup())));assert.equal(b.scrambles.entries[0].cube,cube);
  assert.equal(await p.evaluate(b=>{localStorage.removeItem('cubeQuest.scrambles.v1');if(!savedProgress.check(b))return 'empty';savedProgress.restore(b);return CubeLibrary.get('s1').cube},b),cube);
  assert.equal(await p.evaluate(()=>{const {scrambles,...old}=savedProgress.backup();savedProgress.check(old);savedProgress.restore(old);return CubeLibrary.get('s1').cube}),cube,'an older backup leaves them alone');await g.done()},
 'it fits small screens in every language':async()=>{
  for(const [lang,size] of [[undefined,[320,568]],['cy',[360,740]],['zh-Hans',[390,844]],['ja',[320,568]],['es',[844,390]]]){
   const g=await open({lang,size}),{p}=g;await g.shelf();await p.click('.cs-shelf [data-action=play]');await p.waitForSelector('.solveArena');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' play');await g.shot('screen-'+(lang||'en'));
   await key(p,...turns);await p.waitForSelector('.stageWin');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' won');await g.shot('won-'+(lang||'en'));await g.done()}},
};
let bad=0,n=0;for(const [name,run] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;n++;try{await run();console.log('ok  ',name)}catch(e){bad++;console.log('FAIL',name,'\n    ',e.message.split('\n').slice(0,9).join('\n     '))}}
console.log(bad?bad+' failed':n+' passed');await browser.close();server.close();process.exit(bad?1:0);
