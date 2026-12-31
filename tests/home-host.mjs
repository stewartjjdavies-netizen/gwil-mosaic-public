// What the new Home can ask the game for: which tiles work, opening each one, and a cube passed on to be solved.
// Run: node tests/home-host.mjs. PART=1/2 and PART=2/2 split it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';import {replay,solved} from '../two/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html';
const open=async(hash='')=>{const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage(),errors=[];page.setDefaultTimeout(7000);page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));await page.goto(url+hash);await page.waitForFunction(()=>window.cubeHost);
 return {page,go:(id,rest)=>page.evaluate(([id,rest])=>cubeHost.go(id,rest),[id,rest]),home:async()=>{await page.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close()});for(let k=0;k<6&&!await page.isVisible('.versus');k++)await page.click(await page.locator('.cs-shelf main').count()?'.cs-shelf [data-action=back]':'#dailyLaunch');await page.waitForSelector('.versus')},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const all=['solve','race','learn','rateMe','moveMaster','dailyScramble','dailySolve','parFiveScramble','parFiveSolve','dailyMosaic','mosaics','myScrambles','myArt','myStats','blindSpots','newFaces','chameleon','memoryCube','cubeSlider','oneFace','matchTheCube'];
const works={'3x3':['solve','race','learn','rateMe','moveMaster','parFiveScramble','parFiveSolve','mosaics','myScrambles','myArt','myStats','oneFace'],'2x2':['solve','learn','myScrambles','myArt','myStats'],pyraminx:['myArt','myStats']};
// The same turns made on the same real cube, but named from the solver's hold. On Home yellow is on top and green in front.
const named=(moves,map)=>moves.split(' ').map(m=>map[m[0]]+m.slice(1)),three={U:'D',R:'B',F:'L',D:'U',L:'F',B:'R'},two={U:'D',R:'L',F:'F',D:'U',L:'R',B:'B'};
const tests={
 'it knows every tile, and which of them work':async()=>{const g=await open(),said=await g.page.evaluate(ids=>Object.fromEntries(['3x3','2x2','pyraminx'].map(p=>[p,ids.map(id=>cubeHost.can(id,p))])),all);
  for(const [p,list] of Object.entries(said))assert.deepEqual(all.filter((_,i)=>list[i]===true).sort(),[...works[p]].sort(),p);assert(Object.values(said).flat().every(v=>v===true||v===false));
  assert.deepEqual(await g.page.evaluate(()=>[cubeHost.can('racee','3x3'),cubeHost.can('constructor','3x3'),cubeHost.puzzles()]),[undefined,undefined,['3x3','2x2']]);
  assert.equal(await g.go('chameleon'),false);assert.equal(await g.go('race',{puzzle:'2x2'}),false);assert(await g.page.isVisible('.versus'),'and nothing opens for one that doesn’t');await g.done()},
 'each one that works opens its own page, and Home is always a way back':async()=>{const g=await open(),p=g.page;
  const opens=[['race','3x3','.cs-race >> nth=0'],['learn','3x3','#solo[data-phase=learn]'],['rateMe','3x3','#solo[data-phase=learnRate]'],['parFiveScramble','3x3','#solo[data-phase=daily]'],['parFiveSolve','3x3','#solo[data-phase=solves]'],['mosaics','3x3','#solo[data-phase=mosaics]'],['oneFace','3x3','#solo[data-phase=faces]'],
   ['myScrambles','3x3','.cs-shelf h1:text("My Scrambles")'],['moveMaster','3x3','.cs-shelf h1:text("Move Master")'],['myArt','3x3','#libraryBox[open]'],['myStats','3x3','#scoreHub[open]'],['settings','3x3','#settings[open]'],['solve','3x3','text=Solve my cube'],['learn','2x2','#solo[data-phase=learnMine]'],['myScrambles','2x2','.cs-shelf [data-action=puzzle-2x2][aria-pressed=true]'],['solve','2x2','text=Solve my 2×2'],['myStats','2x2','#scoreHub[open]'],['solve','3x3','text=Solve my cube']];
  for(const [id,puzzle,sign] of opens){assert.equal(await g.go(id,{puzzle}),true,id+' '+puzzle);await p.waitForSelector(sign);await g.home()}await g.done()},
 'a 3×3 left on Home is solved as the same real cube':async()=>{const g=await open(),p=g.page,moves="R U2 F' L D2 B R'";await p.addScriptTag({url:'./cube-check.js'});
  const [cube,want]=await p.evaluate(([a,b])=>[CubeCheck.replay(CubeCheck.solved,a),CubeCheck.replay(CubeCheck.solved,b)],[moves.split(' '),named(moves,three)]);
  assert.equal(await g.go('solve',{puzzle:'3x3',cube}),true);await p.waitForSelector('#solveHost >> text=Show me the turns',{timeout:60000});await p.click('text=Save this cube');await p.waitForSelector('.cs-shelf');
  const kept=await p.evaluate(()=>CubeLibrary.backup().entries);assert.equal(kept.length,1);assert.equal(kept[0].cube,want);assert(await p.evaluate(e=>CubeCheck.solves(e.cube,e.best.entered),kept[0]));await g.done()},
 'a 2×2 left on Home is too':async()=>{const g=await open(),p=g.page,moves="R U2 F' L D2 B R'",cube=replay(solved,moves),want=replay(solved,named(moves,two).join(' '));
  assert.equal(await g.go('solve',{puzzle:'2x2',cube}),true);await p.waitForSelector('#solveHost >> text=Show me the turns');await p.click('text=Save this cube');await p.waitForSelector('.cs-shelf [data-part=fewest]');
  const kept=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('cubeQuest.scrambles.2x2')).map(k=>JSON.parse(localStorage[k])));assert.equal(kept.length,1);assert.equal(kept[0].cube,want);await g.done()},
 'colours that are half typed are never cleared without asking, and an impossible cube is left out':async()=>{const g=await open(),p=g.page;
  for(const [puzzle,cube] of [['3x3','U'.repeat(54)],['3x3','nonsense'],['2x2','URFDLB']]){await g.go('solve',{puzzle,cube});await p.waitForSelector(puzzle==='3x3'?'text=Solve my cube':'text=Solve my 2×2');await g.home()}
  await g.go('solve');await p.click('text=Type in the colours');for(let k=0;k<4;k++)await p.click('.cs-colours button >> nth='+k);const typed=()=>p.evaluate(()=>[...document.querySelectorAll('#solveHost .cs-sq')].map(b=>b.getAttribute('aria-label')).join());const was=await typed();await g.home();
  await g.go('solve');assert.equal(await typed(),was);await g.home();await g.go('myScrambles');await p.waitForSelector('text=Clear this cube?');await p.click('#confirmBox [data-close]');assert.equal(await typed(),was,'still there');
  await g.home();await g.go('myScrambles');await p.click('#ok');await p.waitForSelector('.cs-shelf');await g.done()},
 'its tiles say how far you’ve got, and say nothing when there’s nothing to say':async()=>{const g=await open(),p=g.page,notes=puzzle=>p.evaluate(([ids,puzzle])=>Object.fromEntries(ids.map(i=>[i,cubeHost.note(i,puzzle)]).filter(([,n])=>n)),[all,puzzle]);
  assert.deepEqual(await notes('3x3'),{learn:'Next lesson: Daisy',parFiveScramble:'Today: 0 / 5',parFiveSolve:'Today: 0 / 5'});assert.deepEqual(await notes('2x2'),{});assert.equal(await p.evaluate(()=>cubeHost.note('constructor','3x3')),'');
  await p.evaluate(()=>{const now=new Date(),day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5),one={m:1,h:0};
   localStorage.setItem('studio3.single.v1',JSON.stringify({records:{},drawing:'WWWWWWWWW',solves:{[day]:Array.from({length:5},(_,k)=>({m:k+1,h:0})),[day-1]:[one,null,null,null,null]},learn:{log:{},best:{daisy:{step:5,kept:0,memory:day},cross:{step:2,kept:0}}}}));
   localStorage.setItem('cubeQuest.scrambles.2x2.v1.1-2-3-4',JSON.stringify({version:1,puzzle:'2x2',date:1,name:'Mine',cube:'URFDLB'.split('').map(f=>f.repeat(4)).join('')}))});
  await p.reload();await p.waitForFunction(()=>window.cubeHost);await p.waitForSelector('.versus');const three=await notes('3x3');
  assert.deepEqual(three,{learn:'Carry on: White cross',parFiveScramble:'Today: 0 / 5',parFiveSolve:'✓ 5 / 5',myStats:'🔥 2 days'});assert.deepEqual(await notes('2x2'),{myScrambles:'Saved: 1',myStats:'🔥 2 days'});
  const before=await p.evaluate(()=>JSON.stringify(localStorage));await notes('3x3');await notes('2x2');assert.equal(await p.evaluate(()=>JSON.stringify(localStorage)),before,'asking changes nothing');await g.done()},
 'its addresses aren’t mistaken for a shared picture, and shared pictures still open':async()=>{const g=await open('#/3x3/race'),p=g.page;await p.waitForSelector('.versus');assert.equal(await p.locator('dialog[open]').count(),0);
  await p.evaluate(()=>{location.hash='#/2x2/learn'});await p.waitForTimeout(200);assert.equal(await p.locator('dialog[open]').count(),0);assert.equal(await p.evaluate(()=>location.hash),'#/2x2/learn','and they’re left alone');
  const code=await p.evaluate(()=>encode('RGBYWOGBR'.repeat(9)));await g.done();const s=await open('#'+code);await s.page.waitForSelector('dialog[open]');assert.equal(await s.page.evaluate(()=>location.hash),'');await s.done()}};
let failed=0;const [part,parts]=(process.env.PART||'1/1').split('/').map(Number);
for(const [name,run] of Object.entries(tests).filter(([n],i)=>i%parts===part-1&&(!process.env.ONLY||n.includes(process.env.ONLY))))try{await run();console.log('ok '+name)}catch(e){failed++;console.log('FAILED '+name+'\n'+e.stack.slice(0,900))}
await browser.close();server.close();if(failed)process.exit(1)
