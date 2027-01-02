// Draw's Play button waits for two colours, by day and at night. White counts as one.
// Run: node tests/draw-play.mjs [folder for pictures]
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',json:'application/json',woff2:'font/woff2'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
for(const night of [false,true]){
 const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(30000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(night=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings',JSON.stringify({night}))},night);
 const open=async()=>{await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('draw',{puzzle:'3x3'}));await p.waitForSelector('button:has-text("Play"):visible')};await open();
 const play=p.locator('button:visible').filter({hasText:/^(▶\s*)?Play$/}),paint=p.locator('button:visible').filter({hasText:/Paint$/}),is=async(on,what)=>{await p.waitForTimeout(80);assert.equal(await play.isEnabled(),on,(night?'night ':'day ')+what)},painting=()=>p.evaluate(()=>inkEnabled);
 const box=await p.evaluate(()=>{const r=[...document.querySelectorAll('canvas')].find(c=>c.checkVisibility()&&c.getBoundingClientRect().width>200).getBoundingClientRect();return [r.left,r.top,r.width,r.height]}),tap=(x,y)=>p.mouse.click(box[0]+box[2]*x,box[1]+box[3]*y);
 await is(false,'blank');if(shots)await p.screenshot({path:shots+'/draw-play-'+(night?'night':'day')+'.png'});await play.evaluate(e=>e.click());assert.equal(await painting(),true,'a grey Play does nothing');
 await tap(.2,.2);await is(true,'one sticker on white');await play.click();assert.equal(await painting(),false);await paint.click();assert.equal(await painting(),true);
 await p.click('#undo');await is(false,'undone');await p.click('#redo');await is(true,'put back');
 // It's the same after coming back to a drawing that was left.
 await p.waitForTimeout(600);await open();await paint.click().catch(()=>{});await is(true,'come back to');
 assert.deepEqual(errors,[]);await c.close();console.log('ok   '+(night?'night':'day'))
}
await browser.close();server.close();
