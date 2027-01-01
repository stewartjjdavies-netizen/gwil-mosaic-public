// The one page for putting a puzzle in, in the real game. Run: node tests/enter.mjs. ONLY=<part of a name>
import {choose,enterColours,enterMoves,ink,labels,pressIn,sideOrder,typeSides} from './enter-kit.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {replay,solved} from '../two/model.mjs';import {apply,solved as pyra} from '../pyraminx/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',json:'application/json',woff2:'font/woff2'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),all=['3x3','2x2','pyraminx'];
const open=async({lang,width=412,height=738}={})=>{
 const context=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),p=await context.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([lang])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang}))},[lang]);
 await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForSelector('.newHome .ch-door');
 return {p,from:async z=>{await p.evaluate(z=>cubeHost.go('solve',{puzzle:z}),z);await p.waitForSelector('.cs-enter main[data-page=ways]')},save:async z=>{await p.evaluate(z=>cubeHost.go('myScrambles',{puzzle:z}),z);await p.click('.cs-shelf [data-action=enterPuzzle]');await p.waitForSelector('.cs-enter main[data-page=ways]')},
  text:()=>p.innerText('.cs-enter main'),on:()=>p.getAttribute('.cs-enter main','data-puzzle'),home:async()=>{for(let k=0;k<6&&!await p.isVisible('.newHome .ch-door');k++)await p.locator('.cs-enter [data-action=back],.cs-shelf [data-action=back]').first().click();await p.waitForSelector('.newHome .ch-door')},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const mixes={'3x3':"R U2 F' L D B2",'2x2':"R U' F2 R",pyraminx:"U L' R b u'"};
const cubeOf=(p,z)=>z==='2x2'?replay(solved,mixes[z]):z==='pyraminx'?apply(pyra,mixes[z].split(' ')):p.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m.split(' ')),mixes[z]);
const tests={
 'it opens on the puzzle they’re on, and the one chosen here is the one Home shows':async()=>{const g=await open(),{p}=g;
  for(const z of all){await g.from(z);assert.equal(await g.on(),z);assert.deepEqual(await p.locator('.cs-enter .picks button').allInnerTexts(),['3×3','2×2','Pyraminx']);assert.doesNotMatch(await g.text(),/Race|My Scrambles/);await g.home();assert.equal(await p.getAttribute('.newHome [data-puzzle="'+z+'"]','aria-pressed'),String(z==='3x3'),'only looking changes nothing')}
  await g.from('3x3');await choose(p,'pyraminx');await g.home();assert.equal(await p.getAttribute('.newHome [data-puzzle=pyraminx]','aria-pressed'),'true');await g.done()},
 'every puzzle is saved by its moves and by its colours, and lands on its own page':async()=>{await Promise.all(all.map(async z=>{const g=await open(),{p}=g;await g.save(z);await enterMoves(p,z,mixes[z],'Typed '+z);await p.waitForSelector('.cs-shelf main[data-entry]');assert.match(await p.innerText('.cs-shelf main'),new RegExp('Typed '+z));
  const cube=await cubeOf(p,z);await g.home();
  // The same one by its colours is the one they already have.
  await g.save(z);await enterColours(p,z,cube);await p.waitForSelector('.cs-enter main[data-page=name]');assert.match(await g.text(),new RegExp('Typed '+z));await p.click('.cs-enter form .pill');await p.waitForSelector('.cs-shelf main[data-entry]');assert.match(await p.innerText('.cs-shelf main'),new RegExp('Typed '+z));await g.home();
  await g.from(z);await enterColours(p,z,cube);await p.waitForSelector(z==='pyraminx'?'.pyrSteps':'#solveHost >> text=Show me the turns',{timeout:60000});await g.done()}))},
 'what’s half typed is there again after looking at another puzzle, colours and moves':async()=>{const g=await open(),{p}=g;await g.from('3x3');await pressIn(p,'colours');const seen={};
  for(const z of all){await choose(p,z);const cube=await cubeOf(p,z);await typeSides(p,cube,0,3);seen[z]=await labels(p)}
  for(const z of all){await choose(p,z);assert.equal(await labels(p),seen[z],z)}
  await pressIn(p,'back');await pressIn(p,'moves');for(const z of all){await choose(p,z);await p.fill('.cs-enter textarea',mixes[z])}for(const z of all){await choose(p,z);assert.equal(await p.inputValue('.cs-enter textarea'),mixes[z],z)}
  await pressIn(p,'back');await pressIn(p,'colours');assert.equal(await labels(p),seen.pyraminx);await g.done()},
 'moves that can’t be are pointed out, and a solved one isn’t saved':async()=>{const g=await open(),{p}=g;await g.save('2x2');await pressIn(p,'moves');
  for(const z of all){await choose(p,z);await p.fill('.cs-enter textarea','U X');assert.match(await g.text(),/2 · X/,z);assert(!await p.isEnabled('.cs-enter form .pill'));await p.fill('.cs-enter textarea',"U U'");assert(!await p.isEnabled('.cs-enter form .pill'),z);await p.fill('.cs-enter textarea',mixes[z]);assert(await p.isEnabled('.cs-enter form .pill'))}await g.done()},
 'colours that can’t be real are explained, and a wrong one can be put right':async()=>{const g=await open(),{p}=g;await g.from('2x2');for(const z of ['2x2','pyraminx']){await choose(p,z);if(await p.locator('.cs-enter main[data-page=ways]').count())await pressIn(p,'colours');const cube=await cubeOf(p,z),order=sideOrder(cube.length),at=order.at(-1),wrong=(z==='2x2'?'URFDLB':'GRBY').split('').find(c=>c!==cube[at]);
   await typeSides(p,cube,0,-1);await ink(p,wrong);if(z==='pyraminx')await pressIn(p,'check');await p.waitForSelector('.cs-enter [role=alert]');await p.click('.cs-enter .cs-steps button:last-child');await p.click('.cs-enter .cs-sq[data-at="'+at+'"]');await ink(p,cube[at]);if(await p.locator('.cs-enter [data-action=check]').count())await pressIn(p,'check');await p.waitForSelector('.cs-enter [data-action=yes]')}await g.done()},
 'every page fits a small phone in every language':async()=>{await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({lang,width:320,height:568}),{p}=g,fits=async w=>{const bad=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth&&'page',...[...document.querySelector('.cs-enter').firstChild.shadowRoot.querySelectorAll('button,p,h1,b,small')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent)].filter(Boolean));assert.deepEqual(bad,[],lang+' '+w);if(lang)assert.doesNotMatch(await g.text(),/Type|colour|Save|puzzle|facing/,lang+' '+w)};
   await g.save('3x3');for(const z of all){await choose(p,z);await fits(z);await pressIn(p,'moves');await fits(z+' moves');await pressIn(p,'back');await pressIn(p,'colours');await fits(z+' colours');await pressIn(p,'back')}await g.done()}))}
};
let failed=0;for(const [name,run] of Object.entries(tests).filter(([n])=>n.includes(process.env.ONLY||'')))try{await run();console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,700))}
await browser.close();server.close();console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
