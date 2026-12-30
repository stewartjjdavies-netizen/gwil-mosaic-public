// Checks the jumbled play board, opening turn, return and finish. Run: node tests/board.mjs
// Needs Playwright with Chromium. Uses simulated touch, not real phones.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',png:'image/png'};
const server=createServer(async(q,s)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1)||'index.html';
 try{
  if(name.includes('..'))throw 0;
  let body=await readFile(new URL(name,root));
  // Let the tests ask for a solution and the starting colours.
  if(name==='quest.js'){
   const a='readyForLanding=true;syncWork();';body=String(body);assert.equal(body.split(a).length,2);
   body=body.replace(a,`
    window.checkReset=(moves,centre)=>{
     const start=recolour(solved,frames[centre]),states=[];
     for(const m of moves)states.push(turn(states.at(-1)||start,m));
     const path=resetRoute(start,states,moves);
     return {path,ok:path.reduce(turn,states.at(-1)||start).join()===start.join()}
    };
    window.testPath=findPath;window.testStarts=startingColours;window.testLeap=celebratePicture;
   `+a)
  }
  s.setHeader('Content-Type',types[name.split('.').pop()]||'text/plain');s.end(body)
 }catch{s.statusCode=404;s.end()}
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
async function open(options={},firstVisit=false){
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,locale:'en-GB',serviceWorkers:'block',...options});
 context.setDefaultTimeout(8000);
 if(!firstVisit)await context.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>{errors.push('system pop-up: '+d.message());d.accept()});
 await page.goto(url);await page.waitForTimeout(300);
 const touch=await context.newCDPSession(page);
 const t={page,errors,close:()=>context.close(),
  choose:(size,name)=>page.evaluate(([size,name])=>{document.querySelector(size).click();loadBoard(design(name),{name})},[size,name]),
  async tap(x,y,roll=3,hold=60){await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+roll,y:y+roll/2}]});await page.waitForTimeout(hold);await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})},
  async cube(k,roll){const n=await page.evaluate(()=>side/3),r=await page.locator('#grid').boundingBox();await t.tap(r.x+r.width*(k%n+.5)/n,r.y+r.height*(Math.floor(k/n)+.5)/n,roll)},
  async key(name){const r=await page.locator('#tileChallenge [data-do='+name+']').first().boundingBox();await t.tap(r.x+r.width/2,r.y+r.height/2)},
  opened:()=>page.waitForFunction(()=>document.querySelector('#tileChallenge').open),closed:()=>page.waitForFunction(()=>!document.querySelector('#tileChallenge').open),
  ready:()=>page.waitForFunction(()=>document.querySelector('#soloTime')?.textContent>'00:00.00'),
  // The cube colour nearest to a point near the middle of the front face.
  front:()=>page.evaluate(()=>{const d=document.querySelector('#tileChallenge .viewport canvas').getContext('2d').getImageData(306,478,1,1).data,far=k=>[1,3,5].reduce((s,i,j)=>s+(parseInt(col[k].slice(i,i+2),16)-d[j])**2,0);return Object.keys(col).sort((a,b)=>far(a)-far(b))[0]}),
  info:k=>page.evaluate(k=>{const face=cubeFace(pixels,k);return {face,start:testStarts()[k],path:testPath(face)}},k),
  row:()=>page.evaluate(()=>JSON.parse(localStorage.getItem('studio3.pictureRuns.v1')||'{}')[pixels]||[]),
  seed:leave=>page.evaluate(leave=>{const key='studio3.pictureRuns.v1',n=side*side/9;localStorage.setItem(key,JSON.stringify({[pixels]:Array.from({length:n},(_,k)=>k===leave?null:{ms:1000,moves:1,help:false})}));dispatchEvent(new StorageEvent('storage',{key}))},leave)};
 return t
}
const plain=s=>s===s[4].repeat(9),tests={
 'repeated Escape keeps the attempt paused and the board usable':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.cube(0);await t.opened();await t.ready();
  await t.key('side2');await t.page.waitForTimeout(250);
  for(const [presses,delay] of [[2,60],[3,900],[6,60]]){
   for(let i=0;i<presses;i++){
    await t.page.keyboard.press('Escape');await t.page.waitForTimeout(delay)
   }
   await t.page.waitForSelector('#tileChallenge[open] [data-do=resume]',{timeout:1500});
   await t.key('resume');await t.ready();
   assert.match(await t.page.innerText('.solveTrack'),/Moves 1/)
  }
  await t.key('picture');await t.key('discardTile');await t.closed();
  assert(!(await t.row())[0]);await t.cube(0);await t.opened();await t.ready();return t},
 'reset returns every sticker to its starting colour and shortens undo':async()=>{
  const t=await open();
  const result=await t.page.evaluate(()=>{
   const examples=[[],['B'],['R','R','R'],['R','L',"R'"],['U','F','L','B','B','B'],['M','E','S','Rw','x','y2',"z'"]];
   let seed=42;
   for(let i=0;i<64;i++){
    const pick=n=>{seed=seed*16807%2147483647;return seed%n};
    examples.push(Array.from({length:pick(45)+1},()=> 'RLUDFBMES'[pick(9)]+['',"'","2"][pick(3)]))
   }
   return examples.map((moves,i)=>{
    const {ok,path}=checkReset(moves,'ROYGBW'[i%6]);return ok&&path.length<=moves.length?path.length:-1
   })
  });
  assert(!result.includes(-1));assert.deepEqual(result.slice(0,5),[0,1,1,1,4]);return t},
 'flat reset animates, accepts a new move immediately and honours reduced motion':async()=>{
  const t=await open(),p=t.page;
  await p.evaluate(()=>localStorage.setItem('cubeQuest.solveView.v1',JSON.stringify({buttons:false,spatial:false})));
  await p.reload();await t.choose('#miniSize','Fox');await t.cube(0);await t.ready();
  await p.keyboard.press('r');await p.keyboard.press('u');await p.keyboard.press('f');
  const reset=()=>p.evaluate(()=>{document.querySelector('#solo [data-do=reset]').click();return !!document.querySelector('.swipeFace .resetReplay')});
  assert(await reset());await p.keyboard.press('u');
  assert.equal(await p.locator('.resetReplay').count(),0);assert.match(await p.innerText('.solveTrack'),/Moves 1/);
  await p.emulateMedia({reducedMotion:'reduce'});assert(!await reset());assert.match(await p.innerText('.solveTrack'),/Moves 0/);
  assert.equal((await t.row()).length,0);return t},
 'a new player completes the parrot and builds Little rocket in seven moves':async()=>{
  const t=await open({reducedMotion:'reduce'},true);
  await t.page.tap('[data-do=mosaics]');await t.page.tap('.gap');
  await t.page.keyboard.press('ArrowLeft');await t.page.keyboard.press('ArrowRight');
  await t.page.click('#solo .go');await t.page.click('[data-do=carryOn]');
  assert(await t.page.evaluate(()=>side===9&&pixels===miniArt['Little rocket']));
  assert.equal((await t.row()).length,0);
  for(let k=0;k<9;k++){
   const {face,start,path}=await t.info(k);assert.notEqual(start,face[4]);
   await t.cube(k);await t.opened();
   if(plain(face))await t.page.waitForFunction(()=>/Matched/.test(document.querySelector('.turnDone')?.textContent));else await t.ready();
   assert.equal(await t.front(),face[4],'cube '+k+' turns to its colour');
   assert.equal(await t.page.locator('.turnKeys').count(),0);
   assert.equal(await t.page.locator('.controlsTip').count(),k===1?1:0);
   // The first patterned cube offers buttons. Dismiss it and solve without the pad.
   if(k===1)await t.page.tap('[data-do=dismissControls]');
   for(const m of path)if(!'xyz'.includes(m[0]))for(let i=m.endsWith('2')?2:1;i;i--){
    await t.page.keyboard.press((m.endsWith("'")?'Shift+':'')+m[0].toLowerCase());
    await t.page.waitForTimeout(200)
   }
   await t.closed();const saved=(await t.row())[k];assert(saved.ms>=0&&saved.moves!==null)
  }
  await t.page.waitForFunction(()=>document.querySelector('#pictureResults').open);assert.equal(await t.page.locator('#pictureJump').count(),0);
  assert.deepEqual((await t.row()).map(r=>r.moves),[0,2,0,0,2,0,1,1,1]);return t},
 'settings tip opens the controls and saves the choice across reloads':async()=>{
  const t=await open({reducedMotion:'reduce'},true),p=t.page;
  await p.tap('[data-do=mosaics]');await p.tap('[data-do=skip]');await p.reload();
  await t.choose('#miniSize','Fox');await t.cube(0);await t.ready();
  assert(await p.isVisible('.touchSolve .viewport canvas'));
  await p.tap('.controlsTip button:first-child');
  assert.equal(await p.getAttribute('#solvePrefs [data-do=touch]','aria-pressed'),'true');
  await p.tap('#solvePrefs [data-do=buttons]');await p.tap('#solvePrefs [data-do=flat]');await p.tap('#solvePrefs .apply');
  await p.waitForSelector('.turnKeys');await p.reload();
  await t.choose('#miniSize','Fox');await t.cube(0);await t.ready();
  assert.equal(await p.locator('.turnKeys button').count(),18);
  assert(await p.isVisible('.swipeFace'));assert.equal(await p.locator('.controlsTip').count(),0);return t},
 'an existing swipe player keeps the flat view without a tip':async()=>{
  const t=await open(),p=t.page;
  await p.evaluate(()=>localStorage.setItem('cubeQuest.solveView.v1',JSON.stringify({buttons:false,spatial:false})));
  await p.reload();await t.choose('#miniSize','Fox');await t.cube(0);await t.ready();
  assert(await p.isVisible('.touchSolve .swipeFace'));assert.equal(await p.locator('.controlsTip,.turnKeys').count(),0);return t},
 'a whole picture opens, turns, solves and returns the same way every time':async()=>{
  const t=await open();await t.choose('#miniSize','Colombia');
  for(let k=0;k<9;k++){
   const {face,start,path}=await t.info(k);assert.notEqual(start,face[4]);
   await t.cube(k);await t.opened();assert.equal(await t.front(),start,'cube '+k+' opens on the tapped colour');
   if(plain(face))await t.page.waitForFunction(()=>/Matched/.test(document.querySelector('.turnDone')?.textContent));else await t.ready();
   assert.equal(await t.front(),face[4],'cube '+k+' turns to its colour');
   for(const m of path)if(!'xyz'.includes(m[0]))for(let i=m.endsWith('2')?2:1;i;i--){await t.key((m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]));await t.page.waitForTimeout(200)}
   await t.closed();const saved=(await t.row())[k];assert(saved.ms>=0&&saved.moves!==null)
  }
  await t.page.waitForFunction(()=>document.querySelector('#pictureResults').open);assert.equal(await t.page.locator('#pictureJump').count(),0);return t},
 'Play sweeps the picture into plain cubes from top right to bottom left':async()=>{
  const t=await open();await t.choose('#miniSize','Little rocket');
  // Cube 4 is already solved, so it must stay as it is.
  await t.page.evaluate(()=>{const key='studio3.pictureRuns.v1';localStorage.setItem(key,JSON.stringify({[pixels]:[null,null,null,null,{ms:900,moves:2,help:false}]}));dispatchEvent(new StorageEvent('storage',{key}))});
  await t.page.waitForTimeout(600);
  const got=await t.page.evaluate(()=>new Promise(done=>{
   const c=document.querySelector('.playBoard'),x=c.getContext('2d'),look=()=>Array.from({length:9},(_,k)=>x.getImageData(k%3*360+40,Math.floor(k/3)*360+180,1,1).data.join());
   const muted=look(),starts=testStarts(),bright=starts.map(k=>[1,3,5].map(i=>parseInt(col[k].slice(i,i+2),16)).join()+',255');
   document.querySelector('#workModes button').click();
   // Note when each cube last settles on its bright colour and last leaves it. Grid lines can cross the point mid-turn.
   const whole=look(),turned=Array(9).fill(0),faded=Array(9).fill(0),t0=performance.now();let last=whole;
   (function f(){const now=look(),t=performance.now()-t0;now.forEach((v,k)=>{if(v===bright[k]&&last[k]!==v)turned[k]=t;if(v!==bright[k]&&last[k]===bright[k])faded[k]=t});last=now;if(t<3400)return requestAnimationFrame(f);done({muted,starts,whole,turned,faded,end:look()})})()
  }));
  assert.deepEqual(got.end,got.muted);assert.equal(got.whole[4],got.muted[4]);
  const cubes=[0,1,2,3,5,6,7,8],at=k=>got.turned[k];
  for(const k of cubes)assert(at(k)>300,'cube '+k+' shows the picture, then its bright colour');
  assert(at(2)<at(1)&&at(1)<at(0)&&at(0)<at(3)&&at(3)<at(6)&&at(2)<at(5)&&at(5)<at(8)&&at(8)<at(7)&&at(7)<at(6),'order '+got.turned.map(Math.round));
  const fades=cubes.map(k=>got.faded[k]);
  assert(Math.min(...fades)>at(6),'no cube fades until the last has turned');assert(Math.max(...fades)-Math.min(...fades)<250,'they fade together '+fades.map(Math.round));return t},
 'a tap during the sweep opens the cube, and choosing a picture sweeps it':async()=>{
  const t=await open();await t.page.evaluate(()=>{document.querySelector('#miniSize').click();next='Fox';start()});
  await t.page.waitForTimeout(500);await t.cube(0);await t.opened();await t.ready();
  await t.key('picture');await t.key('discardTile');await t.closed();await t.page.waitForTimeout(100);
  const same=()=>t.page.evaluate(()=>document.querySelector('.playBoard').toDataURL());const now=await same();await t.page.waitForTimeout(300);assert.equal(await same(),now);return t},
 'the solve screen calls its short help Controls':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.cube(0);await t.opened();await t.ready();
  assert.equal(await t.page.locator('#solo summary').first().innerText(),'Controls');assert.equal(await t.page.locator('#solo summary',{hasText:'How to play'}).count(),0);return t},
 'the opening tap’s late click does not skip the turn or press a button':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.cube(0);await t.opened();
  const seen=await t.page.evaluate(async()=>{document.querySelector('#tileChallenge [data-do=side0]').dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1}));await new Promise(r=>setTimeout(r,60));return [document.querySelector('.solveTrack strong').textContent,document.querySelector('#soloTime').textContent]});
  assert.deepEqual(seen,['Moves 0','00:00.00']);return t},
 'a finger that rolls still counts as a tap':async()=>{const t=await open();await t.choose('#miniSize','Fox');await t.cube(0,9);await t.opened();return t},
 'a turn pressed during the opening counts':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.cube(0);await t.opened();await t.key('side2');await t.page.waitForTimeout(100);
  assert.match(await t.page.innerText('.solveTrack'),/Moves 1/);await t.key('picture');
  await t.page.keyboard.press('Escape');await t.key('resume');await t.ready();
  assert.match(await t.page.innerText('.solveTrack'),/Moves 1/);
  await t.page.keyboard.press('Escape');await t.key('discardTile');await t.closed();assert(!(await t.row())[0]);return t},
 'touching the result keeps it open':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.cube(0);await t.opened();await t.ready();await t.key('physical');await t.page.waitForTimeout(300);
  await t.tap(195,300);await t.page.waitForTimeout(2600);assert(await t.page.evaluate(()=>document.querySelector('#tileChallenge').open));return t},
 'the finish can be skipped, and a retry does not repeat it':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.seed(4);await t.cube(4);await t.page.waitForSelector('#pictureJump');await t.page.waitForTimeout(700);await t.tap(195,300);
  await t.page.waitForFunction(()=>document.querySelector('#pictureResults').open);await t.page.evaluate(()=>document.querySelector('#pictureResults').close());
  await t.cube(0);await t.opened();await t.page.evaluate(()=>document.querySelector('#tileChallenge [data-do=physical]').click());await t.page.waitForTimeout(200);assert.equal(await t.page.locator('#pictureJump').count(),0);return t},
 'clearing the picture in another tab cancels the finish':async()=>{
  const t=await open();await t.choose('#miniSize','Fox');await t.seed(4);
  const other=await t.page.context().newPage();other.on('pageerror',e=>t.errors.push(e.message));other.on('dialog',d=>{t.errors.push('system pop-up: '+d.message());d.accept()});await other.goto(url);
  await other.evaluate(()=>{document.querySelector('#miniSize').click();loadBoard(design('Fox'),{name:'Fox'})});
  // Clear it as the last cube lands, during the hold, and in mid-leap.
  for(const wait of [0,700,1500]){
   await t.page.bringToFront();await t.seed(4);
   await t.page.evaluate(()=>{window.lastFinish=0;new MutationObserver((_,o)=>{if(document.querySelector('#pictureJump')){lastFinish=performance.now();o.disconnect()}}).observe(document.body,{childList:true})});
   await t.cube(4);await t.page.waitForSelector('#pictureJump');await t.page.waitForTimeout(wait);
   assert(await t.page.evaluate(()=>!!document.querySelector('#pictureJump')),'the finish is showing at '+wait);
   await other.evaluate(()=>{const b=document.querySelector('#zoomRun [data-reset]');if(b){b.click();document.querySelector('#ok').click()}else{const key='studio3.pictureRuns.v1',all=JSON.parse(localStorage.getItem(key));delete all[pixels];localStorage.setItem(key,JSON.stringify(all))}});
   await t.page.waitForFunction(()=>!document.querySelector('#pictureJump'),null,{timeout:800});
   await t.page.waitForTimeout(400);
   assert.deepEqual(await t.page.evaluate(()=>[document.querySelectorAll('dialog[open]').length,document.querySelector('.playBoard').hidden]),[0,false]);
   assert.equal((await t.row()).filter(Boolean).length,0);
   // The first tap afterwards opens a cube.
   await t.cube(0);await t.opened();await t.page.evaluate(()=>document.querySelector('#tileChallenge [data-do=picture]').click());await t.key('discardTile');await t.closed()
  }return t},
 'the finish can lift a picture from a dialog, for the introduction':async()=>{
  const t=await open();await t.page.evaluate(()=>{const d=document.createElement('dialog'),box=document.createElement('div');d.id='sample';box.style.cssText='width:240px;height:240px;background:red';d.append(box);document.body.append(d);d.showModal();window.leapt=0;testLeap(()=>{leapt++},{pattern:artFor(18).Fox,from:box})});
  await t.page.waitForTimeout(1000);assert.equal(await t.page.evaluate(()=>document.querySelector('#sample div').style.visibility),'hidden');
  await t.page.waitForFunction(()=>leapt===1&&!document.querySelector('#pictureJump'));assert.equal(await t.page.evaluate(()=>document.querySelector('#sample').open&&document.querySelector('#sample div').style.visibility),'');return t},
 'Paint and a blank board show the real drawing':async()=>{
  const t=await open(),hidden=()=>t.page.evaluate(()=>document.querySelector('.playBoard').hidden);await t.choose('#miniSize','Fox');assert(!await hidden());
  await t.page.evaluate(()=>document.querySelector('#workModes button:nth-child(2)').click());assert(await hidden());
  await t.page.evaluate(()=>document.querySelector('#workModes button').click());assert(!await hidden());await t.choose('#small','Blank');assert(await hidden());return t},
 'reduced motion has no sweep, turn, landing or leap':async()=>{
  const t=await open({reducedMotion:'reduce'});await t.choose('#miniSize','Fox');
  assert(await t.page.evaluate(()=>{const c=document.querySelector('.playBoard'),before=c.toDataURL();document.querySelector('#workModes button').click();return c.toDataURL()===before}));await t.seed(4);await t.cube(4);
  await t.page.waitForFunction(()=>document.querySelector('#pictureResults').open);assert((await t.row())[4]);return t}
};
let failed=0;const list=Object.entries(tests);
await Promise.all([0,1,2].map(async n=>{for(const [i,[name,run]] of list.entries())if(i%3===n){
 let t;try{t=await run();assert.deepEqual(t.errors,[]);console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+'\n     '+e.message.split('\n').slice(0,6).join('\n     '))}
 await t?.close()
}}));
await browser.close();server.close();console.log(failed?failed+' failed':list.length+' passed');process.exitCode=failed?1:0;
