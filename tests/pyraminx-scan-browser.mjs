// Full-app browser check; only painted synthetic camera frames are used.
// Run node tests/pyraminx-scan-browser.mjs with Playwright and Chromium installed.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {apply,solved} from '../pyraminx/model.mjs';
import {inspect} from '../pyraminx/solver.mjs';
const root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{try{const file=new URL(q.url,'http://local').pathname.slice(1)||'index.html';if(file.includes('..'))throw Error();s.setHeader('Content-Type',types[file.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(file,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const {chromium}=createRequire(import.meta.url)('playwright'),url='http://127.0.0.1:'+server.address().port+'/',key='cubeQuest.game.pyraminx.v1';
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 const context=await browser.newContext({viewport:{width:320,height:720},serviceWorkers:'block',hasTouch:true,reducedMotion:'reduce'}),p=await context.newPage(),errors=[];
 p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 const draft='G'+'?'.repeat(35),cube=apply(solved,['U',"R'",'L','B','u',"r'"]);
 await p.addInitScript(([key,draft])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem(key,JSON.stringify({version:1,draft,at:3,game:null}));window.tracks=[]},[key,draft]);
 await p.goto(url);await p.waitForFunction(()=>!!window.cubeHost);
 await p.evaluate(async()=>{
  const {geometry,size}=await import('./pyraminx/scan.mjs'),canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d'),palette={R:'#da2024',G:'#1fb248',B:'#1e68e1',Y:'#f3d81f'};
  window.cameraFace=(cube,face)=>{
   ctx.fillStyle='#5a5c61';ctx.fillRect(0,0,size,size);
   for(const {id,points} of geometry(face)){
    const c=[0,1].map(i=>points.reduce((n,p)=>n+p[i],0)/3);
    const draw=(vs,colour)=>{ctx.beginPath();vs.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=colour;ctx.fill()};
    draw(points,'#10141a');draw(points.map(p=>c.map((x,i)=>x+(p[i]-x)*.88)),palette[cube[id]]);
   }
  };
  navigator.mediaDevices.getUserMedia=async()=>{if(window.deny)throw new DOMException('Denied','NotAllowedError');const stream=canvas.captureStream(15);tracks.push(...stream.getTracks());return stream};
 });
 await p.evaluate(()=>cubeHost.go('solve',{puzzle:'pyraminx'}));await p.waitForSelector('.pyrArt');
 const live=()=>p.evaluate(()=>tracks.filter(t=>t.readyState==='live').length),stored=()=>p.evaluate(k=>JSON.parse(localStorage[k]),key);
 await p.evaluate(([c,f])=>cameraFace(c,f),[cube,3]);await p.click('[data-act=scan]');
 const faces=[3,1,2,0];
 for(const [i,face] of faces.entries()){
  // The synthetic camera already shows the new face before the previous
  // confirmation starts the stream, so a stale frame cannot be accepted.
  await p.waitForSelector('canvas[data-aligned=true]');
  await p.waitForSelector('[data-pyr-confirm]');assert.equal(await live(),0);
  assert.equal(await p.locator('.pyrScan polygon').count(),9);assert.equal(await p.isDisabled('[data-pyr-confirm]'),false);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'fits 320px');
  if(i+1<faces.length)await p.evaluate(([c,f])=>cameraFace(c,f),[cube,faces[i+1]]);
  await p.click('[data-pyr-confirm]');
 }
 assert.equal(await live(),0);await p.getByRole('button',{name:'Solve it',exact:true}).click();await p.waitForSelector('.pyrSteps');
 assert.equal(await p.getAttribute('.pyrBoard','data-puzzle'),cube);
 assert.equal(apply(cube,await p.locator('.gameTurns li').allInnerTexts()),inspect(cube).goal);
 assert.equal((await stored()).draft,draft,'the existing manual draft survives successful scan');
 // Cancel from within a real game and make sure the camera is not left running.
 await p.click('[data-act=other]');await p.click('[data-act=scan]');await p.waitForFunction(()=>tracks.some(t=>t.readyState==='live'));
 await p.click('#solo [data-do=gameBack]');await p.waitForSelector('.pyrArt');assert.equal(await live(),0);assert.equal((await stored()).draft,draft);
 // Permission denied still leaves the pre-existing manual-entry route usable.
 await p.evaluate(()=>{window.deny=true});await p.click('[data-act=scan]');await p.getByRole('button',{name:'Try camera again'}).waitFor();await p.getByRole('button',{name:'Enter colours by hand'}).click();await p.waitForSelector('.pyrFace');assert.equal(await live(),0);assert.equal((await stored()).draft,draft);
 assert.deepEqual(errors,[]);await context.close();
 console.log('Pyraminx scan integration: real game route, simulated camera, automatic capture, review, exact solve, existing draft, cancellation, denied permission and 320px layout passed.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
