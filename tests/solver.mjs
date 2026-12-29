// Checks the background cube solver in a browser. Run: node tests/solver.mjs
// Needs Playwright with Chromium. Cubes come from fixed seeds, so a failure can be repeated.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',wasm:'application/wasm'};
let table='good',fetched=0;
const server=createServer(async(q,s)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1);
 if(!name){s.setHeader('Content-Type','text/html');return s.end('<!doctype html><p>test')}
 try{
  if(name.includes('..'))throw 0;let body=await readFile(new URL(name,root));
  if(name.endsWith('table.bin')){fetched++;if(table==='missing')throw 0;if(table==='damaged'){body=Buffer.from(body);body[body.length>>1]^=1}if(table==='short')body=body.subarray(0,body.length>>1)}
  s.setHeader('Content-Type',types[name.split('.').pop()]||'application/octet-stream');s.end(body)
 }catch{s.statusCode=404;s.end()}
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/';

// The test's own cube: stickers as places in space, turned by moving the points.
const F='URFDLB',dir={U:[0,1,0],D:[0,-1,0],R:[1,0,0],L:[-1,0,0],F:[0,0,1],B:[0,0,-1]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],add=(a,b,n=1)=>a.map((x,i)=>x+n*b[i]+0);
// For each face: the direction of its columns and of its rows, as laid out on the flat net.
const net={U:['R','F'],R:['B','D'],F:['R','D'],D:['R','B'],L:['F','D'],B:['L','D']};
const spots=[...F].flatMap(f=>Array.from({length:9},(_,i)=>({at:add(add(dir[f],dir[net[f][0]],i%3-1),dir[net[f][1]],(i/3|0)-1),out:dir[f]})));
const key=s=>s.at.join()+'|'+s.out.join(),where=new Map(spots.map((s,i)=>[key(s),i]));
// Clockwise seen from outside, about direction d.
const quarter=(v,d)=>{const along=dot(v,d),flat=add(v,d,-along);return add(cross(flat,d),d,along)};
const turn=(cube,move)=>{let out=[...cube];for(let n=move[1]==='2'?2:move[1]==="'"?3:1;n--;){const d=dir[move[0]],next=[...out];spots.forEach((s,i)=>{if(dot(s.at,d)===1)next[where.get(key({at:quarter(s.at,d),out:quarter(s.out,d)}))]=out[i]});out=next}return out.join('')};
const run=(cube,moves)=>moves.reduce(turn,cube),solved=[...F].map(f=>f.repeat(9)).join(''),done=cube=>[...F].every((_,i)=>new Set(cube.slice(9*i,9*i+9)).size===1);
// The same cube picked up and held another way.
const held=(cube,{U,F:front})=>{const right=cross(dir[U],dir[front]),move=v=>[dot(v,right),dot(v,dir[U]),dot(v,dir[front])],out=[];spots.forEach((s,i)=>{out[where.get(key({at:move(s.at),out:move(s.out)}))]=cube[i]});return out.join('')};
assert.equal(run(solved,["R","U","R'","U'"]).length,54);assert(done(run(solved,Array(6).fill(["R","U","R'","U'"]).flat())));assert(!done(run(solved,['R','U'])));
let seed=1;const R=n=>(seed=seed*48271%2147483647)%n;
const scramble=(s,n)=>{seed=s*7919+1;const out=[];let last;while(out.length<n){const f=F[R(6)];if(f===last||'URF'.indexOf(f)>=0&&'DLB'['URF'.indexOf(f)]===last)continue;last=f;out.push(f+['','2',"'"][R(3)])}return out};

const browser=await chromium.launch();let passed=0;
const open=async context=>{const page=await(context||await browser.newContext()).newPage();await page.goto(url);await page.evaluate(()=>{
 window.start=()=>{window.log=[];window.wait=new Map;const w=window.w=new Worker('solver/worker.js');w.onerror=e=>log.push({type:'crash',text:e.message});w.onmessage=e=>{log.push(e.data);if(e.data.id&&e.data.type!=='progress')wait.get(e.data.id)?.(e.data);if(e.data.type==='ready')window.isReady?.(e.data)};return new Promise(r=>{window.isReady=r;w.postMessage({type:'load'})})};
 let n=0;window.solve=(cube,more={})=>new Promise(r=>{const id=++n;window.lastId=id;wait.set(id,r);w.postMessage({type:'solve',id,cube,...more})})});return page};
const test=async(name,body)=>{try{await body();passed++;console.log('ok',name)}catch(e){console.log('FAIL',name,'\n ',e.stack.split('\n').slice(0,4).join('\n  '));process.exitCode=1}};
const page=await open(),first=await page.evaluate(()=>start());
const good=(cube,a,what)=>{assert.equal(a.type,'answer',what+' '+JSON.stringify(a));assert(done(run(cube,a.entered)),what+' as entered');assert(done(run(held(cube,a.hold),a.moves)),what+' as held');assert.equal(a.moves.length,a.entered.length)};

await test('the data loads and full coverage is reported',()=>{assert.equal(first.coverage,'exact',JSON.stringify(first));assert.equal(first.problem,undefined)});
await test('a solved cube needs no turns',async()=>{const a=await page.evaluate(c=>solve(c),solved);assert.deepEqual([a.moves,a.proven,a.excluded],[[],true,-1])});
await test('150 cubes never take more turns than they were given, up to 14',async()=>{
 const jobs=Array.from({length:150},(_,i)=>({n:1+i%14,s:100+i})).map(j=>({...j,cube:run(solved,scramble(j.s,j.n))}));
 const got=await page.evaluate(async jobs=>{const out=[];for(const j of jobs)out.push(await solve(j.cube));return out},jobs);
 got.forEach((a,i)=>{const what='seed '+jobs[i].s+' twists '+jobs[i].n;good(jobs[i].cube,a,what);assert(a.moves.length<=jobs[i].n,what+' took '+a.moves.length);assert(a.proven,what);assert(a.excluded>=a.moves.length-1,what)})
});
await test('well mixed cubes are solved, and only called proven when they are',async()=>{
 const cubes=Array.from({length:12},(_,i)=>run(solved,scramble(900+i,40)));
 const got=await page.evaluate(async cubes=>{const out=[];for(const c of cubes)out.push(await solve(c));return out},cubes);
 got.forEach((a,i)=>{good(cubes[i],a,'mixed '+i);assert(a.moves.length<=21);assert.equal(a.proven,a.excluded>=a.moves.length-1);if(a.moves.length>15)assert(!a.proven);if(!a.proven)assert.equal(a.excluded,14)})
});
await test('no back turns: at most two turns longer, and usually none at all',async()=>{
 const cubes=[4,8,11,30,30,30,30,30,30,30,30,30,30].map((n,i)=>run(solved,scramble(500+i,n)));
 const got=await page.evaluate(async cubes=>{const out=[];for(const c of cubes)out.push([await solve(c),await solve(c,{style:'noBack'})]);return out},cubes);
 got.forEach(([a,b],i)=>{good(cubes[i],b,'no back '+i);assert.equal(b.back,b.moves.filter(m=>m[0]==='B').length);assert(b.back<=a.back);assert(b.moves.length<=a.moves.length+2,a.moves.length+' became '+b.moves.length);if(!i)assert.equal(b.back,0)});
 // Some cubes have no such route. The answer then says how many back turns are left. Most mixed cubes do have one.
 assert(got.slice(3).filter(([,b])=>!b.back).length>=4,JSON.stringify(got.slice(3).map(([,b])=>b.back)))
});
await test('impossible cubes and bad input are refused',async()=>{
 const swap=(c,a,b)=>{const x=[...c];[x[a],x[b]]=[x[b],x[a]];return x.join('')},cycle=(c,a,b,d)=>{const x=[...c],t=x[a];x[a]=x[b];x[b]=x[d];x[d]=t;return x.join('')};
 const mixed=run(solved,scramble(77,20));
 // One flipped edge, one twisted corner, two swapped edges.
 const wrong=[swap(mixed,7,19),cycle(mixed,8,9,20),swap(swap(mixed,7,5),19,10)];
 for(const c of wrong)assert.equal((await page.evaluate(c=>solve(c),c)).reason,'impossible');
 for(const c of ['',null,solved.slice(1),solved.replace('U','R'),solved.replace('U','X'),swap(solved,4,13)])assert.equal((await page.evaluate(c=>solve(c),c)).reason,'format',String(c))
});
await test('a search can be cancelled and the next cube still gets its own answer',async()=>{
 const slow=run(solved,scramble(901,40)),next=run(solved,scramble(12,5));
 const [a,b,ms]=await page.evaluate(async([slow,next])=>{const t=performance.now(),a=solve(slow,{depth:17}),id=lastId;await new Promise(r=>setTimeout(r,900));w.postMessage({type:'cancel',id});const b=solve(next);return [await a,await b,performance.now()-t]},[slow,next]);
 assert.equal(a.reason,'cancelled');good(next,b,'after cancel');assert(b.moves.length<=5);assert(ms<4000,'took '+ms)
});
await test('cancelling late, or asking for the same cube again, spoils nothing',async()=>{
 const [a,b]=[910,911].map(n=>run(solved,scramble(n,40)));
 const r=await page.evaluate(async([a,b])=>{
  const first=solve(a,{depth:17}),id=lastId;await new Promise(r=>setTimeout(r,300));w.postMessage({type:'cancel',id});
  const second=solve(b),third=solve(a),out=[await first,await second,await third];
  // This request has already been answered. Its number can still be used again.
  w.postMessage({type:'cancel',id:out[2].id});out.push(await new Promise(r=>{wait.set(out[2].id,r);w.postMessage({type:'solve',id:out[2].id,cube:b,style:'noBack'})}));return out
 },[a,b]);
 assert.equal(r[0].reason,'cancelled');good(b,r[1],'second');good(a,r[2],'the first cube again');good(b,r[3],'same number again')
});
await test('looking further than 14 reports each length as it is ruled out',async()=>{
 const cube=run(solved,scramble(903,40)),a=await page.evaluate(async c=>{const a=await solve(c,{depth:15});return {...a,seen:log.filter(x=>x.type==='progress'&&x.id===a.id).map(x=>x.excluded)}},cube);
 good(cube,a,'deeper');assert.equal(a.seen.at(-1),Math.min(15,a.moves.length-1));assert.deepEqual(a.seen,[...a.seen].sort((x,y)=>x-y))
});
await test('a head start gives the same answer sooner, and only for exactly the same request',async()=>{
 const [cube,other]=[905,906].map(n=>run(solved,scramble(n,40)));
 const r=await page.evaluate(async([cube,other])=>{
  const nap=ms=>new Promise(r=>setTimeout(r,ms)),guess=(...cubes)=>w.postMessage({type:'guess',cubes}),quiet=log.length;
  guess(other,cube);await nap(4000);const said=log.length-quiet;
  const ready=await solve(cube),repeat=await solve(cube),deeper=await solve(cube,{depth:15}),gentle=await solve(cube,{style:'noBack'});return {said,ready,repeat,deeper,gentle}
 },[cube,other]);
 assert.equal(r.said,0,'a guess says nothing by itself');good(cube,r.ready,'ready');assert(r.ready.early);assert(r.ready.ms<50,'took '+r.ready.ms);
 // Asked again, it's still quick, but the head start has been used up.
 assert(!r.repeat.early&&r.repeat.ms<50);
 // A result from a lower guarantee is never passed off as a higher one.
 good(cube,r.deeper,'deeper');assert(!r.deeper.early);assert.equal(r.deeper.excluded,Math.min(15,r.deeper.moves.length-1));good(cube,r.gentle,'gentle');assert(!r.gentle.early)
});
await test('a guess in progress becomes the real request, and a wrong one is dropped',async()=>{
 const [a,b,c]=[907,908,909].map(n=>run(solved,scramble(n,40)));
 const r=await page.evaluate(async([a,b,c])=>{
  const nap=ms=>new Promise(r=>setTimeout(r,ms)),guess=(depth,...cubes)=>w.postMessage({type:'guess',cubes,depth});
  guess(17,a);await nap(300);const x=await solve(b);
  guess(15,c);await nap(300);const y=await solve(c,{depth:15}),seen=log.filter(m=>m.type==='progress'&&m.id===y.id).map(m=>m.excluded);
  // Likely, then not, then likely again, before the first has had time to stop.
  guess(15,b);await nap(300);guess(15,c);guess(15,b);await nap(4500);const back=await solve(b,{depth:15});
  guess(17,a);await nap(300);const z=solve(a,{depth:17}),id=lastId;await nap(200);w.postMessage({type:'cancel',id});return {x,y,seen,back,z:await z}
 },[a,b,c]);
 good(b,r.x,'after a wrong guess');assert(!r.x.early);assert(r.x.ms<3000,'took '+r.x.ms);
 good(c,r.y,'taken over');assert(r.y.early);assert.equal(r.seen.at(-1),r.y.excluded);assert.equal(r.z.reason,'cancelled');good(b,r.back,'likely again');assert(r.back.early&&r.back.ms<50,'took '+r.back.ms)
});
await test('after the first download it opens offline',async()=>{
 const c=await browser.newContext(),p=await open(c);await p.evaluate(()=>start());const before=fetched;
 // The game's service worker keeps the small files. Here only the big one has to come from the solver's own copy.
 table='missing';const again=await p.evaluate(()=>{w.terminate();return start()});table='good';
 assert.equal(again.coverage,'exact',JSON.stringify(again));assert.equal(fetched,before);await c.close()
});
for(const how of ['missing','damaged','short'])await test('with '+how+' data it still solves, without claiming the full check',async()=>{
 table=how;const p=await open(),state=await p.evaluate(()=>start());assert.equal(state.coverage,'engine');assert(state.problem);
 const cube=run(solved,scramble(31,20)),a=await p.evaluate(c=>solve(c),cube);good(cube,a,how);assert(!a.proven);
 table='good';const cube2=run(solved,scramble(32,9)),b=await p.evaluate(c=>solve(c),cube2);good(cube2,b,'recovered');assert(b.proven&&b.moves.length<=9);await p.context().close()
});
await test('nothing crashed',async()=>assert.deepEqual(await page.evaluate(()=>log.filter(x=>x.type==='crash'||x.reason==='failed')),[]));
console.log(passed,'passed');await browser.close();server.close();
