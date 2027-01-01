// Entering your own solution to a saved scramble, as you'd write it down. Run: node tests/my-own-solution.mjs [folder for screenshots]. ONLY=<part of a name>
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {replay,solved} from '../two/model.mjs';import {completed} from '../two/input.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',json:'application/json',woff2:'font/woff2'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),box='.cs-shelf main[data-page=solution] ';
const open=async({lang,width=412,zoom=1}={})=>{
 const context=await browser.newContext({viewport:{width,height:738},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce',deviceScaleFactor:shots?2:1}),p=await context.newPage(),errors=[];p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([lang])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang}))},[lang]);
 await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForSelector('.newHome .ch-door');
 const g={p,tap:a=>p.click('.cs-shelf [data-action='+a+']'),go:async z=>{await p.evaluate(z=>cubeHost.go('myScrambles',{puzzle:z}),z);await p.waitForSelector('.cs-shelf [data-action=enterPuzzle]')},
  // Saved the way they'd do it: typed in, and named.
  save:async(z,moves,name)=>{await g.go(z);await g.tap('enterPuzzle');await p.click('.cs-enter [data-action=moves]');await p.fill('.cs-enter textarea',moves);await p.fill('.cs-enter form input',name);await p.click('.cs-enter form .pill');await p.waitForSelector('.cs-shelf main[data-entry]')},
  mine:async()=>{const d=p.locator('.cs-shelf [data-part=mine]');if(await d.getAttribute('open')===null)await d.locator('summary').click();return d},
  enter:async()=>{await g.mine();await g.tap('enterMine');await p.waitForSelector(box+'textarea')},type:t=>p.fill(box+'textarea',t),says:()=>p.innerText(box+'.line'),able:()=>p.isEnabled(box+'.pill'),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return g};
const undo=s=>s.split(' ').reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'").join(' ');
const tests={
 'whole-cube, wide and middle turns come to the same thing as the turns of the sides':async()=>{const g=await open();await g.go('3x3');
  const bad=await g.p.evaluate(()=>{const read=t=>CubeLibrary.readSolution('3x3',t).turns,same=(a,b)=>CubeCheck.replay(CubeCheck.solved,read(a))===CubeCheck.replay(CubeCheck.solved,read(b)),bad=[];
   for(const [a,b] of [["y R y'",'B'],["x U x'",'F'],["z U z'",'L'],["x' R U' R D2 R' U R D2 R2 x","x' R U' R D2 R' U R D2 R2 x"],['r','L x'],["r'","L' x'"],['l',"R x'"],['u','D y'],['f','B z'],['Rw2 U','r2 U'],["M","R L' x'"],['E',"U D' y'"],['S',"F' B z"],["M2 U M U2 M' U M2","R U' R U R U R U' R' U' R2"],["r U R' U' r' F R F'","L x U R' U' x' L' F R F'"],["(R U R' U')3 // six","R U R' U' // six"]])if(a[0]!=='('&&!same(a,b))bad.push(a);
   // A turn held another way, and turned back, always comes home.
   for(const s of ['x','y','z',"x'","y2",'z2'])for(const m of ['R','u',"f'",'M','E2',"S'",'Bw']){const i=m.includes('2')?m:m.includes("'")?m[0]:m+"'",j=s.includes('2')?s:s.includes("'")?s[0]:s+"'";if(CubeCheck.replay(CubeCheck.solved,read([s,m,i,j].join(' ')))!==CubeCheck.solved)bad.push(s+m)}
   return bad});assert.deepEqual(bad,[]);await g.done()},
 'a 3×3 solved on their own cube':async()=>{const g=await open(),{p}=g,mix="R U2 F' L D B2";await g.save('3x3',mix,'Bus');await g.enter();if(shots)await p.screenshot({path:shots+'/mine-empty.png'});
  assert.equal(await g.able(),false);await g.type('R U X');assert.match(await g.says(),/Check turn 3 · X/);assert.equal(await g.able(),false);await g.type("B2 D'");assert.match(await g.says(),/Not solved yet.* after 2 moves/);assert.equal(await g.able(),false);if(shots)await p.screenshot({path:shots+'/mine-part.png'});
  // Held with yellow on top, as most people would, with a note in it.
  await g.type("x2 // yellow on top\nF2 U’ L’\nB D2 R'");assert.match(await g.says(),/Solved! 6 moves/);if(shots)await p.screenshot({path:shots+'/mine-solved.png'});await p.click(box+'.pill');const d=await g.mine();assert.equal(await d.locator('output').innerText(),undo(mix));assert.match(await d.innerText(),/6 moves/);if(shots)await p.screenshot({path:shots+'/mine-kept.png'});
  // Another takes its place, and only once it's saved.
  await g.enter();assert.match(await p.innerText(box),/take the place.*6 moves/);await g.type(undo(mix)+" R R R R");await g.tap('back');assert.equal(await (await g.mine()).locator('output').innerText(),undo(mix));await g.enter();await g.type(undo(mix)+" U U'");await p.click(box+'.pill');assert.match(await (await g.mine()).innerText(),/8 moves/);
  await p.reload();await g.go('3x3');await p.click('.cs-shelf .card .open');assert.match(await (await g.mine()).innerText(),/8 moves/);await g.done()},
 'a 2×2 and a Pyraminx too':async()=>{for(const [z,mix,sol,n] of [['2x2',"R U' F2 R","y F' L2 U F'",4],['pyraminx',"U L' R b u'","u b' R' L U'",5]]){const g=await open(),{p}=g;await g.save(z,mix,'Mine');await g.enter();await g.type(sol.split(' ').slice(0,2).join(' '));assert.match(await g.says(),/Not solved yet/);await g.type(sol);assert.match(await g.says(),new RegExp('Solved! '+n+' moves'),z);await p.click(box+'.pill');assert.match(await (await g.mine()).innerText(),new RegExp(n+' moves'));assert.equal((await g.p.evaluate(()=>JSON.stringify(savedProgress.backup()))).includes('"mine"'),true);await g.done()}
  assert(completed(replay(replay(solved,"R U' F2 R"),"R' F2 U R'")))},
 'it fits a small phone in every language':async()=>{await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({lang,width:320}),{p}=g;for(const z of ['3x3','2x2','pyraminx']){await p.reload();await p.waitForSelector('.newHome .ch-door');await g.save(z,z==='pyraminx'?"U L'":"R U'",'A');await g.enter();await g.type('U');const wide=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);assert(!wide,lang+z);if(lang)assert.doesNotMatch((await p.innerText(box)).replace(/[A-Za-z]w\b/g,''),/solved|solution|Save|moves/)}await g.done()}))}
};
let failed=0;for(const [name,run] of Object.entries(tests).filter(([n])=>n.includes(process.env.ONLY||'')))try{await run();console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,700))}
await browser.close();server.close();console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
