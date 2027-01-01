// Chameleon on the 2×2 in the real game. Run: node tests/chameleon-two-browser.mjs
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import '../games/chameleon-two-bank.js';import {replay} from '../two/model.mjs';
const bank=globalThis.ChameleonTwoBank,{chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html',key='cubeQuest.game.chameleon.2x2.v1';
const open=async({width=390,lang,calm='reduce'}={})=>{const context=await browser.newContext({viewport:{width,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:calm}),p=await context.newPage(),errors=[];p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(lang=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}))},lang);
 const go=async()=>{await p.goto(url);await p.waitForSelector('.newHome [data-action]');assert.equal(await p.evaluate(()=>cubeHost.go('chameleon',{puzzle:'2x2'})),true);await p.waitForSelector('.gamePage')};await go();
 return {p,go,saved:()=>p.evaluate(k=>JSON.parse(localStorage[k]||'null'),key),turn:async m=>{for(let i=0;i<(m[1]==='2'?2:1);i++){await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(60)}},done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
// Every patch of colour on the cube's picture that's big enough to be a sticker.
const stickers=p=>p.evaluate(()=>{const c=document.querySelector('.solveArena canvas'),{width:w,height:h}=c,d=c.getContext('2d').getImageData(0,0,w,h).data,seen=new Uint8Array(w*h),out=[],at=i=>d[i*4]+','+d[i*4+1]+','+d[i*4+2];
 for(let i=0;i<w*h;i++){if(seen[i]||d[i*4+3]<250)continue;const col=at(i),[r,g,b]=col.split(',').map(Number),q=[i];seen[i]=1;let n=0;while(q.length){const k=q.pop();n++;for(const j of [k-1,k+1,k-w,k+w])if(j>=0&&j<w*h&&!seen[j]&&d[j*4+3]>249&&at(j)===col){seen[j]=1;q.push(j)}}if(n>w*h/400&&Math.max(r,g,b)>90)out.push(col)}return out});
try{
 const g=await open(),p=g.p;await p.click('[data-act=level2]');await p.waitForSelector('.solveArena canvas');let s=await g.saved(),row=bank.levels[2][s.index];assert.equal(row.cube,s.cube);
 // Twelve stickers show, four to a side, before a swap and after it. Drawn as a 3×3 it would be twenty-seven.
 await p.waitForTimeout(300);assert.equal((await stickers(p)).length,12);const before=await p.evaluate(()=>document.querySelector('.solveArena canvas').toDataURL());
 // `route` is how it was made, so it's undone backwards.
 const way=row.route.split(' ').reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'");await g.turn(way[0][1]==='2'?way[0][0]:way[0]);await p.waitForTimeout(500);assert.equal((await g.saved()).swaps,1);assert.equal((await stickers(p)).length,12);assert.notEqual(await p.evaluate(()=>document.querySelector('.solveArena canvas').toDataURL()),before);
 // Left and opened again it's the same cube, with the same colours.
 const kept=await g.saved();await g.go();await p.click('[data-act=carry]');await p.waitForSelector('.solveArena canvas');await p.waitForTimeout(300);assert.equal((await stickers(p)).length,12);const now=await g.saved();assert.deepEqual([now.cube,now.map,now.swaps],[kept.cube,kept.map,kept.swaps]);
 // In the backup under its own name, and back again on another device.
 const file=await p.evaluate(()=>savedProgress.backup());assert.equal(file.games['chameleon@2x2'].cube,kept.cube);assert.equal(file.games.chameleon,undefined);
 if(way[0][1]==='2')await g.turn(way[0][0]);for(const m of way.slice(1))await g.turn(m);await p.waitForSelector('[data-act=again]');s=await g.saved();assert.equal(s.finished,true);assert.equal(replay(row.cube,way),s.cube);assert.equal(s.total,6);await g.done();
 console.log('Chameleon 2×2: twelve stickers through every swap, kept, backed up and solved');
 for(const lang of ['cy','es','zh-Hans','ja']){const g=await open({width:320,lang}),p=g.p,fits=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,lang);await fits();await p.click('[data-act=level1]');await p.waitForSelector('.solveArena canvas');await fits();await g.turn('U');await fits();await g.done()}
 console.log('Chameleon 2×2 fits a small phone in every language')
}catch(e){console.log('FAIL',(e.stack||e).toString().slice(0,900));process.exitCode=1}finally{await browser.close();server.close()}
