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
 'what’s half typed is still there after the game has been closed, until it’s used or cleared':async()=>{const g=await open(),{p}=g,seen={};await g.from('3x3');await pressIn(p,'colours');
  for(const z of all){await choose(p,z);await typeSides(p,await cubeOf(p,z),0,7);seen[z]=await labels(p)}
  const again=async()=>{await p.reload();await p.waitForSelector('.newHome .ch-door');await g.from('3x3');assert.match(await g.text(),/Carry on with my colours/);await pressIn(p,'colours')};
  await again();for(const z of all){await choose(p,z);assert.equal(await labels(p),seen[z],z)}
  // Every side of a 3×3, and it goes on to the stickers it has to ask about.
  const cube=await cubeOf(p,'3x3');await choose(p,'3x3');for(const i of sideOrder(54).slice(7))await ink(p,cube[i]);await again();await pressIn(p,'check');for(let n=0;n<30&&await p.locator('.cs-enter .cs-sq.on').count();n++)await ink(p,cube[+await p.getAttribute('.cs-enter .cs-sq.on','data-at')]);await pressIn(p,'yes');await p.waitForSelector('#solveHost >> text=Show me the turns',{timeout:60000});assert.equal(await p.evaluate(()=>localStorage.getItem('cubeQuest.entry.3x3.v1')),null,'used');
  // One that's been spoilt is left alone, and nothing else goes wrong.
  await p.evaluate(()=>localStorage.setItem('cubeQuest.entry.2x2.v1','nonsense'));await p.reload();await p.waitForSelector('.newHome .ch-door');await g.from('2x2');assert.match(await g.text(),/Type in the colours/);await g.done()},
 'nothing typed is lost while the device has no room, and it’s kept once there is some':async()=>{await Promise.all(all.map(async z=>{const g=await open(),{p}=g,cube=await cubeOf(p,z),order=sideOrder(cube.length),key='cubeQuest.entry.'+z+'.v1',had=()=>p.evaluate(z=>CubeEnter&&(z==='pyraminx'?null:localStorage.getItem('cubeQuest.entry.'+z+'.v1')),z);
  await p.evaluate(()=>{const was=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.full)throw new DOMException('full','QuotaExceededError');return was.call(this,k,v)}});await g.from(z);await pressIn(p,'colours');await typeSides(p,cube,0,3);const before=await had();
  // Two in a row that can't be written down.
  await p.evaluate(()=>{window.full=true});for(const i of order.slice(3,5))await ink(p,cube[i]);assert.equal(await had(),before);assert.equal(await p.evaluate(()=>CubeEnter.unkept()),true,z);const seen=await labels(p);assert.equal((seen.match(/blank|empty/gi)||[]).length>0,true);
  await p.evaluate(()=>{window.full=false});await ink(p,cube[order[5]]);assert.equal(await p.evaluate(()=>CubeEnter.unkept()),false);const all6=await labels(p);await p.reload();await p.waitForSelector('.newHome .ch-door');await g.from(z);await pressIn(p,'colours');assert.equal(await labels(p),all6,z);
  // And they're the right ones, not just the same as before.
  const typed=await p.locator('.cs-enter .cs-grid [data-at]').evaluateAll(list=>Object.fromEntries(list.map(n=>[n.dataset.at,n.getAttribute('aria-label')])));const word={'3x3':{U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'},'2x2':{U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'},pyraminx:{G:'green',R:'red',B:'blue',Y:'yellow'}}[z];let n=0;for(const i of order.slice(0,6))if(typed[i]){n++;assert.match(typed[i].toLowerCase(),new RegExp(word[cube[i]]),z+' '+i)}assert(n>1);await g.done()}))},
 'the stickers it asks about on top and underneath are kept too, and going back one still works':async()=>{const g=await open(),{p}=g;
  // A cube whose four sides fit more than one real cube, and need two or more questions.
  const cube=await p.evaluate(async()=>{await new Promise(r=>{const s=document.createElement('script');s.src='solver/complete.js';s.onload=r;document.head.append(s)});return null}).then(()=>p.evaluate(()=>CubeCheck.replay(CubeCheck.solved,["U","D'","R2","L2","F2","B2","U2"])));
  await g.from('3x3');await pressIn(p,'colours');await typeSides(p,cube);if(await p.locator('.cs-enter [data-action=check]').count())await pressIn(p,'check');const on=()=>p.getAttribute('.cs-enter .cs-sq.on','data-at'),first=await on();assert(+first<9||+first>26&&+first<36,'it asks: '+first);
  await ink(p,cube[+first]);const second=await p.locator('.cs-enter .cs-sq.on').count()?await on():null,was=await p.evaluate(()=>localStorage.getItem('cubeQuest.entry.3x3.v1'));assert.equal(was[+first],cube[+first]);assert.equal(await p.evaluate(()=>CubeEnter.unkept()),false);
  await p.reload();await p.waitForSelector('.newHome .ch-door');await g.from('3x3');await pressIn(p,'colours');await pressIn(p,'check');if(second!==null)assert.equal(await on(),second,'it goes on from the next one');
  await pressIn(p,'undo');assert.equal(await on(),first,'back one');await ink(p,cube[+first]);for(let n=0;n<30&&await p.locator('.cs-enter .cs-sq.on').count();n++)await ink(p,cube[+await on()]);await pressIn(p,'yes');await p.waitForSelector('#solveHost >> text=Show me the turns',{timeout:60000});await g.done()},
 'a puzzle finished in one window leaves the one begun in another':async()=>{await Promise.all([['3x3','solve'],['2x2','solve'],['3x3','save'],['2x2','save'],['pyraminx','save']].map(async([z,way])=>{const g=await open(),a=g.p,cube=await cubeOf(a,z),order=sideOrder(cube.length),where=z+' '+way;
  const begin=async p=>{await p.evaluate(([z,way])=>cubeHost.go(way==='save'?'myScrambles':'solve',{puzzle:z}),[z,way]);if(way==='save')await p.click('.cs-shelf [data-action=enterPuzzle]');await p.waitForSelector('.cs-enter main[data-page=ways]');await pressIn(p,'colours')};
  const ready=async p=>{for(let n=0;n<30&&!await p.locator('.cs-enter [data-action=yes]').count();n++){if(await p.locator('.cs-enter [data-action=check]').count())await pressIn(p,'check');else await ink(p,cube[+await p.getAttribute('.cs-enter .cs-sq.on','data-at')])}};
  await begin(a);await typeSides(a,cube);await ready(a);if(way==='save'){await pressIn(a,'yes');await a.waitForSelector('.cs-enter main[data-page=name]');await a.fill('.cs-enter form input','From A')}
  // The other window has the same one, starts it again and puts seven new ones in.
  const b=await a.context().newPage();b.setDefaultTimeout(12000);await b.goto(a.url());await b.waitForSelector('.newHome .ch-door');await begin(b);await pressIn(b,'restart');await b.click('#ok');const next=Object.keys(z==='pyraminx'?{G:1,R:1,B:1,Y:1}:{U:1,R:1,F:1,D:1,L:1,B:1});for(let n=0;n<7;n++)await ink(b,next[n%next.length]);const seven=await labels(b);assert.equal(await b.evaluate(()=>CubeEnter.unkept()),false);
  if(way==='save')await a.click('.cs-enter form .pill');else await pressIn(a,'yes');await a.waitForSelector(way==='save'?'.cs-shelf main[data-entry]':'#solveHost >> text=Show me the turns',{timeout:60000});
  assert.equal(await b.evaluate(()=>CubeEnter.unkept()),false,where);await b.reload();await b.waitForSelector('.newHome .ch-door');await begin(b);assert.equal(await labels(b),seven,where);await g.done()}))},
 'a restart that couldn’t be written down never brings the old colours back':async()=>{await Promise.all(all.map(async z=>{const g=await open(),{p}=g,cube=await cubeOf(p,z),order=sideOrder(cube.length),letters=z==='pyraminx'?'GRBY':'URFDLB';
  // The Pyraminx keeps its colours beside its game, which must still be there.
  const game={game:{mix:['R','U'],turns:[],ms:5}};if(z==='pyraminx')await p.evaluate(v=>{const k=Object.keys({...localStorage}).find(k=>/game\.pyraminx/.test(k))||'cubeQuest.game.pyraminx.pyraminx.v1';localStorage.setItem(k,JSON.stringify({version:1,draft:'?'.repeat(36),at:0,...v}))},game);
  await p.evaluate(()=>{const was=Storage.prototype.setItem,out=Storage.prototype.removeItem,no=()=>{if(window.full)throw new DOMException('full','QuotaExceededError')};Storage.prototype.setItem=function(k,v){no();return was.call(this,k,v)};Storage.prototype.removeItem=function(k){no();return out.call(this,k)}});
  await g.from(z);await pressIn(p,'colours');for(const c of letters.slice(0,3))await ink(p,c);
  await p.evaluate(()=>{window.full=true});await pressIn(p,'restart');await ink(p,letters[3]);assert.equal(await p.evaluate(()=>CubeEnter.unkept()),true,z);
  const filled=()=>p.locator('.cs-enter .cs-grid [data-at]').evaluateAll((l,z)=>l.map(n=>n.getAttribute('aria-label').split(/[, ]+/).pop()).filter(w=>/^(white|red|green|yellow|orange|blue)$/i.test(w)),z),centre=z==='3x3'?1:0;
  assert.equal((await filled()).length,1+centre,z+' only the new one');await p.evaluate(()=>{window.full=false});await ink(p,letters[0]);assert.equal((await filled()).length,2+centre,z+' still only the new ones');assert.equal(await p.evaluate(()=>CubeEnter.unkept()),false,z);
  const two=await labels(p);await p.reload();await p.waitForSelector('.newHome .ch-door');await g.from(z);await pressIn(p,'colours');assert.equal(await labels(p),two,z);
  if(z==='pyraminx')assert.deepEqual(await p.evaluate(()=>{const k=Object.keys({...localStorage}).filter(k=>/pyraminx/.test(k)&&/"mix"/.test(localStorage[k]));return k.map(k=>JSON.parse(localStorage[k]).game.mix)}),[['R','U']]);await g.done()}))},
 'wide turns are taken and saved as side turns, never x, y or z':async()=>{const g=await open(),{p}=g;
  // Checked against a cube turned in space: every sticker has a place and a way it faces.
  const bad=await p.evaluate(()=>{
   const N={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
   const row={U:[[1,0,0],[0,0,1]],R:[[0,0,-1],[0,-1,0]],F:[[1,0,0],[0,-1,0]],D:[[1,0,0],[0,0,-1]],L:[[0,0,1],[0,-1,0]],B:[[-1,0,0],[0,-1,0]]};
   const start=[...'URFDLB'].flatMap(f=>Array.from({length:9},(_,i)=>({c:f,n:N[f],p:N[f].map((v,k)=>v+(i%3-1)*row[f][0][k]+((i/3|0)-1)*row[f][1][k])})));
   const quarter=(v,a)=>{const d=dot(v,a),x=cross(v,a);return v.map((_,i)=>a[i]*d+x[i])};
   const turn=(s,m)=>{const a=N[m[0]],wide=m[1]==='w',n=m.includes('2')?2:m.includes("'")?3:1;for(let k=0;k<n;k++)s=s.map(q=>dot(q.p,a)>=(wide?0:1)?{c:q.c,n:quarter(q.n,a),p:quarter(q.p,a)}:q);return s};
   const show=s=>{const at=(n,p)=>s.find(q=>n.every((v,i)=>v===q.n[i])&&p.every((v,i)=>v===q.p[i])).c;
    // Held again with its white centre on top and its green one in front.
    const up=s.find(q=>q.c==='U'&&q.p.every((v,i)=>v===q.n[i])).n,front=s.find(q=>q.c==='F'&&q.p.every((v,i)=>v===q.n[i])).n,right=cross(up,front),to=v=>v[0]===undefined?v:[0,1,2].map(i=>right[i]*v[0]+up[i]*v[1]+front[i]*v[2]);
    return start.map(q=>at(to(q.n),to(q.p))).join('')};
   const game=c=>CubeCheck.replay(CubeCheck.solved,CubeLibrary.read(c).plain||c),out=[],sides='URFDLB',pick=a=>a[Math.floor(Math.random()*a.length)];
   // The saved cube calls red the front, so the same turns go through the reader both ways round.
   for(let k=0;k<300;k++){const moves=Array.from({length:12},()=>pick(sides)+pick(['','','w'])+pick(['',"'",'2']));if(!moves.some(m=>m.includes('w')))moves.push('Rw');
    const r=CubeLibrary.read(moves.join(' '));if(r.error){out.push(r.error);continue}
    if(!/^([URFDLB][2']?( |$))+$/.test(r.plain)||/(^| )([URFDLB])[2']? \2/.test(r.plain))out.push('not plain '+r.plain);
    if(show(moves.reduce(turn,start))!==show(r.plain.split(' ').reduce(turn,start)))out.push(moves.join(' ')+' → '+r.plain);
    if(CubeLibrary.read(r.plain).cube!==r.cube)out.push('cube')}
   return [...new Set(out)].slice(0,4)});assert.deepEqual(bad,[]);
  const read=t=>p.evaluate(t=>{const r=CubeLibrary.read(t);return r.error||r.plain||'as it is'},t);
  assert.equal(await read('Rw U R'),'L F R');assert.equal(await read("R U RW'"),"R U L'");assert.equal(await read("L' Rw"),'stillSolved');assert.equal(await read('L Rw U'),'L2 F');assert.equal(await read('R U F'),'as it is');for(const t of ['r U','x R','R y','M','R Rw3','3Rw U'])assert.equal(await read(t),'badTurn',t);
  await g.save('3x3');await choose(p,'3x3');await pressIn(p,'moves');await p.fill('.cs-enter textarea','Rw U R');assert.match(await g.text(),/the same scramble: L F R/);await p.fill('.cs-enter form input','Wide');await p.click('.cs-enter form .pill');await p.waitForSelector('.cs-shelf main[data-entry]');await p.locator('.cs-shelf main button:has-text("Scramble"),.cs-shelf main summary:has-text("Scramble")').first().click();assert.match((await p.innerText('.cs-shelf main')).replace(/\s+/g,' '),/L ?F ?R/);assert.doesNotMatch(await p.evaluate(()=>localStorage.getItem('cubeQuest.scrambles.more.v1')+localStorage.getItem('cubeQuest.scrambles.v1')),/Rw|Uw/);
  await g.home();await g.save('2x2');await pressIn(p,'moves');await p.fill('.cs-enter textarea','Rw U');assert.match(await g.text(),/1 · Rw/);await g.done()},
 'a puzzle whose files come late doesn’t spoil the one they’ve moved on to':async()=>{for(const [late,then] of [['pyraminx','2x2'],['pyraminx','3x3'],['2x2','3x3'],['2x2','pyraminx']]){const g=await open(),{p}=g;
  // The late one's files are held back until the other is up.
  const from=['3x3','2x2','pyraminx'].find(z=>z!==late&&z!==then);await g.from(from);await pressIn(p,'colours');
  await p.evaluate(late=>{const hold=new Promise(r=>window.letGo=r),L=window.PyraminxLessons;if(late==='pyraminx')window.PyraminxLessons={...L,load:async()=>{await hold;return L.load()}}},late);
  if(late==='2x2')await p.route('**/two/*.mjs',async r=>{await p.evaluate(()=>window.letGo2??=0);await held2;await r.continue()});let go2;const held2=new Promise(r=>go2=r);
  await p.evaluate(([late,then])=>{const press=z=>document.querySelector('.cs-enter').firstChild.shadowRoot.querySelector('[data-action="puzzle-'+z+'"]').click();press(late);press(then)},[late,then]);
  await p.waitForSelector(`.cs-enter main[data-page=colours][data-puzzle="${then}"] .cs-sq`);await p.evaluate(()=>letGo());go2();await p.waitForTimeout(400);
  assert.equal(await g.on(),then);const cube=await cubeOf(p,then);for(const i of sideOrder(cube.length))await ink(p,cube[i]);if(await p.locator('.cs-enter [data-action=check]').count())await pressIn(p,'check');for(let n=0;n<30&&await p.locator('.cs-enter .cs-sq.on').count();n++)await ink(p,cube[+await p.getAttribute('.cs-enter .cs-sq.on','data-at')]);await p.waitForSelector('.cs-enter [data-action=yes]');
  await choose(p,late);await typeSides(p,await cubeOf(p,late),0,2);assert.match(await labels(p),/empty/);await g.done()}},
 'a colour tapped while the next puzzle is still coming doesn’t go on the wrong one':async()=>{const g=await open(),{p}=g;await g.from('3x3');await pressIn(p,'colours');await p.click('.cs-enter [data-ink=R]');const was=await labels(p);
  await p.evaluate(()=>{const L=window.PyraminxLessons,hold=new Promise(r=>window.letGo=r);window.PyraminxLessons={...L,load:async()=>{await hold;return L.load()}};const r=document.querySelector('.cs-enter').firstChild.shadowRoot,red=r.querySelector('[data-ink=R]'),sticker=r.querySelectorAll('.cs-sq')[5];r.querySelector('[data-action="puzzle-pyraminx"]').click();red.click();sticker.click();red.click()});
  await p.evaluate(()=>letGo());await p.waitForSelector('.cs-enter main[data-puzzle=pyraminx] .cs-sq');assert(!/red|white/.test(await labels(p)));assert.equal(await p.locator('.cs-enter [data-action=restart]').count(),0,'nothing has been put in on any side');await choose(p,'3x3');assert.equal(await labels(p),was);await g.done()},
 'a slow save clears only what it saved':async()=>{for(const way of ['colours','moves','edited']){const g=await open(),{p}=g;await p.route('**/pyraminx/saved.js',async r=>{const a=await r.fetch();await r.fulfill({response:a,body:(await a.text()).replace('async mixFor(cube){','async mixFor(cube){await window.holdMix;')})});await p.reload();await p.waitForSelector('.newHome .ch-door');
  await p.evaluate(()=>{window.holdMix=new Promise(r=>window.letGo=r)});const cube=await cubeOf(p,'pyraminx');await g.save('pyraminx');
  await enterColours(p,'pyraminx',cube);await p.fill('.cs-enter form input','Slow');await p.click('.cs-enter form .pill');await pressIn(p,'back');
  let was;if(way==='colours'){await choose(p,'2x2');await typeSides(p,await cubeOf(p,'2x2'),0,3);was=await labels(p)}
  else if(way==='moves'){await pressIn(p,'back');await pressIn(p,'moves');await choose(p,'2x2');await p.fill('.cs-enter textarea',mixes['2x2'])}
  // They've gone back and changed the one that's being saved.
  else{await p.waitForSelector('.cs-enter [data-action=yes]');await p.click('.cs-enter [data-action=no]');await p.click('.cs-enter .cs-sq >> nth=0');await ink(p,'GRBY'.split('').find(c=>c!==cube[sideOrder(36)[0]]));was=await labels(p)}
  await p.evaluate(()=>letGo());await p.waitForFunction(()=>PyraminxSaved.shelf(localStorage).list().length===1);await p.waitForTimeout(200);
  if(way==='moves')assert.equal(await p.inputValue('.cs-enter textarea'),mixes['2x2']);else assert.equal(await labels(p),was,way);
  if(way==='colours'){await ink(p,'U');assert.notEqual(await labels(p),was);await choose(p,'pyraminx');assert.doesNotMatch(await labels(p),/red|blue|green|yellow/,'what was saved is cleared')}
  else if(way==='edited'){await ink(p,'G');assert.equal((await labels(p)).match(/empty/g),null,'and nothing else is lost')}await g.done()}},
 'moves that can’t be are pointed out, and a solved one isn’t saved':async()=>{const g=await open(),{p}=g;await g.save('2x2');await pressIn(p,'moves');
  for(const z of all){await choose(p,z);await p.fill('.cs-enter textarea','U X');assert.match(await g.text(),/2 · X/,z);assert(!await p.isEnabled('.cs-enter form .pill'));await p.fill('.cs-enter textarea',"U U'");assert(!await p.isEnabled('.cs-enter form .pill'),z);await p.fill('.cs-enter textarea',mixes[z]);assert(await p.isEnabled('.cs-enter form .pill'))}await g.done()},
 'colours that can’t be real are explained, and a wrong one can be put right':async()=>{const g=await open(),{p}=g;await g.from('2x2');for(const z of ['2x2','pyraminx']){await choose(p,z);if(await p.locator('.cs-enter main[data-page=ways]').count())await pressIn(p,'colours');const cube=await cubeOf(p,z),order=sideOrder(cube.length),at=order.at(-1),wrong=(z==='2x2'?'URFDLB':'GRBY').split('').find(c=>c!==cube[at]);
   await typeSides(p,cube,0,-1);await ink(p,wrong);if(z==='pyraminx')await pressIn(p,'check');await p.waitForSelector('.cs-enter [role=alert]');await p.click('.cs-enter .cs-steps button:last-child');await p.click('.cs-enter .cs-sq[data-at="'+at+'"]');await ink(p,cube[at]);if(await p.locator('.cs-enter [data-action=check]').count())await pressIn(p,'check');await p.waitForSelector('.cs-enter [data-action=yes]')}await g.done()},
 'every page fits a small phone in every language':async()=>{await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({lang,width:320,height:568}),{p}=g,fits=async w=>{const bad=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth&&'page',...[...document.querySelector('.cs-enter').firstChild.shadowRoot.querySelectorAll('button,p,h1,b,small')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent)].filter(Boolean));assert.deepEqual(bad,[],lang+' '+w);if(lang)assert.doesNotMatch(await g.text(),/Type|colour|Save|puzzle|facing/,lang+' '+w)};
   await g.save('3x3');for(const z of all){await choose(p,z);await fits(z);await pressIn(p,'moves');await fits(z+' moves');await pressIn(p,'back');await pressIn(p,'colours');await fits(z+' colours');await pressIn(p,'back')}await g.done()}))}
};
let failed=0;for(const [name,run] of Object.entries(tests).filter(([n])=>n.includes(process.env.ONLY||'')))try{await run();console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,700))}
await browser.close();server.close();console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
