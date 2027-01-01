// Finding the shortest: the real worker with its real data, then My Cube's side of it in the real game. Run: node tests/search.mjs
// ONLY=<part of a name> runs some of them.
import assert from 'node:assert/strict';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',wasm:'application/wasm'};let broken='';
const server=createServer(async(q,s)=>{const n=decodeURIComponent(new URL(q.url,'http://x').pathname.slice(1))||'index.html';if(n==='blank')return s.end('<!doctype html><title>x</title>');if(broken&&n.endsWith(broken)){s.statusCode=500;return s.end()}try{const b=await readFile(new URL(n,root));s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
const helpers=()=>{
 window.B=p=>p.map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'").reverse();window.L=s=>s.split(' ');window.C=s=>CubeCheck.replay(CubeCheck.solved,L(s));
 window.mask=pieces=>{const d=Array(81).fill(0);for(const p of pieces)d[p>>2]|=1<<p%4;return d.map(x=>x.toString(16)).join('')};
 // Starts a worker, and keeps everything it says. `until` waits for a kind of message.
 window.boot=()=>{const w=new Worker('solver/worker.js'),all=[],on=[];w.onmessage=e=>{all.push(e.data);for(const f of [...on])f(e.data)};
  return {w,all,send:m=>w.postMessage(m),until:(test,ms=60000)=>new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('nothing came')),ms),f=m=>{if(test(m)){clearTimeout(t);on.splice(on.indexOf(f),1);ok(m)}};on.push(f)})}};
 window.over=id=>m=>m.id===id&&['proven','stopped','error'].includes(m.type)
};
const plain=async()=>{const p=await browser.newPage();await p.goto(url+'blank');await p.addScriptTag({url:url+'cube-check.js'});await p.evaluate(helpers);return p};
const tests={
 'a longer answer becomes the shortest, one length at a time':async()=>{
  const p=await plain(),r=await p.evaluate(async()=>{const {w,all,send,until}=boot(),out=[];
   for(const [i,made,extra] of [[1,"F U L",["D","D'"]],[2,"R U F' L2 D B'",["R","U","U'","R'"]],[3,"R U F D2 B' L2 R' U2 F L",["D","L","L'","D'"]]]){
    const cube=C(made),best=[...extra,...B(L(made))],end=until(over(i));send({type:'search',id:i,cube,best,excluded:-1});await end;const mine=all.filter(m=>m.id===i),f=mine.find(m=>m.type==='found');
    out.push({kinds:mine.map(m=>m.type).join(),engine:mine[0].engine,ex:mine.filter(m=>m.type==='excluded').map(m=>m.excluded),n:L(made).length,found:f?.entered.length,good:!!f&&CubeCheck.solves(cube,f.entered),hold:f?.hold.U,times:mine.every((m,k)=>m.ms>=0&&(!k||m.ms>=mine[k-1].ms))})}
   w.terminate();return out});
  for(const x of r){assert.match(x.kinds,/^ready,(excluded,)+found,proven$/);assert.equal(x.engine,'htm-324-1');assert(x.good);assert(x.found<=x.n);assert.deepEqual(x.ex,Array.from({length:x.found},(_,i)=>i),'every length, none missed');assert.equal(x.hold,'U');assert(x.times)}await p.close()},
 'stopping part way and carrying on gives the same result, checking each part once':async()=>{
  const p=await plain(),r=await p.evaluate(async()=>{const {w,all,send,until}=boot(),made=L("R U F D2 B' L2 R' U2 F L D B2 R2 U"),cube=CubeCheck.replay(CubeCheck.solved,made),best=[...B(made),'R',"R'"],got=[];
   // First straight through. Then again with a stop after 100 parts of length 13.
   let end=until(over('a'));send({type:'search',id:'a',cube,best,excluded:11});await end;const whole=all.filter(m=>m.id==='a');
   let n=0;const half=until(m=>m.id==='b'&&m.type==='piece'&&m.length===13&&++n===100);end=until(over('b'));send({type:'search',id:'b',cube,best,excluded:12,done:'0'.repeat(81),way:9,engine:'htm-324-1'});await half;send({type:'cancel',id:'b'});const stop=await end;
   /* a slow machine may have gone on to 14 before it stops */const first=all.filter(m=>m.id==='b'&&m.type==='piece'&&m.length===13),way=first[0].way;end=until(over('c'));send({type:'search',id:'c',cube,best,excluded:12,done:mask(first.map(m=>m.piece)),way,engine:'htm-324-1'});await end;
   const rest=all.filter(m=>m.id==='c'),second=rest.filter(m=>m.type==='piece'&&m.length===13);
   // The other direction, asked for by saying part of it is done. Then marks from an older engine, which must be ignored.
   end=until(over('d'));send({type:'search',id:'d',cube,best:whole.find(m=>m.type==='found')?.entered||best,excluded:11,done:mask([0,5,323]),way:1-way,engine:'htm-324-1'});await end;const other=all.filter(m=>m.id==='d');
   const one=until(m=>m.id==='e'&&m.type==='piece');end=until(over('e'));send({type:'search',id:'e',cube,best,excluded:12,done:mask([0,1,2,3]),way,engine:'htm-000-0'});const piece=(await one).piece;send({type:'cancel',id:'e'});await end;w.terminate();
   const f=x=>x.find(m=>m.type==='found')?.entered.length;return {full:[12,13].map(d=>{const q=whole.filter(m=>m.type==='piece'&&m.length===d);return [q.length,new Set(q.map(m=>m.piece)).size]}),ex:whole.filter(m=>m.type==='excluded').map(m=>m.excluded),stop:stop.type,ms:stop.ms,shared:second.filter(m=>first.some(x=>x.piece===m.piece)).length,sum:first.length+second.length,ends:[f(whole),f(rest)],last:rest.at(-1).type,other:[other.filter(m=>m.type==='piece'&&m.length===12).length,other.some(m=>m.type==='piece'&&m.way===way),other.at(-1).type,other.filter(m=>m.type==='found').length],piece}});
  assert.equal(r.stop,'stopped');assert(r.ms>0);assert.equal(r.shared,0);assert.equal(r.ends[0],r.ends[1]);assert.equal(r.last,'proven');if(r.ends[0]===14){assert.deepEqual(r.full,[[324,324],[324,324]]);assert.deepEqual(r.ex,[12,13]);assert.equal(r.sum,324)}
  assert.deepEqual(r.other,[321,false,'proven',0]);assert.equal(r.piece,0,'marks from another engine are dropped');await p.close()},
 'nothing shorter is only said once it’s certain, and bad input is refused':async()=>{
  const p=await plain(),r=await p.evaluate(async()=>{const {w,all,send,until}=boot(),go=async(id,m)=>{const end=until(over(id));send({type:'search',id,...m});await end;return all.filter(x=>x.id===id).map(x=>x.type+(x.excluded??x.reason??''))},cube=C("R U F'");
   const out=[await go(1,{cube,best:B(L("R U F'")),excluded:0}),await go(2,{cube,best:B(L("R U F'")),excluded:2}),await go(3,{cube,best:['R'],excluded:-1}),await go(4,{cube,best:['X'],excluded:-1}),await go(5,{cube:'rubbish',best:['R'],excluded:-1}),await go(6,{cube:CubeCheck.solved,best:[],excluded:-1})];w.terminate();return out});
  assert.deepEqual(r,[['ready','excluded1','excluded2','proven'],['ready','proven'],['errorfailed'],['errorfailed'],['errorfailed'],['ready','proven']]);await p.close()},
 'a solve stops a search, and gets its answer':async()=>{
  const p=await plain(),r=await p.evaluate(async()=>{const {w,all,send,until}=boot(),made=L("R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2 U2 R'"),cube=CubeCheck.replay(CubeCheck.solved,made),easy=C("B U2 L' D");
   const going=until(m=>m.type==='piece');send({type:'search',id:'s',cube,best:B(made),excluded:12});await going;const stopped=until(over('s')),answer=until(m=>m.type==='answer');send({type:'solve',id:7,cube:easy,depth:15});const s=await stopped,a=await answer;
   // One that hasn't begun can be called off too.
   send({type:'solve',id:8,cube,depth:14});send({type:'search',id:'t',cube,best:B(made),excluded:12});const t=until(over('t')),b=until(m=>m.id===8&&m.type==='answer');send({type:'cancel',id:'t'});const late=await t;await b;w.terminate();return [s.type,a.id,a.moves.length,all.findIndex(m=>m===s)<all.findIndex(m=>m===a),late.type]});
  assert.deepEqual(r,['stopped',7,4,true,'stopped']);await p.close()},
 'without its data it says the engine is missing, and works once it’s there':async()=>{
  broken='table.bin';const p=await plain(),r=await p.evaluate(async()=>{window.k=boot();const end=k.until(over(1));k.send({type:'search',id:1,cube:C("R U F'"),best:B(L("R U F'")),excluded:0});const m=await end;return [m.type,m.reason,k.all.some(x=>x.type==='piece'||x.type==='excluded')]});assert.deepEqual(r,['error','engine',false]);
  broken='';assert.equal(await p.evaluate(async()=>{const end=k.until(over(2));k.send({type:'search',id:2,cube:C("R U F'"),best:B(L("R U F'")),excluded:0});return (await end).type}),'proven');await p.close()},
 // My Cube's side, in the game. The list is replaced by one that only keeps what it was given.
 'in the game: finds, stops, and gives way to a solve':async()=>{
  const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(15000);
  await p.addInitScript(()=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');const Real=Worker;window.started=0;window.Worker=class extends Real{constructor(u){super(u);if(String(u).includes('worker.js'))started++}}});
  await p.goto(url);await p.click('[data-do=realCube]');await p.waitForSelector('.cs-enter [data-action=colours]');await p.evaluate(helpers);
  await p.evaluate(()=>{const mount=CubeLibrary.mount;window.CubeLibrary=Object.freeze({...CubeLibrary,mount:(h,o)=>{window.given=o;return mount(h,o)}});window.log=[];
   window.go=(name,entry)=>{let end;const run={name,done:new Promise(r=>end=r)};run.handle=given.search(entry,m=>{log.push([name,m.type]);if(['proven','stopped','error'].includes(m.type))end(m)});return run}});
  await p.click('.cs-enter [data-action=back]');await p.evaluate(()=>{cubeHost.go('myScrambles',{puzzle:'3x3'})});await p.waitForFunction(()=>window.given?.search);
  const easy=await p.evaluate(async()=>{const best=['D',"D'",...B(L("R U F'"))],r=go('easy',{cube:C("R U F'"),best:{entered:best},excluded:-1});const m=await r.done;return [m.type,log.map(x=>x[1]).join()]});assert.deepEqual(easy,['proven','ready,excluded,excluded,excluded,found,proven']);
  // Two at once: the first stops, then the second starts.
  const two=await p.evaluate(async()=>{const made=L("R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2 U2 R'"),hard={cube:CubeCheck.replay(CubeCheck.solved,made),best:{entered:B(made)},excluded:12};log.length=0;const a=go('a',hard);while(!log.some(x=>x[1]==='piece'))await new Promise(r=>setTimeout(r,20));
   const b=go('b',hard);const first=await a.done;while(!log.some(x=>x[0]==='b'&&x[1]==='piece'))await new Promise(r=>setTimeout(r,20));b.handle.stop();const second=await b.done,at=(n,t)=>log.findIndex(x=>x[0]===n&&x[1]===t);
   // Stopped before it had begun.
   const d=go('d',hard);d.handle.stop();const none=await d.done;return [first.type,second.type,at('a','stopped')<at('b','ready'),none.type,started]});assert.deepEqual(two,['stopped','stopped',true,'stopped',1]);
  // A part that takes too long to hear the stop: the worker is replaced, and a solve asked for meanwhile still gets its answer.
  const id=await p.evaluate(()=>{const id=CubeLibrary.add({cube:C("R U F'"),best:{entered:B(L("R U F'"))},excluded:2});const made=L("R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2 U2 R'");window.deaf=go('deaf',{cube:CubeCheck.replay(CubeCheck.solved,made),best:{entered:B(made)},excluded:18,done:null});return id});
  await p.waitForFunction(()=>log.some(x=>x[0]==='deaf'&&x[1]==='ready'));await p.evaluate(id=>given.solve(CubeLibrary.get(id)),id);await p.waitForSelector('text=Show me the turns');assert.match(await p.innerText('#solveHost'),/3 moves/);
  assert.deepEqual(await p.evaluate(async()=>[(await deaf.done).type,started]),['stopped',2]);assert.deepEqual(errors,[]);await c.close()}
};
let failed=0,ran=0;for(const [name,run] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;ran++;const t=Date.now();try{await run();console.log('ok  ',name,((Date.now()-t)/1000).toFixed(1)+' s')}catch(e){failed++;broken='';console.log('FAIL',name,'\n    ',String(e.stack||e).split('\n').slice(0,14).join('\n     '))}}
await browser.close();server.close();console.log(failed?failed+' failed':ran+' passed');process.exitCode=failed?1:0;
