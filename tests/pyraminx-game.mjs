// The Pyraminx inside the game: from Home, entering one, the answer, solving one on the screen, and what's kept.
// Run: node tests/pyraminx-game.mjs. ONLY=<part of a name> runs some of it, and PART=1/3 a third.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {solved,apply,turn,inverse,stickers} from '../pyraminx/model.mjs';import {inspect} from '../pyraminx/solver.mjs';import {camera,projectedStickers} from '../pyraminx/board.mjs';import '../games/pyraminx.js';
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2'},root=new URL('../',import.meta.url),key='cubeQuest.game.pyraminx.v1',home='csp.home.v1.pyraminx';let server,browser,url;
const start=async()=>{const {chromium}=createRequire(import.meta.url)('playwright');server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));browser=await chromium.launch();url='http://127.0.0.1:'+server.address().port+'/'};
const open=async({seed={},width=390,lang}={})=>{
 const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce',hasTouch:true}),p=await context.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([seed,lang])=>{if(sessionStorage.seeded)return;sessionStorage.seeded=1;localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}));for(const k in seed)localStorage.setItem(k,typeof seed[k]==='string'?seed[k]:JSON.stringify(seed[k]))},[seed,lang]);
 const go=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');assert.equal(await p.evaluate(()=>cubeHost.go('pyraminx')),false);assert.equal(await p.evaluate(()=>cubeHost.go('solve',{puzzle:'pyraminx'})),true);await p.waitForSelector('.pyrArt')};
 return {p,go,errors,tap:a=>p.click('[data-act="'+a+'"]'),saved:()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),position:()=>p.getAttribute('.pyrBoard','data-puzzle'),
  enter:async cube=>{for(const [n,f] of [3,1,2,0].entries()){for(let i=f*9;i<f*9+9;i++){await p.click('[data-act=ink'+cube[i]+']');await p.click('[data-s="'+i+'"]')}if(n<3)await p.click('[data-act=next]')}},close:async()=>{assert.deepEqual(errors,[]);await context.close()}}
};
const boardView=PyraminxView;
const mixed=apply(solved,["U","R'","L","B","u","r'"]);
const tests={
 'every word is there in five languages':()=>{for(const [k,v] of Object.entries(PyraminxWords)){const a=v.split('|');assert.equal(a.length,5,k);assert(a.every(x=>x.trim()),k);const marks=s=>(s.match(/\{\d\}/g)||[]).sort().join();for(const x of a)assert.equal(marks(x),marks(a[0]),k)}},
 'Home has it third, and Solve opens it':async()=>{
  const o=await open(),{p}=o;await p.goto(url);await p.waitForSelector('.newHome .ch-door');assert.deepEqual(await p.evaluate(()=>[cubeHost.puzzles(),cubeHost.can('solve','pyraminx'),cubeHost.can('race','pyraminx'),cubeHost.can('learn','pyraminx')]),[['3x3','2x2','pyraminx'],true,true,true]);
  await p.click('.newHome [data-puzzle=pyraminx]');await p.click('.newHome [data-door=solve] .ch-doorhead');await p.click('.ch-solve');await p.waitForSelector('.pyrArt');await p.click('#solo [data-do=gameBack]');await p.waitForSelector('.newHome .ch-door');await o.close()
 },
 'one turned on Home goes straight to its answer':async()=>{
  const o=await open(),{p}=o;await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(cube=>cubeHost.go('solve',{puzzle:'pyraminx',cube}),mixed);await p.waitForSelector('.pyrSteps');assert.equal(await o.position(),mixed);await o.close()
 },
 'copying one in, side by side, gives an answer that solves it':async()=>{
  const o=await open(),{p}=o;await o.go();await o.tap('enter');assert(await p.isDisabled('[data-act=next]'));await o.enter(mixed);await o.tap('next');await p.waitForSelector('.pyrSteps');
  const moves=await p.locator('.gameTurns li').allInnerTexts();assert.equal(apply(mixed,moves),solved);assert.equal(moves.length,6);assert.equal(await p.innerText('.gameNumbers b'),'6');
  for(let i=0;i<moves.length;i++){assert.match(await p.innerText('.pyrSay'),/^Turn (the|just the) (top|left|right|back) (layer|point) (anti)?clockwise/);await o.tap('step');assert.equal(await o.position(),apply(mixed,moves.slice(0,i+1)))}
  assert.match(await p.innerText('.pyrSay'),/Solved!/);assert(await p.isDisabled('[data-act=step]'));await o.tap('prev');assert.equal(await o.position(),apply(mixed,moves.slice(0,-1)));assert.equal((await o.saved()).draft,'?'.repeat(36));await o.close()
 },
 'another maker’s colours work too':async()=>{
  // The same puzzle with two sides' colours swapped round.
  const swap=[...mixed].map(c=>({R:'B',B:'R'})[c]||c).join('');assert(inspect(swap).ok);const o=await open({seed:{[key]:{version:1,draft:swap,at:3,game:null}}});await o.go();await o.tap('enter');await o.tap('next');await o.p.waitForSelector('.pyrSteps');
  const end=apply(swap,await o.p.locator('.gameTurns li').allInnerTexts());for(let f=0;f<4;f++)assert.equal(new Set(end.slice(f*9,f*9+9)).size,1);await o.close()
 },
 'wrong colours are explained, and nothing they typed is lost or changed':async()=>{
  const tip=stickers.filter(s=>s.bands[0]===2).map(s=>s.id),put=(s,i,c)=>s.slice(0,i)+c+s.slice(i+1),many=put(solved,0,'R');let twisted=solved;twisted=put(put(twisted,tip[0],solved[tip[1]]),tip[1],solved[tip[0]]);
  const pair=stickers.filter(s=>s.kind==='edge'),a=pair[0],b=pair.find(s=>s.face!==a.face&&s.bands.join()===a.bands.join()),flipped=put(put(solved,a.id,solved[b.id]),b.id,solved[a.id]);
  for(const [cube,said] of [[many,/10 red.*8 yellow|8 yellow.*10 red/],[twisted,/No Pyraminx|points/],[flipped,/No Pyraminx/]]){const o=await open({seed:{[key]:{version:1,draft:cube,at:3,game:null}}});await o.go();await o.tap('enter');assert.equal(await o.p.locator('.gamePage [role=alert]').count(),0);await o.tap('next');assert.match(await o.p.innerText('.gamePage [role=alert]'),said);assert.equal((await o.saved()).draft,cube);await o.close()}
 },
 'colours half entered are there after closing the app':async()=>{
  const o=await open(),{p}=o;await o.go();await o.tap('enter');for(let i=27;i<36;i++)await p.click('[data-s="'+i+'"]');await o.tap('next');await p.click('[data-s="9"]');const was=await o.saved();await o.go();await o.tap('enter');assert.match(await p.innerText('.gamePage h2'),/Side 2/);assert.deepEqual((await o.saved()).draft,was.draft);
  // Tapping again takes the colour off, and starting the side again leaves the others alone.
  await o.tap('ink'+was.draft[9]);await p.click('[data-s="9"]');assert.equal((await o.saved()).draft[9],'?');await o.tap('clear');assert.equal((await o.saved()).draft,'?'.repeat(27)+'G'.repeat(9));await o.close()
 },
 'typed colours are kept until their own answer is ready, however it’s interrupted':async()=>{
  const half='?'.repeat(27)+'GGGGG????',hide=p=>p.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});dispatchEvent(new Event('pagehide'));document.dispatchEvent(new Event('visibilitychange'))});
  // A worker that never answers. Close the app, go back, or leave: the colours are all still there, on the last side.
  for(const way of ['hide','back','reload']){const o=await open({seed:{[key]:{version:1,draft:mixed,at:3,game:null}}}),{p}=o;await p.addInitScript(()=>{window.Worker=class{postMessage(){}terminate(){}}});await o.go();await o.tap('enter');await o.tap('next');await p.waitForSelector('.pyrBoard');
   if(way==='hide')await hide(p);else if(way==='back'){await p.click('#solo [data-do=gameBack]');await p.waitForSelector('.pyrFace')}else await o.go();
   const {draft,at}=await o.saved();assert.deepEqual([draft,at],[mixed,3],way);await o.close()}
  // An answer to a different puzzle, from Home or from solving on the screen, leaves them alone, solved or not.
  for(const cube of [solved,mixed]){const o=await open({seed:{[key]:{version:1,draft:half,at:1,game:null}}}),{p}=o;await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(cube=>cubeHost.go('solve',{puzzle:'pyraminx',cube}),cube);await p.waitForSelector(cube===solved?'[data-act=mix]':'.pyrSteps');await hide(p);let s=await o.saved();if(s)assert.deepEqual([s.draft,s.at],[half,1]);
   await o.go();await o.tap('mix');await o.tap('answer');await p.waitForSelector('.pyrSteps');await hide(p);s=await o.saved();assert.deepEqual([s.draft,s.at],[half,1]);await o.close()}
  // Their own, once it's solved, starts afresh from the first side.
  const o=await open({seed:{[key]:{version:1,draft:solved,at:3,game:null}}});await o.go();await o.tap('enter');await o.tap('next');await o.p.waitForSelector('[data-act=mix]');const s=await o.saved();assert.deepEqual([s.draft,s.at],['?'.repeat(36),0]);await o.close()
 },
 'every sticker stays in the picture from any angle, at rest and while turning':()=>{
  for(const [w,h] of [[290,240],[320,240],[360,240],[600,240],[290,300]])for(let yaw=0;yaw<6.3;yaw+=.21)for(let pitch=-1.39;pitch<1.4;pitch+=.139){
   const cam=camera(w,h,{...boardView,yaw,pitch});for(const [m,f] of [['',0],...['U','L','R','B'].flatMap(m=>[.25,.5,.75].map(f=>[m,f]))])for(const {points} of projectedStickers(cam,m,f))for(const [x,y] of points)assert(x>=0&&x<=w&&y>=0&&y<=h,[w,h,yaw.toFixed(2),pitch.toFixed(2),m,f,x|0,y|0].join())}
 },
 'one can be solved on the screen, with undo, and carried on later':async()=>{
  const o=await open(),{p}=o;await o.go();await o.tap('mix');const first=await o.position(),game=(await o.saved()).game;assert.equal(apply(solved,game.mix),first);assert.notEqual(first,solved);
  await o.tap('tU');assert.equal(await o.position(),turn(first,'U'));await o.tap('undo');assert.equal(await o.position(),first);await o.tap('tri');assert.equal(await o.position(),turn(first,"r'"));await o.go();await o.tap('mix');assert.equal(await o.position(),turn(first,"r'"));await o.tap('undo');
  await o.tap('answer');await p.waitForSelector('.pyrSteps');assert.equal(await o.position(),first);await p.click('#solo [data-do=gameBack]');await p.waitForSelector('.pyrKeys');assert.equal(await o.position(),first);
  for(const m of [...game.mix].reverse().map(inverse))await o.tap('t'+m.replace("'",'i'));await p.waitForSelector('[data-act=another]');assert.equal((await o.saved()).game,null);assert.equal(await p.innerText('.gameNumbers b >> nth=0'),String(4+game.mix.length));await o.close()
 },
 'a saved file that’s damaged is ignored, and other saves aren’t touched':async()=>{
  const others={'public445-dual-v1':'{"x":1}','studio3.single.v1':'{"y":2}','cubeQuest.scrambles.v1':'{"z":3}',[home]:'["U","L"]'};
  for(const bad of ['{',{version:1,draft:'Q',at:9,game:{mix:['X'],turns:4}},{version:1,game:{mix:['U'],turns:["U'"],ms:-1,count:'a'}},7]){const o=await open({seed:{...others,[key]:bad}});await o.p.goto(url);const was=await o.p.evaluate(ks=>ks.map(k=>localStorage.getItem(k)),Object.keys(others));await o.go();await o.tap('mix');await o.p.waitForSelector('.pyrKeys');assert.deepEqual(await o.p.evaluate(ks=>ks.map(k=>localStorage.getItem(k)),Object.keys(others)),was);await o.close()}
 },
 'if it can’t be saved, it says so':async()=>{
  const o=await open(),{p}=o;await o.go();await p.evaluate(k=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(a,b){if(a===k)throw Error('full');return set.call(this,a,b)}},key);await o.tap('mix');assert.match(await p.innerText('.gamePage'),/could not be saved/);await o.close()
 },
 'it fits a small phone in every language':async()=>{
  for(const lang of [undefined,'cy','es','zh-Hans','ja']){const o=await open({width:320,lang,seed:{[key]:{version:1,draft:mixed,at:3,game:null}}}),{p}=o,fits=async n=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&![...document.querySelectorAll('.gamePage button')].some(b=>b.scrollWidth>b.clientWidth+1)),lang+' '+n);
   await o.go();await fits('menu');await o.tap('enter');await fits('entry');await o.tap('next');await p.waitForSelector('.pyrSteps');await fits('answer');await o.tap('other');await o.tap('mix');await fits('solving');await o.close()}
 }
};
await start();let failed=0;const [part,parts]=(process.env.PART||'1/1').split('/').map(Number);
for(const [name,run] of Object.entries(tests).filter(([n],i)=>i%parts===part-1&&(!process.env.ONLY||n.includes(process.env.ONLY))))try{await run();console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+'\n'+(e.stack||e).slice(0,700))}
await browser.close();server.close();console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
