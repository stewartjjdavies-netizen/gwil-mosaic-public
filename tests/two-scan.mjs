// Scanning a 2×2 in the real game, with a drawn camera. The scanner itself is tested by tests/two-scan-shared.mjs.
// Run: node tests/two-scan.mjs [folder for pictures]
import {choose} from './enter-kit.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {replay,solved} from '../two/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],types={html:'text/html',js:'text/javascript',mjs:'text/javascript'};let broken='';
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..')||n===broken)throw 0;let b=await readFile(new URL(n,root));if(n==='quest.js')b=b.toString().replace('function learnGo(','window.peek=code=>eval(code);function learnGo(');s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const names={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},order='LFRBU';
// What the camera sees of the four sides and then the top, which is tipped towards it with the last side underneath, from the way the cube was held to begin with.
const faces=cube=>[...['','y','y y','y y y'].map(h=>[...replay(cube,h).slice(8,12)]),[...replay(cube,"y y y x'").slice(8,12)]];
const open=async(cube,{size=[360,740],camera=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce',deviceScaleFactor:shots?2:1}),p=await context.newPage(),errors=[],asked=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));p.on('request',q=>asked.push(new URL(q.url()).pathname.slice(1)));
 await p.addInitScript(([rows,camera])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');window.opened=0;
  const fill={U:'#f4f4f4',R:'#d81e30',F:'#0ba062',D:'#ffdf24',L:'#ff811c',B:'#1665cc'};
  Object.defineProperty(navigator,'mediaDevices',{value:camera?{getUserMedia:async()=>{opened++;const c=document.createElement('canvas');c.width=c.height=540;const x=c.getContext('2d');
   let on=0,gone=0;const draw=()=>{const v=document.querySelector('.cs-enter')?.firstChild?.shadowRoot.querySelector('.scan')?.firstChild?.shadowRoot;if(!v)return;const now=[...v.querySelectorAll('#steps button')].findIndex(b=>b.ariaCurrent==='true');x.fillStyle='#6b7480';x.fillRect(0,0,540,540);if(now>on&&now<5&&!gone)gone=Date.now();if(gone){if(Date.now()-gone<700)return;on++;gone=0}const k=on;for(let i=0;i<4;i++){const a=80+190*(i%2),d=80+190*(i>>1);x.fillStyle='#0c1118';x.fillRect(a,d,190,190);x.fillStyle=fill[rows[k][i]];x.fillRect(a+8,d+8,174,174)}};
   draw();const s=window.live=c.captureStream(15),t=setInterval(()=>s.active?draw():clearInterval(t),65);return s}}:undefined})},[faces(cube),camera]);
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');await p.waitForSelector('.versus');
 const t={p,asked,cube,shot:n=>shots&&p.screenshot({path:shots+'/scan-'+n+'.png'}),two:async()=>{await p.click('[data-do=realCube]');await choose(p,'2x2')},
  scan:async rows=>{await p.click('.cs-enter [data-action=faces]');await p.click('.cs-enter .scan .go');await p.waitForSelector('.cs-enter .scan h1:text("Check the bottom")',{timeout:45000});
   // Nothing was pressed on the way. Each side it took can be looked at afterwards.
   for(let k=0;k<5;k++){await p.locator('.cs-enter .scan #steps button').nth(k).click();for(let j=0;j<4;j++){const sq=p.locator(`.cs-enter .scan .face[aria-hidden=false] [data-square="${order[k]}${j+1}"]`);assert((await sq.getAttribute('aria-label')).endsWith(names[rows[k][k===4?3-j:j]]),'face '+k+' square '+j)}}
   await p.locator('.cs-enter .scan #steps button').nth(5).click();
   // The bottom was never shown to the camera, and it's right.
   for(const name of ['bottom']){await p.waitForSelector(`.cs-enter .scan h1:text("Check the ${name}")`);await t.shot('check-'+name);await p.click('.cs-enter .scan .go')}},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return t};
const cube=replay(solved,"R U F2 L' D B R2 y x'");
const tests={
 'scanned from My Cube, it’s the same cube, held the same way, with its shortest turns':async()=>{
  const t=await open(cube),{p}=t;await t.two();await t.shot('menu');await t.scan(faces(cube));await p.waitForSelector('text=Show me the turns',{timeout:20000});await t.shot('answer');
  assert.equal(await p.locator('.cs-enter .scan').count(),0);assert.equal(await p.evaluate(()=>live.active),false,'the camera is off');assert.equal(await p.evaluate(()=>opened),1);
  assert.match(await p.innerText('#solveHost'),new RegExp('Find the '+[cube[3],cube[9],cube[4]].map(c=>names[c].toLowerCase()).join(', ').replace(/, (\w+)$/,' and $1')+' corner'));
  await p.click('text=Save this cube');const kept=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('cubeQuest.scrambles.2x2')).map(k=>JSON.parse(localStorage[k]).cube));assert.deepEqual(kept,[cube]);
  assert(!t.asked.some(f=>/^solver\/(table|worker)/.test(f)),'the 3×3’s solver isn’t fetched for it');await t.done()},
 'scanned from Learn, it goes straight to the lesson':async()=>{
  const t=await open(cube),{p}=t;await p.click('[data-do=learn]');await p.click('[data-do=learnTwo]');await p.click('[data-do=learnMineScan]');await p.waitForSelector('.cs-enter main[data-puzzle="2x2"]');await t.scan(faces(cube));await p.waitForSelector('[data-do=learnMineGo]');
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.teach.2x2.v1')).cube),cube);assert.match(await p.innerText('#solo'),/nearest you/);await t.shot('learn');await t.done()},
 'closing the camera part way, no camera at all, and no connection':async()=>{
  let t=await open(cube),{p}=t;await t.two();await p.click('.cs-enter [data-action=faces]');await p.click('.cs-enter .scan .go');await p.waitForSelector('.cs-enter .scan h1:text("Turn the")');await p.click('.cs-enter [data-action=back]');await p.click('#ok');await p.waitForSelector('.cs-enter main[data-puzzle="2x2"] .ways');assert.equal(await p.evaluate(()=>live.active),false);assert.equal(await p.locator('.cs-enter .scan').count(),0);
  // The 3×3 still scans as a 3×3 afterwards.
  await choose(p,'3x3');await p.click('.cs-enter [data-action=faces]');assert.match(await p.innerText('.cs-enter .scan h1'),/Start with green/);await p.click('.cs-enter [data-action=back]');await p.waitForSelector('.cs-enter main[data-puzzle="3x3"] .ways');await t.done();
  t=await open(cube,{camera:false});await t.two();assert.equal(await t.p.locator('.cs-enter [data-action=faces]').count(),0);await t.p.click('.cs-enter [data-action=colours]');await t.done();
  broken='face-scan.js';t=await open(cube);await t.two();await t.p.click('.cs-enter [data-action=faces]');await t.p.waitForSelector('.cs-enter >> text=needs a connection the first time');assert.equal(await t.p.locator('.cs-enter main[data-puzzle="2x2"] .ways').count(),1);broken='';await t.done()}
};
let failed=0;await Promise.all(Object.entries(tests).slice(0,2).map(run));await run(Object.entries(tests)[2]);
async function run([name,go]){try{await go();console.log('ok '+name)}catch(e){failed++;console.log('FAIL '+name+' | '+(e.stack||e))}}
await browser.close();server.close();console.log(failed?failed+' failed':Object.keys(tests).length+' passed');process.exitCode=failed?1:0;
