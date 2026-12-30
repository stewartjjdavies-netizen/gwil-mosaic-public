// Run from the repository root. GAME_ROOT can point at a newer game checkout.
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:390,height:844}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 // Inject observations at the camera boundary only in this test.
 const hook=`
 window.fixture={capture(raw){
   counts.fill(9);stage='live';beginAttempt();tracked=false;aligned=[true,true,true];
   [...raw].forEach((v,i)=>{liveCells[i]={value:v,candidate:v,hits:5,good:5,strength:3,area:.06,support:{[v]:4}}});
   const reading={values:[...raw],uncertain:new Set(),costs:[...raw].map(()=>[0,0,0,0,0,0]),warm:[],glare:[]};
   if(shots.length&&excessColours(reading).length&&!CubeComplete.fits(observed([shots[0],combinedShot(reading)]),'D',256).count)reading.repairSurplus=true;
   showReading(reading)
 },observed,trace:()=>trace,stage:()=>stage};
 `;
 await page.route('**/*',async route=>{
   const file=new URL(route.request().url()).pathname.slice(1)||'index.html';
   if(!/^[a-zA-Z0-9/-]+\.(html|js)$/.test(file))return route.abort();
   const game=['index.html','quest.js','palette.js','learn.js','solve.js'].includes(file);
   try{
     let body=await readFile(resolve(game&&process.env.GAME_ROOT||'.',file),'utf8');
     if(file==='corner.js')body=body.replace('    language();begin();',hook+'    language();begin();');
     return route.fulfill({body,contentType:file.endsWith('.js')?'application/javascript':'text/html'});
   }catch{return route.abort()}
 });
 await page.goto('http://localhost/index.html');
 await page.waitForSelector('.versus',{timeout:7000});
 for(const path of ['cube-check.js','solver/complete.js','tracker.js','corner.js'])await page.addScriptTag({url:'/'+path});
 const log=await page.evaluate(async()=>{
   const assert=(x,s)=>{if(!x)throw Error(s)};
   const host=document.createElement('div');document.body.append(host);
   let cancelled=0,confirmed=[],events=0,api;
   for(const name of ['cube-confirmed','cube-preview','cube-partial'])addEventListener(name,()=>events++);
   const start=(language='en',diagnostics=false)=>{
     api=CubeScan.mount(host,{language,diagnostics,onCancel:()=>cancelled++,onConfirm:s=>confirmed.push(s)});
     const root=host.firstChild.shadowRoot;
     return s=>root.querySelector(s);
   };
   const key='cq.two.last.v1';sessionStorage.setItem(key,'sentinel');
   host.style.marginTop='180px';
   function checkExit(q){
     const button=q('#exit'), r=button.getBoundingClientRect();
     assert(r.top>=0&&r.top<=16&&innerWidth-r.right>=0&&innerWidth-r.right<=16&&r.width>=44&&r.height>=44,'exit misplaced');
     assert(button.getRootNode().elementFromPoint(r.x+20,r.y+20)===button,'exit covered');
   }
   const labels=new Set();
   for(const lang of ['en','cy','zh-Hans','ja','es']){
     const q=start(lang);
     checkExit(q);
     assert(q('main').lang===lang,'wrong locale');
     labels.add(q('#ready-cube strong').textContent);
     assert(!q('#scan-export')&&!q('#log')&&!fixture.trace(),'diagnostics enabled');
     q('#exit').click();api.close();
     assert(!host.childElementCount,'host leak');
   }
   assert(labels.size===5&&cancelled===5,'language or cancellation');
   const tick=()=>new Promise(r=>setTimeout(r,40));
   let grant;const stream=document.createElement('canvas').captureStream(10);
   navigator.mediaDevices.getUserMedia=()=>new Promise(r=>grant=r);
   let q=start();q('#ready-cube').click();api.close();grant(stream);await tick();
   assert(stream.getTracks()[0].readyState==='ended','late camera still active');
   const canvas=document.createElement('canvas');canvas.width=canvas.height=720;
   const feed=canvas.captureStream(24);
   navigator.mediaDevices.getUserMedia=async()=>feed;
   q=start();q('#ready-cube').click();
   for(let k=0;k<30&&fixture.stage()!=='live';k++){canvas.getContext('2d').fillRect(0,0,1,1);await tick()}
   assert(fixture.stage()==='live','camera never opened');
   const old=api;q=start();old.close();
   assert(feed.getTracks()[0].readyState==='ended'&&q('#ready-cube'),'remount leaked camera');
   api.close();
   const views=(a,b)=>{
     // Reproject recorded UFR / UBL captures into ULF / URB. Keep
     // each top reading independent so disagreements survive the turn.
     const top=s=>[2,5,8,1,4,7,0,3,6].map(i=>s[i]).join('');
     [a,b]=[top(a)+b.slice(18)+a.slice(9,18),top(b)+a.slice(18)+b.slice(9,18)];
     q=start();fixture.capture(a);q('#accept-view').click();checkExit(q);fixture.capture(b);
   };
   const choose=(key,name)=>{
     q('[data-square='+key+']').onclick();
     const b=q('.choices [aria-label="'+name+'"]');
     if(b.hidden)q('#more-colours').click();
     b.click();
   };
   views('DFRUUDBBFURDUFFFUBRRBLRBLDL','FBBDUURFDURBDBFUFRRFLLLLFBL');
   assert(q('[data-square=B6][data-ring]'),'missing B6');
   choose('B6','Orange');assert(!q('[data-square=B6][data-ring]'),'same answer ignored');
   q('#undo-view').click();assert(q('[data-square=B6][data-ring]'),'undo lost ring');
   choose('B6','Orange');q('#accept-view').click();
   assert(fixture.observed()[50]==='B','orange lost on accept');
   q('[data-index="28"]').click();q('.choices [aria-label=Green]').click();q('#check-base').click();
   assert(fixture.observed()[50]==='B'&&!q('#confirm-base')&&q('#other-view'),'unchecked repair or lost B6');
   api.close();
   views('DDUUUUFDLURURFBFFBBRRRRFDLU','LDFUUUUDDBBLUBBFFFBBRLLFDLD');
   q('#accept-view').click();
   assert(q('.ask').dataset.index==='28'&&q('#other-base'),'D2 has no escape');
   q('#other-base').click();q('.choices [aria-label=Red]').click();
   assert(q('[data-index="28"]').ariaLabel.includes('Red')&&!q('#confirm-base'),'D2 did not accept red');
   api.close();
   views('UUUUUUUUUFFFFFFFFFRRRRRRRRR','UUUUUUUUUBBBBBBBBBLLLLLLLLL');
   q('#accept-view').click();assert(!confirmed.length&&q('#confirm-base'),'early confirmation');
   q('#confirm-base').click();api.close();
   assert(confirmed.length===1&&confirmed[0]===CubeCheck.solved&&!events&&cancelled===5,'callback leak');
   assert(sessionStorage.getItem(key)==='sentinel','unexpected session log');
   q=start('en',true);assert(q('#scan-export')&&fixture.trace(),'missing trial diagnostics');api.close();
   return [...labels];
 });
 assert.deepEqual(errors,[]);console.log('Mount, lifecycle, B6, repair gate, D2, confirmed-only callback passed',log);
}finally{await browser.close()}
