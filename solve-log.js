// Every solve, kept on this phone by history/attempts.mjs. This is what the rest of the game uses: it makes the record, and keeps trying if it couldn't be written.
((root)=>{
'use strict';
let got=null,loading=null;
// Opened with the first page that needs it. After that a solve is written down at once, before anything else happens.
const ready=()=>loading||=import('./history/attempts.mjs').then(m=>{got={m,h:m.createHistory()};got.h.flush().catch(()=>{});return got}).catch(e=>{loading=null;throw e});
// An id of its own for each solve. Some older browsers can't make one, so then it's made here in the same form.
const newId=()=>{
 const c=root.crypto;try{if(c?.randomUUID)return c.randomUUID()}catch{}
 let b;try{b=c.getRandomValues(new Uint8Array(16))}catch{b=Array.from({length:16},()=>Math.floor(Math.random()*256))}
 b[6]=b[6]&15|64;b[8]=b[8]&63|128;return Array.from(b,n=>n.toString(16).padStart(2,'0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-')
};
// What a solve was. `cube` is the puzzle as My Scrambles has it, and `taps` are [turn, ms since it began], for the ones whose turns are kept.
// `solve` is one id for the solve, for a page that may have to try again: however many times it's sent, it's only there once.
const record=({solve,puzzle,cube,positionId,scramble,surface,mode='practice',source='full-solve',level,ms,moves,outcome='solved',penalty,helped=false,taps,turns,set,place,at,round,catalogue})=>{
 const {m}=got,own={crypto:{randomUUID:()=>solve||newId()}},id=cube?root.ScrambleNames.id(puzzle,cube):positionId,typed=source==='typed';
 // Turns are extra. A solve is never lost because its turns can't be kept.
 // Those of a solution that's been typed have no times, so they're all at 0, and it's only which turns they were that's known.
 if(taps?.length&&(surface==='screen'||typed))try{turns=m.packTurns(puzzle,taps)}catch{}
 const time=Math.round(ms||0);
 const facts={puzzle,source,surface,mode,...Number.isInteger(level)?{level}:{},...time>0?{ms:time}:{},helped:!!helped,...id&&scramble?{scramble,positionId:id}:{},outcome,
  ...Number.isInteger(moves)&&moves>0?{moves}:{},...penalty?{penalty}:{},...set?{set,place}:{},...at?{at}:{},...round?{round}:{},...catalogue?{catalogue}:{}};
 if(turns)try{return m.newAttempt({...facts,turns},own)}catch(e){if(!typed)throw e}return m.newAttempt(facts,own)
};
// Gives back the record once it's safely kept, or null.
const add=async what=>{
 try{
  // Nothing waits here once it's loaded, so it's written down even if the page is closed straight after.
  if(!got)await ready();const r=record(what);
  // A solution that's been typed with no time says nothing if its turns can't be kept.
  if(what.source==='typed'&&!r.ms&&!r.penalty&&!r.turns)return null;const said=await got.h.append(r,{eligible:true});
  if(said.status==='rejected')throw Error(said.code);return said.status==='committed'?r:await settle(r)
 }catch(e){console.error(e);return null}
};
// One that's waiting goes in with the next that's written, or the next time the game's opened.
const settle=async r=>{await new Promise(done=>setTimeout(done,500));const said=await got.h.append(r,{eligible:true});return said.status==='committed'?r:null};
const ask=f=>async(...a)=>f(await ready(),...a);
root.SolveLog=Object.freeze({ready,add,newId,
 // The newest first, whatever kind they were. `before` is the last of the page before.
 latest:ask(({h},puzzle,surface,limit=20,before)=>h.latestSurface({puzzle,surface,withCounted:true},limit,before)),
 // Each solve whose turns are known, the newest first: {r,turns}. None that had help is in it, and `counted` on each says if it's been left out.
 turned:ask(async({h,m},puzzle,most=100)=>{const all=(await Promise.all(['screen','real'].map(surface=>h.latestSurface({puzzle,surface,withCounted:true},most)))).flat();return all.filter(r=>r.turns&&r.scramble&&!r.helped&&r.outcome==='solved').sort((a,b)=>b.at-a.at).map(r=>({r,turns:m.unpackTurns(puzzle,r.turns).map(([t])=>t)}))}),
 // One solve's own turns, each with when it was made: [turn, ms]. Null if they weren't kept.
 turnsOf:ask(({m},r)=>{try{return r.turns?m.unpackTurns(r.puzzle,r.turns):null}catch{return null}}),
 count:ask(({h},id,on)=>h.setCounted(id,on)),
 five:ask(({h},set)=>h.readSet(set)),average:ask(({m},list)=>m.averageOfFive(list)),
 save:ask(async({h})=>{const {batches,...rest}=await h.exportBatches();return {version:rest.version,count:rest.count,items:batches.flat(),...rest.counted?{counted:rest.counted}:{},...rest.status==='partial'?{part:true}:{}}}),
 check:ask(({h},v)=>h.validateImport(v)),join:ask(({h},v,onProgress)=>h.merge(v,{onProgress})),
 // Putting one right, or taking it away. A put-right one is a new one in the old one's place, with the same date.
 remove:ask(({h},id)=>h.remove(id)),change:ask(async({h},old,what)=>{const r=record({...old,...what,at:old.at});await h.replace(old.id,r);return r})});
})(globalThis);
