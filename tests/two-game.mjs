// The 2×2 in the real game: typing it in, following the turns, saving it, and going between it and the 3×3.
// Run: node tests/two-game.mjs [folder for screenshots]. PART=1/2 and PART=2/2 split it. The solver has its own test, two.mjs.
import {choose,ink,labels,leaveEntry,pressIn,typeSides,words} from './enter-kit.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {replay,turn,solved,faces} from '../two/model.mjs';import {completed} from '../two/input.mjs';import {finish} from '../two/pocket.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],colour={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'};
let broken='',held=null;const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..')||n===broken)throw 0;if(n===held?.file)await held.go;s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const open=async({size=[390,844],marks=false}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage(),errors=[],asked=[];
 page.setDefaultTimeout(9000);page.on('pageerror',e=>errors.push(e.message));page.on('request',q=>asked.push(q.url().split('/').slice(3).join('/')));
 await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 await page.route('**/quest.js',async r=>{const x=await r.fetch();await r.fulfill({response:x,body:(await x.text()).replace('function renderCube(','window.peek=code=>eval(code);function renderCube(')})});
 await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.waitForSelector('.versus');
 const g={page,errors,asked,text:()=>words(page),cubes:async()=>{await page.waitForSelector('.cs-shelf main');return page.innerText('.cs-shelf main')},tap:t=>page.click('#solveHost >> text='+t),shot:n=>shots&&page.screenshot({path:`${shots}/two-${n}.png`}),
  myCube:async()=>{await page.click('[data-do=realCube]');await page.waitForSelector('.cs-enter main[data-puzzle]')},two:async()=>{await g.myCube();await choose(page,'2x2')},colours:()=>pressIn(page,'colours'),yes:()=>pressIn(page,'yes'),saves:async()=>{await page.evaluate(()=>{cubeHost.go('myScrambles',{puzzle:'2x2'})})},
  put:(cube,from=0,to=16)=>typeSides(page,cube,from,to),
  answer:()=>page.waitForSelector('text=Show me the turns',{timeout:20000}),saved:()=>page.evaluate(()=>Object.keys(localStorage).filter(k=>k.includes('2x2')).map(k=>JSON.parse(localStorage[k]))),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return g};
const mixed=replay(solved,"R U2 F' L D2 B R'");
const tests={
 'the top and bottom are worked out from the four sides, and a wrong square is never let through':()=>{
  let seed=5;const rnd=n=>(seed=seed*16807%2147483647)%n;for(let n=0;n<2500;n++){let s=solved;for(let k=0;k<14;k++)s=turn(s,'URFDLBxyz'[rnd(9)]+['',"'",'2'][rnd(3)]);
   const t=[...s].map((c,i)=>i<4||i>11&&i<16?'?':c);assert.equal(finish(t),s);const i=[4,5,6,7,8,9,10,11,16,17,18,19,20,21,22,23][rnd(16)],c=faces[rnd(6)];if(c!==t[i])assert.equal(finish(t.with(i,c)),null)}},
 'a 2×2 drawn by the game turns just as it does in the solver':async()=>{
  const g=await open();const bad=await g.page.evaluate(async()=>{const {turn:small,solved}=await import('./two/model.mjs'),read=peek('readPocket'),big=peek('turn'),bad=[];let s=solved;
   for(const m of [..."URFDLBxyz"].flatMap(f=>[f,f+"'",f+'2'])){const next=small(s,m);if(big(read(s),m).join()!==read(next).join())bad.push(m);s=small(next,'R')}return bad});assert.deepEqual(bad,[]);
  // Only its 24 squares are drawn, with no gaps, turning or not.
  const drawn=await g.page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=400;const hits=peek('renderCube')(c,peek('readPocket')('UUUURRRRFFFFDDDDLLLLBBBB'),'',0,{yaw:.54,pitch:.42}).hits.length;const x=c.getContext('2d'),grey=()=>{const d=x.getImageData(0,0,400,400).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]===198&&d[i+1]===207&&d[i+2]===219)n++;return n},still=grey();peek('renderCube')(c,peek('readPocket')('UUUURRRRFFFFDDDDLLLLBBBB'),'R',.4);return [hits,still,grey()]});assert.deepEqual(drawn,[12,0,0]);
  await g.done()},
 'typing in four sides leads to the shortest turns, and they solve it':async()=>{
  const g=await open(),p=g.page;await g.myCube();
  // Learn has its own small file for the 2×2, there from the start. The solver and its pages wait until they're wanted.
  assert(!g.asked.includes('two/pocket.mjs')&&g.asked.includes('two/advice.js'),'its own part isn’t fetched before it’s chosen');await g.shot('menu-3');await choose(p,'2x2');assert(!g.asked.some(f=>f.startsWith('solver/table')||f==='solver/worker.js'));
  assert.doesNotMatch(await g.text(),/30 MB/);await g.shot('menu');await g.colours();await g.put(mixed,0,5);assert.match(await g.text(),/Turn the whole cube so the side on the right faces you/);await g.shot('type');await g.put(mixed,5);
  assert.match(await g.text(),/Does yours look like this/);const seen=await p.evaluate(()=>[...document.querySelector('.cs-enter').firstChild.shadowRoot.querySelectorAll('.cs-pair .cs-sq')].map(b=>b.getAttribute('aria-label').split(': ')[1]));assert.deepEqual(seen,[...mixed.slice(0,4)+mixed.slice(12,16)].map(c=>colour[c].toLowerCase()));await g.shot('check');
  await g.yes();await g.answer();assert.match(await g.text(),/7 moves\s+This is the shortest possible/);await g.shot('answer');await g.tap('Show me the turns');await p.waitForSelector('#cubeLesson[open]');
  const moves=await p.evaluate(()=>[...document.querySelectorAll('#cubeLesson .route span')].map(x=>x.textContent.replace('′',"'")));assert.equal(moves.length,7);assert(completed(replay(mixed,moves)));assert.doesNotMatch(await p.innerText('#cubeLesson'),/undefined|Front face/);await g.shot('turns');
  for(let k=0;k<30&&!/Solved!/.test(await p.innerText('#lessonDo'));k++){await p.click('#lessonPlay');await p.waitForTimeout(40)}await p.click('#lessonPlay');await p.waitForSelector('text=🎉 Solved!');await g.tap('Solve another cube');await p.waitForSelector('.cs-enter main[data-page=ways][data-puzzle="2x2"]');await g.done()},
 'a colour that can’t be right is caught, and can be put right without starting again':async()=>{
  const g=await open(),p=g.page;await g.two();await g.colours();const wrong=mixed.slice(0,8)+(mixed[8]==='U'?'D':'U')+mixed.slice(9);await g.put(wrong);assert.match(await g.text(),/A real one can’t have these colours/);
  await p.click('.cs-enter .cs-steps button >> nth=0');await p.click('.cs-enter .cs-sq >> nth=0');await ink(p,mixed[8]);await pressIn(p,'check');assert.match(await g.text(),/Does yours look like this/);
  await pressIn(p,'no');assert.match(await g.text(),/One of the four sides probably/);await pressIn(p,'check');await g.yes();await g.answer();await g.done()},
 'each size keeps its place, and so does leaving the page':async()=>{
  const g=await open(),p=g.page;await g.two();await g.colours();await g.put(mixed,0,6);await leaveEntry(p);assert.match(await p.innerText('[data-do=realCube]'),/Carry on/);await p.click('[data-do=realCube]');await p.waitForSelector('.cs-enter main[data-puzzle="2x2"]');assert.match(await g.text(),/Carry on with my colours/);await g.colours();
  assert.equal(await p.locator('.cs-enter .cs-sq.none').count(),2,'two of side 2 are done');await g.put(mixed,6);await g.yes();await g.answer();await p.click('#dailyLaunch');await p.click('[data-do=realCube]');assert.match(await g.text(),/7 moves/);await g.tap('Solve another cube');
  // Changing puzzle part way keeps them both, on whichever page it's done.
  await choose(p,'3x3');await g.colours();for(let k=0;k<4;k++)await p.click('.cs-enter .cs-colours button >> nth='+k);const typed=await labels(p);await choose(p,'2x2');assert.equal(await p.locator('.cs-enter .cs-sq.none').count(),4);await g.put(mixed,0,3);await choose(p,'pyraminx');await ink(p,'G');
  await choose(p,'3x3');assert.equal(await labels(p),typed);await choose(p,'2x2');assert.equal(await p.locator('.cs-enter .cs-sq.none').count(),1);await choose(p,'pyraminx');assert.equal(await p.locator('.cs-enter .cs-sq.none').count(),8);
  for(const z of ['3x3','2x2','pyraminx']){await choose(p,z);await pressIn(p,'restart');assert.equal(await p.locator('.cs-enter [data-action=restart]').count(),0)}
  await leaveEntry(p);await p.click('[data-do=learn]');await p.click('[data-do=learnMine]');await p.click('[data-do=learnMineScan]');await p.waitForSelector('.cs-enter main[data-puzzle="3x3"]');assert.match(await p.innerText('.cs-enter main'),/Scan or enter a puzzle/);await leaveEntry(p);await p.waitForSelector('[data-do=learnMineScan]');await g.done()},
 'a side that’s done can be checked again part way, at either size, and there’s a way on from it':async()=>{
  const g=await open(),p=g.page;for(const [size,done,left] of [['2x2',6,2],['3x3',10,6],['pyraminx',12,6]]){
   if(size==='2x2')await g.two();else await choose(p,size);if(size!=='pyraminx')await g.colours();if(size==='2x2')await g.put(mixed,0,done);else for(let k=0;k<done;k++)await p.click('.cs-enter .cs-colours button >> nth='+k%(size==='3x3'?6:4));
   for(const way of ['[data-action=next]','.cs-steps button >> nth=1']){await p.click('.cs-enter .cs-steps button >> nth=0');assert.equal(await p.locator('.cs-enter .cs-sq.none').count(),0,'side 1 is still full');assert.equal(await p.locator('.cs-enter .cs-steps button >> nth=2').isDisabled(),true);assert.match(await g.text(),/Carry on with side 2/);await p.click('.cs-enter '+way);assert.equal(await p.locator('.cs-enter .cs-sq.none').count(),left);assert.equal(await p.locator('.cs-enter .cs-sq.on').count(),1,'its first empty square is waiting')}
   if(size==='2x2'){await g.put(mixed,done);await g.yes();await g.answer();await g.tap('Solve another cube')}}
  await g.done()},
 'a slow first opening: more taps don’t cancel it, and going somewhere else does':async()=>{
  const g=await open(),p=g.page,hold=()=>{let go;held={file:'two/pocket.mjs',go:new Promise(r=>go=r)};return go},two=q=>q.click('.cs-enter [data-action="puzzle-2x2"]');let go=hold();await g.myCube();await two(p);await p.waitForSelector('.cs-enter >> text=Getting it ready');assert.equal(await p.locator('.cs-enter [data-action=colours]').count(),0);go();await p.waitForSelector('.cs-enter main[data-puzzle="2x2"]');await g.done();
  const h=await open(),q=h.page;go=hold();await h.myCube();await two(q);await q.waitForSelector('.cs-enter >> text=Getting it ready');await choose(q,'3x3');await h.colours();go();held=null;await q.waitForTimeout(400);assert.match(await h.text(),/outlined sticker/);assert.equal(await q.locator('.cs-enter .cs-sq').count(),9);
  await pressIn(q,'back');await choose(q,'2x2');await h.done()},
 'a damaged copy is never taken in, and never keeps a good one out':async()=>{
  const g=await open(),p=g.page,row=(cube,scramble,name='Good',date=1)=>({version:1,puzzle:'2x2',date,cube,name,scramble}),R=replay(solved,'R');
  // The rules here and in two/saves.mjs agree on everything.
  let seed=9;const rnd=n=>(seed=seed*16807%2147483647)%n,mix=()=>Array.from({length:rnd(9)+1},()=>'URFDLB'[rnd(6)]+['',"'",'2'][rnd(3)]).join(' ');const rows=[];
  for(let n=0;n<400;n++){const m=mix(),s=replay(solved,m),held=replay(s,['','x','y2',"z'"][n%4]),i=rnd(24),j=rnd(24),swap=[...s];[swap[i],swap[j]]=[swap[j],swap[i]];rows.push(row(s,m),row(s,n%3?mix():undefined),row(held),row(held,m),row(swap.join('')),row(s.slice(0,i)+faces[rnd(6)]+s.slice(i+1)))}
  for(const v of ["R’",'RU','R  U ','','x','R3',"r",7,null])rows.push(row(R,v),row(replay(solved,"R U"),v),row(replay(solved,"R'"),v));for(const d of [-1,1.5,8.64e15,8.64e15+1,'1'])rows.push(row(R,'R','n',d));for(const n of ['',' ','x'.repeat(48),'x'.repeat(49),5])rows.push(row(R,'R',n));for(const c of [undefined,'',solved.toLowerCase(),R+'U',[...R]])rows.push(row(c));
  const said=await p.evaluate(async rows=>{const {collection}=await import('./two/saves.mjs'),mine=peek('pocketRow');return rows.map(v=>{const raw=JSON.stringify(v),k='cubeQuest.scrambles.2x2.v1.x',one={length:1,key:()=>k,getItem:()=>raw};return [collection(one).read().rows.length===1,mine(JSON.parse(raw))]})},rows);
  said.forEach(([theirs,ours],k)=>assert.equal(ours,theirs,JSON.stringify(rows[k])));assert(said.filter(v=>v[0]).length>900&&said.filter(v=>!v[0]).length>600,'both kinds: '+said.filter(v=>v[0]).length+' of '+said.length);
  // One in a file is refused with the whole file. One that's on the phone already doesn't take the good one's place, and isn't passed on.
  const good=row(R,'R'),bad=row(R,'U','Bad'),other=row(replay(solved,'F'),'F','Other');
  const out=await p.evaluate(([good,bad,other])=>{const out={};try{savedProgress.check({pocketCubes:[bad]});out.file='taken'}catch{out.file='refused'}
   localStorage.setItem('cubeQuest.scrambles.2x2.v1.old',JSON.stringify(bad));savedProgress.restore({pocketCubes:[bad,good,other]});savedProgress.restore({pocketCubes:[good]});out.names=savedProgress.backup().pocketCubes.map(v=>v.name).sort();out.old=localStorage.getItem('cubeQuest.scrambles.2x2.v1.old')===JSON.stringify(bad);out.kept=Object.keys(localStorage).filter(k=>k.includes('2x2')).length;return out},[good,bad,other]);
  assert.deepEqual(out,{file:'refused',names:['Good','Other'],old:true,kept:3});await g.saves();await p.waitForSelector('.cs-shelf .card');assert.match(await g.cubes(),/Good/);assert.match(await g.cubes(),/skipped/);await g.done()},
 'moves can be typed or pasted, saved with a name, and a mistake says so':async()=>{
  const g=await open(),p=g.page,box=t=>p.fill('.cs-enter textarea',t);await g.two();await pressIn(p,'moves');await box('R U X');assert.match(await g.text(),/Check turn 3 · X/);assert(await p.locator('.cs-enter form .pill').isDisabled());await box("R R'");assert.match(await g.text(),/leave it solved/);assert(await p.locator('.cs-enter form .pill').isDisabled());
  await box('R U’ F2');await p.click('.cs-enter form .pill');assert.equal((await g.saved()).length,0,'it needs a name');await p.fill('.cs-enter form input','Bus');await p.click('.cs-enter form .pill');assert.match(await g.cubes(),/Bus/);assert.equal(await p.textContent('.cs-shelf [data-part=scramble] output'),"R U' F2");assert.equal((await g.saved())[0].cube,replay(solved,"R U' F2"));
  // The same one again opens the saved one.
  await p.click('.cs-shelf [data-action=back]');await p.click('.cs-shelf [data-action=enterPuzzle]');await pressIn(p,'moves');await box("R U' F2");assert.match(await g.text(),/Already saved · Bus/);await p.click('.cs-enter form .pill');assert.match(await g.cubes(),/Bus/);assert.equal((await g.saved()).length,1);await g.done()},
 'saving, naming, solving again, deleting, and moving to another phone':async()=>{
  const g=await open(),p=g.page;await g.two();await g.colours();await g.put(mixed);await g.yes();await g.answer();await g.tap('Save this cube');await g.shot('saved');let [row]=await g.saved();assert.equal(row.cube,mixed);
  await p.click('.cs-shelf [data-action=rename]');await p.fill('.cs-shelf form input','<b>Bus stop</b>');await p.click('.cs-shelf form [type=submit]');assert.match(await g.cubes(),/<b>Bus stop<\/b>/);await p.click('.cs-shelf [data-part=fewest] summary');await p.click('.cs-shelf [data-part=fewest] [data-action=show]');await p.click('.cs-shelf [data-part=fewest] [data-action=solve]');await g.answer();assert.equal(await p.locator('text=Save this cube').count(),0);await g.tap('Back to My Scrambles');
  const kept=await p.evaluate(()=>JSON.stringify(window.savedProgress.backup()));assert.equal(JSON.parse(kept).pocketCubes.length,1);
  await p.click('.cs-shelf [data-action=delete]');await p.click('.cs-shelf .danger');assert.match(await g.cubes(),/Save your first scramble|Nothing/i);assert.deepEqual(await g.saved(),[]);
  const h=await open();assert.equal(await h.page.evaluate(k=>{const d=JSON.parse(k);const ok=savedProgress.check(d);savedProgress.restore(d);savedProgress.restore(d);return ok},kept),true);[row]=await h.saved();assert.equal((await h.saved()).length,1,'twice is still one');assert.equal(row.name,'<b>Bus stop</b>');await h.saves();await h.page.waitForSelector('.cs-shelf .card');assert.match(await h.cubes(),/Bus stop/);
  // A damaged file changes nothing, and one from before the 2×2 still works.
  assert.deepEqual(await h.page.evaluate(()=>[{pocketCubes:[{cube:'x'}]},{pocketCubes:{}},{}].map(d=>{try{return savedProgress.check(d)}catch{return 'no'}})),['no','no',false]);await h.done();await g.done()},
 'no connection, and a solver that stops, both leave the cube where it was':async()=>{
  const g=await open(),p=g.page;broken='two/pocket.mjs';await g.myCube();await p.click('.cs-enter [data-action="puzzle-2x2"]');await p.waitForSelector('.cs-enter >> text=This needs a connection the first time');broken='';await choose(p,'3x3');assert.match(await g.text(),/Type in the colours/);
  const h=await open();await h.two();await h.page.evaluate(()=>{window.Real=Worker;window.Worker=class{postMessage(){setTimeout(()=>this.onmessage({data:{moves:['R']}}))}terminate(){}}});await h.colours();await h.put(mixed);await h.yes();await h.page.waitForSelector('text=That didn’t work this time');
  await h.page.evaluate(()=>{window.Worker=Real});await h.tap('Try again');await h.answer();await h.done();await g.done()},
 'everything fits, down to the smallest phone':async()=>{
  for(const size of [[320,568],[360,640],[844,390]]){const g=await open({size}),p=g.page;const fits=async n=>{const v=await p.evaluate(()=>{const r=document.querySelector('#cubeLesson[open]')||document.querySelector('.cs-enter>*')?.shadowRoot||document.querySelector('#solveHost'),cut=[...r.querySelectorAll('button,span,p,h3,b,small')].filter(b=>b.offsetParent&&b.scrollWidth>b.clientWidth+1&&getComputedStyle(b).display!=='inline').map(b=>b.textContent),tall=[...r.querySelectorAll('.cs-colours span')].filter(b=>b.getBoundingClientRect().height>60||b.tagName==='SPAN'&&b.getClientRects()[0].height>30).map(b=>b.textContent);return {wide:document.documentElement.scrollWidth>innerWidth,cut,tall,small:[...r.querySelectorAll('button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<43).map(b=>b.textContent)}});assert.deepEqual(v,{wide:false,cut:[],tall:[],small:[]},n+' at '+size)};
   await g.two();await fits('menu');await g.colours();await fits('type');await g.put(mixed);await fits('check');{const top=await p.evaluate(()=>document.querySelector('.cs-enter>*').shadowRoot.querySelector('h1').getBoundingClientRect().top);assert(top>-2,'the check starts at '+top+' at '+size)};await g.yes();await g.answer();await fits('answer');await g.tap('Save this cube');await fits('shelf');await g.tap('Rename');await fits('rename');await g.done()}}
};
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number);
let bad=0,ran=0;for(const [k,[name,run]] of Object.entries(tests).entries()){if(k%parts!==part-1||process.env.ONLY&&!name.includes(process.env.ONLY))continue;ran++;try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,700))}}
await browser.close();server.close();console.log(bad?bad+' failed':ran+' passed');process.exit(bad?1:0);
