// My Scrambles · load after cube-check.js. All positions and routes use the original URFDLB hold.
(function(root){
'use strict';
const key='cubeQuest.scrambles.v1', moreKey='cubeQuest.scrambles.more.v1', mounts=new WeakMap();
const catalog=[
  ['tronto','2019-06-15','FMC 2019',1,'Sebastiano Tronto','FMC2019','https://www.youtube.com/watch?v=I0yjjwxonEE',
   "R' U' F D2 L2 F R2 U2 R2 B D2 L B2 D' B2 L' R' B D2 B U2 L U2 R' U' F",
   "D2 F' U2 D2 F' L2 D R2 D F B2 R' L2 F' U' D"],
  ['ashfield','2024-06-23','Ashfield Summer Challenge 2024',2,'Aedan Bryant · Levi Gibson','AshfieldSummerChallenge2024','https://github.com/kusano/fmc_optimal',
   "R' U' F L F' R2 F2 L' R' D2 R2 B R' F' D B L2 D2 B2 D2 R' U' F",
   "D' F B2 R' B2 L2 F2 R' F R F2 U2 L' U2 R D'"],
  ['brown','2024-10-26',"Rubik’s UK Championship FMC 2024",3,'Jacob Sherwen Brown','RubiksUKChampionshipFMC2024','https://www.speedsolving.com/reconstructions/jacob-sherwen-brown-16-moves-fmc-wr.37274/',
   "R' U' F U F R F' L' R' F2 R' U2 F2 R D2 B U L2 U R D U2 R' U' F",
   "U L D2 F' U2 F2 R' D2 L' U L R F2 L2 R D2"],
  ['raciti','2026-11-21','FMC Italy 2026',3,'Riccardo Raciti','FMCItaly2026','https://www.speedsolving.com/reconstructions/riccardo-raciti-16-moves-fmc-wr.41734/',
   "R' U' F L2 D' L2 B2 L2 D2 L2 F' R2 B U2 D L D' F' D L R' F2 D' R' U' F",
   "B2 D R2 U2 L2 F2 B2 L' D L U D2 R U D' B"]
];
const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(s);
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const date=n=>integer(n,1,8640000000000000);
// Every cube's name is worked out from its colours, so whatever was written down with it isn't used.
const names=new Map(),nameOf=cube=>names.get(cube)||(names.set(cube,root.ScrambleNames?.saved('3x3',cube)||'3×3'),names.get(cube));
const validCube=c=>typeof c==='string'&&CubeCheck.check(c).ok;
const copy=x=>JSON.parse(JSON.stringify(x));
function inverse(moves){
 return moves.slice().reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
}
function verified(cube,entered){
 if(!Array.isArray(entered)||entered.length>512||!CubeCheck.solves(cube,entered))return null;
 const setup=inverse(entered);
 return CubeCheck.replay(CubeCheck.solved,setup)===cube?entered.slice():null;
}
// Keep the original route even if the solver's preferred hold is unavailable during backup.
function route(cube,answer){
 const entered=verified(cube,answer?.entered);
 if(!entered)return null;
 const {hold,moves}=answer;
 if(root.CubeSolve?.held&&hold&&/^[URFDLB]$/.test(hold.U)&&/^[URFDLB]$/.test(hold.F)&&
    Array.isArray(moves)&&moves.length===entered.length){
  try{
   if(CubeCheck.solves(CubeSolve.held(cube,hold),moves))
    return {entered,moves:moves.slice(),hold:{U:hold.U,F:hold.F}}
  }catch{} // Invalid orientation data is recoverable using entered.
 }
 return {entered,moves:entered.slice(),hold:{U:'U',F:'F'}}
}
// WCA 4d1: white up, green front. The game's frame is white up, red front.
// Turns that solve this cube from start to finish, or undefined. Used for the player's own solution and the computer's first one.
const solution=(cube,turns)=>Array.isArray(turns)&&turns.length>0&&turns.length<=1000&&CubeCheck.solves(cube,turns)?turns.slice():undefined;
const own=(cube,m)=>{
 const turns=solution(cube,m?.turns);
 return turns&&date(m.at)&&typeof m.helped==='boolean'?{turns,at:m.at,helped:m.helped}:undefined
};
// A solution the player has started and wants to come back to. Its clock carries on from `ms`.
const partOf=(cube,p)=>{
 if(!p||!Array.isArray(p.turns)||!p.turns.length||p.turns.length>1000||!p.turns.every(m=>typeof m==='string'&&/^[URFDLB][2']?$/.test(m)))return;
 return integer(p.ms,0,Number.MAX_SAFE_INTEGER)&&date(p.at)&&typeof p.helped==='boolean'&&!CubeCheck.solves(cube,p.turns)?{turns:p.turns.slice(),ms:p.ms,at:p.at,helped:p.helped}:undefined
};
// Goes with a proof in a backup, so one that was changed or damaged on the way isn't believed.
function seal(cube,moves,excluded){
 let h=0x811c9dc5;for(const c of 'proof 1 '+cube+' '+moves+' '+excluded)h=Math.imul(h^c.charCodeAt(0),0x01000193)>>>0;
 return h.toString(16).padStart(8,'0')
}
const toGame=text=>text.replace(/[FRBL]/g,f=>({F:'L',R:'F',B:'R',L:'B'})[f]);
const toWca=text=>text.replace(/[FRBL]/g,f=>({L:'F',F:'R',R:'B',B:'L'})[f]);
function readMoves(text){
 if(typeof text!=='string'||text.length>4096)return {error:'limit'};
 const tokens=text.trim().replace(/[‘’′]/g,"'").split(/\s+/);
 if(tokens.length>512)return {error:'limit'};
 const bad=tokens.findIndex(m=>!/^[URFDLB](?:2|')?$/.test(m));
 if(bad>=0)return {error:'badTurn',at:bad+1,token:tokens[bad].slice(0,24)};
 const scramble=toGame(tokens.join(' ')),cube=CubeCheck.replay(CubeCheck.solved,scramble);
 return cube===CubeCheck.solved?{error:'stillSolved'}:{scramble,cube,count:tokens.length}
}
// A solution as people write one down, made into turns of the six sides with the cube held still. `text` may turn the whole cube (x y z), two layers
// at once (r or Rw) or a middle one (M E S), and have brackets and // notes. A Pyraminx is only ever written one way.
const spins={x:{U:'F',B:'U',D:'B',F:'D'},y:{L:'F',B:'L',R:'B',F:'R'},z:{R:'U',D:'R',L:'D',U:'L'}},made={r:['L','x'],l:['R',"x'"],u:['D','y'],d:['U',"y'"],f:['B','z'],b:['F',"z'"],M:['R',"L'","x'"],E:['U',"D'","y'"],S:["F'",'B','z']};
function readSolution(kind,text){
 if(typeof text!=='string'||text.length>8192)return {error:'mineLong'};
 const tokens=text.replace(/\/\/[^\n]*/g,' ').replace(/[‘’′`]/g,"'").replace(/[()[\],]/g,' ').trim().split(/\s+/).filter(Boolean),ok=kind==='pyraminx'?/^[ULRBulrb]'?$/:kind==='2x2'?/^[URFDLBxyz](?:2'?|')?$/:/^(?:[URFDLB]w?|[urfdlbMESxyz])(?:2'?|')?$/;
 const bad=tokens.findIndex(m=>!ok.test(m));if(bad>=0)return {error:'badTurn',at:bad+1,token:tokens[bad].slice(0,24)};
 if(tokens.length>1000)return {error:'mineLong'};return {turns:kind==='pyraminx'?tokens:sideTurns(tokens)}
}
// The same turns as they'd be with the cube held still, so there's no x, y or z to write down. R and its middle one together is L with the cube
// turned over, so it's put down as L, and the sides in every turn after it are called by where they were to begin with.
function sideTurns(tokens){
 // `at` says which side is where now.
 let at={U:'U',R:'R',F:'F',D:'D',L:'L',B:'B'};const turns=[],put=(f,n)=>{n%=4;if(n)turns.push(f+['','','2',"'"][n])};
 for(const m of tokens){
  const n=m.includes('2')?2:m.includes("'")?3:1,name=m[1]==='w'?m[0].toLowerCase():m[0];
  for(const p of made[name]||[name]){
   const k=p[1]?n*3:n;if(!spins[p[0]]){put(at[p[0]],k);continue}
   for(let i=k%4;i--;)at={...at,...Object.fromEntries(Object.entries(spins[p[0]]).map(([to,from])=>[to,at[from]]))}
  }
 }
 return turns
}
// A scramble as it's typed or pasted. Blindfolded ones have wide turns (Rw). They're saved as side turns, and `plain` says what those are. Turns
// that end up next to another of the same side are made one. A small r isn't taken, as it might be meant for R.
function readTyped(text){
 const wide=/^[URFDLB][wW](?:2|')?$/,tokens=typeof text==='string'&&text.length<=4096?text.trim().replace(/[‘’′]/g,"'").split(/\s+/):[];
 if(!tokens.some(m=>wide.test(m)))return readMoves(text);
 if(tokens.length>512)return {error:'limit'};
 const bad=tokens.findIndex(m=>!wide.test(m)&&!/^[URFDLB](?:2|')?$/.test(m));if(bad>=0)return {error:'badTurn',at:bad+1,token:tokens[bad].slice(0,24)};
 const size=m=>m[1]==='2'?2:m[1]?3:1,out=[];for(const m of sideTurns(tokens.map(m=>m.replace('W','w')))){if(out.at(-1)?.[0]!==m[0]){out.push(m);continue}const n=(size(out.pop())+size(m))%4;if(n)out.push(m[0]+['','','2',"'"][n])}
 const plain=out.join(' ');return plain?{...readMoves(plain),plain}:{error:'stillSolved'}
}
function famous(){
 if(!collection)collection=catalog.map(([slug,day,event,number,people,competition,source,scramble,solution])=>{
  scramble=toGame(scramble);solution=toGame(solution);
  const cube=CubeCheck.replay(CubeCheck.solved,scramble);
  const best=route(cube,{entered:solution.split(' ')});
  if(best?.entered.length!==16)throw Error('Invalid competition route');
  return {id:'record-'+slug,slug,day,event,number,people,competition,source,scramble,cube,best,
   builtIn:true,date:Date.parse(day),name:translate('en')(slug),excluded:15,attempts:[]};
 });
 return collection
}
// The fewest moves for each 3×3 from a championship final, in competition letters. Every shorter length was ruled out with the game's own exact
// search (solver/exact.c), and each answer is replayed before it's used. tests/least-moves.mjs checks them. A 2×2 or a Pyraminx is worked out on the spot.
const least={
 'wca-WC2025-333-final-A-1':"B2 D2 L' R D' R2 F L' U' L' F' R2 F L D B2 R' U",
 'wca-WC2025-333-final-A-2':"F R2 L2 F L F R2 D' L F2 R' F2 D2 R F2",
 'wca-WC2025-333-final-A-3':"R' D L D2 B' F U' D L B2 R' D2 R' U2 R2 U2 R'",
 'wca-WC2025-333-final-A-4':"F2 D2 B U L' F' U' L' B2 U L2 B2 U R2 F2 L D2 F'",
 'wca-WC2025-333-final-A-5':"U D' R2 D L D' F2 D2 F D L' U2 R' D2 L2 B' D' L",
 'wca-Euro2026-333-final-A-1':"B2 U' L' F2 D' F2 D' F U2 L' D2 F U B' D B D2 R",
 'wca-Euro2026-333-final-A-2':"B2 D L D F' L' B2 U2 L2 U2 D' B' R' B2 F2 U L2 U2 F2",
 'wca-Euro2026-333-final-A-3':"B2 U B R' F U' R' D' B D' L' B' F' U' D B2 D2 B2",
 'wca-Euro2026-333-final-A-4':"D B2 R2 U' B L2 U' D L2 F U L B2 L' F D2 L' D'",
 'wca-Euro2026-333-final-A-5':"U R F2 R B' R2 L' B' L2 D' B' U2 F2 D F' R2 U2 F2",
 'wca-KewbzUKChampionship2026-333-final-A-1':"D' F2 D R2 D' L2 U2 F2 L2 R2 B' R' U L F' R2 D' L",
 'wca-KewbzUKChampionship2026-333-final-A-2':"D B U' L U' D2 B2 F L' B L U F2 L2 D R2 U F2 U",
 'wca-KewbzUKChampionship2026-333-final-A-3':"R' D R2 D F U' B F2 D' F D' R' F2 D2 F L B",
 'wca-KewbzUKChampionship2026-333-final-A-4':"R L2 B' L' B2 L' B U' L' U' B' R' B2 U L' B' U",
 'wca-KewbzUKChampionship2026-333-final-A-5':"D2 B U B' F L2 F D' B U2 L' F2 U L2 D F L U'",
};
let leasts;
function leastOf(cube){
 if(!leasts){
  leasts=new Map();
  for(const e of root.WCASpeedCatalogue?.lists['3x3']||[])if(least[e.id]){
   const mixed=CubeCheck.replay(CubeCheck.solved,toGame(e.scramble)),best=route(mixed,{entered:toGame(least[e.id]).split(' ')});
   if(best)leasts.set(mixed,{best,excluded:best.entered.length-1,attempts:[]})
  }
  // The fewest-moves records are proven as well.
  for(const {cube,best,excluded} of famous())leasts.set(cube,{best,excluded,attempts:[]})
 }
 return leasts.get(cube)
}
let collection,lastError=null;
function attempt(a){
 if(!a||!validId(a.id)||!date(a.at)||!integer(a.ms,0,Number.MAX_SAFE_INTEGER)||
    !['race','screen'].includes(a.kind)||typeof a.helped!=='boolean')return null;
 const base={id:a.id,at:a.at,ms:a.ms,kind:a.kind,helped:a.helped};
 if(a.kind==='screen')return integer(a.moves,0,1000000)?{...base,moves:a.moves}:null;
 if(![true,false,null].includes(a.won)||!integer(a.target,1,Number.MAX_SAFE_INTEGER))return null;
 return {...base,won:Math.floor(a.ms/10)===Math.floor(a.target/10)?null:a.won,target:a.target}
}
// Times on a real cube, by when they were done, oldest first. One with help says so. The fastest without any is always one of those kept.
function realOf(list){
 const all=new Map();if(Array.isArray(list))for(const r of list)if(r&&date(r.at)&&integer(r.ms,1,Number.MAX_SAFE_INTEGER))all.set(r.at,{at:r.at,ms:Math.min(r.ms,all.get(r.at)?.ms??Infinity),...r.helped===true||all.get(r.at)?.helped?{helped:true}:{}});
 const out=[...all.values()].sort((a,b)=>a.at-b.at);if(out.length<=100)return out;
 const best=out.reduce((m,r)=>!r.helped&&(!m||r.ms<m.ms)?r:m,null),late=out.slice(-100);return !best||late.includes(best)?late:[best,...late.slice(1)]
}
// Ones with help are always written somewhere else than the rest, on the phone and in a backup, as versions before v136 would take them for clean.
const allReal=(clean,helped)=>realOf([...Array.isArray(clean)?clean:[],...Array.isArray(helped)?helped.map(r=>({...r,helped:true})):[]]);
const splitReal=list=>({clean:(list||[]).filter(r=>!r.helped),helped:(list||[]).filter(r=>r.helped).map(({at,ms})=>({at,ms}))});
// `scramble` is what the player typed or a competition used. `setup` is turns we worked out for them, checked not to
// give the best answer away. Whichever a cube gets first is its set-up for good, even if a shorter answer turns up: someone may have written it down.
function combine(entry,other){
 if(!entry.scramble&&!entry.setup){
  if(other.scramble)entry.scramble=other.scramble;
  else if(other.setup)entry.setup=other.setup
 }
 entry.seen=!!(entry.seen||other.seen);
 if(other.fav)entry.fav=true;
 if(!entry.mine&&other.mine)entry.mine=other.mine;
 if(!entry.part&&other.part)entry.part=other.part;
 if(other.real)entry.real=realOf([...entry.real||[],...other.real]);
 const ids=new Set(entry.attempts.map(a=>a.id));
 for(const a of other.attempts)if(!ids.has(a.id)){entry.attempts.push(a);ids.add(a.id)}
 if(other.best&&(!entry.best||other.best.entered.length<entry.best.entered.length)){
  // The computer's first answer stays on show after a shorter one is found.
  if(!entry.quick&&entry.best&&!untested(entry)&&!onlyMine(entry))entry.quick=entry.best.entered;
  entry.best=other.best
 }
 if(!entry.quick&&other.quick)entry.quick=other.quick;
 if(entry.quick&&entry.quick.length<=entry.best.entered.length)delete entry.quick;
 const bound=Math.max(entry.excluded,other.excluded);
 entry.excluded=entry.best&&bound<entry.best.entered.length?bound:-1;
 // A completed length and its old partial work must never coexist.
 if(entry.search&&!checkpointFor(entry,entry.search))delete entry.search;
 if(!needs18(entry))delete entry.allow18
}
function bound(best,n){
 return best&&integer(n,-1,best.entered.length-1)?n:-1
}
// Only the next unproven length has a resumable mask. The worker checks
// its engine version before using it. Never accept these fields from backups.
function checkpointFor(e,p){
 if(!e.best||!p||p.length!==e.excluded+1||p.length<12||p.length>=e.best.entered.length||
    !integer(p.way,0,1)||typeof p.engine!=='string'||!p.engine.length||p.engine.length>128||
    typeof p.done!=='string'||!/^[0-9a-f]{81}$/.test(p.done))return null;
 return {length:p.length,done:p.done,way:p.way,engine:p.engine}
}
function sameSearch(e,source){
 return e&&e.id===source.id&&e.cube===source.cube&&e.date===source.date&&
   e.excluded===source.excluded&&e.best&&e.best.entered.length===source.best?.entered?.length
}
// Permission is local to this saved cube, even before its first section finishes.
const needs18=e=>e.excluded===17&&e.best?.entered.length>18;
function allow18(source){
 return update(source.id,e=>{
  if(!sameSearch(e,source)||!needs18(e))throw Error('missing');
  e.allow18=true;return true
 })
}
function checkpoint(source,partial,ms){
 const {entries}=read(),e=entries.find(row=>row.id===source.id);
 if(!sameSearch(e,source))throw Error('missing');
 const next=checkpointFor(e,partial);
 if((partial&&!next)||!integer(ms,0,Number.MAX_SAFE_INTEGER))throw Error('invalid');
 if(next){
  const prev=e.search;
  if(prev&&prev.engine===next.engine&&prev.way===next.way)
   next.done=Array.from(next.done,(h,i)=>(parseInt(h,16)|parseInt(prev.done[i],16)).toString(16)).join('');
  e.search=next
 }else if(source.search&&source.search.engine===e.search?.engine){
  // Discard an incompatible engine's mask, never another tab's newer one.
  delete e.search
 }
 e.searchMs=Math.max(ms,e.searchMs||0);
 write(entries);return true
}
// Imports can provide replayable solutions. A proof that shorter ones are impossible can't be replayed, so it's only taken with its seal.
function parse(data,local){
 if(!data||data.version!==1||!Array.isArray(data.entries))throw Error('damaged');
 const map=new Map(),personal=new Map();let skipped=0;
 for(const row of data.entries){
  if(!row||!validId(row.id)||!validCube(row.cube)||!Array.isArray(row.attempts)){skipped++;continue}
  const fixed=famous().find(f=>f.id===row.id);
  if(fixed?fixed.cube!==row.cube:row.id.startsWith('record-')||!date(row.date)){skipped++;continue}
  const best=fixed?null:route(row.cube,row.best);
  const e={id:row.id,cube:row.cube,name:fixed?'':nameOf(row.cube),date:fixed?0:row.date,best,
   seen:row.seen===true,excluded:local||best&&row.seal===seal(row.cube,best.entered.length,row.excluded)?bound(best,row.excluded):-1,attempts:[]};
  if(row.fav===true&&!fixed)e.fav=true;
  // One the game saved by itself. It becomes theirs once they save it too.
  if(row.auto===true&&!fixed)e.auto=true;
  const mine=own(e.cube,row.mine),quick=best&&solution(e.cube,row.quick);
  const part=partOf(e.cube,row.part);
  if(mine)e.mine=mine;
  if(part)e.part=part;
  const real=allReal(row.real,row.helpedReal);if(real.length)e.real=real;
  if(quick&&quick.length>best.entered.length)e.quick=quick;
  if(local&&best){
   if(row.allow18===true&&needs18(e))e.allow18=true;
   const pending=checkpointFor(e,row.search);
   if(pending)e.search=pending;
   if(integer(row.searchMs,1,Number.MAX_SAFE_INTEGER))e.searchMs=row.searchMs
  }
  if(!fixed&&row.scramble!==undefined){
   const setup=typeof row.scramble==='string'&&row.scramble.length<=4096?readMoves(toWca(row.scramble)):{};
   if(setup.cube===e.cube)e.scramble=setup.scramble;
   else skipped++
  }
  // Anything wrong with a set-up just means working out another.
  const setup=!fixed&&!e.scramble&&setupFor(e.cube,row.setup,local?null:best);
  if(setup)e.setup=setup;
  if(!fixed&&row.best&&!best)skipped++;
  const seen=new Set();
  for(const item of row.attempts){
   const a=attempt(item);
   if(!a){skipped++;continue}
   if(!seen.has(a.id)){seen.add(a.id);e.attempts.push(a)}
  }
  // One from a championship has its fewest moves already, however it was saved.
  const known=!fixed&&leastOf(e.cube);if(known&&e.excluded<known.excluded)combine(e,copy(known));
  const prev=map.get(e.id)||(!fixed&&personal.get(e.cube));
  if(!prev){map.set(e.id,e);if(!fixed)personal.set(e.cube,e)}
  else if(prev.cube===e.cube){if(!e.auto)delete prev.auto;combine(prev,e)}
  else skipped++
 }
 return {entries:[...map.values()],skipped}
}
// Turns that make this cube, tidied, or undefined. New ones must be longer than the best answer. Once kept, they only have to make the cube.
function setupFor(cube,moves,best){
 if(typeof moves!=='string'||moves.length>400)return;
 const turns=readMoves(toWca(moves));
 if(turns.cube===cube&&!(best&&turns.count<=best.entered.length))return turns.scramble
}
function read(){
 let raw;
 try{raw=root.localStorage.getItem(key)}catch{throw Error('storage')}
 if(raw===null)return {entries:[],skipped:0};
 let data;try{data=JSON.parse(raw)}catch{throw Error('damaged')}
 // `more` is on every cube written from here. One without it has been written by v82 or earlier, which drops what it doesn't know.
 const lost=Array.isArray(data?.entries)?data.entries.filter(e=>e&&typeof e==='object'&&e.more!==true):[];
 if(lost.length)try{
  const kept=JSON.parse(root.localStorage.getItem(moreKey))?.entries;
  for(const e of lost){const k=kept&&Object.hasOwn(kept,e.id)&&kept[e.id];if(k&&k.cube===e.cube)for(const f of extraFields)e[f]??=k[f]}
 }catch{}
 const got=parse(data,true),times=realKept(realKey),helped=realKept(helpedKey);
 for(const e of got.entries){
  const of=all=>{const k=Object.hasOwn(all,e.id)&&all[e.id];return k&&k.cube===e.cube&&Array.isArray(k.real)?k.real:[]},real=realOf([...e.real||[],...allReal(of(times),of(helped))]);
  if(real.length)e.real=real
 }
 return {...got,lost:lost.length>0}
}
// Hearts, the player's own solutions and moves so far are kept a second time by themselves, so going back to an older version for a
// while can't lose them.
const extraFields=['fav','mine','part','quick'];
// Times on a real cube are on their own, where no older version can touch them: one still open in another tab would write the cubes back without them.
const realKey='cubeQuest.scrambles.real.v1',helpedKey='cubeQuest.scrambles.helped.v1';
function realKept(from){try{const v=JSON.parse(root.localStorage.getItem(from));return v?.version===1&&v.entries&&typeof v.entries==='object'?v.entries:{}}catch{return {}}}
function write(entries){
 const json=JSON.stringify({version:1,entries:entries.map(({real,...e})=>({...e,more:true}))}),done=[];
 const put=(k,v)=>v?root.localStorage.setItem(k,v):root.localStorage.removeItem(k);
 try{
  for(const [k,which] of [[helpedKey,'helped'],[realKey,'clean']]){
   const timed=entries.map(e=>[e.id,{cube:e.cube,real:splitReal(e.real)[which]}]).filter(([,v])=>v.real.length),had=root.localStorage.getItem(k),want=timed.length?JSON.stringify({version:1,entries:Object.fromEntries(timed)}):null;
   if(want!==had){done.unshift([k,had]);put(k,want)}
  }
  root.localStorage.setItem(key,json)
 }catch{for(const [k,had] of done)try{put(k,had)}catch{}throw Error('storage')}
 copyMore(entries)
}
// The cubes themselves are already saved by now, so a full phone can only cost the second copy. An out-of-date one would bring back things
// the player has removed, so it's better to have none. My Scrambles says when there isn't one, and it's tried again each time that opens.
let noCopy=false;
function copyMore(entries){
 const more=entries.filter(e=>extraFields.some(f=>e[f])).map(e=>[e.id,Object.fromEntries([['cube',e.cube],...extraFields.filter(f=>e[f]).map(f=>[f,e[f]])])]);
 const want=more.length?JSON.stringify({version:1,entries:Object.fromEntries(more)}):null;noCopy=false;
 try{
  if(root.localStorage.getItem(moreKey)===want)return;
  if(want)root.localStorage.setItem(moreKey,want);else root.localStorage.removeItem(moreKey)
 }catch{noCopy=true;try{root.localStorage.removeItem(moreKey)}catch{}}
}
function backup(){
 const {entries}=read();
 for(const e of entries){delete e.search;delete e.searchMs;delete e.allow18;if(e.best&&e.excluded>=0)e.seal=seal(e.cube,e.best.entered.length,e.excluded);if(e.real){const {clean,helped}=splitReal(e.real);delete e.real;if(clean.length)e.real=clean;if(helped.length)e.helpedReal=helped}}
 return entries.length?{version:1,entries}:undefined
}
function validate(data){
 if(data===undefined)return true;
 try{const {entries,skipped}=parse(data,false);return !skipped||entries.length>0}catch{return false}
}
function restore(data){
 if(data===undefined)return {added:0,attempts:0,skipped:0};
 const parsed=parse(data,false),entries=read().entries,byId=new Map(entries.map(e=>[e.id,e]));
 const personal=new Map(entries.filter(e=>!e.id.startsWith('record-')).map(e=>[e.cube,e]));
 let {skipped}=parsed,added=0,attempts=0;
 for(const e of parsed.entries){
  const fixed=e.id.startsWith('record-');
  const prev=byId.get(e.id)||(!fixed&&personal.get(e.cube));
  if(!prev){
   entries.push(e);if(!fixed)added++;
   attempts+=e.attempts.length;
  }else if(prev.cube!==e.cube)skipped++;
  else{
   const n=prev.attempts.length;if(!e.auto)delete prev.auto;combine(prev,e);attempts+=prev.attempts.length-n
  }
 }
 if(parsed.entries.length)write(entries);
 return {added,attempts,skipped}
}
// A typed scramble starts with only its own reverse for an answer. That's no target until the solver has looked at it.
const untested=e=>!!e.scramble&&!!e.best&&e.excluded<0&&inverse(e.scramble.split(' ')).join(' ')===e.best.entered.join(' ');
// Typed in as moves, then solved by the player in fewer turns, and the computer hasn't been asked yet.
const onlyMine=e=>!!e.scramble&&e.excluded<0&&!!e.mine&&!!e.best&&e.mine.turns.join()===e.best.entered.join();
function list(){
 const {entries,skipped,lost}=read();if(!lost)copyMore(entries);
 return {saved:entries.filter(e=>!e.id.startsWith('record-')).map(e=>({...e,builtIn:false,untested:untested(e)})).sort((a,b)=>b.date-a.date),
  records:famous().map(f=>({...copy(f),seen:!!entries.find(e=>e.id===f.id)?.seen,attempts:entries.find(e=>e.id===f.id)?.attempts||[],real:entries.find(e=>e.id===f.id)?.real,mine:entries.find(e=>e.id===f.id)?.mine,part:entries.find(e=>e.id===f.id)?.part})),skipped}
}
function get(id){
 const {saved,records}=list();
 return saved.find(e=>e.id===id)||records.find(e=>e.id===id)||null
}
function update(id,fn){
 const {entries}=read(),fixed=famous().find(f=>f.id===id);
 let e=entries.find(e=>e.id===id);
 if(!e&&fixed){e={id,cube:fixed.cube,name:'',date:0,best:null,excluded:-1,attempts:[]};entries.push(e)}
 if(!e)throw Error('missing');
 const result=fn(e,entries,!!fixed);
 write(entries);return result
}
// quest.js is told too, as it may be one of today's Par Five cubes. That has to last even if this cube is deleted.
function seen(id){
 const e=get(id);if(e)root.cubeSeen?.(e.cube);
 return update(id,e=>{e.seen=true;return true})
}
// Help with a cube counts however it was put in, so find it by its colours. Nothing to do if it isn't saved.
function seenCube(cube){
 // Today's Par Five hears first, as it has to know even when the saved cubes can't be read.
 root.cubeSeen?.(cube);
 const ids=[...read().entries,...famous()].filter(e=>e.cube===cube).map(e=>e.id);
 for(const id of new Set(ids))seen(id);
 return ids.length>0
}
function record(id,data){
 if(!data||typeof data.ms!=='number'||data.ms<0)throw Error('invalid');
 const a=attempt({...data,id:data.id??uid(),at:data.at??Date.now(),ms:Math.round(data.ms),helped:data.helped??false});
 if(!a)throw Error('invalid');
 return update(id,e=>{
  const prior=e.attempts.find(x=>x.id===a.id);
  if(prior)return prior;
  // `seen` is whether the answer had been looked at by the time it was solved, for one that's saved a while afterwards.
  a.helped=a.helped||(typeof data.seen==='boolean'?data.seen:!!e.seen);
  e.attempts.push(a);return a
 })
}
// Keeps turns that make this cube, unless it already has some.
function prepared(id,moves){
 return update(id,(e,_,fixed)=>{
  const setup=!fixed&&!e.scramble&&!e.setup&&setupFor(e.cube,moves,e.best);
  if(!setup)throw Error('invalid');
  e.setup=setup;return true
 })
}
// Turns for a saved cube that only has its colours, worked out while it may have been deleted or saved again. They're only for that very one.
function mended(id,{cube,turns}){
 const made=readMoves(toWca(turns.join(' ')));if(made.cube!==cube)throw Error('invalid');
 return update(id,(e,_,fixed)=>{
  if(fixed||e.cube!==cube)throw Error('invalid');
  combine(e,{best:route(cube,{entered:inverse(made.scramble.split(' '))}),excluded:-1,attempts:[],scramble:made.scramble});return true
 })
}
// Turns that make a cube from a solved one, longer than `best` and not following it. From a small worker of its own, or null without one.
function madeBy({cube,best}){
 return new Promise(ok=>{
  let w;const end=list=>{w?.terminate();ok(list||null)};
  try{w=new Worker(new URL('solver/setup.js',document.baseURI))}catch{return ok(null)}
  w.onmessage=({data})=>end(data?.setup);w.onerror=w.onmessageerror=()=>end(null);w.postMessage({cube,best:best?.entered||best||[]})
 })
}
// Which way to hold a saved Pyraminx before its turns are made.
const held=(e,t)=>{const at=root.PyraminxSaved.hold(e);return t('framePyraminx').replace('%',t('ink'+at.front)).replace('%',t('ink'+at.down))};
function favour(id,on){
 return update(id,(e,_,fixed)=>{
  if(fixed)throw Error('invalid');
  if(on)e.fav=true;else delete e.fav;
  return !!on
 })
}
// The player's own solution. A new one takes the old one's place, as only they can ask for it. If it's the shortest yet, it's the best too.
function keepMine(id,{turns,helped=false,at=Date.now()}={}){
 return update(id,(e,_,fixed)=>{
  const mine=own(e.cube,{turns,helped,at});
  if(!mine)throw Error('invalid');
  if(!fixed&&turns.length<=512&&(!e.best||turns.length<e.best.entered.length))combine(e,{best:route(e.cube,{entered:turns}),excluded:e.excluded,attempts:[]});
  e.mine=mine;return copy(mine)
 })
}
// A cube solved in a game: the cube, the player's own solution and the attempt go in together or not at all, so trying again after a failure is safe.
// It may be a cube they already have. Another solution of theirs is only replaced when `replacing` says which one, by its date.
// Otherwise nothing is written and it comes back as {had}.
// `quiet` keeps the solution and no attempt, for one whose result is kept somewhere else.
// Turns typed in or used at a competition, kept with a cube that has none yet. One that has some never changes.
const mixedBy=(e,text)=>{if(!text||e.scramble||e.setup||e.id.startsWith('record-'))return;const made=readMoves(text);if(made.cube===e.cube)e.scramble=made.scramble};
// The one with these colours in `entries`, put there if it's new. `auto` is for one the game saves by itself.
function among(entries,cube,auto){
 const fixed=famous().find(f=>f.cube===cube);let e=entries.find(e=>e.cube===cube&&!e.id.startsWith('record-'))||fixed&&entries.find(e=>e.id===fixed.id);
 if(e){if(!auto)delete e.auto;return e}
 e=fixed?{id:fixed.id,cube,name:'',date:0,best:null,excluded:-1,attempts:[]}:{id:uid(),cube,name:nameOf(cube),date:Date.now(),seen:false,best:null,excluded:-1,attempts:[],...auto?{auto:true}:{}};entries.push(e);return e
}
// Puts one from a game here with nothing about how it went. `best` is a way to solve it, and `setup` turns that were shown for making it.
function file({cube,best,scramble,setup}){
 if(!validCube(cube))throw Error('invalid');
 const {entries}=read(),n=entries.length,e=among(entries,cube,true),fresh=entries.length>n;
 if(!e.id.startsWith('record-')){if(!e.best)combine(e,{best:route(cube,{entered:best}),excluded:-1,attempts:[]});mixedBy(e,scramble);const made=!e.scramble&&!e.setup&&setup&&setupFor(cube,setup,e.best);if(made)e.setup=made}
 write(entries);return {id:e.id,fresh}
}
// Takes one solve away again: {play} by its id, {real} and {mine} by when they were done.
function take(id,{play,real,mine}){
 return update(id,e=>{
  if(play)e.attempts=e.attempts.filter(a=>a.id!==play);
  if(real&&e.real){e.real=e.real.filter(r=>r.at!==real);if(!e.real.length)delete e.real}
  if(mine&&e.mine?.at===mine)delete e.mine;return true
 })
}
// `at` is when it was solved, as the history has it, so that the two can be matched.
function keepSolved({cube,best,turns,ms,moves,replacing,quiet,scramble,auto,helped,at}){
 if(!validCube(cube))throw Error('invalid');
 const {entries}=read(),now=Date.now();
 let e=entries.find(e=>e.cube===cube&&!e.id.startsWith('record-'))||entries.find(e=>e.cube===cube);
 const help=!!helped||!!e?.seen,mine=own(cube,{turns,helped:help,at:now}),a=!quiet&&attempt({id:uid(),at:at&&date(at)?at:now,ms:Math.round(ms),kind:'screen',moves,helped:help});
 if(!mine||!a&&!quiet)throw Error('invalid');
 const had=e?.mine,same=had&&had.turns.join()===mine.turns.join();
 if(had&&!same&&replacing!==had.at)return {had:{moves:had.turns.length,at:had.at}};
 e=among(entries,cube,auto);
 if(!e.id.startsWith('record-'))for(const entered of [best,turns])if(entered.length<=512&&(!e.best||entered.length<e.best.entered.length))combine(e,{best:route(cube,{entered}),excluded:e.excluded,attempts:[]});
 mixedBy(e,scramble);if(!same)e.mine=mine;
 if(a)e.attempts.push(a);write(entries);return {id:e.id,...a?{play:a.id}:{},...same?{}:{mine:now}}
}
// A time on a real cube. `at` is when, if it wasn't just now. `best` is a way to solve it, so that it's a cube the rest of the page can use.
function keepReal({cube,best,ms,scramble,auto,at,helped}){
 if(!validCube(cube)||!integer(ms,1,Number.MAX_SAFE_INTEGER))throw Error('invalid');
 const {entries}=read(),e=among(entries,cube,auto),now=at&&date(at)&&!e.real?.some(r=>r.at===at)?at:Math.max(Date.now(),(e.real?.at(-1)?.at||0)+1);
 if(!e.id.startsWith('record-')&&!e.best)combine(e,{best:route(cube,{entered:best}),excluded:-1,attempts:[]});
 mixedBy(e,scramble);e.real=realOf([...e.real||[],{at:now,ms,...helped?{helped:true}:{}}]);write(entries);return {id:e.id,real:now}
}
// The player's own solution to these colours, if there is one.
const minesOf=cube=>{const {entries}=read();return (entries.find(e=>e.cube===cube&&!e.id.startsWith('record-'))||entries.find(e=>e.cube===cube))?.mine};
// Turns so far, to carry on from another time, or null once they've been used.
function keepPart(id,data){
 return update(id,e=>{
  if(data===null){delete e.part;return true}
  const part=partOf(e.cube,{helped:false,at:Date.now(),...data,ms:Math.round(data?.ms)});
  if(!part)throw Error('invalid');
  e.part=part;return copy(part)
 })
}
function remove(id){
 const removed=update(id,(e,entries,fixed)=>{
  if(fixed)throw Error('invalid');
  entries.splice(entries.indexOf(e),1);return true
 });
 // Also clear any residue from the standalone search preview.
 try{root.localStorage.removeItem('cubeQuest.shortest.v1.'+id)}catch{}
 return removed
}
// With `mine` it's a cube of their own, even if the same one comes with the game.
function add({cube,best,excluded,progress,mine},setup){
 if(!validCube(cube))throw Error('invalid');
 const entries=read().entries;
 const answer=route(cube,best),seen=entries.find(e=>e.cube===cube&&!e.id.startsWith('record-'));
 const incoming={seen:false,best:answer,excluded:bound(answer,excluded),attempts:[]};
 if(setup?.cube===cube)incoming.scramble=setup.scramble;
 // A late worker result must never recreate a deleted cube. Commit the
 // new answer/bound, time and removal of finished bits in one write.
 if(progress){
  if(!sameSearch(seen,progress.source))throw Error('missing');
  if(!answer||!integer(progress.ms,0,Number.MAX_SAFE_INTEGER))throw Error('invalid');
  seen.searchMs=Math.max(progress.ms,seen.searchMs||0);
  delete seen.search
 }
 if(seen){if(mine)delete seen.auto;combine(seen,incoming);write(entries);return seen.id}
 const fixed=!mine&&famous().find(f=>f.cube===cube);
 if(fixed)return fixed.id;
 const e={id:uid(),cube,name:nameOf(cube),date:Date.now(),...incoming};
 entries.push(e);write(entries);return e.id
}
function safe(fn){
 return (...args)=>{
  lastError=null;
  try{return fn(...args)}catch(err){
   lastError=['storage','damaged','missing'].includes(err.message)?err.message:'invalid';return null
  }
 }
}
// English, Welsh, Spanish, Simplified Chinese, Japanese.
const strings={
 won:'Won|Ennill|Victoria|胜|勝ち',
 lost:'Lost|Colli|Derrota|负|負け',
 draw:'Draw|Cyfartal|Empate|平局|引き分け',
 settings:'Settings|Gosodiadau|Ajustes|设置|設定',
 puzzles:'Which puzzle|Pa bos|Qué puzle|选择魔方|パズルの種類',
 all:'All|Pob un|Todos|全部|すべて',
 savedCount:'Saved|Wedi’u cadw|Guardados|已保存|保存済み',
 favourite:'Favourite|Ffefryn|Favorito|收藏|お気に入り',
 favourites:'Favourites|Ffefrynnau|Favoritos|收藏|お気に入り',
 sort:'Sort|Trefnu|Orden|排序|並べ替え',
 // What each way of sorting says. The second is for the other way round.
 byFewest:'Fewest|Lleiaf|Menos|最少|少ない',byFewest2:'Most|Mwyaf|Más|最多|多い',
 byDate:'Newest|Newydd|Nuevos|最新|新しい',byDate2:'Oldest|Hen|Antiguos|最早|古い',
 byName:'A–Z|A–Y|A–Z|A–Z|A–Z',byName2:'Z–A|Y–A|Z–A|Z–A|Z–A',
 oneMove:'% move|% tro|% movimiento|% 步|% 手',
 nMoves:'% moves|% tro|% movimientos|% 步|% 手',
 soFar:'% so far|% hyd yma|% hasta ahora|目前 % 步|現在 % 手',
 possible:'Fewest possible|Lleiaf posibl|Mínimo posible|最少步数|最少手数',
 couldBe:'Could be shorter|Gallai fod yn fyrrach|Podría ser más corta|可能更短|もっと短いかも',
 notStarted:'Not started|Heb ddechrau|Sin empezar|未开始|未開始',
 pausedShort:'Paused|Wedi’i oedi|En pausa|已暂停|一時停止中',
 checked:'Paused · %% checked|Wedi’i oedi · %% wedi’i wirio|En pausa · %% comprobado|已暂停 · 已检查 %%|一時停止中 · %% 確認済み',
 master:'Move Master|Move Master|Move Master|Move Master|Move Master',
 masterHint:'Find the fewest moves.|Dod o hyd i’r ateb byrraf.|Busca la solución más corta.|寻找最短解法。|最短手順を探そう。',
 masterEmpty:'Save a 3×3 in My Scrambles, and Move Master can look for its shortest answer.|Cadwa giwb 3×3 yn Fy mhosau, a gall Move Master chwilio am ei ateb byrraf.|Guarda un 3×3 en Mis mezclas y Move Master buscará su solución más corta.|先在“我的打乱”中保存一个3×3，Move Master 就能寻找最短解法。|スクランブルに3×3を保存すると、Move Master が最短手順を探します。',
 nothing:'Nothing here yet|Dim byd yma eto|Aún no hay nada|这里还没有内容|まだ何もありません',
 recent:'Recent|Diweddar|Recientes|最近|最近',noneLoved:'No favourites yet|Dim ffefrynnau eto|Aún no hay favoritos|还没有收藏|お気に入りはまだありません',seeAll:'See them all|Gweld pob un|Ver todas|查看全部|すべて見る',
 noHearts:'Tap a cube’s heart to keep it here.|Tapia galon ciwb i’w gadw yma.|Toca el corazón de un cubo para guardarlo aquí.|点按魔方的心形，即可收藏到这里。|ハートをタップすると、ここに入ります。',
 scramble:'Scramble|Cymysgiad|Mezcla|打乱|スクランブル',
 myAnswer:'My solution|Fy ateb i|Mi solución|我的解法|自分の解法',
 computer:'Computer’s solution|Ateb y cyfrifiadur|Solución del ordenador|电脑解法|コンピューターの解法',
 recordAnswer:'Record solution|Ateb y record|Solución récord|纪录解法|記録の解法',
 notYet:'Not yet|Ddim eto|Aún no|还没有|まだ',
 notWorked:'Not worked out|Heb ei gyfrifo|Sin calcular|尚未计算|未計算',
 notProven:'Not proven|Heb ei brofi|Sin demostrar|尚未证明|未証明',
 between:'It’s somewhere from % to % moves.|Mae rhywle rhwng % a % tro.|Está entre % y % movimientos.|在 % 到 % 步之间。|% 手から % 手の間です。',
 howMine:'Solve it on screen and save your solution, or enter the turns you used on your own one.|Datrysa fe ar y sgrin a chadw dy ateb, neu rho’r troadau wnest ti ar dy un di.|Resuélvelo en pantalla y guarda tu solución, o pon los giros que hiciste con el tuyo.|在屏幕上还原并保存你的解法，或输入你用自己的魔方时的步骤。|画面で解いて保存するか、自分のパズルで使った手順を入れよう。',
 addTime:'Add a time|Ychwanegu amser|Añadir un tiempo|添加成绩|タイムを追加',
 enterMine:'Enter my solution|Rhoi fy ateb i mewn|Poner mi solución|输入我的解法|自分の解法を入力',otherMine:'Enter a different one|Rhoi un gwahanol i mewn|Poner otra|输入另一个解法|別の解法を入力',
 minePicture:'Hold it as it is in this picture.|Dalia fe fel y mae yn y llun hwn.|Sujétalo como en esta imagen.|按图中的方向拿好。|この絵と同じ向きで持とう。',
 mineCube:"Use U R F D L B with spaces. Add ' for anticlockwise or 2 for a half turn. Whole-cube turns (x y z), wide turns (r or Rw) and middle turns (M E S) work too.|Defnyddia U R F D L B gyda bylchau. Ychwanega ' am dro gwrthglocwedd neu 2 am hanner tro. Mae troi’r ciwb cyfan (x y z), troadau llydan (r neu Rw) a throadau canol (M E S) yn gweithio hefyd.|Usa U R F D L B con espacios. Añade ' para girar en sentido antihorario o 2 para media vuelta. También valen los giros del cubo entero (x y z), los dobles (r o Rw) y los centrales (M E S).|用空格分隔 U R F D L B。加 ' 表示逆时针，2 表示半圈。也可以用整体转动（x y z）、双层转动（r 或 Rw）和中层转动（M E S）。|U R F D L B を空白で区切ります。逆時計回りは '、半回転は 2。全体の回転（x y z）、2層回し（r か Rw）、中央の層（M E S）も使えます。",
 mineTwo:"Use U R F D L B with spaces. Add ' for anticlockwise or 2 for a half turn. Whole-cube turns (x y z) work too.|Defnyddia U R F D L B gyda bylchau. Ychwanega ' am dro gwrthglocwedd neu 2 am hanner tro. Mae troi’r ciwb cyfan (x y z) yn gweithio hefyd.|Usa U R F D L B con espacios. Añade ' para girar en sentido antihorario o 2 para media vuelta. También valen los giros del cubo entero (x y z).|用空格分隔 U R F D L B。加 ' 表示逆时针，2 表示半圈。也可以用整体转动（x y z）。|U R F D L B を空白で区切ります。逆時計回りは '、半回転は 2。全体の回転（x y z）も使えます。",
 minePyraminx:"Use U L R B with spaces, and small u l r b for the points. Add ' for anticlockwise.|Defnyddia U L R B gyda bylchau, ac u l r b bach am y pwyntiau. Ychwanega ' am dro gwrthglocwedd.|Usa U L R B con espacios, y u l r b minúsculas para las puntas. Añade ' para girar en sentido antihorario.|用空格分隔 U L R B，小写 u l r b 表示尖角。加 ' 表示逆时针。|U L R B を空白で区切り、角は小文字の u l r b。逆時計回りは ' を付けます。",
 badTurn:'Check turn|Gwiria’r tro|Revisa el giro|检查转动|手順を確認',mineLong:'That’s too many turns.|Mae hynny’n ormod o droadau.|Son demasiados giros.|步骤太多。|手順が長すぎます。',
 mineLeft:'Not solved yet. This is how it looks after %.|Heb ei ddatrys eto. Dyma sut mae’n edrych ar ôl %.|Aún no está resuelto. Así queda después de %.|还没有还原。这是 % 之后的样子。|まだ完成していません。%のあとの様子です。',
 mineSolved:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|完成！',mineInstead:'This will take the place of the one you have now: %.|Bydd hwn yn cymryd lle’r un sydd gen ti nawr: %.|Sustituirá a la que tienes ahora: %.|这会替换你现在的解法：%。|今の解法（%）と入れ替わります。',
 screen:'Solve on screen|Datrys ar y sgrin|Resolver en pantalla|在屏幕上还原|画面で解く',
 partSaved:'You’ve saved % moves so far.|Rwyt ti wedi cadw % tro hyd yma.|Has guardado % movimientos hasta ahora.|目前已保存 % 步。|ここまで % 手を保存しました。',
 lookHelps:'Looking at this counts as help the next time you solve it.|Bydd edrych ar hwn yn cyfrif fel help y tro nesaf y byddi di’n ei ddatrys.|Verla contará como ayuda la próxima vez que lo resuelvas.|查看后，下次还原会算作有提示。|見ると、次に解くときはヒントありになります。',
 spoil:'Want to see the answer?|Eisiau gweld yr ateb?|¿Quieres ver la solución?|要查看解法吗？|答えを見ますか？',
 watch:'Watch the solution|Gwylio’r ateb|Ver la solución|观看解法|解法を見る',
 show:'Show the moves|Dangos y troadau|Ver los movimientos|显示步骤|手順を表示',
 workOut:'Work it out|Cyfrifo’r ateb|Calcularla|计算|計算する',
 hold:'White on top, green in front.|Gwyn ar ben, gwyrdd o dy flaen.|Blanco arriba y verde al frente.|白色朝上，绿色朝前。|白を上、緑を手前に。',
 enterPuzzle:'Scan or enter a puzzle|Sganio neu roi pos i mewn|Escanear o introducir un puzle|扫描或输入魔方|パズルをスキャン・入力',
 frame:'Start with it solved: white on top, green facing you.|Dechreua gydag un wedi’i ddatrys: gwyn ar ben, gwyrdd yn dy wynebu.|Empieza con él resuelto: blanco arriba, verde hacia ti.|从还原状态开始：白色朝上，绿色朝向你。|完成した状態から。白が上、緑が手前。',
 
 exists:'Already saved|Wedi’i gadw eisoes|Ya guardado|已保存|保存済み',
 title:'My Scrambles|Fy mhosau|Mis mezclas|我的打乱|スクランブル',
 framePyraminx:'Start solved, with % in front and % underneath. U is the top, L is left, R is right and B is the back. A small letter turns just the point.|Dechreua gydag un wedi’i ddatrys, % o dy flaen a % oddi tano. U yw’r brig, L y chwith, R y dde a B y cefn. Mae llythyren fach yn troi’r pwynt yn unig.|Empieza con uno resuelto, % al frente y % abajo. U es arriba, L izquierda, R derecha y B atrás. Una letra minúscula gira solo la punta.|从还原状态开始，%朝前，%在下。U 是上，L 是左，R 是右，B 是后。小写字母只转动尖角。|完成状態から、%を手前、%を下にします。Uは上、Lは左、Rは右、Bは後ろです。小文字は角だけを回します。',
 inkY:'yellow|melyn|amarillo|黄色|黄',inkB:'blue|glas|azul|蓝色|青',inkR:'red|coch|rojo|红色|赤',inkG:'green|gwyrdd|verde|绿色|緑',fullSolve:'Full Solve|Datrysiad Llawn|Solución completa|完整还原|フルソルブ',
 mine:'Saved|Wedi’u cadw|Guardados|已保存|保存済み',realCube:'Real cube|Ciwb go iawn|Cubo real|真实魔方|本物のキューブ',
 famous:'WCA scrambles|Cymysgiadau WCA|Mezclas de la WCA|WCA 打乱|WCAスクランブル',
 intro:'Four scrambles. Five record holders. Can you solve one in 16 moves?|Pedwar cymysgiad. Pum deiliad record. Elli di ddatrys un mewn 16 tro?|Cuatro mezclas. Cinco plusmarquistas. ¿Puedes resolver una en 16 movimientos?|四个打乱，五位纪录保持者。你能用16步还原其中一个吗？|4つのスクランブルと5人の記録保持者。16手で解けるかな？',
 empty:'Save your first scramble|Cadwa dy gymysgiad cyntaf|Guarda tu primera mezcla|保存第一个打乱|最初のスクランブルを保存',
 hint:'Scan one, type in its colours, or put in a scramble. It gets a name of its own.|Sgania un, teipia’r lliwiau, neu rho gymysgiad i mewn. Bydd yn cael ei enw ei hun.|Escanea uno, introduce sus colores o escribe una mezcla. Tendrá su propio nombre.|扫描、输入颜色或输入打乱，它会有自己的名字。|スキャンするか、色やスクランブルを入力してね。名前は自動でつくよ。',
 mineOnly:'Saved by me|Wedi’u cadw gen i|Guardadas por mí|我保存的|自分で保存',random:'Random Solves|Datrysiadau ar hap|Resoluciones al azar|随机还原|ランダムソルブ',unfinished:'Unfinished|Heb ei orffen|Sin terminar|未完成|途中',
 back:'Back|Yn ôl|Volver|返回|戻る',
 save:'Save|Cadw|Guardar|保存|保存',
 speedSays:'Real scrambles from official World Cube Association finals. You get one timed go at each. Save one and it’s in your Saved list too.|Cymysgiadau go iawn o rowndiau terfynol swyddogol y World Cube Association. Un cynnig wedi’i amseru sydd gen ti ar bob un. Cadwa un a bydd yn dy restr Wedi’u cadw hefyd.|Mezclas reales de finales oficiales de la World Cube Association. Tienes un intento cronometrado en cada una. Si guardas una, también estará en Guardados.|来自世界魔方协会（WCA）官方决赛的真实打乱。每个只有一次计时机会。保存后也会出现在“已保存”中。|世界キューブ協会（WCA）公認大会の決勝で使われた本物のスクランブルです。計測できるのは1問につき1回。保存すると「保存済み」にも入ります。',
 fewestMoves:'Fewest Moves records|Recordiau’r lleiaf o droion|Récords de menos movimientos|最少步数纪录|最少手数の記録',
 solveN:'Scramble %|Cymysgiad %|Mezcla %|打乱 %|スクランブル %',allDifferent:'% different scrambles|% cymysgiad gwahanol|% mezclas distintas|%个不同的打乱|ちがうスクランブル%個',you:'You|Ti|Tú|你|あなた',inFinal:'Final|Rownd derfynol|Final|决赛|決勝',finalTimes:'Times in the final|Amserau’r rownd derfynol|Tiempos de la final|决赛成绩|決勝の記録',
 timesSay:'The top three’s times for this solve. Sometimes a spare scramble is used instead, so one of them may have had a different puzzle.|Amserau’r tri uchaf ar gyfer y datrysiad hwn. Weithiau defnyddir cymysgiad sbâr, felly gallai un ohonyn nhw fod wedi cael pos gwahanol.|Los tiempos de los tres primeros en esta resolución. A veces se usa una mezcla de reserva, así que alguno pudo tener otro puzle.|前三名在这一次的成绩。有时会改用备用打乱，因此其中有人可能解的是不同的谜题。|上位3人のこの試技の記録です。予備のスクランブルが使われることもあるため、別の問題だった人がいるかもしれません。',
 oneGo:'One go. You get 15 seconds to look, then the clock starts.|Un cynnig. Mae gen ti 15 eiliad i edrych, yna mae’r cloc yn dechrau.|Un intento. Tienes 15 segundos para mirar y luego empieza el reloj.|只有一次机会。观察15秒后开始计时。|挑戦は1回。15秒間見たあと、計時が始まります。',
 goScreen:'Compete on screen|Cystadlu ar y sgrin|Competir en pantalla|在屏幕上比赛|画面で挑戦',goReal:'Compete with a real one|Cystadlu gydag un go iawn|Competir con uno de verdad|用实物比赛|実物で挑戦',
 tryScreen:'Practise on screen|Ymarfer ar y sgrin|Practicar en pantalla|在屏幕上练习|画面で練習',tryReal:'Practise with a real one|Ymarfer gydag un go iawn|Practicar con uno de verdad|用实物练习|実物で練習',practiseSays:'If you practise first, you’ll have seen it before you compete.|Os wyt ti’n ymarfer gyntaf, byddi di wedi’i weld cyn cystadlu.|Si practicas antes, ya lo habrás visto cuando compitas.|如果先练习，比赛前你就已经见过它了。|先に練習すると、挑戦の前に問題を見ることになります。',
 saveMine:'Copy to My Scrambles|Copïo i Fy mhosau|Copiar a Mis mezclas|复制到我的打乱|スクランブルにコピー',copyLater:'After your go you can copy it to My Scrambles.|Ar ôl dy gynnig galli di ei gopïo i Fy mhosau.|Después de tu intento podrás copiarlo a Mis mezclas.|挑战之后，可以把它复制到我的打乱。|挑戦のあと、スクランブルにコピーできます。',inMine:'See it in My Scrambles|Gweld yn Fy mhosau|Verlo en Mis mezclas|在我的打乱中查看|スクランブルで見る',
 competition1:'Competition|Cystadleuaeth|Competición|比赛|大会',onScreen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面で',noTime:'No time|Dim amser|Sin tiempo|无成绩|記録なし',forget:'Delete Competition time|Dileu amser y gystadleuaeth|Borrar el tiempo de competición|删除比赛成绩|大会の記録を削除',forgetYes:'Delete|Dileu|Eliminar|删除|削除',forgetSure:'Delete it? Then you can have another Competition go at this one.|Ei ddileu? Yna cei di roi cynnig arall arno mewn cystadleuaeth.|¿Borrarlo? Así podrás volver a competir con esta.|要删除吗？删除后可以再次用它进行比赛。|削除しますか？もう一度この問題で大会に挑戦できます。',
 delete:'Delete|Dileu|Eliminar|删除|削除',
 sure:'Delete this scramble and all its practice records?|Dileu’r cymysgiad hwn a’i holl gofnodion ymarfer?|¿Eliminar esta mezcla y todos sus registros de práctica?|删除此打乱及其所有练习记录？|このスクランブルとすべての練習記録を削除しますか？',
 cancel:'Cancel|Canslo|Cancelar|取消|キャンセル',
 teach:'Teach me|Dysgu fi|Enséñame|教我|教えて',
 race:'Race it|Rasio|Competir|比赛|対決',
 setUp:'Set it up|Ei baratoi|Preparar|复现打乱|再現する',
 search:'Find the fewest moves|Dod o hyd i’r ateb byrraf|Buscar la solución más corta|寻找最短解|最短手順を探す',
 minimum18:'At least 18|O leiaf 18|Al menos 18|至少 18 步|最低でも18手',
 resumeSearch:'Resume search|Ailddechrau chwilio|Reanudar búsqueda|继续搜索|探索を再開',
 solve:'Show me the turns|Dangos y troadau i mi|Ver los giros|演示步骤|回し方を見る',
 moves:'Moves|Troion|Movimientos|步数|手数',
 final:'Final · attempt|Rownd derfynol · cynnig|Final · intento|决赛 · 第几次尝试|決勝・試技',
 tronto:'The Original 16|Yr 16 Wreiddiol|Los primeros 16|首次16步|初の16手',
 ashfield:'Double Trouble|Her Ddwbl|Reto doble|双人同创纪录|ダブルチャレンジ',
 brown:'The British 16|Yr 16 Brydeinig|Los 16 británicos|英国16步|英国の16手',
 raciti:'Third Time Lucky|Trydydd Cynnig Lwcus|A la tercera va la vencida|第三次的好运|三度目の正直',
 stats:'Practice records|Cofnodion ymarfer|Registros de práctica|练习记录|練習記録',
 sendMix:'Send this scramble|Anfon y cymysgiad hwn|Enviar esta mezcla|发送这个打乱|このスクランブルを送る',mixCopied:'Copied. Paste it into a message.|Wedi’i gopïo. Gludwch ef mewn neges.|Copiado. Pégalo en un mensaje.|已复制。粘贴到消息里即可。|コピーしました。メッセージに貼り付けてください。',mixCopy:'Copy this into a message:|Copïwch hwn i neges:|Copia esto en un mensaje:|把这段复制到消息里：|これをメッセージにコピーしてください：',
 attempts:'Attempts|Cynigion|Intentos|尝试次数|試技数',
 assisted:'With help|Gyda help|Con ayuda|有提示|ヒントあり',
 fastest:'Fastest|Cyflymaf|Más rápido|最快|最速',
 fewest:'Fewest moves|Lleiaf o droion|Menos movimientos|最少步数|最少手数',
 allTimes:'Show all|Dangos y cyfan|Ver todos|显示全部|すべて表示',
 noattempts:'Your times and moves will appear here.|Bydd dy amseroedd a dy droion yn ymddangos yma.|Aquí verás tus tiempos y movimientos.|你的用时和步数会显示在这里。|タイムと手数がここに表示されます。',
 source:'Scramble source|Ffynhonnell y cymysgiad|Fuente de la mezcla|打乱来源|スクランブルの出典',
 storage:'Couldn’t save or access your scrambles. Check free space and storage permissions.|Methu cadw neu agor dy gymysgiadau. Gwiria’r lle rhydd a’r hawliau storio.|No se pudo guardar o leer. Comprueba el espacio y los permisos.|无法保存或读取。请检查空间和存储权限。|保存または読み込みができません。空き容量と権限を確認してください。',
 noCopy:'Your cubes are saved, but there’s no room for the safety copy of your hearts and solutions. Free some space, or make a backup in Settings.|Mae dy giwbiau wedi’u cadw, ond does dim lle i’r copi diogelwch o dy galonnau a’th atebion. Rhyddha le, neu gwna gopi wrth gefn yn y Gosodiadau.|Tus cubos están guardados, pero no hay espacio para la copia de seguridad de tus corazones y soluciones. Libera espacio o haz una copia en Ajustes.|魔方已保存，但没有空间存放收藏和解法的安全副本。请清理空间，或在“设置”中备份。|キューブは保存されましたが、ハートと解法の予備を保存する空きがありません。空きを増やすか、設定でバックアップしてください。',
 damaged:'Can’t read this library. Your saved data hasn’t been overwritten.|Methu darllen y llyfrgell. Nid yw dy ddata wedi’i drosysgrifo.|No se puede leer la colección. Tus datos siguen intactos.|无法读取。已保存的数据未被覆盖。|読み込めません。保存データは上書きされていません。',
 skipped:'Some damaged records were skipped.|Hepgorwyd rhai cofnodion diffygiol.|Se omitieron registros dañados.|已跳过损坏的记录。|破損した記録を飛ばしました。',
 missing:'This scramble is no longer saved.|Nid yw’r cymysgiad hwn wedi’i gadw bellach.|Esta mezcla ya no está guardada.|此打乱已被删除。|このスクランブルは削除されました。',
 noTurns:'Couldn’t work out the turns to set it up. Please try again.|Methu cyfrifo’r troeon i’w osod. Rho gynnig arall arni.|No se pudieron calcular los giros para prepararlo. Inténtalo otra vez.|无法算出打乱步骤，请再试一次。|準備の手順を計算できなかったよ。もう一度試してね。',
 invalid:'Couldn’t verify this result.|Methu gwirio’r canlyniad hwn.|No se pudo verificar el resultado.|无法验证此结果。|この結果を確認できませんでした。',
 retry:'Try again|Rho gynnig arall arni|Reintentar|重试|再試行'
};
function translate(language){
 const index=Math.max(0,['en','cy','es','zh','ja'].indexOf(language.split('-')[0]));
 return key=>(strings[key]||strings.invalid).split('|')[index]
}
const notice='This information is based on competition results owned and maintained by the World Cube Association, published at https://worldcubeassociation.org/results as of December 29, 2026.';
// The look of the new Home, for its other pages. shortest.js uses it too.
const pageStyle=`
:host{display:block;color:#15181b;font:400 16px/1.35 CSPPoppins,system-ui,sans-serif;text-align:left}
*{box-sizing:border-box;overflow-wrap:anywhere}[hidden]{display:none!important}
h1,h2,h3,p{margin:0;letter-spacing:-.04em}p{letter-spacing:-.015em}
button,input,textarea,select{font:inherit;color:inherit;min-width:0;min-height:46px;border:0;border-radius:16px;background:#f0f2f6;padding:10px 14px;text-transform:none}
button{appearance:none;font-weight:700;letter-spacing:-.03em;cursor:pointer;touch-action:manipulation}
input,textarea{width:100%;border:2px solid #c8cbd1;background:#fff}
:focus-visible{outline:3px solid #195fb7;outline-offset:2px}button:active{transform:scale(.98)}
.pill{display:block;width:100%;min-height:52px;border-radius:50px;background:#191b20;color:#fff;font-size:17px;margin:14px 0 4px}
.pill:disabled{background:#c8cbd1;color:#545961}
.quiet{display:block;width:100%;background:none;color:#454b54;font-size:15px}
small{display:block;font-size:13px;color:#545961}
.family-orange{--tile:#ffbb77;--card:#fff5ea}.family-neutral{--tile:#eaedf3;--card:#f6f7fa}
.family-coral{--tile:#ffa69c}.family-green{--tile:#a8edaa}.family-blue{--tile:#abe0ff}.family-yellow{--tile:#ffe98d}
`;
const style=pageStyle+`
main{outline:none}
.brief{--card:#fff}.brief .seg{background:#fff;border-radius:50px}.brief .seg button{display:flex;align-items:center;justify-content:center;gap:7px}.brief .seg svg{width:20px;height:20px}.brief .panel{background:#fff}.mid{text-align:center;font-size:20px;margin:4px 2px 10px}p.mid{font-size:13px;color:#545961}.brief .quiet{background:#fff}
.bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 -8px}
.bar img{display:block;width:301px;max-width:calc(100% - 108px);height:auto}
.bar button{flex:none;width:44px;height:44px;min-height:44px;padding:0;border-radius:50%;display:grid;place-items:center}
.bar .back:before{content:'';width:11px;height:11px;border:solid;border-width:0 0 2.5px 2.5px;transform:rotate(45deg);margin-left:5px}
.bar .more{background:none;font:bold 18px system-ui;letter-spacing:2px}
.top{display:flex;align-items:center;justify-content:space-between;gap:8px;border-radius:19px;padding:12px 18px;min-height:112px;margin:10px 0 14px;background:var(--tile)}
.top h1{font-size:clamp(20px,6.6vw,27px);line-height:1.1}.top p{font-size:14px;margin-top:6px}.top canvas{flex:none;width:clamp(66px,22vw,88px);height:clamp(66px,22vw,88px)}
.title{font-size:23px;line-height:1.2;margin:14px 2px 10px}
.picks{display:flex;gap:4px;width:max-content;max-width:100%;margin:0 auto 12px;padding:4px;border-radius:50px;background:#eef0f5}
.picks button{flex:1 1 auto;min-height:44px;padding:0 clamp(6px,4.2vw,20px);border-radius:50px;font-size:15px;color:#535a67;background:none;white-space:nowrap}
.picks [aria-pressed=true],.seg [aria-pressed=true]{background:#191b20;color:#fff}
.seg{display:grid;grid-template-columns:1fr 1fr;background:#f0f2f6;border-radius:26px;padding:4px;margin-bottom:12px}
.seg button{min-height:44px;border-radius:50px;font-size:15px;color:#454b54;background:none;padding:6px}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:8px}.chips button{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:50px;font-size:14px}.chips [aria-pressed=true]{background:#ffa69c}.chips{align-items:center;justify-content:space-between}.ways{display:flex;background:#f0f2f6;border-radius:50px;padding:3px}.chips .ways button{min-height:40px;padding:0 11px;gap:4px;background:none;color:#454b54}.chips .ways [aria-pressed=true]{background:#fff;color:#15181b;font-weight:700;box-shadow:0 1px 4px #00000018}.ways .seal{width:24px;height:29px}.ways button:disabled{opacity:.4}.ways button:disabled .seal{filter:grayscale(1)}
.line{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;color:#545961;margin:0 2px 6px}
.line>*{white-space:nowrap}
.group{font-size:20px;margin:16px 2px 9px}
.card{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;background:var(--card);border-radius:19px;margin-bottom:10px}
.card .open{display:grid;grid-template-columns:clamp(56px,19vw,74px) minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;padding:11px 6px 11px 11px;background:none;border-radius:19px;text-align:left;font-weight:400}
.card canvas{display:block;width:100%;aspect-ratio:.9}
.card strong{display:block;font-size:17px;letter-spacing:-.04em;line-height:1.15}.card small{margin-top:3px;letter-spacing:-.01em}
.kind{display:inline-block;background:#e2e6ee;border-radius:7px;font-weight:700;font-size:12px;padding:1px 7px;margin-right:6px;color:#273942}
.called{display:grid!important;grid-template-columns:30px minmax(0,1fr);gap:8px;align-items:center}.called:not(:has(canvas)){grid-template-columns:1fr}.card .open:has(.seal) .called{display:block!important;font-size:clamp(14px,4.4vw,17px)}.card .open:has(.seal) .called span{overflow-wrap:normal}.card .open:has(.seal) .called canvas{display:inline-block;width:22px!important;height:22px;margin-right:5px;border-radius:5px;vertical-align:-5px}.called canvas{display:block;width:30px!important;height:30px;aspect-ratio:1!important;border-radius:7px}small.called,b.called{margin-top:5px;font-size:14px;line-height:1.15;font-weight:600;color:#273942}small.called{grid-template-columns:22px minmax(0,1fr);gap:6px;font-size:13px}small.called canvas{width:22px!important;height:22px;border-radius:5px}.hero h2.called{grid-template-columns:38px minmax(0,1fr)}.hero h2.called canvas{width:38px!important;height:38px;border-radius:9px}
.only{justify-content:flex-start!important;gap:6px!important}.only button{padding:0 11px!important;font-size:13px!important}.only [aria-pressed=true]{background:#191b20;color:#fff}
.tag{display:block;font-weight:700;font-size:13px;letter-spacing:-.02em;color:#273942;margin-top:5px}
.seal{display:block;width:48px;height:57px}.heart{display:grid;place-items:center;width:48px;min-height:48px;padding:0;background:none}.heart svg{width:27px;height:27px}
.go{color:#767980;font-size:26px;padding-right:12px}
.hero{display:grid;grid-template-columns:clamp(96px,34vw,136px) minmax(0,1fr);gap:14px;align-items:center;background:var(--tile);border-radius:19px;padding:14px;margin:10px 0 12px}
.hero canvas{display:block;width:100%;aspect-ratio:.9}.hero h2{font-size:clamp(19px,6vw,25px);line-height:1.12;margin-bottom:5px}.hero small{color:#3c434d}.marks{display:flex;align-items:center;gap:4px;margin-top:6px}.marks .heart{background:#ffffffb0;border-radius:50%}
.actions{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:9px;margin:12px 0}
.actions button{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:5px;min-height:112px;border-radius:19px;padding:8px clamp(8px,3vw,14px) 11px;background:var(--tile);text-align:left;font-size:clamp(13px,4vw,16px);line-height:1.15}
.actions canvas{width:56px;height:56px;margin:auto}
@media(max-width:359px){.actions:has(:nth-child(4)){grid-auto-flow:row;grid-template-columns:1fr 1fr}}
.actions button:only-child{flex-direction:row-reverse;align-items:center;justify-content:flex-end;gap:12px;min-height:72px;font-size:17px}.actions button:only-child canvas{margin:0;width:50px;height:50px}
details{background:var(--card);border-radius:19px;margin-bottom:9px}
summary{display:flex;align-items:center;gap:10px;min-height:58px;padding:8px 14px;border-radius:19px;cursor:pointer;list-style:none;letter-spacing:-.03em}summary::-webkit-details-marker{display:none}
summary b{flex:1}summary span{font-weight:700;font-size:15px;text-align:right}summary:after{content:'';flex:none;width:8px;height:8px;border:solid #767980;border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 3px 0 0}details[open]>summary:after{transform:rotate(225deg);margin-top:4px}
summary i{flex:none;width:14px;height:14px;border-radius:5px;background:var(--tile)}summary .seal{width:34px;height:40px}
.inside{padding:0 14px 14px;font-size:14px}.inside>*+*{margin-top:9px}.inside button:not(.quiet){width:100%;background:#fff;font-size:15px}.inside .strong:not(.quiet){background:#191b20;color:#fff;border-radius:50px}
.moves{display:block;background:#fff;border-radius:12px;padding:10px 12px;font-weight:700;font-size:16px;line-height:1.7;letter-spacing:0;word-spacing:.22em;user-select:all;-webkit-user-select:all;overflow-wrap:normal}
.stat{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-variant-numeric:tabular-nums}.times{list-style:none;margin:0;padding:0}.times li{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 12px;font-variant-numeric:tabular-nums}.times li+li{border-top:1px solid #e3e5eb}.times li>div{min-width:0}.times li>div+div{text-align:right;font-size:14px}.times small{display:block;margin:0;font-size:12px}.times b{font-size:16px}.times .best{background:#fff;border-radius:14px}.times .best+li{border:0}.times .best b{font-size:21px}
.stats details{background:none;margin:0}.stats summary{padding:0;min-height:44px}
.panel{background:var(--card);border-radius:19px;padding:14px;margin-bottom:10px}.panel>*+*{margin-top:9px}.empty{text-align:center;padding:22px 16px}.empty h2{font-size:19px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.row .pill{margin:0}.danger{color:#a3271b}.error{background:#ffe3df;color:#7c1d13;border-radius:14px;padding:10px 14px;margin:10px 0;font-weight:700;font-size:14px}
.event{margin-bottom:10px}.event summary small{font-weight:400}.event .card{margin:0 6px 6px;background:#fff}.cup{display:block;aspect-ratio:.9}.cup svg{display:block;width:100%;height:100%}
textarea{resize:vertical;font-family:ui-monospace,monospace}.sample{max-width:124px;margin:auto}.sample canvas{display:block;width:100%;aspect-ratio:.9}
a{color:#195fb7}.note{font-size:12px;color:#545961;margin:10px 2px}
@media(max-width:350px){.chips .ways button{padding:0 8px}.card .open{gap:8px;padding:9px 2px 9px 9px}.seal{width:42px;height:50px}.heart{width:44px}.chips button{padding:0 11px}}
`;
const drawing='http://www.w3.org/2000/svg';
function shape(parent,tag,data){
 const n=document.createElementNS(drawing,tag);for(const [k,v] of Object.entries(data))n.setAttribute(k,v);
 parent.append(n);return n
}
// The gold rosette: only for an answer that's been proved to be the shortest. The number in it is how many moves that is.
function rosette(parent,n){
 const s=shape(parent,'svg',{class:'seal',viewBox:'0 0 52 62','aria-hidden':'true'}),tails='M16 38 12 58l8-5 6 5V40zM36 38l4 20-8-5-6 5V40z';
 let edge='';for(let k=0;k<20;k++){const a=k*Math.PI/10,q=k%2?18.5:22;edge+=(k?'L':'M')+(26+q*Math.sin(a)).toFixed(1)+' '+(25-q*Math.cos(a)).toFixed(1)}
 for(const d of [tails,edge+'Z'])shape(s,'path',{d,fill:'#fff',stroke:'#fff','stroke-width':6,'stroke-linejoin':'round'});
 shape(s,'path',{d:tails,fill:'#ff962f'});shape(s,'path',{d:edge+'Z',fill:'#ffe062',stroke:'#ffe062','stroke-width':2,'stroke-linejoin':'round'});
 shape(s,'circle',{cx:26,cy:25,r:14,fill:'#fff'});
 shape(s,'text',{x:26,y:31,'text-anchor':'middle','font-family':'CSPPoppins,system-ui,sans-serif','font-weight':700,'font-size':17,'letter-spacing':-1,fill:'#15181b'}).textContent=n;
 return s
}
function heart(parent,on){
 return shape(shape(parent,'svg',{viewBox:'0 0 24 24',width:27,height:27,'aria-hidden':'true'}),'path',{d:'M12 20.3S3.2 15 3.2 8.9C3.2 6 5.3 4.3 7.6 4.3c1.9 0 3.6 1.2 4.4 3 .8-1.800 2.500-3 4.400-3 2.300 0 4.400 1.700 4.400 4.600 0 6.100-8.800 11.400-8.800 11.400z',fill:on?'#fe7364':'none',stroke:on?'#fe7364':'#767980','stroke-width':2,'stroke-linejoin':'round'})
}
// A plain picture, for when Home's drawing isn't there. U has B above, R has F on the left.
// A 3×3 starter is for its last layer, and that's underneath as it's saved. So where it's only to be recognised, it's drawn turned over.
const lastUp=cube=>cube?.length===54&&root.CubeStarters?.match('3x3',cube)?[3,4,2,0,1,5].map(n=>[...cube.slice(n*9,n*9+9)].reverse().join('')).join(''):cube;
function preview(c,cube){
 const ctx=c.getContext('2d'),colors={U:'#fff',R:'#1665cc',F:'#e72843',D:'#ffdf24',L:'#0ba062',B:'#ff811c'};
 if(cube.length!==54)return;
 ctx.save();ctx.scale(c.width/200,c.height/200);
 function side(start,x,y,dx,dy,ex,ey){
  for(let j=0;j<9;j++){
   const u=j%3,v=Math.floor(j/3);
   ctx.beginPath();
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]])ctx.lineTo(x+(u+a)*dx+(v+b)*ex,y+(u+a)*dy+(v+b)*ey);
   ctx.closePath();ctx.fillStyle=colors[cube[start+j]];ctx.fill();
   ctx.strokeStyle='#142c44';ctx.lineWidth=4;ctx.lineJoin='round';ctx.stroke()
  }
 }
 side(0,100,10,28,12,-28,12);side(18,16,46,28,12,0,34);side(9,100,82,28,-12,0,34);ctx.restore()
}
function time(ms){
 const s=Math.floor(ms/1000);
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+'.'+String(Math.floor(ms/10)%100).padStart(2,'0')
}
// What the list was last showing, so it's the same after a solve or a race.
const looking={brief:'recent',puzzle:'3x3',last:'3x3',only:'all',sort:'byDate',flip:false,events:new Set()};
const look=puzzle=>{looking.puzzle=puzzle;if(puzzle!=='all')looking.last=puzzle};
/* options: play, race, setUp, teach and solve take a cube and leave this page. Whichever are missing aren't offered.
   art      {cube(canvas,cube), icon(key)} draws them as Home does
   small()  the saved 2×2 cubes, from two/shelf.mjs, or nothing until that has loaded. pyra() is the same for the Pyraminx
   fullSolve takes a cube and the turns that make it, and opens it in Full Solve. raceSaved is the same for a race, with a 2×2 or a Pyraminx
   master   shows Move Master: the same cubes, but choosing one looks for its fewest moves
   enter    from My Scrambles with nothing saved, opens the page for putting a cube in. True for a 2×2
   saved    from Move Master with nothing saved, opens My Scrambles
   brief    {puzzle, open(e), note(e), all()} shows only the newest ten of one puzzle, or its favourites, for a game's page. note is a line of its own
   puzzle   which cubes to begin with. onClose and more are the buttons at the top */
function mount(host,options={}){
 mounts.get(host)?.close();
 const language=typeof options.language==='function'?options.language():options.language||'en',t=translate(language);
 const shell=document.createElement('div'),view=shell.attachShadow({mode:'open'}),master=!!options.master;
 shell.lang=language;host.replaceChildren(shell);
 function el(parent,tag,text,cls){
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  parent.append(node);return node
 }
 el(view,'style',style);
 const brief=options.brief,family=master?'family-orange':brief?'family-neutral brief':'family-neutral';
 let screen=null,selected=options.open,closed=false,busy=false,was=0,turn=0;
 // A form or a question is open. It's left alone until they're done with it, and whatever was waiting to open no longer does.
 const hold=()=>{busy=true;turn++};
 // For something that has to wait before it can open. It's true until they've gone anywhere else, or asked for something else, since.
 const waiting=()=>{const mine=++turn;return ()=>mine===turn&&!closed&&!busy&&!screen};
 if(options.puzzle){look(options.puzzle);looking.only='all'}
 // A 2×2 or a Pyraminx has a `kind`, and is kept on a shelf of its own.
 const isSmall=e=>!!e.kind,small=()=>options.small?.()||null,pyra=()=>options.pyra?.()||null,shelf=e=>e.kind==='pyraminx'?pyra():small(),others=()=>[['2x2',small()],['pyraminx',pyra()]].filter(([,s])=>s);
 // Leaves whatever is open: a search, a cube, the page for typing moves, and last of all the list.
 let leave=null;
 const back=()=>{if(leave){const go=leave;leave=null;go()}else if(options.onClose){close();options.onClose()}};
 const bar=el(view,'header',null,'bar');bar.hidden=!!brief;const backTo=el(bar,'button',null,'back');
 backTo.type='button';backTo.dataset.action='back';backTo.setAttribute('aria-label',t('back'));backTo.onclick=()=>{if(!closed)back()};
 const words=el(bar,'img');words.src='./home-dynamic/brand/wordmark.svg';words.alt='Cube Solve Play';
 const more=el(bar,'button','•••','more');more.type='button';more.dataset.action='more';more.setAttribute('aria-label',t('settings'));more.onclick=()=>options.more?.();
 if(!options.more)more.style.visibility='hidden';
 const main=el(view,'main',null,family);main.tabIndex=-1;
 let tab=/^(record|wca)-/.test(selected)?'records':'saved';
 const english=/^en\b/.test(language),dateText=(value,day=false)=>new Date(value).toLocaleDateString(english?'en-GB':language,{day:'numeric',month:'short',year:'numeric',...(day?{timeZone:'UTC'}:{})});
 // 1 Jan 2026, 4:15 PM, or however that's written in their language.
 const whenText=at=>english?dateText(at)+', '+new Date(at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s/,' '):new Date(at).toLocaleString(language,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
 const count=n=>t(n===1?'oneMove':'nMoves').replace('%',n);
 function message(key){
  main.querySelector('.error')?.remove();
  const alert=el(main,'p',t(key),'error');alert.setAttribute('role','alert');main.prepend(alert)
 }
 function button(parent,label,fn,cls,text){
  const b=el(parent,'button',text??t(label),cls);b.type='button';b.dataset.action=label;
  b.onclick=()=>{if(!closed)try{fn()}catch(err){message(err.message)}};
  return b
 }
 function picture(parent,cube,turned=false){
  if(turned)cube=lastUp(cube);
  const c=el(parent,'canvas');c.width=252;c.height=280;c.setAttribute('aria-hidden','true');
  if(options.art)options.art.cube(c,cube);else preview(c,cube);
  return c
 }
 function icon(parent,key,puzzle){
  const c=el(parent,'canvas');c.width=c.height=212;c.setAttribute('aria-hidden','true');options.art?.icon(c,key,puzzle);return c
 }
 // The name every puzzle has, worked out from its colours, with its mosaic. The records have a title as well.
 const called=e=>e.cube&&root.ScrambleNames?.saved(e.kind||'3x3',e.cube)||e.name||'',label=e=>e.slug?t(e.slug):called(e);
 function titled(parent,e,tag='strong'){
  const box=el(parent,tag,null,'called');if(e.cube&&options.art?.tile){const c=el(box,'canvas');c.setAttribute('aria-hidden','true');options.art.tile(c,e.kind||'3x3',e.cube)}el(box,'span',called(e));return box
 }
 // The ones they've begun in Full Solve and not finished. One the game saved by itself is unfinished until there's something to show for it.
 const left=new Map(),going=e=>{const kind=e.kind||'3x3';if(!left.has(kind))left.set(kind,options.left?.(kind)||new Set());return left.get(kind).has(root.ScrambleNames?.id(kind,e.cube))};
 const unfinished=e=>going(e)||!!e.part||!!e.auto&&!e.attempts.length&&!e.real?.length&&!e.mine&&!Object.values(goes(e)||{}).some(v=>v.ms);
 // How many moves the best answer is, and whether nothing shorter exists. Every answer for a 2×2 is the shortest.
 const best=e=>isSmall(e)?shelf(e)?.moves(e.cube)?.length:e.best&&!e.untested?e.best.entered.length:undefined;
 const proven=e=>isSmall(e)?best(e)!==undefined:!!e.best&&!e.untested&&e.excluded===e.best.entered.length-1;
 const progress=e=>{let n=0;for(const d of e.search?.done||'')for(let x=parseInt(d,16);x;x&=x-1)n++;return Math.floor(100*n/324)};
 function facts(parent,e,list){
  const starter=root.CubeStarters?.label(e.kind||'3x3',e.cube,language);if(starter)el(parent,'small',starter,'starter');
  if(e.slug)el(parent,'small',e.people);
  const line=el(parent,'small');
  if(list&&looking.puzzle==='all'&&!master&&!brief)el(line,'span',e.kind==='pyraminx'?'Pyraminx':isSmall(e)?'2×2':'3×3','kind');
  line.append(e.day?dateText(e.day,true):dateText(e.date));
  const n=best(e),yes=proven(e);
  if(master&&!yes&&list){
   const words=e.search?t('checked').replace('%',progress(e)):t(e.searchMs?'pausedShort':'notStarted');
   if(n!==undefined)line.textContent=t('soFar').replace('%',n);
   el(parent,'span',words,'tag')
  }else if(list&&!e.builtIn&&unfinished(e))el(parent,'span',t('unfinished'),'tag');
  else if(n!==undefined)el(parent,'span',yes?t('possible'):t('soFar').replace('%',n),'tag')
 }
 function love(parent,e){
  const b=el(parent,'button',null,'heart');b.type='button';b.dataset.heart=e.id;heart(b,e.fav);
  b.setAttribute('aria-pressed',String(!!e.fav));b.setAttribute('aria-label',t('favourite')+' · '+label(e));
  b.onclick=()=>{
   if(closed)return;
   try{if(isSmall(e))shelf(e).favour(e.id,!e.fav);else favour(e.id,!e.fav)}catch(err){return message(err.message)}
   again();view.querySelector('[data-heart="'+CSS.escape(e.id)+'"]')?.focus({preventScroll:true})
  }
 }

 function hunt(e){
  leave=()=>{screen?.close();screen=null;refresh();main.focus({preventScroll:true})};
  turn++;screen=root.CubeShortest.mount(main,{entry:e,language,search:options.search,picture:options.art?.cube,bar:true,onClose:()=>back()});
  root.scrollTo?.(0,0);main.focus({preventScroll:true})
 }
 const canHunt=e=>!isSmall(e)&&!e.builtIn&&e.best&&e.excluded<e.best.entered.length-1&&options.search&&root.CubeShortest;
 function choose(e){
  was=root.scrollY||0;
  if(master&&canHunt(e))return hunt(e);
  turn++;selected=e.id;refresh();root.scrollTo?.(0,0);main.focus({preventScroll:true})
 }
 function card(e){
  const box=el(main,'div',null,'card'),open=el(box,'button',null,'open');open.type='button';open.dataset.id=e.id;
  picture(open,e.cube,true);const body=el(open,'span');if(e.slug){el(body,'strong',label(e));titled(body,e,'small')}else titled(body,e);facts(body,e,true);
  if(proven(e))rosette(open,best(e));
  open.onclick=()=>{if(!closed)choose(e)};
  if(e.builtIn)el(box,'span','›','go').setAttribute('aria-hidden','true');else love(box,e);
  return box
 }
 // Thirty at a time, with more as they scroll, as there may be hundreds and each has a picture to draw. Coming back to the list, as many are there as before.
 // A word in `list` is a heading.
 let drawn=30,drawnFor='',watch=null;
 function cards(list,which){
  const draw=e=>typeof e==='string'?el(main,'h2',e,'group'):card(e);
  if(which!==drawnFor||!root.IntersectionObserver){drawnFor=which;drawn=root.IntersectionObserver?30:list.length}
  list.slice(0,drawn).forEach(draw);if(list.length<=drawn)return;
  const end=el(main,'div');end.setAttribute('aria-hidden','true');
  watch=new root.IntersectionObserver(seen=>{
   if(closed||!end.isConnected)return watch.disconnect();
   if(!seen.at(-1).isIntersecting)return;
   end.before(...list.slice(drawn,drawn+=30).map(draw));watch.unobserve(end);
   if(drawn<list.length)watch.observe(end);else end.remove()
  },{rootMargin:'1500px'});watch.observe(end)
 }
 // The ones saved for one puzzle, on a game's own page. They look the same as in My Scrambles, and pressing one plays it there.
 function showBrief(data){
  const kind=brief.puzzle,every=(kind==='3x3'?data.saved:others().filter(([k])=>k===kind).flatMap(([,s])=>s.list().map(e=>({...e,kind})))).sort(newest);
  el(main,'h2',t('title'),'mid');if(brief.says)el(main,'p',brief.says,'mid');
  const nav=el(main,'nav',null,'seg'),loved=looking.brief==='fav';nav.setAttribute('aria-label',t('title'));
  pressed(nav,'recent',!loved,()=>{looking.brief='recent'});
  const b=pressed(nav,'favourites',loved,()=>{looking.brief='fav'},'');heart(b,true);el(b,'span',t('favourites'));
  const list=loved?every.filter(e=>e.fav):every.filter(e=>!(e.auto&&unfinished(e))).slice(0,10);
  list.forEach((e,i)=>{
   const box=card(e),open=box.querySelector('.open'),note=brief.note?.(e);box.classList.add('gameSaved');open.dataset.act='mine'+i;
   if(note)el(open.querySelector('span'),'span',note,'tag');
   open.onclick=()=>{if(!closed){open.disabled=true;brief.open({...e,fewest:proven(e)?best(e):0},open)}}
  });
  if(!list.length){const panel=el(main,'div',null,'panel empty');el(panel,'h2',t(loved?'noneLoved':'nothing'));if(loved)el(panel,'p',t('noHearts'))}
  if(!loved&&every.length>list.length)button(main,'seeAll',brief.all,'quiet')
 }
 // `way` is -1 for the other way round. One whose fewest isn't known yet is after all those that are, either way.
 const newest=(a,b)=>b.date-a.date,plain=e=>{const [,like,doing,creature]=called(e).match(/^[\d,]+ (\S+) (\S+) (.+)$/)||['','','',called(e)];return [creature,like,doing].join(' ')},orders={
  byFewest:(a,b,way)=>proven(b)-proven(a)||(proven(a)?way*(best(a)-best(b)):0)||newest(a,b),
  byDate:(a,b,way)=>way*newest(a,b),
  // By the creature, so that the same ones are together (Stewart, 2 January 2027). The numbers in front are in no order.
  byName:(a,b,way)=>way*plain(a).localeCompare(plain(b),language)||newest(a,b)
 };
 function pressed(parent,key,on,fn,text){
  const b=button(parent,key,()=>{fn();refresh();view.querySelector('[data-action="'+key+'"]')?.focus({preventScroll:true})},'',text);
  b.setAttribute('aria-pressed',String(on));return b
 }
 function showList(data){mixSent=null;
  const rows=master?[]:others().flatMap(([kind,s])=>s.list().map(e=>({...e,kind})));
  const top=el(main,'div',null,'top '+family),title=el(top,'div');
  el(title,'h1',t(master?'master':'title'));el(title,'p',master?t('masterHint'):t('savedCount')+': '+(data.saved.length+rows.length));
  if(options.art)icon(top,master?'moves':'saved');
  if(!options.small||master)looking.puzzle='3x3';
  if(options.small&&!master){
   const nav=el(main,'nav',null,'picks');nav.setAttribute('aria-label',t('puzzles'));
   // The same row as Home's, in the same order, with all of them together at the end (Stewart, 2 January 2027).
   for(const [key,name] of [['3x3','3×3'],['2x2','2×2'],...options.pyra?[['pyraminx','Pyraminx']]:[],['all',t('all')]])
    pressed(nav,'puzzle-'+key,looking.puzzle===key,()=>{look(key);if(key!=='all')options.shape?.(key)},'').textContent=name
  }
  const three=['all','3x3'].includes(looking.puzzle),events=master?[]:speeds();if(!three&&tab==='records'&&!events.length)tab='saved';
  const every=[...(three?data.saved:[]),...rows.filter(e=>['all',e.kind].includes(looking.puzzle))];
  // What they've saved, and what comes with the game. The hearts and the proven ones are only ever some of what's saved.
  if(three||events.length){
   const sides=el(main,'nav',null,'seg');sides.setAttribute('aria-label',t('title'));
   pressed(sides,'mine',tab==='saved',()=>{tab='saved';looking.only='all'});pressed(sides,'famous',tab==='records',()=>{tab='records'})
  }
  // Once there are some that the game saved by itself, or that aren't finished, they can look at one sort at a time.
  const only={mineOnly:e=>!e.auto,random:e=>e.auto,...master?{}:{unfinished}};if(looking.only!=='fav'&&!only[looking.only])looking.only='all';
  if(tab==='saved'){
   const has=Object.keys(only).filter(k=>every.some(only[k])||looking.only===k);
   if(has.length>1||looking.only in only){
    const nav=el(main,'nav',null,'chips only');nav.setAttribute('aria-label',t('title'));
    for(const k of ['all',...has])pressed(nav,k,looking.only===k,()=>{looking.only=k},'').textContent=t(k)
   }
  }
  // The heart leaves some out. The others only change the order, and the one in use turns it round.
  const able=every.some(proven),sort=looking.sort==='byFewest'&&!able?'byDate':looking.sort;
  if(tab==='saved'&&every.length){
   const chips=el(main,'div',null,'chips'),b=pressed(chips,'favourites',looking.only==='fav',()=>{looking.only=looking.only==='fav'?'all':'fav'},'');b.setAttribute('aria-label',t('favourites'));heart(b,true);
   if(every.length>1){
    const ways=el(chips,'div',null,'ways');ways.setAttribute('role','group');ways.setAttribute('aria-label',t('sort'));
    for(const k of Object.keys(orders)){
     const on=sort===k,b=pressed(ways,k,on,()=>{looking.flip=on&&!looking.flip;looking.sort=k},'');
     if(k==='byFewest'){rosette(b,'');b.disabled=!able;b.title=t('possible')}el(b,'span',t(on&&looking.flip?k+'2':k))
    }
   }
  }
  if(tab==='records'){
   if(events.length){el(main,'p',t('speedSays'),'line');events.forEach(speedGroup);if(three)el(main,'h2',t('fewestMoves'),'group')}
   if(three){el(main,'p',t('intro'),'line');for(const e of data.records)card(e);el(main,'p',notice,'note')}
   if(events.length)el(main,'p',root.WCASpeedCatalogue.attribution,'note');return
  }
  let show=every;
  if(looking.only==='fav')show=show.filter(e=>e.fav);else if(only[looking.only])show=show.filter(only[looking.only]);
  // Move Master is the same list, with any search that's been paused at the top of it (Stewart, 2 January 2027).
  if(show.length){
   show=show.slice().sort((a,b)=>orders[sort](a,b,looking.flip?-1:1));const begun=master?show.filter(e=>!proven(e)&&(e.search||e.searchMs>0)):[];
   cards(begun.length?[t('pausedShort'),...begun,...begun.length<show.length?[t('title'),...show.filter(e=>!begun.includes(e))]:[]]:show,[master,looking.puzzle,looking.only,sort,looking.flip].join())
  }
  // The 2×2s may still be loading, so it can't say there are none.
  // The same page whichever puzzle it is, and it begins with the one that's picked here.
  const enter=()=>options.enter(looking.puzzle==='all'?looking.last:looking.puzzle);let entered=false;
  if(!show.length&&!(options.small&&!master&&!small()&&!['3x3','pyraminx'].includes(looking.puzzle))){
   const panel=el(main,'div',null,'panel empty'),none=!every.length;
   el(panel,'h2',t(none?'empty':'nothing'));if(none||looking.only==='fav')el(panel,'p',t(none?master?'masterEmpty':'hint':'noHearts'));
   if(none&&master&&options.saved)button(panel,'myScrambles',options.saved,'pill',t('title'));
   else if(none&&options.enter){button(panel,'enterPuzzle',enter,'pill');entered=true}
  }
  if(!master&&!entered&&tab==='saved'&&options.enter)button(main,'enterPuzzle',enter,'pill')
 }
 // Scrambles from the finals of real competitions. What one looks like is left out until they've had their go at it.
 const clock=ms=>root.CubeTimer?.clock(ms)||time(ms),goes=e=>e.cube&&options.competition?.of(e)||null;
 const yours=e=>{const all=Object.values(goes(e)||{}).map(v=>v.ms).filter(Boolean);return all.length?Math.min(...all):0};
 function speeds(){
  const from=root.WCASpeedCatalogue;if(!from||!options.speed)return [];
  const all=['3x3','2x2','pyraminx'].filter(k=>['all',k].includes(looking.puzzle)&&(k==='3x3'||k==='2x2'&&options.small||k==='pyraminx'&&options.pyra)).flatMap(k=>from.lists[k]);
  return Object.entries(from.competitions).map(([id,about])=>({id,about,list:all.filter(e=>e.competition===id).map(speedEntry)})).filter(g=>g.list.length)
 }
 const eventDates=about=>{const at=d=>new Date(d+'T00:00:00Z'),f=new Intl.DateTimeFormat(language,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});return f.formatRange?f.formatRange(at(about.date),at(about.endDate)):f.format(at(about.date))+' – '+f.format(at(about.endDate))};
 const eventName=text=>text.replace(/^Rubik's WCA /,'');
 function speedEntry(e){
  const moves=e.scramble.split(' '),cube=e.puzzle==='3x3'?readMoves(e.scramble).cube:e.puzzle==='2x2'?small()?.from(moves):root.PyraminxSaved?.replay(root.PyraminxSaved.solved,moves);
  return {...e,cube:cube||null,speed:true,name:cube?root.ScrambleNames?.saved(e.puzzle,cube)||'':'',...e.puzzle==='3x3'?leastOf(cube):{kind:e.puzzle}}
 }
 const cupPicture=parent=>{const c=el(parent,'span',null,'cup');c.innerHTML=root.CubeTimer?.cup()||''};
 function speedGroup({id,about,list}){
  const d=el(main,'details',null,'event family-neutral'),head=el(d,'summary'),done=list.filter(goes).length;d.dataset.event=id;d.open=looking.events.has(id);
  d.ontoggle=()=>{looking.events[d.open?'add':'delete'](id)};
  const name=el(head,'b',eventName(about.event));el(name,'small',eventDates(about));el(name,'small',t('allDifferent').replace('%',list.length));el(head,'span',done?done+'/'+list.length:'');
  for(const e of list){
   const box=el(d,'div',null,'card'),open=el(box,'button',null,'open');open.type='button';open.dataset.id=e.id;
   if(goes(e))picture(open,e.cube);else cupPicture(open);
   const body=el(open,'span');el(body,'strong',t('solveN').replace('%',e.number));titled(body,e,'small');const line=el(body,'small');if(looking.puzzle==='all')el(line,'span',e.kind==='pyraminx'?'Pyraminx':e.kind==='2x2'?'2×2':'3×3','kind');
   const first=[...e.results].sort((a,b)=>a.ms-b.ms)[0];if(first)line.append(first.name+' '+clock(first.ms));
   if(goes(e))el(body,'span',t('you')+' '+(yours(e)?clock(yours(e)):t('noTime')),'tag');
   if(e.cube&&proven(e))rosette(open,best(e));
   open.onclick=()=>{if(!closed)choose(e)};el(box,'span','›','go').setAttribute('aria-hidden','true')
  }
 }
 const speedOf=id=>{for(const k of ['3x3','2x2','pyraminx']){const e=root.WCASpeedCatalogue?.lists[k].find(e=>e.id===id);if(e)return speedEntry(e)}return null};
 const toMine=had=>button(main,'inMine',()=>{shown.clear();tab='saved';turn++;selected=had.id;refresh();root.scrollTo?.(0,0)},'quiet');
 function speedPage(e){
  main.dataset.entry=e.id;leave=()=>{turn++;selected=null;shown.clear();refresh();root.scrollTo?.(0,was)};
  const seen=goes(e),hero=el(main,'div',null,'hero '+family);if(seen)picture(hero,e.cube,true);else cupPicture(hero);
  const desc=el(hero,'div');el(desc,'h2',t('solveN').replace('%',e.number)+' · '+(e.kind==='pyraminx'?'Pyraminx':e.kind==='2x2'?'2×2':'3×3'));titled(desc,e,'b');el(desc,'small',eventName(e.event));el(desc,'small',t('inFinal')+' · '+eventDates(root.WCASpeedCatalogue.competitions[e.competition]));
  const sure=e.cube&&proven(e);if(sure||seen){const marks=el(desc,'div',null,'marks');if(sure)rosette(marks,best(e));
   // Its turns aren't given away before they've had their one go at it.
   if(seen)sendMix(marks,main,e)}
  const go=(key,way,compete,cls)=>{const b=button(main,key,()=>{if(e.cube)options.speed(e,way,compete)},cls);b.disabled=!e.cube};
  if(!seen){el(main,'p',t('oneGo'),'line');go('goScreen','screen',true,'pill');go('goReal','real',true,'pill');main.lastChild.style.marginBottom='14px'}else competed(e);
  const had=e.kind?shelf(e)?.list().find(x=>x.cube===e.cube):list().saved.find(x=>x.cube===e.cube);
  if(had)toMine(had);if(seen&&(!had||had.auto))button(main,'saveMine',()=>{
   if(e.kind)shelf(e).add(e.cube,e.scramble);else{const setup=readMoves(e.scramble);add({cube:setup.cube,best:{entered:inverse(setup.scramble.split(' '))},mine:true},setup)}
   refresh()
  },had?'quiet':'pill');
  main.lastChild.style.marginBottom='14px';
  const box=el(main,'div',null,'panel');el(box,'h3',t('finalTimes'));
  const rows=[...e.results.map(r=>[r.name,r.ms]),...['screen','real'].filter(k=>seen?.[k]?.ms).map(k=>[t('you')+' · '+t(k==='real'?'realCube':'onScreen'),seen[k].ms])].sort((a,b)=>a[1]-b[1]);
  for(const [who,ms] of rows){const row=el(box,'div',null,'stat');el(row,'span',who);el(row,'b',clock(ms))}
  el(box,'small',t('timesSay'));
  if(!seen){el(main,'p',t('practiseSays'),'note');if(!had)el(main,'p',t('copyLater'),'note')}
  // Times kept with their copy are shown here as well.
  if(seen||had)stats(had||{attempts:[]});
  go('tryScreen','screen',false,'quiet');go('tryReal','real',false,'quiet');
  if(seen){
   const place=part(e,'scramble',t('scramble'),count(e.scramble.split(' ').length),'blue');el(place,'small',t(e.kind==='pyraminx'?'framePyraminx':'frame').replace('%',t('inkG')).replace('%',t('inkY')));el(place,'output',e.scramble,'moves');
   if(sure)answer(part(e,'fewest',t('possible'),best(e),'orange'),e,isSmall(e)?shelf(e).moves(e.cube):e.best.entered,had);
  }
  const from=root.WCASpeedCatalogue,about=from.competitions[e.competition],links=el(main,'p',null,'note');
  for(const [url,text] of [[about.results,eventName(e.event)],[about.scrambles,t('source')]]){const a=el(links,'a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(' ')}
  el(main,'p',from.attribution,'note')
 }
 // A Competition time is the first go at it. Without one they can have that go again.
 function competed(e){
  const got=options.competition?.of(e);if(!got)return;
  const box=el(main,'div',null,'panel stats competed');el(box,'h3',t('competition1'));
  for(const way of ['screen','real'])if(got[way]){const row=el(box,'div',null,'stat');el(row,'span',t(way==='real'?'realCube':'onScreen'));el(row,'b',got[way].ms?clock(got[way].ms):t('noTime'))}
  button(box,'forget',()=>{
   hold();const old=box.lastElementChild;old.remove();el(box,'p',t('forgetSure'));const actions=el(box,'div',null,'row');
   button(actions,'cancel',refresh).focus();button(actions,'forgetYes',()=>{if(options.competition.forget(e))refresh();else message('storage')},'danger')
  },'quiet danger')
 }
 // Every attempt with its date, the fastest first. Ones with help come after those without, and then any with no time, as the clock runs from the
 // first turn. Two the same are in the order they were done.
 function times(box,all,says=()=>''){
  const rank=a=>a.ms>0?a.helped?1:0:2,list=[...all].sort((a,b)=>rank(a)-rank(b)||a.ms-b.ms||a.at-b.at);let ol=el(box,'ol',null,'times');
  list.forEach((a,i)=>{
   if(i===10){const rest=el(box,'details');el(el(rest,'summary'),'b',t('allTimes')+' · '+list.length);ol=el(rest,'ol',null,'times');ol.start=11}
   const li=el(ol,'li'),best=!i&&!rank(a);if(best)li.className='best';
   const left=el(li,'div');if(best)el(left,'small',t('fastest'));el(left,'b',a.ms>0?time(a.ms):'–');
   const right=el(li,'div');el(right,'span',whenText(a.at));const more=[says(a),a.helped?t('assisted'):''].filter(Boolean).join(' · ');if(more)el(right,'small',more)
  })
 }
 function stats(e){
  const box=el(main,'div',null,'panel stats');
  el(box,'h3',t('stats'));
  if(!e.attempts.length&&!e.real?.length){el(box,'p',t('noattempts'));return}
  if(e.real?.length){
   el(box,'strong',t('realCube')+' · '+e.real.length);
   times(box,e.real)
  }
  for(const mode of ['screen','race']){
   const all=e.attempts.filter(a=>a.kind===mode);
   if(!all.length)continue;
   const clean=all.filter(a=>!a.helped);
   el(box,'strong',t(mode)+' · '+all.length);
   function line(title,value){
    const row=el(box,'div',null,'stat');el(row,'span',t(title));el(row,'b',value)
   }
   if(mode==='screen'&&clean.length)line('fewest',clean.reduce((m,a)=>Math.min(m,a.moves),Infinity));
   times(box,all,a=>mode==='race'?t(a.won===null?'draw':a.won?'won':'lost')+' · '+time(a.target):count(a.moves))
  }
 }
 function manage(e){
  const panel=el(main,'div',null,'panel');
  button(panel,'delete',()=>{
   hold();panel.replaceChildren();el(panel,'p',t('sure'));
   const actions=el(panel,'div',null,'row');
   button(actions,'cancel',refresh).focus();
   button(actions,'delete',()=>{if(isSmall(e))shelf(e).remove(e.id);else remove(e.id);options.removed?.(e);turn++;selected=null;refresh()},'danger')
  },'quiet danger')
 }
 // The four parts of every saved cube: its scramble, your solution, the computer's, and the fewest moves there are.
 const shown=new Set();
 function part(e,key,title,value,colour,open){
  const d=el(main,'details',null,'part family-neutral');d.dataset.part=key;d.open=shown.has(key)||!shown.has('-'+key)&&!!open;
  d.ontoggle=()=>{shown.delete('-'+key);shown.delete(key);shown.add(d.open?key:'-'+key)};
  const head=el(d,'summary');el(head,'i',null,'family-'+colour);el(head,'b',title);
  if(typeof value==='number')rosette(head,value);else el(head,'span',value);
  return el(d,'div',null,'inside')
 }
 // Competition letters: white on top and green in front. A 2×2's letters go with the way it's held in its picture.
 const written=(e,turns)=>{const s=turns.join(' ');return isSmall(e)?s:toWca(s)};
 function turns(parent,e,list){
  el(parent,'output',written(e,list),'moves')
 }
 // Nobody should see an answer by accident, and looking at one counts as help from then on.
 function answer(parent,e,list,had){
  const plain=isSmall(e)||e.speed&&!had,say=el(parent,'p',t(plain?'spoil':'lookHelps')),looked=()=>{if(!plain)seen(had?had.id:e.id);say.remove()};
  if(options.watch)button(parent,'watch',()=>{looked();options.watch(whole(e),list)},'strong');
  const b=button(parent,'show',()=>{looked();b.remove();if(!isSmall(e))el(parent,'small',t('hold'));turns(parent,e,list)})
 }
 // Somebody else can have a go at it. What's sent is words with a link, and the link has only the puzzle and its turns in it.
 // The page can be drawn again while it's being sent, when the fewest moves have been found, so what came of it is kept for the new one.
 let mixSent=null;
 // It's a round button beside the heart, and `below` is where the words go if the device can't send them.
 const sendMix=(marks,below,e)=>{
  if(!options.share)return;const said=el(below,'div',null,'sent'),key=(e.kind||'3x3')+' '+e.cube;said.setAttribute('aria-live','polite');
  if(mixSent?.key!==key)mixSent={key};const mine=mixSent;
  mine.show=()=>{if(!mine.how)return;said.replaceChildren();el(said,'p',t(mine.how==='copied'?'mixCopied':'mixCopy'));if(mine.how!=='copied')el(said,'output',mine.words,'moves')};
  const b=button(marks,'sendMix',()=>{const still=waiting();
   // One from a real competition is already in competition letters.
   (e.speed?Promise.resolve(e.scramble.split(' ')):mixOf(e)).then(list=>{if(!still())return;if(!list)return message('noTurns');options.share.send({name:called(e),puzzle:e.kind||'3x3',turns:list},(how,words)=>{mine.how=how||'shown';mine.words=words;mine.show()})})},'heart','');
  b.setAttribute('aria-label',t('sendMix'));b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.3 10.8 15.8 6.5M8.3 13.2l7.5 4.3"/><circle cx="6" cy="12" r="2.7"/><circle cx="18" cy="5.2" r="2.7"/><circle cx="18" cy="18.8" r="2.7"/></svg>';mine.show()
 };
 const whole=e=>({...copy(e),name:called(e),...e.kind?{kind:e.kind}:{},...e.kind==='pyraminx'?{hold:frame(e)}:{}});
 const frame=e=>held(e,t);
 // The turns that make it, if it has any yet, and a way to get some if it hasn't.
 const mixed=e=>e.scramble||e.setup,making=new Map(),makeMix=e=>{if(!making.has(e.id))making.set(e.id,Promise.resolve(isSmall(e)?shelf(e).prepare(e.id):options.prepare?.(copy(e))).then(list=>{if(!list)making.delete(e.id);return list}));return making.get(e.id)},mixOf=async e=>{const list=mixed(e)?mixed(e).split(' '):await makeMix(e);return list&&(isSmall(e)?list:toWca(list.join(' ')).split(' '))};
 // Their own solution, typed in. The picture is the cube after the turns so far, so a slip is easy to find.
 function solutionPage(e){
  hold();const kind=e.kind||'3x3',back=()=>{shown.delete('-mine');shown.add('mine');refresh()};leave=back;main.replaceChildren();delete main.dataset.entry;main.dataset.page='solution';
  el(main,'h1',t('enterMine'),'title');const form=el(main,'form',null,'panel solution'),look=el(form,'div',null,'hero plain'),say=el(look,'div');titled(say,e);el(say,'small',t(kind==='3x3'?'hold':'minePicture'));
  const box=el(form,'textarea');box.rows=5;box.spellcheck=false;box.setAttribute('autocapitalize','none');box.setAttribute('autocomplete','off');box.setAttribute('aria-label',t('enterMine'));box.placeholder=kind==='pyraminx'?"R L' U B u":"R U R' U' F2";
  el(form,'small',t({'3x3':'mineCube','2x2':'mineTwo',pyraminx:'minePyraminx'}[kind]));
  const status=el(form,'p',null,'line');status.setAttribute('role','status');if(e.mine)el(form,'small',t('mineInstead').replace('%',count(e.mine.turns.length)));
  const save=el(form,'button',t('save'),'pill');save.type='submit';let good=null,said=null,drawn;
  const draw=cube=>{if(cube===drawn)return;drawn=cube;look.querySelector('canvas')?.remove();picture(look,cube);look.prepend(look.lastChild)};
  const check=()=>{
   good=null;status.textContent='';status.classList.remove('error');const r=readSolution(kind,box.value);
   if(r.error){status.classList.add('error');status.textContent=t(r.error)+(r.at?' '+r.at+' · '+r.token:'')}
   else{
    const turns=kind==='3x3'?r.turns.map(toGame):r.turns,cube=!turns.length?e.cube:kind==='3x3'?CubeCheck.replay(e.cube,turns):shelf(e).after(e.cube,turns),n=kind==='pyraminx'?9:kind==='2x2'?4:9;draw(cube);
    if(turns.length){if(cube.match(RegExp('.{'+n+'}','g')).every(s=>s===s[0].repeat(n))){good=turns;said=r.turns;status.textContent='✓ '+t('mineSolved')+' '+count(turns.length)}else status.textContent=t('mineLeft').replace('%',count(turns.length))}
   }
   save.disabled=!good
  };
  box.oninput=check;check();box.focus({preventScroll:true});root.scrollTo?.(0,0);
  form.onsubmit=ev=>{
   ev.preventDefault();if(!good)return;
   try{if(isSmall(e))shelf(e).keep(e.id,{mine:{turns:good,at:Date.now(),helped:false}});else root.CubeLibrary.keepMine(e.id,{turns:good,helped:!!e.seen})||(()=>{throw Error(root.CubeLibrary.lastError||'storage')})();options.solved?.(whole(e),said,!!e.seen);back()}catch(err){message(err.message)}
  }
 }
 function detail(e){
  main.dataset.entry=e.id;leave=()=>{turn++;selected=null;shown.clear();refresh();root.scrollTo?.(0,was)};
  const hero=el(main,'div',null,'hero '+family);picture(hero,e.cube,true);
  const desc=el(hero,'div'),n=best(e);if(e.slug){el(desc,'h2',label(e));titled(desc,e,'b')}else titled(desc,e,'h2');
  if(e.slug)el(desc,'small',e.event+' · '+t('final')+' '+e.number);
  facts(desc,e);
  if(needs18(e))el(desc,'small',t('minimum18'));
  {const marks=el(desc,'div',null,'marks');if(proven(e))rosette(marks,n);if(!e.builtIn)love(marks,e);sendMix(marks,main,e)}
  const buttons=el(main,'div',null,'actions');
  // A 2×2 or a Pyraminx is raced on the games' page, which needs the turns that make it, as the timer does.
  for(const [k,colour,art] of [['race','coral','race'],['setUp','blue','scramble'],['teach','green','learn'],['fullSolve','orange','solveACube']])if(options[k]&&(k==='fullSolve'||!isSmall(e)||k==='race'&&options.raceSaved||k==='teach')){
   const b=button(buttons,k,()=>{if(k!=='fullSolve'&&!(k==='race'&&isSmall(e)))return options[k](whole(e));const still=waiting();mixOf(e).then(list=>{if(!still())return;if(list)(k==='fullSolve'?options.fullSolve:options.raceSaved)({...whole(e),fewest:proven(e)?best(e):0},list);else message('noTurns')})},'family-'+colour,'');if(options.art)icon(b,art,e.kind||'3x3');el(b,'span',t(k))
  }
  if(!buttons.children.length)buttons.remove();
  const had=e.slug&&list().saved.find(x=>x.cube===e.cube);
  if(had)toMine(had);else if(e.slug)button(main,'saveMine',()=>{add({cube:e.cube,best:e.best,excluded:e.excluded,mine:true},{cube:e.cube,scramble:e.scramble});refresh()},'quiet');
  // 1. The turns that make it from a solved cube.
  const setup=mixed(e),place=part(e,'scramble',t('scramble'),setup?count(setup.split(' ').length):'','blue');
  const showSetup=list=>{
   place.previousElementSibling.querySelector('span').textContent=count(list.length);
   el(place,'small',e.kind==='pyraminx'?frame(e):t('frame'));turns(place,e,list);
   if(e.slug)for(const [url,text] of [['https://www.worldcubeassociation.org/competitions/'+e.competition,e.event],[e.source,t('source')]]){
    const a=el(el(place,'p'),'a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer'
   }
  };
  if(setup)showSetup(setup.split(' '));
  // One that had only its colours has a solution as well by then, so the page is drawn again with everything.
  else makeMix(e)?.then(list=>{if(list&&!closed&&place.isConnected)e.best||isSmall(e)||busy||screen?showSetup(list):refresh()});
  // 2. Yours, or as much of it as you've saved.
  const mine=part(e,'mine',t('myAnswer'),e.mine?count(e.mine.turns.length):e.part?t('soFar').replace('%',e.part.turns.length):t('notYet'),'green');
  if(e.mine){
   el(mine,'small',[dateText(e.mine.at),e.mine.helped?t('assisted'):''].filter(Boolean).join(' · '));if(!isSmall(e))el(mine,'small',t('hold'));turns(mine,e,e.mine.turns)
  }else el(mine,'p',t('howMine'));
  if(e.part)el(mine,'p',t('partSaved').replace('%',e.part.turns.length));
  button(mine,'enterMine',()=>solutionPage(e),'strong',t(e.mine?'otherMine':'enterMine'));
  // 3. The computer's first answer. For a competition cube it's the record instead.
  const quick=isSmall(e)?shelf(e)?.moves(e.cube):e.quick||(e.best&&!e.untested&&!onlyMine(e)?e.best.entered:null),theirs=part(e,'computer',t(e.slug?'recordAnswer':'computer'),quick?count(quick.length):t('notWorked'),'yellow');
  if(quick)answer(theirs,e,quick);
  else if(options.solve&&!isSmall(e)){el(theirs,'p',t('lookHelps'));button(theirs,'solve',()=>options.solve(whole(e)),'strong',t('workOut'))}
  // 4. The fewest there are, once that's been proved.
  const fewest=part(e,'fewest',t('possible'),proven(e)?n:e.untested||!e.best?t('notWorked'):t('notProven'),'orange',!proven(e)&&canHunt(e));
  if(proven(e))answer(fewest,e,isSmall(e)?shelf(e).moves(e.cube):e.best.entered);
  else{
   if(e.best&&!e.untested)el(fewest,'p',t('between').replace('%',e.excluded+1).replace('%',n));
   if(canHunt(e))button(fewest,e.search||e.searchMs||needs18(e)?'resumeSearch':'search',()=>hunt(e),'strong').dataset.action='search'
  }
  competed(e);if(!isSmall(e)||e.real?.length||e.attempts.length)stats(had?{real:[...e.real||[],...had.real||[]],attempts:[...e.attempts,...had.attempts]}:e);
  if(!e.builtIn&&options.addTime)button(main,'addTime',()=>options.addTime(whole(e)),'strong');
  if(e.slug)el(main,'p',notice,'note');else manage(e)
 }
 // The same page with something on it changed, so they stay where they were on it.
 const again=()=>{const at=root.scrollY;refresh();if(at)root.scrollTo?.(0,at)};
 function refresh(){
  if(closed)return;
  watch?.disconnect();watch=null;screen?.close();screen=null;busy=false;leave=null;left.clear();
  main.replaceChildren();delete main.dataset.entry;delete main.dataset.page;
  let data;
  if(brief){try{showBrief(list())}catch(err){message(err.message)}return workOut()}
  try{data=list()}catch(err){
   el(main,'h1',t(master?'master':'title'),'title');message(err.message);button(main,'retry',refresh,'pill');return
  }
  const real=selected?.startsWith('wca-')&&options.speed?speedOf(selected):null;if(real){speedPage(real);return workOut()}
  const e=data[tab].find(x=>x.id===selected)||others().flatMap(([kind,s])=>s.list().map(x=>({...x,kind}))).find(x=>x.id===selected);
  if(e)detail(e);else{
   // The 2×2's cubes may still be on their way.
   if(selected&&!(options.small&&!small())){turn++;selected=null}
   showList(data)
  }
  if(data.skipped||others().some(([,s])=>s.skipped))message('skipped');else if(noCopy)message('noCopy');
  workOut()
 }
 // The answers to the small puzzles that are saved, and to the championship ones while those are showing.
 function workOut(){
  const shown=tab==='records'||selected?.startsWith('wca-')?speeds().flatMap(g=>g.list):[];
  for(const [kind,s] of others())s.work(()=>{if(brief&&!host.isConnected)close();if(!closed&&!busy&&!screen)again()},shown.filter(e=>e.kind===kind&&e.cube).map(e=>e.cube))
 }
 function changed(ev){
  if(brief&&!host.isConnected)return close(); // The game has gone on to another page.
  if(ev.key!==null&&ev.key!==key&&!/^cubeQuest\.scrambles\.(2x2|pyraminx|real|helped)\./.test(ev.key))return;
  if(screen){
   // A set-up or a different saved cube can change while we are searching.
   const current=root.CubeLibrary.get(screen.id);
   if(current&&screen.matches(current))return
  }
  // What's being typed stays. Everything is read again when the form closes.
  if(!busy)refresh()
 }
 function close(){
  if(closed)return;
  screen?.close();screen=null;
  closed=true;root.removeEventListener('storage',changed);shell.remove();mounts.delete(host)
 }
 // Something it was waiting for has arrived. A form that's open is left alone.
 const api=Object.freeze({close,refresh,waiting,ready:()=>{if(!busy&&!screen)refresh()}});
 mounts.set(host,api);root.addEventListener('storage',changed);refresh();
 return api
}
root.CubeLibrary=Object.freeze({
 mount,pageStyle,style,look,rosette,read:readTyped,readSolution,
 // One that's been put in, with the turns as they were typed if there were any (or `turns` in the game's letters, if it was only the colours), or the saved one it already is. One that comes with the game can be saved as well.
 put:safe(({text,turns,...data})=>{const setup=text?readTyped(text):turns?readMoves(toWca(turns.join(' '))):undefined;if(setup?.error||turns&&setup.cube!==data.cube)throw Error('invalid');return add({...data,mine:true,...setup?{best:{entered:inverse(setup.scramble.split(' '))}}:{}},setup)}),
 // `file` is for one the game saves by itself, and `take` is for taking a solve away again.
 file:safe(file),take:safe(take),remove:safe(remove),find:cube=>{const e=list().saved.find(e=>e.cube===cube);return e&&{id:e.id,name:e.name}},
 mended:safe(mended),allow18:safe(allow18),checkpoint:safe(checkpoint),add:safe((data,scramble)=>add(data,scramble?readMoves(scramble):undefined)),get:safe(get),record:safe(record),favour:safe(favour),list:safe(()=>list().saved),hold:(e,language)=>held(e,translate(language)),path:safe(async id=>{const e=get(id);let mix=e.scramble||e.setup;if(!mix){const made=await madeBy(e);if(!made)return null;mix=made.join(' ');try{prepared(id,mix)}catch{}}return toWca(mix).split(' ')}),madeBy,keepMine:safe(keepMine),keepSolved:safe(keepSolved),keepReal:safe(keepReal),minesOf:safe(minesOf),keepPart:safe(keepPart),seen:safe(seen),seenCube:safe(seenCube),prepared:safe(prepared),backup,validate,
 lastUp,restore:data=>safe(restore)(data)??false,
 get lastError(){return lastError},
 get noCopy(){return noCopy}
});
})(globalThis);
