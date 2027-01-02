// node tests/coach-methods.mjs. Invented scrambles solved with the app's
// lessons. No player history, downloaded solves or solver output.
import assert from 'node:assert/strict';
import '../cube-check.js';
import '../coach.js';
import '../learn.js';
import '../two-ortega-cases.js';
import '../last-layer-cases.js';
import '../scramble-names.js';
import * as Two from '../two/model.mjs';
import * as Pyr from '../pyraminx/model.mjs';
import {newAttempt,packTurns,unpackTurns} from '../history/attempts.mjs';
import {recommendMethod} from '../coach-methods.mjs';

// Scramble, observed moves, boundary, observed face turns after the
// boundary, alternative face turns (including alignment), lesson IDs.
const fixtures={
 '3x3':[
  ["L2 R2 U2 L2 D2 L2 R2 F D F F2 R' F' B' B2 B' B U2 L' L' B2 R' B2 U2 R2", "R B F' L' D' B D2 L2 D2 B2 D R2 F2 D L D L' D' D B D B' D' B D B' D' B D B' D' D' F D F' D' D2 R D R' D' D L D L' D' F' D' F D D2 D' L' D' L D B D B' D' D2 D F D F' D' R' D' R D D D' B' D' B D R D R' D B R D R' D' B' R D R' D R D D R' D D L' D' L D' L' D' D' L R' B R' F F R B' R' F F R R", 79, 31, 25, ["OLL16", "Z"]],
  ["F D' F' F2 U U F' R2 R2 R F' R2 L2 F B2 F' F B' D L2 F B' B' B2 F'", "B R D F R2 D2 F2 D L2 B2 D L D L' D' D2 R D R' D' D' F D F' D' F D F' D' F D F' D' F D F' D' F D F' D' R' D' R D F D F' D' D2 D L D L' D' F' D' F D D D R D R' D' B' D' B D F D F' D F D D F' D' B' D' B D' B' D' D' B D' F' R F' L L F R' F' L L F F D' F D F' D F D D F' D B' D' B D' B' D' D' B D", 68, 43, 23, ["OLL25", "Nb"]],
  ["U' B B2 D2 B2 U2 F2 U' U F F F' L2 U' D' U F R' R2 B' U' L F F U", "B' R L' F2 D' F2 D2 L2 D2 B2 D2 R2 D' F D F' D' F D F' D' F D F' D' D R D R' D' R D R' D' R D R' D' L D L' D' D' B D B' D' D L D L' D D' R' D' R D F D F' D' D D' F' D' F D L D L' D' D D' B' D' B D R D R' B R D R' D' B' B R D R' D' B' D R D R' D R D D R' R D R' D R D D R' R' B R' F F R B' R' F F R R D R' B R' F F R B' R' F F R R D R D R' D R D D R' D L' D' L D' L' D' D' L", 80, 56, 19, ["OLL44", "Ua"]],
 ],
 '2x2':[
  ["D2 F2 R2 B' F R' L' L2 L D' L' B R2 U", "D' F D F' D' B D B' D' D R D' L' D R' D' L D R U R' U' R U R' U' R U R' U' R U R' U' D D R U R' U' R U R'", 8, 32, 19, ["sune", "adjacent-one"]],
  ["F' B' R2 L D U2 B2 B' B U' B U' U' R'", "F L F' L' B L B' L' D L D' L' D L D' L' L D R D' R' D R D' R' L D R D' R' D R D' R' D R D' R' D R D' R' L'", 15, 26, 19, ["t", "adjacent-one"]],
  ["U R F B2 L2 D2 L2 B' U' L2 L D' D2 U'", "L U L' U' U' B U B' U' U' U B U' F' U B' U' F B D B' D' B D B' D' U B D B' D' B D B' D' U U B D B' D' B D B'", 8, 33, 17, ["h", "adjacent-one"]],
 ],
 'pyraminx':[
  ["r B' l' u' R R u B R' L' l R' b' U b r B r u' l L' u' R' b' R' U B'", "u' l' b U L' L R L' R' R' U' R' U R L R L' R L R L' L R L' R L R L' U' B U B' R B' R' B", 14, 19, 6, ["mixed-left"]],
  ["u' B' L' R l' R B r L' u l b' b L' B u u L l' b r' l R u L' B b", "b B L' B' L B R B R' B' U B U' B U B U' L' R L R' B R' B' R", 10, 15, 6, ["mixed-right"]],
  ["B r U' u L' u r u L u' r' R U' u L' L u r L r' u' b' b' r' u U' U", "u' b' U' L' R' B' L' U' L U R U R' U R U R' R U R' U R U R'", 10, 11, 7, ["cycle-left"]],
 ],
};
// The original beginner finishes with Rightys belong to Gold and Last.
const twisted=[
  ["L D F2 U2 D L D L U2 F2 R' R F2 B F' B F' D' U2 U2 L' D' B B2 U'", "B' D F2 D F2 D2 L2 D2 B2 D2 R2 D' B D B' D' B D B' D' B D B' D' D2 F D F' D' L D L' D' R D R' D' R D R' D' D' L' D' L D B D B' D' D D' F' D' F D L D L' D' D' R' D' R D F D F' D2 R F D F' D' R' R F D F' D' R' D L D L' D L D D L' D D R D' L' D R' D' L R U R' U' R U R' U' R U R' U' R U R' U' D' R U R' U' R U R' U' D"],
  ["R U' F' D' F' B2 F2 B' F' U U2 U D R L D2 U2 B2 B R B' R' B2 L U'", "R B' F D' R2 F2 L2 B2 R D R' D' R D R' D' R D R' D' F D F' D' F D F' D' B D B' D' B D B' D' B D B' D' B D B' D F D F' D' R' D' R D D B D B' D' L' D' L D D' D' B' D' B D R D R' D' D' L' D' L D B D B' L B D B' D' L' D D L D' R' D L' D' R D L D' R' D L' D' R L U L' U' L U L' U' L U L' U' L U L' U' D L U L' U' L U L' U' D'"],
  ["L B2 L D2 L' U2 B2 L F B2 D L2 U' R U' R2 R2 U2 L D' D2 R B L2 B'", "F' L2 D L' B D2 R D2 B2 D2 R2 D F2 L2 D2 F D F' D' L D L' D' L D L' D' L D L' D' D' B D B' D' D2 R D R' D2 D R D R' D' B' D' B D D D' F' D' F D L D L' D' D D F D F' D' R' D' R D D2 D' L' D' L D B D B' L B D B' D' L' L B D B' D' L' D2 F D F' D F D D F' D F U F' U' F U F' U' D F U F' U' F U F' U' D2 F U F' U' F U F' U' D"],
];
const allowed={beginnerComplete:true,disagreed:false};
const N=globalThis.ScrambleNames,C=globalThis.CubeCheck;
const undo=m=>m.endsWith('2')?m:m.length===1?m+"'":m[0];
for(const [puzzle,examples] of Object.entries(fixtures)){
 const model=puzzle==='3x3'?C:puzzle==='2x2'?Two:Pyr,play=model.replay||model.apply;
 const run=(rows,status=allowed)=>recommendMethod(puzzle,rows,status);
 const recorded=([scramble,text],i,source='full-solve',surface='screen',penalty=undefined)=>{
  const real=surface==='real';
  const cube=play(model.solved,scramble.split(' ')),positionId=N.id(puzzle,N.shelved(puzzle,cube));
  const taps=text.split(' ').map((m,j)=>[m,real?0:(j+1)*100]);
  const r=newAttempt({puzzle,at:3000-i,surface,mode:i||real?'practice':'competition',
   scramble,positionId,source,penalty,ms:61000,outcome:'solved',helped:false,turns:packTurns(puzzle,taps)});
  return {r,turns:unpackTurns(puzzle,r.turns).map(([m])=>m)};
 };
 const input=examples.map((v,i)=>recorded(v,i));
 const before=JSON.stringify(input),result=run(input);
 assert.equal(result?.examples.length,3,puzzle);
 assert.equal(result.recognised,3);
 assert.equal(result.method,{'3x3':'last-layer','2x2':'ortega',pyraminx:'last-edges'}[puzzle]);
 for(const [i,v] of result.examples.entries()){
  const [mix,,start,actual,alternative,cases]=examples[i],{r,turns}=input[i];
  assert.deepEqual([v.id,v.start,v.actual,v.alternative,v.saved,v.cases],[r.id,start,actual,alternative,actual-alternative,cases]);
  const initial=play(model.solved,mix.split(' ')),state=play(initial,turns.slice(0,start));
  const done=s=>model===Two?/^(?:(.)\1{3}){6}$/.test(s):s===model.solved;
  assert(!done(state));assert(done(play(state,v.moves)));assert(done(play(state,turns.slice(start))));
  if(model===C){
   const base=CubeCoach.look(initial,turns).colour,top='DLBURF'['URFDLB'.indexOf(base)];
   const spun=C.replay(C.solved,[top]);
   const complete=s=>[...spun].every((c,j)=>c===top||c!==C.solved[j]||s[j]===c);
   let s=initial;
   for(const m of turns.slice(0,start)){assert(!complete(s));s=play(s,[m])}
   assert(complete(s));
  }
 }
 for(const status of [null,{}, {beginnerComplete:true}, {...allowed,beginnerComplete:false},
    {...allowed,disagreed:true},{...allowed,said:'no'},{...allowed,known:true},{...allowed,inLesson:true}])
  assert.equal(run(input,status),null);
 assert.equal(run(input.slice(0,1)),null);
 assert.equal(run(input.slice(0,2)),null);
 assert.equal(run([...input.slice(0,2),input[1]]),null);
 const [a,b,c]=input;
 for(const [source,surface] of [['full-solve','screen'],['wca','screen'],['my-scrambles','screen'],['typed','screen'],['typed','real']]){
  const rows=examples.map((v,i)=>recorded(v,i,source,surface));
  assert.deepEqual(run(rows)?.examples.map(e=>e.saved),result.examples.map(e=>e.saved));
  rows[0].r={...rows[0].r,counted:false};
  assert.equal(run(rows),null);
 }
 const real=recorded(examples[0],0,'typed','real','plus2');
 assert.equal(run([real,b,c])?.examples[0].id,real.r.id);
 assert.equal(run([{...real,turns:[]},a,b,c])?.examples[0].id,a.r.id);
 if(model===C){
  const slow=twisted.map((v,i)=>recorded(v,i));
  for(const {r,turns} of slow){
   const cube=play(C.solved,r.scramble.split(' '));
   assert(CubeCoach.look(cube,turns).twisted);
   assert.equal(lastLayerFinish(cube,turns),null);
  }
  assert.equal(run(slow),null);
  assert.equal(run([slow[0],...input]),null);
  const cut=examples[0][2],prefix=a.turns.slice(0,cut);
  const cube=play(C.solved,a.r.scramble.split(' '));
  // Learn shows two taps for half turns. A typed solution may use
  // one token, or tap the opposite way twice.
  const tail=a.turns.slice(cut),j=tail.findIndex((m,i)=>m===tail[i+1]);
  assert(j>=0);
  for(const half of [[tail[j][0]+'2'],[undo(tail[j]),undo(tail[j])]]){
   const turns=[...prefix,...tail.slice(0,j),...half,...tail.slice(j+2)];
   assert.deepEqual(lastLayerFinish(cube,turns),lastLayerFinish(cube,a.turns));
  }
  // Solving it by an unrelated route doesn't show the two-look method.
  const extra=[...prefix,'R','L',"R'","L'",...a.turns.slice(cut)];
  assert(C.solves(cube,extra));
  assert.equal(lastLayerFinish(cube,extra),null);
 }
 const change=patch=>({...a,r:{...a.r,...patch}});
 for(const patch of [{source:'par-five'},{source:'parFiveSolve'},{source:'other'},{mode:'par-five'},
   {counted:false},{helped:true},{outcome:'ended'},{surface:'other'},{penalty:'dnf'},
   {id:b.r.id},{positionId:c.r.positionId},{scramble:'bad'},{scramble:b.r.scramble}]){
  assert.equal(run([change(patch),b,c]),null,JSON.stringify(patch));
 }
 const fresh=change({id:'duplicate'});assert.equal(run([a,b,fresh]),null);
 const t=a.turns;
 for(const turns of [[],t.slice(0,-1),[...t,'U',"U'"],['?'],a.r.scramble.split(' ').reverse().map(undo)]){
  assert.equal(run([{r:a.r,turns},b,c]),null);
 }
 const noMatch=Array.from({length:12},(_,i)=>({r:{...a.r,id:'other'+i,positionId:'unverified'+i},turns:t}));
 assert.equal(run([...noMatch,...input]),null);
 assert.equal(run([a,...noMatch.slice(0,3),b,c]),null);
 assert.equal(JSON.stringify(input),before);
 console.log(puzzle,'verified replay and suppression, turns saved:',result.examples.map(v=>v.saved));
}

// Relabel each invented scramble and its trace for every proper hold.
// Check the boundary is the same and the returned moves still work.
import {smallFinish} from '../coach-small.js';
import {lastLayerFinish} from '../coach-last-layer.mjs';
import {lastEdgeCase} from '../pyraminx/last-edge-cases.mjs';
for(const [p,rows] of Object.entries(fixtures)){
 const pyr=p==='pyraminx',big=p==='3x3',model=pyr?Pyr:big?C:Two,play=model.apply||model.replay;
 const letters=pyr?'ULRB':'URFDLB',holds=[pyr?'ULRB':Two.solved];
 for(const s of holds){
  for(const t of pyr?['1203','0231']:['x','y','z']){
   const q=pyr?[...t].map(i=>s[i]).join(''):Two.turn(s,t);
   if(!holds.includes(q))holds.push(q)
  }
 }
 let total=0;
 for(const h of holds){
 const map=s=>s.split(' ').map(m=>{const char=h[letters.indexOf(m[0].toUpperCase())*(pyr?1:4)];return (m[0]===m[0].toUpperCase()?char:char.toLowerCase())+m.slice(1)});
 for(const [s,t,n] of rows){
 const a=play(model.solved,map(s)),m=map(t),plan=big?lastLayerFinish(a,m):smallFinish(p,a,m,lastEdgeCase);
 assert(plan,p+" teaching hold "+h);
 const end=play(play(a,m.slice(0,plan.start)),plan.moves);
 assert(big||pyr?end===model.solved:/^(?:(.)\1{3}){6}$/.test(end));assert.equal(plan.start,n);total++;
 }
 }
 assert.equal(holds.length,pyr?12:24);
 console.log(p,holds.length,total,'of',holds.length*3)
}
