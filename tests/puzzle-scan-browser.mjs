// Isolated browser acceptance for the new embedded PuzzleScan contract.
// The host is deliberately 148px tall, like the page with title/puzzle pills.
// Only synthetic camera frames; no photos, permission prompts or real device.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url),types={js:'text/javascript',mjs:'text/javascript',html:'text/html'};
const html='<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font:16px system-ui}header{height:148px;display:grid;place-content:center}#box{margin:0 10px}</style><header>3×3 &nbsp; 2×2 &nbsp; Pyraminx</header><div id="box"></div><script src="cube-check.js"></script><script src="solver/complete.js"></script><script src="face-scan.js"></script>';
const server=createServer(async(q,s)=>{try{const file=new URL(q.url,'http://local').pathname.slice(1);if(file.includes('..'))throw Error();s.setHeader('Content-Type',types[file.split('.').pop()]||'text/html');s.end(file?await readFile(new URL(file,root)):html)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const {chromium}=createRequire(import.meta.url)('playwright');let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 for(const [width,height] of [[320,568],[412,738]]){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:'+server.address().port);
  await p.evaluate(async()=>{
   const {geometry,size}=await import('./pyraminx/scan.mjs'),{solved}=await import('./pyraminx/model.mjs'),{finish}=await import('./two/pocket.mjs');
   window.out=[];window.manual=0;window.tracks=[];window.handle=null;
   const canvas=document.createElement('canvas');canvas.width=canvas.height=size;const ctx=canvas.getContext('2d');
   const palette={U:'#eaeceb',F:'#da2024',L:'#1fb248',D:'#f3d81f',B:'#f47b17',R:'#1e68e1',G:'#1fb248',Y:'#f3d81f'};
   window.blank=()=>{ctx.fillStyle='#5a5c61';ctx.fillRect(0,0,size,size)};
   window.square=(n,c)=>{blank();const r=n===2?64:44,step=2*r;
    ctx.fillStyle='#10141a';ctx.fillRect(size/2-n*r,size/2-n*r,n*step,n*step);
    ctx.fillStyle=palette[c];for(let i=0;i<n;i++)for(let j=0;j<n;j++)ctx.fillRect(size/2-n*r+i*step+3,size/2-n*r+j*step+3,step-6,step-6)
   };
   window.triangle=f=>{blank();const pyra={R:'#da2024',G:'#1fb248',B:'#1e68e1',Y:'#f3d81f'};for(const {id,points} of geometry(f)){
    const c=[0,1].map(i=>points.reduce((n,p)=>n+p[i],0)/3);
    const draw=(vs,colour)=>{ctx.beginPath();vs.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=colour;ctx.fill()};
    draw(points,'#10141a');draw(points.map(p=>c.map((x,i)=>x+(p[i]-x)*.88)),pyra[solved[id]])
   }};
   blank();
   // A real camera emits continuously, even if the puzzle is held still.
   // Refresh a single background pixel so captureStream emits fresh frames.
   let heartbeat=0;setInterval(()=>{ctx.fillStyle=heartbeat++%2?'#5a5c61':'#5b5c61';ctx.fillRect(0,0,1,1)},60);
   navigator.mediaDevices.getUserMedia=async()=>{const stream=canvas.captureStream(15);tracks.push(...stream.getTracks());return stream};
   window.openScan=puzzle=>{handle?.close();handle=PuzzleScan.mount(document.getElementById('box'),{puzzle,complete:finish,onConfirm:v=>out.push(v),onManual:()=>manual++})};
  });
  const sceneClear=async()=>{const scene=p.locator('#box #scene');if(!await scene.isVisible())return;
   const box=await scene.boundingBox();const pictures=scene.locator('svg:visible');
   for(let i=0;i<await pictures.count();i++){const r=await pictures.nth(i).boundingBox();assert(r&&box);assert(r.y>=box.y-1&&r.y+r.height<=box.y+box.height+1,'picture must fit scene');
    for(const id of ['hint','choices','actions']){const target=p.locator('#box #'+id);if(!await target.isVisible())continue;const t=await target.boundingBox();if(!t||!t.height)continue;const overlap=r.x<t.x+t.width&&r.x+r.width>t.x&&r.y<t.y+t.height&&r.y+r.height>t.y;assert(!overlap,'picture overlaps '+id+' at '+width+'x'+height)}
   }
   const hint=await p.locator('#box #hint').boundingBox();if(hint)assert(box.y+box.height<=hint.y+1,'scene must precede instructions')
  };
  const start=puzzle=>p.evaluate(p=>{blank();openScan(p)},puzzle),live=()=>p.evaluate(()=>tracks.filter(t=>t.readyState==='live').length);
  const title=()=>p.locator('#box h1'),act=l=>p.locator('#box #actions').getByRole('button',{name:l,exact:true});
  const within=async()=>{const x=await p.locator('#box #camera').boundingBox(),y=await p.locator('#box #hint').boundingBox();assert(x&&y&&x.y+x.height<=height&&y.y+y.height<=height,'camera and guidance visible at '+width+'x'+height);assert.equal(await p.locator('#box #actions button:visible').count(),0);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))};
  for(const puzzle of ['3x3','2x2','pyraminx']){
   await start(puzzle);await act('Start camera').waitFor();await sceneClear();assert.equal(await p.evaluate(()=>handle.started),false);
   assert.equal(await p.locator('#box header:visible').count(),0);
   await act('Start camera').click();await p.waitForFunction(()=>tracks.some(t=>t.readyState==='live'));
   await within();
   // Switching from a live, untouched camera should cancel it immediately;
   // no old confirmation or permission response can reach the new mount.
   await p.evaluate(()=>{handle.close();handle.close()});assert.equal(await live(),0);assert.equal(await p.locator('#box > *').count(),0);assert.equal(await p.evaluate(()=>out.length),0);
  }
  await start('pyraminx');await p.evaluate(()=>triangle(3));await act('Start camera').click();
  const fs=[3,1,2];for(const [i,f] of fs.entries()){
   await p.waitForFunction(i=>document.querySelector('#box').firstChild.shadowRoot.querySelectorAll('#steps button')[i+1]?.getAttribute('aria-current')==='true',i,{timeout:10000});
   await sceneClear();assert.equal(await p.locator('#box #actions button:visible').count(),0);assert.equal(await p.evaluate(()=>handle.started),true);
   if(i+1<fs.length){assert.equal(await live(),1);await p.evaluate(()=>blank());await p.waitForTimeout(600);await p.evaluate(f=>triangle(f),fs[i+1])}
  }
  const confirm=p.locator('#box [data-pyr-confirm]');await confirm.waitFor();assert.equal(await confirm.textContent(),'Confirm');await sceneClear();await confirm.click();assert.equal(await p.evaluate(()=>out[0]),'YYYYYYYYYBBBBBBBBBRRRRRRRRRGGGGGGGGG');
  assert.equal(await live(),0);assert.deepEqual(errors,[]);await p.close();
 }
 console.log('Shared embedded scanner: camera/guidance fit on both target phones; all three launcher/cancel paths and exact automatic Pyraminx scan passed.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
