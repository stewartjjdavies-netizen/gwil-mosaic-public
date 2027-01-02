// Mosaics for the Pyraminx: every face and the fewest turns to it, the saves, then the pages in the real game. Run: node tests/mosaic-pyraminx.mjs. ONLY=<part of a name> runs some of it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
await import('../games/mosaic-pyraminx.js');const M=globalThis.CubeMosaicPyraminx;import * as F from '../games/mosaic-pyraminx-faces.mjs';import {solved,moves,turn,apply,permutation,stickers} from '../pyraminx/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html',key='cubeQuest.game.mosaics.pyraminx.v1';
const open=async({seed={},width=390,lang}={})=>{const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await context.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&errors.push(m.text()));
 await p.addInitScript(([seed,lang])=>{if(sessionStorage.seeded)return;sessionStorage.seeded=1;localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}));for(const k in seed)localStorage.setItem(k,JSON.stringify(seed[k]))},[seed,lang]);
 const go=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');assert.equal(await p.evaluate(()=>cubeHost.go('mosaics',{puzzle:'pyraminx'})),true);await p.waitForSelector('.mosaicShelf')};await go();
 const tap=a=>p.click('#solo [data-act="'+a+'"]'),saved=()=>p.evaluate(k=>JSON.parse(localStorage[k]||'null'),key),turn=async m=>{await p.click('#solo [data-turn="'+m+'"]');await p.waitForTimeout(25)},goal=async()=>(await p.getAttribute('.mosaicGoal svg','aria-label')).replaceAll(' ',''),make=async other=>{const s=await goal();for(const m of F.make(s,other).moves)await turn(m);await p.waitForSelector('#solo [data-act=picture]');return s};
 // The middle of one of the puzzles in the picture, tapped.
 const at=async(id,k)=>{const c=await p.locator('.mosaicBoard canvas').boundingBox(),ps=F.shapes[id].flatMap(t=>t.ps),x=ps.map(v=>v[0]),y=ps.map(v=>v[1]),l=Math.min(...x),t=Math.min(...y),w=Math.max(...x)-l,h=Math.max(...y)-t,[a,b]=F.shapes[id][k].mid;await p.mouse.click(c.x+c.width*(.01+.98*(a-l)/w),c.y+c.height*(.01+.98*(b-t)/h))};
 return {p,go,tap,saved,turn,goal,make,at,done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const names=Object.keys(M.art),faceOf=(id,k)=>M.art[id].slice(k*9,k*9+9);
const tests={
 'each triangle count is offered and a change cannot leave an empty shelf':async()=>{
  const g=await open(),p=g.p,level=p.locator('.mosaicLevel'),before=await g.saved();
  assert.deepEqual(await p.locator('.mosaicSizes button').allTextContents(),['All','6','36','96']);
  for(const n of [6,36,96]){
   await g.tap('size'+n);
   assert.deepEqual(await p.locator('.mosaicShelf button b').allTextContents(),names.filter(k=>F.shapes[k].length===n).map(k=>M.words[k].split('|')[0]))
  }
  await g.tap('size6');await level.selectOption('0');await g.tap('size96');
  assert.equal(await level.inputValue(),'-1');assert.equal(await p.locator('.mosaicShelf button').count(),36);
  assert.deepEqual(await g.saved(),before);
  await g.tap('size36');await p.locator('.mosaicShelf button').first().click();
  assert.equal((await g.saved()).now,'yacht');await g.done()
 },
 'old sizes are only reachable through a player’s earlier builds':async()=>{
  const k=M.piecesOf('star').find(v=>!M.plain(v)),old={version:1,now:'star',pics:{star:{[k]:M.least.get(k)}}};
  const g=await open({seed:{[key]:old}}),p=g.p;
  assert.equal(await p.locator('.mosaicShelf button').count(),108);
  assert.equal(await p.locator('.mosaicShelf button b',{hasText:/^Star$/}).count(),0);
  await g.tap('carry');assert.match(await p.innerText('.gameUsed'),/Star[^]*[0-9]+ \/ 48/);
  await g.tap('choose');await g.tap('pic0');await g.tap('choose');
  await p.click('.gamePage details summary');await g.tap('earlier0');
  assert.deepEqual(await g.saved(),old);await g.done()
 },
 'three collections have unique designs, connected along edges, with the original matching ids':()=>{
  assert.deepEqual([...new Set(names.map(id=>M.art[id].length/9))],[6,36,96]);
  for(const n of [6,36,96])assert.equal(names.filter(id=>M.art[id].length===9*n).length,36);
  for(const id of ['pinwheel','sun','cube','petals','kite','waves','gem','fish','ladybird'])assert(names.includes(id));
  assert.equal(new Set(Object.values(M.art)).size,names.length);
  const outlines={6:new Set(),36:new Set(),96:new Set()};
  for(const id of names){
   const tiles=F.shapes[id],points=tiles.map(t=>t.ps.map(p=>p.map(v=>Math.round(v*1e6)).join(',')));
   {
    // Compare shapes independently of the grid origin and the sticker colours.
    const x=Math.min(...tiles.map(t=>t.mid[0])),y=Math.min(...tiles.map(t=>t.mid[1]));
    outlines[tiles.length].add(tiles.map(t=>[Math.round((t.mid[0]-x)*1e6),Math.round((t.mid[1]-y)*1e6),t.up].join(',')).sort().join('/'))
   }
   assert.equal(new Set(points.map(p=>p.slice().sort().join('/'))).size,tiles.length,id);
   const connected=new Set([0]);
   for(const i of connected)points.forEach((q,j)=>{if(q.filter(v=>points[i].includes(v)).length===2)connected.add(j)});
   assert.equal(connected.size,tiles.length,id);
   assert(M.piecesOf(id).some(k=>!M.plain(k)),id)
  }
  assert.deepEqual([6,36,96].map(n=>outlines[n].size),[13,15,13])
 },
 'every word is in all five languages':()=>{for(const [k,v] of Object.entries(M.words)){const w=v.split('|');assert.equal(w.length,5,k);assert(w.every(x=>x.trim()),k);const marks=s=>(s.match(/\{\d\}/g)||[]).sort().join();for(const x of w)assert.equal(marks(x),marks(w[0]),k)}for(const id of names)assert(M.words[id],id)},
 'the pictures fit their shapes, and every face in them can be made, whichever way round the colours go':()=>{
  for(const id of names){const shape=F.shapes[id];assert.match(M.art[id],new RegExp('^[YBRG]{'+shape.length*9+'}$'),id);for(let k=0;k<shape.length;k++)for(const other of [false,true]){const s=faceOf(id,k),w=F.make(s,other);assert(w,id+k);assert(F.shows(apply(w.goal,w.moves),s));
   // A solved one with the colours going that way round, held some way.
   assert([0,9,18,27].every(i=>w.goal.slice(i,i+9)===w.goal[i].repeat(9)));const p=[0,9,18,27].map(i=>'YBRG'.indexOf(w.goal[i])),odd=p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>y<x).length,0)%2;assert.equal(odd,+other);if(M.plain(s))assert.equal(w.moves.length,0);else assert.equal(M.least.get(M.same(s)),Math.min(F.make(s).moves.length,F.make(s,true).moves.length))}}},
 'a face turned round is the same face':()=>{const key=cs=>cs.map(c=>c.join('')).sort().join('/'),place=F.face.map(s=>key(s.corners));assert.deepEqual(M.spin,F.face.map(s=>place.indexOf(key(s.corners.map(([a,b,c,d])=>[b,c,a,d])))));for(const k of M.least.keys()){assert.equal(M.same(k),k);const r=M.spin.map(i=>k[i]).join('');assert.equal(M.same(r),k);assert.equal(F.make(r).moves.length,F.make(k).moves.length);assert.equal(F.make(r,true).moves.length,F.make(k,true).moves.length);const w=F.make(k);assert(F.shows(apply(w.goal,w.moves),r))}},
 'the fewest big turns to a face really are the fewest':()=>{
  // Where the front's six stickers that aren't points come from. A turn put before the others moves only those, so there are few enough to go through them all.
  const perms=moves.filter(m=>'ULRB'.includes(m[0])).map(permutation),best=new Map(),seen=new Set([F.front.join()]);let edge=[F.front];
  for(let n=0;edge.length;n++){const next=[];for(const from of edge){const look=from.map(i=>solved[i]).join('');if(!best.has(look))best.set(look,n);for(const p of perms){const q=from.map(i=>p[i]),k=q.join();if(!seen.has(k)){seen.add(k);next.push(q)}}}edge=next}
  assert.equal(seen.size,25920);assert.equal(best.size,Object.keys(F.table).length);for(const [look,n] of best)assert.equal(F.table[look]?.length,n,look)},
 'and so are the fewest with the points, as far as four turns':()=>{
  const first=new Map();let edge=[solved];const seen=new Set(edge),faces=[0,1,2,3].map(f=>stickers.filter(s=>s.face===f)),key=cs=>cs.map(c=>c.join('')).sort().join('/');
  // Each side read as if it were the front: the other three corners go to the front's three, the right way round.
  const place=F.face.map(s=>key(s.corners.map(c=>c.slice(0,3)))),order=f=>{const rest=[0,1,2,3].filter(v=>v!==f);return [rest,[rest[0],rest[2],rest[1]]].map(o=>faces[f].map(s=>place.indexOf(key(s.corners.map(c=>o.map(v=>c[v])))))).find((map,i)=>{const p=[...(i?[rest[0],rest[2],rest[1]]:rest),f],odd=p.reduce((n,x,j)=>n+p.slice(j+1).filter(y=>y<x).length,0)%2;return !odd})},orders=[0,1,2,3].map(order);
  for(let n=0;n<=4;n++){const next=[];for(const cube of edge){for(let f=0;f<4;f++){const look=Array(9);faces[f].forEach((s,i)=>{look[orders[f][i]]=cube[s.id]});const k=M.same(look.join(''));if(!first.has(k))first.set(k,n)}if(n<4)for(const m of moves){const c=turn(cube,m);if(!seen.has(c)){seen.add(c);next.push(c)}}}edge=next}
  const flip=F.face.map(s=>place.indexOf(key(s.corners.map(([a,b,c])=>[a,c,b]))));for(const k of M.least.keys()){assert.equal(first.get(k)??5,Math.min(F.make(k).moves.length,5),k);assert.equal(first.get(M.same(flip.map(i=>k[i]).join('')))??5,Math.min(F.make(k,true).moves.length,5),k)}assert([...M.least.values()].filter(n=>n<5).length>60)},
 'saves are cleaned, and two are joined to the better of each':()=>{const [k]=M.piecesOf('pinwheel').filter(v=>!M.plain(v)),n=M.least.get(k),[j,l]=[...new Set(M.piecesOf('star'))].filter(v=>!M.plain(v)),m=v=>M.least.get(v);
  const a={version:1,now:'pinwheel',pics:{pinwheel:{[k]:n+3},star:{[j]:m(j)}}},b={version:1,now:'star',pics:{pinwheel:{[k]:n},star:{[l]:m(l)+1}},other:true},both={version:1,now:'pinwheel',pics:{pinwheel:{[k]:n},star:{[j]:m(j),[l]:m(l)+1}}};assert.deepEqual(M.join(a,b),both);assert.deepEqual(M.join(both,b),both);assert.deepEqual(M.join(b,a),{...both,now:'star',other:true});assert.deepEqual(M.join(null,b),b);assert.equal(M.join(null,undefined),null);
  assert.deepEqual(M.read({version:1,now:'<x>',other:'yes',pics:{pinwheel:{[k]:n-1,BBBBBBBBB:1,[j]:9,x:1},star:{[j]:'3'},'a b':{[k]:n},later:{[k]:n}}}),{version:1,now:'',pics:{later:{[k]:n}}});assert.deepEqual(M.read({version:2,pics:a.pics}).pics,{});assert.equal(M.note({version:1,now:'later',pics:{later:{[k]:n}}}),'');assert.equal(M.note(b),M.piecesOf('star').filter(v=>M.plain(v)||v===l).length+' / 48')},
 'a picture can be built to the end, and it’s kept, backed up and put back':async()=>{const g=await open(),p=g.p;assert.equal(await p.locator('.mosaicShelf button').count(),names.length);assert.match(await p.innerText('.mosaicStand'),/card and tape it/);await g.tap('pic1');let n=0;await g.tap('next');for(;;){await g.make();n++;assert.match(await p.innerText('.gameHead'),/That’s it![^]*Fewest turns!/);if(!await p.locator('#solo [data-act=next]').count())break;await g.tap('next')}
  await g.tap('picture');assert.match(await p.innerText('.gamePage'),/36 \/ 36[^]*You built it!/);const s=await g.saved(),kinds=Object.keys(s.pics.yacht);assert.equal(kinds.length,n);const sum=kinds.reduce((a,k)=>a+F.make(k).moves.length,0);assert.match(await p.innerText('.gamePage'),new RegExp('in '+sum+' turns. The fewest possible is '+sum));assert.match(await p.innerText('.mosaicStand'),/point down/);
  const file=await p.evaluate(()=>savedProgress.backup());assert.deepEqual(file.games['mosaics@pyraminx'],s);assert.equal(file.games['mosaics@2x2'],undefined);await p.evaluate(async f=>{localStorage.removeItem('cubeQuest.game.mosaics.pyraminx.v1');await savedProgress.restore(f)},file);assert.deepEqual(await g.saved(),s);
  await g.go();assert.equal(await p.locator('[data-act=carry]').count(),0);assert.match(await p.innerText('[data-act=pic1]'),/✓/);assert.equal(await p.evaluate(()=>cubeHost.note('mosaics','pyraminx')),'✓ 36 / 36');await g.done()},
 'one that’s tapped opens, undo is free, watching doesn’t count, and the best try stays':async()=>{const g=await open(),p=g.p;await g.tap('pic2');const k=M.piecesOf('fish').findIndex(v=>!M.plain(v)&&F.make(v).moves.length===2),flat=M.piecesOf('fish').findIndex(M.plain);
  await g.at('fish',flat);assert.equal(await p.locator('.mosaicGoal').count(),0,'one colour is there already');await g.at('fish',k);const s=faceOf('fish',k),id=M.same(s);assert.equal(await g.goal(),s);
  await g.tap('show');await p.waitForSelector('#solo [data-act=try]');assert.deepEqual((await g.saved()).pics,{});await g.tap('try');await g.turn('u');assert.match(await p.innerText('.gameUsed'),/Moves 1/);await p.click('[data-do=undo]');await p.waitForTimeout(60);assert.match(await p.innerText('.gameUsed'),/Moves 0/);
  await g.turn('b');await g.turn("b'");await g.make();const row=()=>g.saved().then(v=>v.pics.fish[id]);assert.equal(await row(),4);assert.doesNotMatch(await p.innerText('.gameHead'),/Fewest turns!/);await g.tap('picture');const filled=M.piecesOf('fish').filter(v=>M.plain(v)||v===id).length;assert.match(await p.innerText('.gameUsed'),new RegExp(filled+' / 96'));
  await g.at('fish',k);await g.make();assert.equal(await row(),2);await g.go();assert.match(await p.innerText('[data-act=carry]'),new RegExp('Fish · '+filled+' / 96'));assert.equal(await p.evaluate(()=>cubeHost.note('mosaics','pyraminx')),filled+' / 96');assert.equal(await p.evaluate(()=>cubeHost.note('mosaics','2x2')+cubeHost.note('mosaics','3x3')),'');await g.done()},
 'one with its colours the other way round has turns of its own, and that’s remembered':async()=>{const g=await open(),p=g.p;await g.tap('pic0');await g.tap('next');await g.tap('show');await p.waitForSelector('#solo [data-act=other]');const s=await g.goal(),say=()=>p.innerText('.gameFoot'),name={Y:'yellow',B:'blue',R:'red',G:'green'},told=async other=>{const w=F.make(s,other),t=await say();assert(t.includes(w.moves.join(' ').replaceAll("'",'′')));assert(t.includes(name[w.goal[27]]+' in front and '+name[w.goal[0]]+' underneath'));assert(t.includes('The right side should be '+name[w.goal[9]]))};
  await told(false);await g.tap('other');await p.waitForSelector('#solo [data-act=other]');await told(true);assert.equal((await g.saved()).other,true);await g.tap('try');await g.make(true);assert.match(await p.innerText('.gameHead'),/Fewest turns!/);await g.go();await g.tap('pic1');await g.tap('next');await g.make(true);await g.tap('next');await g.tap('show');await p.waitForSelector('#solo [data-act=other]');await g.tap('other');await p.waitForSelector('#solo [data-act=other]');assert.equal((await g.saved()).other,undefined);assert.equal(Object.keys((await g.saved()).pics).length,2);await g.done()},
 'one made in fewer turns with its colours the other way round is kept, and nothing untrue is said about the fewest':async()=>{const row=Object.fromEntries([...new Set(M.piecesOf('fish'))].filter(k=>!M.plain(k)).map(k=>[k,F.make(k,true).moves.length])),sum=o=>Object.values(o).reduce((a,n)=>a+n,0),all={version:1,now:'fish',pics:{fish:row}};assert(Object.keys(row).some(k=>row[k]<F.make(k).moves.length));assert.deepEqual(M.read(all),all);
  const low=Object.fromEntries(Object.keys(row).map(k=>[k,M.least.get(k)]));for(const [other,r] of [[true,row],[false,low]]){const g=await open({seed:{[key]:{...all,pics:{fish:r},...other?{other}:{}}}}),p=g.p;await g.tap('pic2');const t=await p.innerText('.gamePage');assert(t.includes('in '+sum(r)+' turns.'));assert.equal(t.includes('The fewest possible is '+sum(r)+'.'),other);assert.equal(/fewest/.test(t),other);await g.done()}},
 'leaving part-way, or while it’s showing the turns, changes nothing':async()=>{const g=await open(),p=g.p;await g.tap('pic3');await g.tap('next');await g.turn('U');await p.click('[data-do=gameBack]');await p.waitForSelector('.mosaicBoard');await g.tap('next');await g.tap('show');await p.click('[data-do=gameBack]');await p.waitForSelector('.mosaicBoard');await p.waitForTimeout(900);assert(await p.isVisible('.mosaicBoard'));assert.deepEqual((await g.saved()).pics,{});await p.click('[data-do=gameBack]');await p.waitForSelector('.mosaicShelf');await p.click('[data-do=gameBack]');await p.waitForSelector('.newHome .ch-door');await g.done()},
 'two tabs keep everything, and nothing of the 2×2’s or the 3×3’s changes':async()=>{const two={version:1,now:'6:heart',pics:{'6:heart':{RRRW:3}}},g=await open({seed:{'cubeQuest.game.mosaics.2x2.v1':two}}),p=g.p,rest=()=>p.evaluate(k=>JSON.stringify(Object.keys(localStorage).filter(v=>v!==k&&!v.startsWith('csp.')).sort().map(v=>[v,localStorage[v]])),key),was=await rest(),b=await p.context().newPage();await g.tap('pic1');await b.goto(url);await b.waitForSelector('.newHome .ch-door');const k=[...new Set(M.piecesOf('fish'))].find(v=>!M.plain(v)),n=M.least.get(k);
  await b.evaluate(([key,k,n])=>localStorage.setItem(key,JSON.stringify({version:1,now:'fish',pics:{fish:{[k]:n}}})),[key,k,n]);await g.tap('next');await g.make();const s=await g.saved();assert.equal(s.pics.fish[k],n);assert.equal(Object.keys(s.pics.yacht).length,1);assert.equal(s.now,'yacht');assert.equal(await rest(),was);await g.done()},
 'every page fits a small phone in every language':async()=>{for(const lang of [undefined,'cy','es','zh','ja']){const g=await open({width:320,lang}),p=g.p,fits=async()=>{assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,lang);if(lang)assert.doesNotMatch(await p.innerText('#solo .questPanel, #solo'),/triangle|Build a picture|Show me|in front/)};await fits();await g.tap('pic5');await fits();await g.tap('next');await fits();await g.tap('show');await p.waitForSelector('#solo [data-act=try]');await fits();await g.tap('try');await g.make();await fits();await g.done()}}
};
let bad=0;const list=Object.entries(tests).filter(([n],i)=>n.includes(process.env.ONLY||'')&&(!process.env.PART||i%+process.env.PART.split('/')[1]===process.env.PART.split('/')[0]-1));
for(const [name,f] of list)try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+'\n'+(e.stack||e).toString().slice(0,1000))}
await browser.close();server.close();process.exit(bad?1:0);
