// Types real cubes into the solving screen, from the home screen, and follows the answer on the moving cube. Run: node tests/solve.mjs [folder for screenshots]
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',wasm:'application/wasm'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const browser=await chromium.launch(),context=await browser.newContext({viewport:{width:360,height:740},hasTouch:true,deviceScaleFactor:shots?2:1}),page=await context.newPage(),errors=[];page.setDefaultTimeout(8000);page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
const asked=[];page.on('request',q=>asked.push(q.url().split('/').pop().split('?')[0]));
await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
const F='URFDLB',whole={y:{F:'R',L:'F',B:'L',R:'B'},x:{U:'F',B:'U',D:'B',F:'D'},z:{R:'U',D:'R',L:'D',U:'L'}},name={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},shot=n=>shots&&page.screenshot({path:`${shots}/solve-${n}.png`});
const cube=moves=>page.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),moves),tap=c=>page.click(`.cs-colours button[aria-label="${name[c]}"]`),text=()=>page.textContent('#solveHost');
const begin=async()=>{if(await page.locator('.cs-menu').count())await page.click('text=Type in the colours')};
const type=async(c,wrong)=>{await begin();let taps=0;for(const f of'FRBL')for(const i of[0,1,2,3,5,6,7,8]){const k=F.indexOf(f)*9+i;await tap(k===wrong?.at?wrong.colour:c[k]);if(++taps===12)await shot('typing')}
 while(await page.locator('.cs-colours').count()&&!(await page.locator('.cs-note:not([hidden])').count())){const label=await page.getAttribute('.cs-sq.on','aria-label'),[,p,r,col]=label.match(/^(\w+), row (\d), column (\d)/);if(taps===32)await shot('asking');await tap(c[(p==='Top'?0:27)+3*(r-1)+(col-1)]);taps++}return taps};
// How many sticker colours the drawn cube shows. A solved one shows three.
const shades=()=>page.$eval('#cubeLesson canvas',c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,n={};for(let i=0;i<d.length;i+=4)if(d[i+3]>250){const [r,g,b]=d.slice(i,i+3),top=Math.max(r,g,b),low=Math.min(r,g,b);if(top<140)continue;const k=top-low<30?'white':Math.round((r===top?(g-b)/(top-low):g===top?2+(b-r)/(top-low):4+(r-g)/(top-low))*2);n[k]=(n[k]||0)+1}return Object.values(n).filter(x=>x>1500).length});
// Green is in front here, as it is on screen.
const letter={Green:'F',Blue:'B',White:'U',Yellow:'D',Orange:'L',Red:'R'},opposite={U:'D',D:'U',F:'B',B:'F',L:'R',R:'L'},spin={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]};
const follow=async(cube,want)=>{
 await page.click('text=Yes, it matches');await page.click('text=Show me the turns',{timeout:20000});await page.waitForSelector('#cubeLesson[open]');await shot('hold-'+want);
 assert.equal(await page.getAttribute('button[data-pace=step]','aria-pressed'),'true');assert.match(await page.textContent('#lessonDo'),/Hold your cube like this/);if(want==='mixed')assert(await shades()>3);
 const moves=await page.$$eval('#cubeLesson .route span',q=>q.map(x=>x.textContent)),[f,u]=(await page.$$eval('#cubeLesson .setup span',q=>q.map(x=>x.textContent.match(/Red|Orange|White|Yellow|Green|Blue/)[0]))).map(c=>letter[c]);
 assert.deepEqual([f,u],['F','U'],'green in front, white on top');
 // The route is written for the cube as held. Put it back into the way it was typed, and check it on the independent cube.
 const a=spin[u],b=spin[f],r=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],right=[...F].find(x=>spin[x].every((v,i)=>v===r[i]));let real={U:u,F:f,R:right,D:opposite[u],B:opposite[f],L:opposite[right]};
 // Turning the whole cube changes which side each letter means from then on.
 const said=[];for(const m of moves){if(!whole[m[0]]){said.push(real[m[0]]+m.slice(1));continue}for(let n=m[1]==='2'?2:m[1]?3:1;n--;)real={...real,...Object.fromEntries(Object.entries(whole[m[0]]).map(([to,from])=>[to,real[from]]))}}
 assert(await page.evaluate(([c,m])=>CubeCheck.solves(c,m),[cube,said]),'route solves the cube');const first=moves.length-said.length;assert(first<2);
 for(let i=0;i<moves.length;i++){
  await page.click('#lessonPlay');
  if(i===1){await page.waitForTimeout(950);await shot('turning-'+want)}
  if(i<2){await page.waitForFunction(()=>/tap Next turn|Solved/.test(document.querySelector('#lessonDo').textContent)&&!document.querySelector('#lessonAgain').disabled,null,{timeout:6000});assert.equal(await page.textContent('#lessonCount'),`${i+1-first} / ${said.length}`);if(i===1)await shot('copy-'+want)}
  else await page.click('#lessonPlay'); // a second tap finishes the turn at once
 }
 // The last words about the hold match the cube as it now is.
 const now=(await page.$$eval('#cubeLesson .setup span',q=>q.map(x=>x.textContent.match(/Red|Orange|White|Yellow|Green|Blue/)[0]))).map(c=>letter[c]);assert.deepEqual(now,[real.F,real.U]);
 assert.match(await page.textContent('#lessonDo'),/Solved!/);assert.equal(await shades(),3,'the last picture is a solved cube');await shot('solved-'+want);
 await page.click('#lessonPlay');assert.match(await text(),/Solved!/);await page.click('text=Solve another cube');return said.length};
// Some solutions begin by turning the whole cube, which counts as no turns.
const settled=()=>page.waitForFunction(()=>!document.querySelector('#lessonAgain').disabled,null,{timeout:6000}),face=async()=>{if(/^[xyz]/.test(await page.textContent('#cubeLesson .route span'))){await page.click('#lessonPlay');await settled();return 1}return 0};
let passed=0;const test=async(n,f)=>{try{await f();passed++;console.log('ok',n)}catch(e){console.log('FAIL',n,e.message.split('\n').slice(0,6).join(' '));process.exitCode=1;await shot('failure')}};

await test('nothing is fetched until it is wanted, and the big download is asked about',async()=>{
 assert(!asked.includes('solve.js'));await shot('home');await page.click('[data-do=realCube]');await page.waitForSelector('text=Type in the colours');assert(!asked.includes('table.bin')&&!asked.includes('worker.js'));await shot('download');await page.click('text=Type in the colours');await page.waitForSelector('.cs-colours')
});
await test('a lightly mixed cube gets the shortest answer, held any way',async()=>{const c=await cube("B U2 L' D"),taps=await type(c);assert(taps<=36,'taps '+taps);assert.match(await text(),/Does your cube look like this/);await shot('check');const n=await follow(c,'short');assert(n<=4)});
await test('a fully mixed cube',async()=>{const c=await cube("R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2 U2 R' D F L2 B' U");await type(c);const n=await follow(c,'mixed');assert(n>=15&&n<=20,'moves '+n)});
await test('a wrong colour that no real cube could have is caught before solving',async()=>{const c=await cube("R U F' L2 D B"),k=18;const other=[...'URFDLB'].find(x=>x!==c[k]);await type(c,{at:k,colour:other});assert.match(await text(),/can’t have these colours/);await shot('impossible');
 await page.click('.cs-steps button[aria-label^="Side 1"]');await page.locator('.cs-sq').nth(0).click();await tap(c[k]);await page.click('text=Check again');while(await page.locator('.cs-colours').count()){const [,p,r,col]=(await page.getAttribute('.cs-sq.on','aria-label')).match(/^(\w+), row (\d), column (\d)/);await tap(c[(p==='Top'?0:27)+3*(r-1)+(col-1)])}
 assert.match(await text(),/Does your cube look like this/);assert((await follow(c,'fixed'))<=6)});
await test('saying it doesn’t match goes back to the sides with everything kept',async()=>{const c=await cube("L D2 B R'");await type(c);await page.click('text=No, something’s different');assert.match(await text(),/one of the four sides/i);assert.equal(await page.locator('.cs-steps button:disabled').count(),0);const got=[];for(let s=0;s<4;s++){await page.locator('.cs-steps button').nth(s).click();got.push(...await page.$$eval('.cs-sq',q=>q.map(x=>x.getAttribute('aria-label').split(': ')[1])))}assert.deepEqual(got,[...'FRBL'].flatMap(f=>[...c.slice(9*F.indexOf(f),9*F.indexOf(f)+9)].map(x=>name[x].toLowerCase())));await page.click('text=Check again');while(await page.locator('.cs-colours').count()){const [,p,r,col]=(await page.getAttribute('.cs-sq.on','aria-label')).match(/^(\w+), row (\d), column (\d)/);await tap(c[(p==='Top'?0:27)+3*(r-1)+(col-1)])}assert.match(await text(),/look like this/i)});
await test('the other speeds, going back and seeing a turn again',async()=>{
 await page.click('text=Yes, it matches');await page.click('text=Show me the turns',{timeout:20000});await face();await page.click('#lessonPlay');await page.click('#lessonPlay');const one=await page.textContent('#lessonMove');
 await page.click('#lessonAgain');await page.waitForTimeout(300);await page.click('#lessonPlay');assert.equal(await page.textContent('#lessonMove'),one);assert.match(await page.textContent('#lessonCount'),/^1 /);
 await page.click('button[data-pace=normal]');await page.click('#lessonPlay');await page.waitForFunction(()=>/Replay/.test(document.querySelector('#lessonPlay').textContent),null,{timeout:12000});assert.match(await page.textContent('#lessonMove'),/Solved!/);await page.click('#lessonClose');assert.match(await text(),/moves/)
});
await test('avoiding back turns, and opening it again without another download',async()=>{
 await page.click('text=Solve another cube');const c=await cube("R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2 U2 R' D F L2 B' U");await type(c);await page.click('text=Yes, it matches');await page.waitForSelector('text=Show me the turns',{timeout:20000});const first=await text();await shot('answer');
 if(/\d back turn/.test(first)){await page.click('text=Avoid back turns');await page.waitForSelector('text=Back to the first answer',{timeout:20000});await shot('gentle');assert.match(await text(),/No back turns|fewest I could find/);await page.click('text=Back to the first answer');assert.equal(await text(),first)}
 const kept=await text();await page.click('#dailyLaunch');assert.match(await page.innerText('[data-do=realCube]'),/Carry on/);const n=asked.filter(x=>x==='table.bin').length;await page.click('[data-do=realCube]');assert.equal(await text(),kept,'leaving the page keeps the answer');await page.click('text=Solve another cube');await page.click('#dailyLaunch');assert.match(await page.innerText('[data-do=realCube]'),/Scan, solve or race/);await page.click('[data-do=realCube]');await page.waitForSelector('.cs-menu');await begin();await page.waitForSelector('.cs-colours');assert.equal(n,1);await page.waitForTimeout(1200);assert.equal(asked.filter(x=>x==='table.bin').length,1)
});
// The three below were found by ChatGPT's review.
const fresh=async()=>{if(await page.locator('#cubeLesson[open]').count())await page.click('#lessonClose');if(!await page.isVisible('#solveHost'))await page.click('[data-do=realCube]');for(const s of ['Solve another cube','Start again'])if(await page.locator(`#solveHost >> text=${s}`).count()){await page.click(`#solveHost >> text=${s}`);if(await page.locator('#confirmBox[open]').count())await page.click('#ok')}await page.waitForSelector('.cs-menu,.cs-colours');await begin();await page.waitForSelector('.cs-colours')};page.on('dialog',d=>{throw Error('system pop-up: '+d.message())});
const sidesOnly=async c=>{for(const f of'FRBL')for(const i of[0,1,2,3,5,6,7,8])await tap(c[F.indexOf(f)*9+i])};
await test('a wrong single square is asked for again, and the sides are kept',async()=>{
 await fresh();const c=await cube("B U2 L' D");await sidesOnly(c);const spot=async()=>(await page.getAttribute('.cs-sq.on','aria-label')).split(':')[0],first=await spot(),at=async()=>{const [,p,r,col]=(await spot()).match(/^(\w+), row (\d), column (\d)/);return F.indexOf(p==='Top'?'U':'D')*9+3*(r-1)+(col-1)};
 const bad=[];for(const x of F)if(await page.evaluate(([c,i,x])=>{const t=[...c].map((v,k)=>'URFDLB'.indexOf('URFDLB'[k/9|0])%3===0&&k%9!==4?'?':v);t[i]=x;return !CubeComplete.fits(t.join('')).count},[c,await at(),x]))bad.push(x);
 assert(bad.length);await tap(bad[0]);assert.equal(await spot(),first);assert.match(await text(),/can’t go there/);assert.equal(await page.locator('.cs-steps').count(),0);
 await tap(c[await at()]);if(await page.locator('text=Back one square').count()){await page.click('text=Back one square');assert.equal(await spot(),first);await tap(c[await at()])}
 while(await page.locator('.cs-colours').count())await tap(c[await at()]);assert.match(await text(),/Does your cube look like this/);
 await page.click('text=Change my last square');assert.equal(await page.locator('.cs-steps').count(),0);while(await page.locator('.cs-colours').count())await tap(c[await at()]);
 assert((await follow(c,'reasked'))<=4)});
await test('going back during a turn goes back to the turn the player’s cube is on',async()=>{
 const c=await cube("B U2 L' D");await type(c);await page.click('text=Yes, it matches');await page.click('text=Show me the turns',{timeout:20000});const count=()=>page.textContent('#lessonCount'),turned=await face();
 await page.click('#lessonPlay');await page.waitForTimeout(150);assert(await page.isEnabled('#lessonPrev'));await page.click('#lessonPrev');assert.match(await count(),/^0 /);assert.match(await page.textContent('#lessonDo'),turned?/Do the same/:/Hold your cube like this/);
 await page.click('#lessonPlay');await page.click('#lessonPlay');assert.match(await count(),/^1 /);await page.click('#lessonPlay');await page.waitForTimeout(150);assert.match(await count(),/^2 /);await page.click('#lessonPrev');assert.match(await count(),/^1 /);assert.match(await page.textContent('#lessonDo'),/Do the same/);
 await page.click('#lessonPrev');assert.match(await count(),/^0 /);await page.click('#lessonClose')});
for(const [n,file] of [['the solver','worker.js'],['its data','table.bin']])await test(`if ${n} can’t load, what was typed is kept and it can be tried again`,async()=>{
 await fresh();await page.click('#dailyLaunch');await page.evaluate(async()=>{for(const k of await caches.keys())await caches.delete(k)});let blocked=0;const stop=r=>{blocked++;return r.abort()};await context.route('**/'+file+'*',stop);
 await page.click('[data-do=realCube]');await page.click('text=Type in the colours');const c=await cube("R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2 U2 R' D F L2 B' U");await type(c);assert(blocked);await page.click('text=Yes, it matches');
 if(file==='worker.js'){await page.waitForSelector('#solveHost >> text=Try again');assert.match(await text(),/still here/);await page.click('#solveHost >> text=Try again');await page.waitForTimeout(400);await page.waitForSelector('#solveHost >> text=Try again')}
 else{await page.waitForSelector('text=Look for a shorter one',{timeout:20000});assert.match(await text(),/didn’t finish downloading/)}
 await shot('no-'+file);await context.unroute('**/'+file+'*',stop);await page.click(file==='worker.js'?'#solveHost >> text=Try again':'text=Look for a shorter one');await page.waitForSelector('text=Show me the turns',{timeout:20000});assert(!/didn’t finish/.test(await text()));await page.click('text=Solve another cube')});
await test('nothing is wider than a small phone, and no errors',async()=>{await page.setViewportSize({width:320,height:640});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#solveHost').scrollWidth<=document.querySelector('#solveHost').clientWidth));assert.deepEqual(errors.filter(e=>!/importScripts|worker/i.test(e)),[])});
console.log(passed,'passed');await browser.close();server.close();
