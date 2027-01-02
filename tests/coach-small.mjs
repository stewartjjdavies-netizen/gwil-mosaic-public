// No browser needed: replay the actual Learn rules and check recognition
// against the untouched puzzle models. No solver answer is used.
import assert from 'node:assert/strict';
import '../learn.js';
import '../two/advice.js';
import * as Two from '../two/model.mjs';
import * as Pyr from '../pyraminx/model.mjs';
import {earlyLesson} from '../pyraminx/early-lesson.mjs';
import {edgeLesson} from '../pyraminx/edge-lesson.mjs';
import {look,clean,note,suggest,noticed,lessonFor,compare} from '../coach-small.js';

let seed=314159;
const rnd=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>16)%n;
const mix=(moves,n)=>Array.from({length:n},()=>moves[rnd(moves.length)]);
const undo=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
const squareMoves=[...Two.faces].flatMap(f=>[f,f+"'",f+'2']);
const squareDone=s=>/^(?:(.)\1{3}){6}$/.test(s);
const pyrDone=s=>/^(?:([YBRG])\1{8}){4}$/.test(s)&&new Set([s[0],s[9],s[18],s[27]]).size===4;
const stop=(cube,turns,turn,done)=>{
 let s=cube;for(let i=0;i<turns.length;i++){
  s=turn(s,turns[i]);if(done(s))return turns.slice(0,i+1)
 }
 throw Error('Lesson failed to solve')
};
const advice=TwoAdvice(CubeLearn);
function squareLesson(cube){
 let turns=[];
 for(let k=0;k<250;k++){
  const a=advice.advise(cube,turns);
  if(a.say==='solved')return stop(cube,turns,Two.turn,squareDone);
  assert(a.moves.length,JSON.stringify(a));turns.push(...a.moves)
 }
 throw Error('2×2 lesson did not finish')
}
function pyrLesson(cube,bottom){
 let state=cube,turns=[],usedEdges=false;
 for(let k=0;k<80;k++){
  const a=edgeLesson(state,bottom);if(a.ok){
   if(a.solved)return {turns:stop(cube,turns,Pyr.turn,pyrDone),usedEdges};
   const m=a.next.moves;usedEdges||=m.length>1;turns.push(...m);state=Pyr.apply(state,m)
  }else{
   const a=earlyLesson(state);assert(a.ok&&a.next);turns.push(a.next.move);state=Pyr.turn(state,a.next.move)
  }
 }
 throw Error('Pyraminx lesson did not finish')
}

// Convert actual teaching regrips to the fixed frame used on the Full
// Solve screen. This test obtains every face-name change from inverse
// regrips on a solved cube, independently of the recognition module.
function fixed(turns){
 const undoHold=[],out=[];
 for(const m of turns){
  if('xyz'.includes(m[0])){undoHold.unshift(undo(m));continue}
  const home=Two.replay(Two.solved,undoHold),face=Two.faces[home.indexOf(m[0])>>2];
  out.push(face+m.slice(1))
 }
 return out
}
const rotations=[{cube:Two.solved,path:[]}];
for(const h of rotations)for(const m of ['x','y','z']){
 const cube=Two.turn(h.cube,m);if(!rotations.some(x=>x.cube===cube))rotations.push({cube,path:[...h.path,m]})
}
assert.equal(rotations.length,24);
const rename=(turns,h)=>turns.map(m=>Two.faces[h.cube.indexOf(m[0])>>2]+m.slice(1));

const taught=[];
let twoLong=0,twoPlace=0,twoTwist=0,twoCount=0;
for(let i=0;i<50;i++){
 const cube=Two.replay(Two.solved,mix(squareMoves,14)),route=squareLesson(cube),turns=fixed(route);
 assert(squareDone(Two.replay(cube,turns)),'normalised lesson solved');
 const seen=look('2x2',cube,turns);
 assert(seen,'2×2 taught method '+i);
 assert.deepEqual(look('2x2',cube,route),seen,'regrips equivalent');
 assert.equal(seen.puzzle,'2x2');assert.equal(seen.method,'beginner');
 assert.equal(Object.values(seen.turns).reduce((a,b)=>a+b)+seen.cancelled,turns.reduce((a,m)=>a+(m.endsWith('2')?2:1),0));
 twoLong+=seen.chances.facing[0];twoPlace+=seen.patterns.niklas;twoTwist+=seen.patterns.twist;twoCount++;
 if(i<8)taught.push({cube,turns,seen});
}
assert(twoLong&&twoPlace&&twoTwist,'layer, placement and twist observed');
let held=0;
for(const {cube,turns,seen} of taught)for(const h of rotations){
 const start=Two.replay(cube,h.path),moves=rename(turns,h),found=look('2x2',start,moves);
 assert(found,'held every way');assert(squareDone(Two.replay(start,moves)));
 assert.equal(found.colour,seen.colour);assert.deepEqual(found.chances,seen.chances);
 held++;
}
// A counted half turn may join consecutive quarter turns in the lesson.
for(const {cube,turns,seen} of taught){
 const joined=[];
 for(const m of turns){if(m.length===1&&joined.at(-1)===m)joined[joined.length-1]=m+'2';else joined.push(m)}
 assert.deepEqual(look('2x2',cube,joined),seen);
}

// Five Rightys and the backwards Righty are the actual equivalent
// operations from Learn. Replace an observed five-go corner insertion
// by the taught backwards sequence and check that it is recognised.
let compared=false,comparisonPair;
for(const {cube,turns,seen} of taught){
 if(!seen.chances.facing[0])continue;
 for(let i=0;i+20<=turns.length&&!compared;i++){
  const four=turns.slice(i,i+4);
  if(!four.every((m,j)=>Array.from({length:5},(_,k)=>turns[i+j+k*4]).every(x=>x===m)))continue;
  const short=[...turns.slice(0,i),...four.map(undo).reverse(),...turns.slice(i+20)];
  if(!squareDone(Two.replay(cube,short)))continue;
  const quick=look('2x2',cube,short);
  if(quick&&quick.chances.facing[1]>seen.chances.facing[1]&&quick.chances.facing[0]<seen.chances.facing[0]){
   compared=true;comparisonPair={cube,turns,short};assert(lessonFor('2x2',seen.suggestion));break
  }
 }
 if(compared)break
}
assert(compared,'recognise five Rightys versus backwards');
console.log('2×2:',twoCount,'actual lesson solves,',held,'held variants, half-turn grouping and backwards Righty');

const permutations=(p,rest)=>rest.length?rest.flatMap((v,i)=>permutations([...p,v],rest.filter((_,k)=>k!==i))):[p];
const frames=permutations([],[0,1,2,3]).filter(p=>p.reduce((n,v,i)=>n+p.slice(i+1).filter(x=>v>x).length,0)%2===0);
assert.equal(frames.length,12);
const cellKey=(f,c)=>f+':'+c.map(w=>w.join('')).sort().join('/');
const index=new Map(Pyr.stickers.map(s=>[cellKey(s.face,s.corners),s.id]));
function rotate(cube,turns,p){
 const out=Array(36);
 for(const s of Pyr.stickers){
  const c=s.corners.map(w=>{const q=Array(4);w.forEach((x,i)=>q[p[i]]=x);return q});
  out[index.get(cellKey(p[s.face],c))]=cube[s.id]
 }
 const route=turns.map(m=>{
  const a=Pyr.axes[p[Pyr.axes.indexOf(m[0].toUpperCase())]];
  return (m[0]===m[0].toLowerCase()?a.toLowerCase():a)+m.slice(1)
 });
 return {cube:out.join(''),turns:route}
}
let pyCount=0,pyAmbiguous=0,pyPrep=0,pyLast=0,pyHeld=0;
const pyrTaught=[];
for(let i=0;i<100;i++){
 const cube=Pyr.apply(Pyr.solved,mix(Pyr.moves,20)),{turns,usedEdges}=pyrLesson(cube,i%4);
 const seen=look('pyraminx',cube,turns);
 if(!usedEdges){assert.equal(seen,null,'tip/centre only trace is ambiguous');pyAmbiguous++;continue}
 assert(seen,'Pyraminx taught method '+i);
 assert.equal(Object.values(seen.turns).reduce((a,b)=>a+b)+seen.cancelled,turns.length);
 pyCount++;pyPrep+=seen.chances['bottom-edges'][0];pyLast+=seen.patterns.cycle+seen.patterns.flip;
 if(pyrTaught.length<8)pyrTaught.push({cube,turns,seen})
}
assert(pyPrep&&pyLast&&pyCount>90);
for(const {cube,turns,seen} of pyrTaught)for(const f of frames){
 const r=rotate(cube,turns,f),actual=look('pyraminx',r.cube,r.turns);
 assert(actual,'Pyraminx held every way');assert(pyrDone(Pyr.apply(r.cube,r.turns)));
 assert.equal(actual.colour,seen.colour);assert.deepEqual(actual.chances,seen.chances);
 // Same geometry with a different colour scheme.
 const recolour=Object.fromEntries([...Pyr.faceColours].map((c,i)=>[c,Pyr.faceColours[(i+1)%4]]));
 const adapted=look('pyraminx',[...r.cube].map(c=>recolour[c]).join(''),r.turns);
 assert(adapted);assert.equal(adapted.colour,recolour[seen.colour]);assert.deepEqual(adapted.chances,seen.chances);
 pyHeld++
}
console.log('Pyraminx:',pyCount,'actual lesson solves,',pyAmbiguous,'ambiguous early-only traces skipped,',pyHeld,'held and recoloured variants');

// Reversing a randomly chosen mix is a valid solve, but not evidence of a
// learned layer method. No one-turn solves, no user data, no solver answers.
let unrelated=0;
for(let i=0;i<250;i++){
 for(const [puzzle,solved,moves,turn,done] of [
  ['2x2',Two.solved,squareMoves,Two.turn,squareDone],
  ['pyraminx',Pyr.solved,Pyr.moves,Pyr.turn,pyrDone]
 ]){
  const seq=mix(moves,16),cube=seq.reduce(turn,solved);
  if(done(cube))continue;
  const route=stop(cube,seq.map(undo).reverse(),turn,done);
  assert.equal(look(puzzle,cube,route),null,'unrecognised solve '+puzzle+' '+i);unrelated++
 }
}
assert.equal(look('2x2',Two.replay(Two.solved,CubeLearn.Sune),CubeLearn.Sune.map(undo).reverse()),null);
assert.equal(look('2x2',Two.replay(Two.solved,['U']),["U'"]),null);
assert.equal(look('pyraminx',Pyr.apply(Pyr.solved,['u']),["u'"]),null);
assert.equal(look('2x2',Two.solved,['U',"U'"]),null);
assert.equal(look('pyraminx',Pyr.solved,['U',"U'"]),null);
for(const p of ['2x2','pyraminx','3x3','__proto__']){
 assert.equal(look(p,null,['U']),null);
 assert.equal(look(p,'not a puzzle',['U']),null);
 assert.equal(look(p,p==='2x2'?taught[0].cube:pyrTaught[0].cube,Array(4)),null);
 assert.equal(look(p,'',Array(1001).fill('U')),null);
 assert.equal(look(p,'',['q']),null)
}
const first=taught[0],before=JSON.stringify(first);
assert.equal(look('2x2',first.cube,first.turns.slice(0,-1)),null);
assert.equal(look('2x2',first.cube,[...first.turns,'U',"U'"]),null);
assert.equal(JSON.stringify(first),before,'input unchanged');
const py=pyrTaught[0];
assert.equal(look('pyraminx',py.cube,[...py.turns,'u',"u'"]),null);

let notes=[];
const long={puzzle:'2x2',chances:{facing:[1,0]}},quick={puzzle:'2x2',chances:{facing:[0,1]}},prep={puzzle:'pyraminx',chances:{'bottom-edges':[1,0]}};
for(let i=0;i<3;i++)notes=note(notes,long);
assert.deepEqual(notes,[{puzzle:'2x2',facing:[1,0]},{puzzle:'2x2',facing:[1,0]},{puzzle:'2x2',facing:[1,0]}]);
assert.equal(suggest('2x2',notes),'facing');
assert.equal(suggest('2x2',notes,k=>k==='facing'),'');
assert.equal(suggest('2x2',notes.slice(0,2)),'');
assert.equal(suggest('2x2',note(notes,quick)),'');
assert.deepEqual(noticed('2x2',notes),[{k:'facing',quick:false,n:3,of:3}]);
assert.deepEqual(noticed('2x2',[...notes,...Array(4).fill(note([],quick)[0])]),[{k:'facing',quick:true,n:4,of:7}]);
assert.equal(suggest('pyraminx',notes),'');
for(let i=0;i<15;i++)notes=note(notes,prep);
assert.equal(notes.length,12);assert.equal(suggest('pyraminx',notes),'bottom-edges');
assert.deepEqual(lessonFor('2x2','facing'),{puzzle:'2x2',skill:'facing'});
assert.deepEqual(lessonFor('pyraminx','bottom-edges'),{puzzle:'pyraminx',part:2});
assert.equal(lessonFor('2x2','ortega'),null);
assert.deepEqual(clean([null,{puzzle:'toString'}, {puzzle:'2x2',facing:Array(2)},{puzzle:'2x2',facing:[1,-1]}]),[]);
assert.deepEqual(note(notes,null),notes);assert.deepEqual(noticed('toString',notes),[]);
console.log(unrelated,'unrelated solves skipped; malformed, incomplete, after-finish and observation-list checks passed.');

// Compare only supplied timed traces; absence is normal, not evidence of
// failure. Identical scramble, measured timestamps, known alternative.
const timed=(cube,turns,step)=>({cube,turns:turns.map((m,i)=>[m,(i+1)*step])});
const pair=comparisonPair,slow=timed(pair.cube,pair.turns,350),fast=timed(pair.cube,pair.short,220);
const evidence=compare('2x2',[slow,slow,{cube:pair.cube}],[fast,fast],'facing');
assert.equal(evidence.before.observed,2);assert.equal(evidence.after.observed,2);
assert(evidence.after.direct>evidence.before.direct);
assert(evidence.deltaMs<0);
assert.equal(compare('2x2',[slow],[fast],'facing').deltaMs,null);
assert.equal(compare('2x2',[slow],[{cube:pair.cube}],'facing'),null);
assert.equal(compare('2x2',[slow],[{...fast,turns:fast.turns.map(([m],i)=>[m,i===1?-1:0])}],'facing'),null);
assert.equal(compare('2x2',[slow],[fast],'ortega'),null);
const both=compare('2x2',Array(15).fill(slow),Array(15).fill(fast),'facing');assert.equal(both.before.observed,12);
const pTimed=pyrTaught.find(r=>r.seen.chances['bottom-edges'].some(Boolean));
const pSlow=timed(pTimed.cube,pTimed.turns,400),pFast=timed(pTimed.cube,pTimed.turns,200);
const pyCompare=compare('pyraminx',[pSlow,pSlow],[pFast,pFast],'bottom-edges');
assert(pyCompare.deltaMs<0);assert.equal(pyCompare.before.direct,pyCompare.after.direct);
assert.equal(pyCompare.before.medianMs,pyCompare.after.medianMs*2);
for(const [puzzle,topic,record] of [['2x2','facing',slow],['pyraminx','bottom-edges',pSlow]]){
 const written={...record,turns:record.turns.map(([m])=>[m,0])};
 const only=compare(puzzle,[written,written],[record,record],topic);
 assert.deepEqual(only.before,{...only.after,timed:0,medianMs:null});
 assert.equal(only.deltaMs,null);
 const mixed=compare(puzzle,[written,record,written],[record,record],topic);
 assert.equal(mixed.before.observed,3);
 assert.equal(mixed.before.timed,1);
 assert.equal(mixed.before.medianMs,only.after.medianMs);
 assert.equal(mixed.deltaMs,null);
}
console.log('PASS: written solutions retain method evidence without affecting timing or sample thresholds');
// A shelved ID can use a different hold from the recorded turns. A caller
// must supply the aligned initial sticker state, not just positionId.
assert.equal(compare('pyraminx',[{positionId:pTimed.cube,turns:pSlow.turns}],[pFast],'bottom-edges'),null);
console.log('PASS: timed subset before/after, actual stage timestamps, usable alternative, missing/malformed traces, bounded sample and no inferred timing.');

// Fresh taught solutions with genuine, manually undone slips, not an Undo
// button. Keep only variants that would actually reach their first solved
// position at the end. Try alternative wrong turns if a slip itself solves.
function ordinarySlip(cube,route,turn,done,moves,kind){
 for(let trial=0;trial<40;trial++){
  const at=rnd(route.length-1),wrong=moves[rnd(moves.length)];
  let detour;
  if(kind===0)detour=[wrong,undo(wrong)];
  else if(kind===1){const another=moves[rnd(moves.length)];detour=[wrong,undo(wrong),another,undo(another)]}
  else {const first=route[at],second=route[at+1];detour=[first,second,undo(second),undo(first)]}
  const trace=[...route.slice(0,at),...detour,...route.slice(at)];
  if(stop(cube,trace,turn,done).length===trace.length)return trace;
 }
 throw Error('could not create safe manual detour');
}
for(const puzzle of ['2x2','pyraminx']){
 const square=puzzle==='2x2',turn=square?Two.turn:Pyr.turn,done=square?squareDone:pyrDone,moves=square?squareMoves:Pyr.moves;
 const hits=[0,0,0,0],total=120;
 for(let i=0;i<total;i++){
  const cube=square?Two.replay(Two.solved,mix(squareMoves,14)):Pyr.apply(Pyr.solved,mix(Pyr.moves,20));
  const route=square?fixed(squareLesson(cube)):pyrLesson(cube,i%4).turns;
  if(route.length<3){i--;continue}
  if(look(puzzle,cube,route))hits[0]++;
  for(let k=0;k<3;k++){
   const trace=ordinarySlip(cube,route,turn,done,moves,k);
   const seen=look(puzzle,cube,trace);
   if(seen){hits[k+1]++;assert(seen.other-seen.cancelled<=Math.min(24,Math.floor((square?trace.flatMap(m=>m.endsWith('2')?[m,m]:[m]).length:trace.length)/4)))}
  }
 }
 console.log('Ordinary slips',puzzle,hits,'of',total);
 assert(hits[1]>=total*.9,'one manually reversed turn at least 90%');
 assert(hits[2]>=total*.9,'two manually reversed turns at least 90%');
 assert(hits[3]>=total*.9,'two-move reversal at least 90%');
}

// Detours whose moves commute but don't cancel adjacent to each other:
// evidence must count them as bounded unmatched moves, without hallucinating
// a method from the detour alone.
for(const [puzzle,examples,turn,done,detour] of [
 ['2x2',taught,Two.turn,squareDone,['U','D',"U'","D'"]],
 ['pyraminx',pyrTaught,Pyr.turn,pyrDone,['u','l',"u'","l'"]]
]){
 let detected=false;
 for(const e of examples){
  for(let i=0;i<e.turns.length-1;i++){
   const trace=[...e.turns.slice(0,i),...detour,...e.turns.slice(i)];
   if(stop(e.cube,trace,turn,done).length!==trace.length)continue;
   const found=look(puzzle,e.cube,trace);
   if(found&&found.other>found.cancelled){detected=true;break}
  }
  if(detected)break
 }
 assert(detected,'bounded nonadjacent unmatched detour '+puzzle);
}
// With a reversed turn inside the layer, the actual timed stage still
// includes the two extra observed timestamps instead of becoming faster.
let timedSlip=false;
for(const e of taught){
 if(!e.seen.chances.facing.some(Boolean)||e.seen.turns.layer<3)continue;
 const before=timed(e.cube,e.turns,250),baseline=compare('2x2',[before],[before],'facing');
 if(baseline?.before.medianMs===null||!baseline)continue;
 for(const wrong of squareMoves.filter(m=>m.length===1)){
  const trace=[e.turns[0],wrong,undo(wrong),...e.turns.slice(1)];
  if(stop(e.cube,trace,Two.turn,squareDone).length!==trace.length)continue;
  const found=look('2x2',e.cube,trace);
  if(!found?.cancelled||found.turns.layer!==e.seen.turns.layer)continue;
  const after=timed(e.cube,trace,250),result=compare('2x2',[before],[after],'facing');
  if(result?.after.medianMs===baseline.before.medianMs+500){timedSlip=true;break}
 }
 if(timedSlip)break;
}
assert(timedSlip,'manual undo elapsed time retained at the measured boundary');
console.log('PASS: bounded nonadjacent detours and actual timestamp preservation through a manual reversal.');
