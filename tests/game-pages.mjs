// The first page of every game on a small phone, in every language: nothing runs off the side, and each row's name stays on one line.
// Run: node tests/game-pages.mjs. It covers whichever games are there.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/',faults=[];let pages=0;
await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{
 const c=await browser.newContext({viewport:{width:320,height:640},serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>faults.push((lang||'en')+' '+e.message));
 await p.addInitScript(L=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(L)localStorage.setItem('studio2.settings',JSON.stringify(L==='cy'?{cy:true}:{lang:L}))},lang);await p.goto(url);await p.waitForSelector('.newHome .ch-door');
 for(const id of ['plotTwist','solveACube','chameleon','cubeSlider','memoryCube','blindSpots','unfolded']){
  if(!await p.evaluate(id=>cubeHost.go(id,{puzzle:'3x3'}),id))continue;await p.waitForSelector('.gamePage');await p.evaluate(()=>document.fonts.ready.then(()=>0));
  const r=await p.evaluate(()=>{const lines=e=>{const r=document.createRange();r.selectNodeContents(e.firstChild);return new Set([...r.getClientRects()].map(q=>Math.round(q.top))).size};
   return {wide:document.documentElement.scrollWidth>innerWidth,over:[...document.querySelectorAll('.gamePage *')].filter(e=>e.offsetParent&&e.getBoundingClientRect().right>innerWidth+1).slice(0,2).map(e=>e.innerText.slice(0,40)),split:[...document.querySelectorAll('.gameRow>b')].filter(e=>lines(e)>1).map(e=>e.innerText)}});
  pages++;if(r.wide||r.over.length||r.split.length)faults.push((lang||'en')+' '+id+' '+JSON.stringify(r));await p.click('[data-do=gameBack]');await p.waitForSelector('.newHome .ch-door')
 }await c.close()}));
await browser.close();server.close();assert(pages>=10,'found '+pages);assert.deepEqual(faults,[]);console.log('ok '+pages+' first pages fit');
