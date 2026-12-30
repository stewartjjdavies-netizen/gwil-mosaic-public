'use strict';
/* Background cube solver. Messages in:
     {type:'load'}                                   fetch the data now
     {type:'solve', id, cube, depth=14, style}       style 'fewest' (default) or 'noBack'
     {type:'cancel', id}
     {type:'guess', cubes, depth=14, style}          cubes that might be asked for next, likeliest first. Replaces earlier guesses.
                                                     They are solved quietly, one at a time, and only while nothing else is wanted
     {type:'search', id, cube, best, excluded, engine, done, way}
                                                     look for anything shorter than `best`, however long it takes. Everything up to `excluded` is
                                                     already ruled out. `done` and `way` carry on with the next length, if `engine` still matches
   Messages out:
     {type:'loading', bytes, total}   {type:'ready', coverage, ms}
     {type:'progress', id, excluded}  every length up to `excluded` is now impossible
     {type:'answer', id, moves, hold, proven, excluded, back, extra, entered, early, ms}
     {type:'error', id, reason}       'format', 'impossible' or 'cancelled'. For a search, 'engine' or 'failed'
   A search sends these, all with `ms`, the time since it was asked for:
     {type:'ready', id, engine}       always first
     {type:'piece', id, length, piece, way}   one of the 324 parts of a length holds nothing. Lengths under 12 aren't split
     {type:'excluded', id, excluded}  a whole length holds nothing. One length at a time, none missed
     {type:'found', id, entered, moves, hold}   shorter, and so the shortest, as every length below it has gone
     {type:'proven', id}              nothing is shorter than `best`, or than what was just found
     {type:'stopped', id}             cancelled, or a solve was wanted
   `done` is 81 hex digits, one bit for each part, the first part in the lowest bit of the first digit. `way` is 1 if the parts belong to
   the inverse of the cube, which is often quicker to search.
   `cube` is 54 letters, faces in the order U R F D L B, each read left to right and top to bottom.
   `moves` are written for a cube held as `hold` says: hold.U and hold.F name the centres to put on top and in front.
   `entered` is the same route for the cube as it was entered.
   `early` is true if a guess had already started on exactly this cube, with the same depth and style. `ms` counts from the request.
   A first answer is only sent once every shorter route up to `depth` has been ruled out. */
importScripts('min2phase.js');
const F='URFDLB',names=[...F].flatMap(f=>['','2',"'"].map(t=>f+t)),solved=[...F].map(f=>f.repeat(9)).join('');
// Change this if the parts of a length, or their order, ever change. Half-finished lengths saved by an older one are then dropped.
const searcher='htm-324-1';
const table={file:'table.bin',version:'8adb758bb184',bytes:29618579,parts:[70454206,4055040,240276]};

// A sticker cube that shares nothing with either solver. Every route is replayed on it before it leaves here.
const vector={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]};
const turns=(()=>{
  const at={U:(r,c)=>[c-1,1,r-1],R:(r,c)=>[1,1-r,1-c],F:(r,c)=>[c-1,1-r,1],D:(r,c)=>[c-1,-1,1-r],L:(r,c)=>[-1,1-r,c-1],B:(r,c)=>[1-c,1-r,-1]};
  const stickers=[...F].flatMap(f=>Array.from({length:9},(_,i)=>[...at[f](i/3|0,i%3),...vector[f]])),index=new Map(stickers.map((v,i)=>[v.join(),i]));
  const spin=(v,axis,q)=>{const [i,j]=[[1,2],[2,0],[0,1]][axis],w=[...v];while(q--){const t=w[i];w[i]=-w[j]||0;w[j]=t||0}return w};
  return [...F].flatMap(f=>[1,2,3].map(n=>{
    const axis=vector[f].findIndex(Boolean),side=vector[f][axis],q=side>0?4-n:n,from=[];
    stickers.forEach((v,i)=>{from[v[axis]===side?index.get([...spin(v.slice(0,3),axis,q),...spin(v.slice(3),axis,q)].join()):i]=i});
    return from}))
})();
const replay=(cube,path)=>path.reduce((s,m)=>turns[m].map(i=>s[i]).join(''),cube);
const inverse=path=>path.map(m=>m-m%3+2-m%3).reverse();

// The 24 ways to hold a cube, as old face -> new face. The first is the way it was entered.
const holds=[...F].flatMap(up=>[...F].filter(f=>vector[up].every((x,i)=>!x||!vector[f][i])).map(front=>{
  const u=vector[up],f=vector[front],right=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]];
  return [...F].map(x=>{const v=vector[x],dot=w=>w.reduce((s,y,i)=>s+y*v[i],0);return dot(u)?(dot(u)>0?0:3):dot(right)?(dot(right)>0?1:4):dot(f)>0?2:5})
})).sort((a,b)=>b.every((x,i)=>x===i)-a.every((x,i)=>x===i));
const hands=path=>{let back=0,bottom=0,quarters=0;for(const m of path){const f=m/3|0;if(f===5)back++;if(f===3)bottom++;quarters+=m%3===1?2:1}return {back,bottom,quarters}};
// The same weights as the mosaic lessons: back turns 4, bottom turns 1, half turns 2. White stays on top. Every solution is shown from
// green in front (L here), so any other side costs one more for turning the whole cube to it.
function settle(path){
  let best;
  for(const h of holds){if(h[0])continue;const moved=path.map(m=>3*h[m/3|0]+m%3),n=hands(moved),cost=4*n.back+n.bottom+2*(n.quarters-path.length)+(h[4]!==2);if(!best||cost<best.cost)best={path,moved,h,cost,...n}}
  return best
}

let X,ready,started,coverage='engine';
const pause=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();r()};c.port2.postMessage(0)});
async function data(){
  // Kept apart from the game's own offline copy, so a game update doesn't fetch it again.
  const url=new URL(table.file+'?'+table.version,location.href).href;let cache;
  try{cache=await caches.open('gwil-cube-solver');const hit=await cache.match(url);if(hit)return {body:hit.body,cache,url,stored:true}}catch{cache=null}
  const reply=await fetch(url);if(!reply.ok)throw Error('Solver data '+reply.status);
  return {body:reply.body,cache,url,stored:false}
}
async function fill(source){
  const start=(X.__heap_base.value+15)&~15,total=table.parts.reduce((n,p)=>n+Math.ceil(p/16)*16,0);
  let bytes=0,at=start,told=0;const keep=source.stored||!source.cache?null:[];
  const counted=source.body.pipeThrough(new TransformStream({transform(chunk,out){bytes+=chunk.length;keep?.push(chunk);if(bytes-told>5e5){told=bytes;postMessage({type:'loading',bytes,total:table.bytes})}out.enqueue(chunk)}}));
  // gzip carries a checksum, so a damaged download fails here instead of giving wrong answers.
  const reader=counted.pipeThrough(new DecompressionStream('gzip')).getReader();
  for(;;){const {done,value}=await reader.read();if(done)break;if(at+value.length>start+total)throw Error('Solver data is too long');new Uint8Array(X.memory.buffer).set(value,at);at+=value.length}
  if(at!==start+total)throw Error('Solver data is incomplete');
  const b=start+Math.ceil(table.parts[0]/16)*16,c=b+Math.ceil(table.parts[1]/16)*16;X.setup(start,b,c);
  if(keep)try{for(const k of await source.cache.keys())if(k.url!==source.url)await source.cache.delete(k);await source.cache.put(source.url,new Response(new Blob(keep)))}catch{}
}
function load(){
  return ready??=(async()=>{
    const t=performance.now();if(!started){min2phase.initFull();started=true}
    try{
      const code=await fetch(new URL('exact.wasm',location.href));if(!code.ok)throw Error('Solver code '+code.status);
      X=(await WebAssembly.instantiate(await code.arrayBuffer())).instance.exports;
      let source=await data();
      try{await fill(source)}catch(e){if(!source.stored)throw e;await source.cache.delete(source.url);source=await data();await fill(source)}
      coverage='exact'
    }catch(e){X=null;ready=null;postMessage({type:'ready',coverage,ms:performance.now()-t,problem:String(e.message||e)});return}
    postMessage({type:'ready',coverage,ms:performance.now()-t})
  })()
}

const engine=(cube,probes,longest=21,most=1e9)=>{const s=new min2phase.Search().solution(cube,longest,most,probes,0);return s.startsWith('Error')?null:s.trim().split(/\s+/).filter(Boolean).map(x=>names.indexOf(x))};
const tidy=path=>{const out=[];for(const m of path){const l=out.at(-1);if(l!==undefined&&(l/3|0)===(m/3|0)){out.pop();const n=(l%3+m%3+2)%4;if(n)out.push(3*(m/3|0)+n-1)}else out.push(m)}return out};
const routes=()=>{const n=X.count(),p=new Uint8Array(X.memory.buffer,X.routes(),n*20);return Array.from({length:n},(_,i)=>i).map(i=>p.slice(i*20,i*20+20))};
class Cancelled extends Error{}

// Gives back the answer, or {reason} if there isn't one. job.stop ends it early.
async function solve(job){
  const {cube,depth,style}=job;
  if(typeof cube!=='string'||!/^[URFDLB]{54}$/.test(cube)||[...F].some((f,i)=>cube[9*i+4]!==f||cube.split(f).length!==10))return {reason:'format'};
  let last=performance.now();
  const breathe=async()=>{if(performance.now()-last>12){await pause();last=performance.now()}if(job.stop)throw new Cancelled};
  // Runs one whole length. True if a route was found, or the collecting limit was reached, or the time ran out.
  // `more` is how long to carry on after the first route turns up.
  const level=async(d,until=Infinity,more=Infinity)=>{if(d<12)return X.whole(d);for(let u=0;u<324;u++){if(X.piece(d,u))return 1;if(X.count())until=Math.min(until,performance.now()+more),more=Infinity;await breathe();if(performance.now()>until)return 2}return 0};
  await load();await breathe();
  let path=cube===solved?[]:engine(cube,0);if(!path||replay(cube,path)!==solved)return {reason:'impossible'};
  const forward=inverse(path);let excluded=-1,back=false;const options=[];
  // The search can start from the cube or from its inverse. A route for one, reversed, is a route for the other.
  const face=way=>{back=way;X.begin();for(const m of way?path0:forward)X.twist(m)},path0=path;
  const collected=d=>routes().map(r=>{const p=Array.from(r.slice(0,d));return back?inverse(p):p});
  if(X&&path.length){
    face(false);X.options(63,0);
    const search=async to=>{while(excluded<Math.min(to,path.length-1)){
      const d=excluded+1;
      // One direction is often far quicker. Length 11 is cheap, and a good guide to which.
      if(d===12){face(true);X.whole(11);const other=X.work();face(false);X.whole(11);if(other<X.work())face(true)}
      // Keep every route of the first length that works, so the easiest can be chosen below.
      X.options(63,1);await level(d,Infinity,120);
      if(X.count()){options.push(...collected(d));path=options[0];break}
      excluded=d;if(d>10){job.excluded=d;report(job)}
    }};
    await search(depth);
    // Nothing within the limit: spend a moment on a shorter answer from the engine instead.
    if(!options.length&&path.length>excluded+1){const better=engine(cube,2500);if(better&&better.length<path.length)path=better;await breathe()}
  }else if(path.length>5){const better=engine(cube,2500);if(better&&better.length<path.length)path=better}
  const n=path.length,proven=n===0||excluded>=n-1;
  // The engine's own answer was already shortest: look for easier routes of the same length.
  if(!options.length){options.push(path);if(X&&n>1&&proven){X.options(63,1);await level(n,performance.now()+(n>12?250:Infinity));options.push(...collected(n))}}
  let best=options.map(settle).reduce((a,b)=>b.cost<a.cost?b:a);
  if(style==='noBack'&&best.back){
    const found=[],until=performance.now()+1500;
    if(X)for(let d=n;d<=Math.min(n+2,15)&&!found.length&&performance.now()<until;d++)for(let f=0;f<6;f++){X.options(63&~(1<<f),1);await level(d,until);found.push(...collected(d))}
    // Longer cubes: start with two extra turns, solve the rest within the limit, and stop at the first route that skips a face.
    const skips=p=>new Set(p.map(m=>m/3|0)).size<6;
    if(n>13)for(let k=0;k<324&&!found.some(skips)&&performance.now()<until;k++){
      const pre=[k%18,k/18|0];if((pre[0]/3|0)===(pre[1]/3|0))continue;
      const rest=engine(replay(cube,pre),0,Math.min(n,21),60);if(rest)found.push(tidy([...pre,...rest]));await breathe()
    }
    const order=a=>[a.back,a.bottom,a.quarters,a.path.length],less=(a,b)=>{const x=order(a),y=order(b),i=x.findIndex((v,j)=>v!==y[j]);return i>=0&&x[i]<y[i]};
    // Any hold will do here. The player has asked for no back turns, and the whole cube can be tipped first.
    const gentle=p=>holds.map(h=>{const moved=p.map(m=>3*h[m/3|0]+m%3);return {path:p,moved,h,...hands(moved)}}).reduce((a,b)=>less(b,a)?b:a);
    best=[best.path,...found].map(gentle).reduce((a,b)=>less(b,a)?b:a)
  }
  if(replay(cube,best.path)!==solved)throw Error('Route check failed');
  const text=p=>p.map(m=>names[m]);
  return {moves:text(best.moved),hold:{U:F[best.h.indexOf(0)],F:F[best.h.indexOf(2)]},entered:text(best.path),proven:proven&&best.path.length===n,excluded,back:best.back,extra:best.path.length-n,coverage}
}

// Rules out one length after another until something shorter than `best` turns up or nothing can.
async function hunt(job){
  const {id,cube,best}=job,tell=(type,more)=>postMessage({type,id,...more,ms:performance.now()-job.began});
  const path=Array.isArray(best)?best.map(m=>names.indexOf(m)):[-1];
  if(typeof cube!=='string'||path.includes(-1)||replay(cube,path)!==solved)return tell('error',{reason:'failed'});
  await load();if(!X)return tell('error',{reason:'engine'});
  const rest=async()=>{await pause();if(job.stop)throw new Cancelled};
  await rest();tell('ready',{engine:searcher});
  const forward=inverse(path),face=way=>{X.begin();for(const m of way?path:forward)X.twist(m)};
  let excluded=Number.isInteger(job.excluded)?Math.max(-1,job.excluded):-1,way=null,done=null,last=performance.now();
  // Carry on with a length that was part done.
  if(job.engine===searcher&&/^[0-9a-f]{81}$/.test(job.done)&&(job.way===0||job.way===1)&&excluded>=11){way=job.way;done=[...job.done].flatMap(h=>[0,1,2,3].map(b=>parseInt(h,16)>>b&1))}
  while(excluded<path.length-1){
    const d=excluded+1;
    if(d>=12&&way===null){face(1);X.options(63,0);X.whole(11);const other=X.work();face(0);X.whole(11);way=other<X.work()?1:0}
    face(way||0);X.options(63,1);
    if(d<12)X.whole(d);
    else for(let u=0;u<324&&!X.count();u++){
      if(done?.[u])continue;
      X.piece(d,u);if(!X.count())tell('piece',{length:d,piece:u,way});
      if(performance.now()-last>12){await rest();last=performance.now()}
    }
    if(X.count()){
      const easiest=routes().map(r=>{const p=Array.from(r.slice(0,d));return way?inverse(p):p}).map(settle).reduce((a,b)=>b.cost<a.cost?b:a),text=p=>p.map(m=>names[m]);
      if(replay(cube,easiest.path)!==solved)return tell('error',{reason:'failed'});
      tell('found',{entered:text(easiest.path),moves:text(easiest.moved),hold:{U:F[easiest.h.indexOf(0)],F:F[easiest.h.indexOf(2)]}});break
    }
    done=null;excluded=d;tell('excluded',{excluded});await rest()
  }
  tell('proven')
}

// One job runs at a time. Requests come first, in order, then guesses.
const wanted=[],answers=new Map();let guesses=[],running=null;
const make=({id,cube,depth=14,style='fewest'})=>({id,cube,depth,style,key:[cube,depth,style].join(),began:performance.now()});
const report=job=>{if(job.id!==undefined)postMessage({type:'progress',id:job.id,excluded:job.excluded})};
const reply=(job,result)=>postMessage(result.reason?{type:'error',id:job.id,...result}:{type:'answer',id:job.id,...result,early:!!job.early,ms:performance.now()-job.began});
async function work(){
  if(running)return;
  while(running=wanted.shift()||guesses.shift()){
    if(running.hunt){
      const job=running,ms=()=>performance.now()-job.began;
      try{await hunt(job)}catch(e){postMessage(e instanceof Cancelled?{type:'stopped',id:job.id,ms:ms()}:{type:'error',id:job.id,reason:'failed',ms:ms()})}
      running=null;continue
    }
    const job=running,kept=answers.get(job.key);let result=kept?.result;
    // Early only if a guess did the work. Asking for the same cube twice is quick too, but that isn't a head start.
    if(result){job.early=kept.guessed;if(job.id!==undefined)kept.guessed=false}
    else{
      try{result=await solve(job)}catch(e){result=e instanceof Cancelled?{reason:'cancelled'}:{reason:'failed',detail:String(e.message||e)}}
      // Only full answers are worth keeping. The data may load properly next time.
      if(!result.reason&&result.coverage==='exact'){answers.set(job.key,{result,guessed:job.id===undefined});if(answers.size>20)answers.delete(answers.keys().next().value)}
    }
    if(job.id!==undefined)reply(job,result);
    running=null
  }
}
onmessage=({data:m})=>{
  if(m.type==='load')load();
  else if(m.type==='cancel'){
    const i=wanted.findIndex(j=>j.id===m.id);
    if(i>=0){const [job]=wanted.splice(i,1);if(job.hunt)postMessage({type:'stopped',id:job.id,ms:0});else reply(job,{reason:'cancelled'})}else if(running&&running.id===m.id)running.stop=true
  }else if(m.type==='guess'){
    guesses=m.cubes.map(cube=>make({...m,id:undefined,cube}));
    // A guess that's already running carries on only if it's still likely.
    if(running&&running.id===undefined&&!running.stop){const i=guesses.findIndex(g=>g.key===running.key);if(i<0)running.stop=true;else guesses.splice(i,1)}
    work()
  }else if(m.type==='search'){
    guesses=[];if(running&&running.id===undefined)running.stop=true;
    wanted.push({...m,hunt:true,began:performance.now()});work()
  }else if(m.type==='solve'){
    const job=make(m);guesses=[];
    // Someone is waiting for this one.
    if(running?.hunt)running.stop=true;
    if(running&&running.id===undefined){
      // The guess was right: it becomes the real request. Otherwise drop it at once.
      if(running.key===job.key&&!running.stop){Object.assign(running,{id:job.id,began:job.began,early:true});if(running.excluded)report(running);return}
      running.stop=true
    }
    wanted.push(job);work()
  }
};
