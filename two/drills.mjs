// A single physical example in three parts. No advice for arbitrary cubes
// lives here. Stickers always describe the current view, with no centres.
import {faces,solved,replay,turn} from './model.mjs';

const patterns=[
  "R U R'",
  "U R U' L' U R' U' L",
  "R U R' U' R U R' U' D R U R' U' R U R' U' R U R' U' R U R' U' D'"
];
const starts=['BDBRUFDRLBBRUFUUDDLLLRFF','BDRDRFRRDBBBUUUULFLLLDFF','UUUURRDRFFLRFFDDLLLDBBBB'];
export const examples=starts.map((start,k)=>({start,moves:patterns[k].split(' ')}));

// The notation of a demonstrated turn changes when the pupil rotates
// the whole cube. Map it by tracking face directions, never sticker colour.
const holds=new Map([[solved,[]]]);
for(const [s,path] of holds){
  for(const m of 'xyz'){
    const next=turn(s,m);
    if(!holds.has(next))holds.set(next,[...path,m]);
  }
}
const solvedViews=new Set(holds.keys());
function paths({start,moves}){
  const result=new Map();
  let position=start;
  for(const [at,m] of moves.entries()){
    for(const [frame,rotations] of holds){
      const inView=replay(position,rotations);
      const face=faces[frame.indexOf(m[0])/4];
      // Two points in the twist pattern are the same up to a regrip.
      // Never skip U' then D just because together they look like a y turn.
      if(!result.has(inView))result.set(inView,[]);
      result.get(inView).push({at,move:face+m.slice(1)});
    }
    position=turn(position,m);
  }
  return result;
}
const examplesByHold=examples.map(paths);
const sides=[[6,7],[10,11],[18,19],[22,23]];
// Front right, front left, back left, back right. Yellow need not face up.
const slots=[[[3,4,9],[6,11]],[[2,8,17],[10,19]],[[0,16,21],[18,23]],[[1,20,5],[22,7]]];
function whiteDown(s){
  for(const path of [[],['x'],["x'"],['x2'],['z'],["z'"]]){
    const v=replay(s,path);
    if(v.slice(12,16)==='UUUU')return v;
  }
}
export function achievement(s){
  if(solvedViews.has(s))return 'solved';
  const v=whiteDown(s);
  if(!v)return 'partial';
  if(!sides.every(([a,b])=>v[a]===v[b]))return 'face';
  if(slots.every(([top,pair])=>pair.every(i=>top.some(j=>v[j]===v[i]))))return 'placed';
  return 'layer';
}
export function progress(level,s,expected=0){
  const state=achievement(s);
  const done=['layer','placed','solved'].indexOf(state)>=level;
  const choices=examplesByHold[level].get(s)||[];
  const step=choices.find(x=>x.at===expected)||choices[0];
  return {state,done,step:done?undefined:step};
}

// The lesson boundary keeps both the start and the actual turns in the
// player's view. Undo rolls back a regrip exactly like any other turn.
export function session(level){
  const start=examples[level].start;
  const log=[{position:start,...progress(level,start)}];
  function read(){
    const last=log.at(-1);
    return {...last,start,turns:log.slice(1).map(entry=>entry.turn)};
  }
  function move(m){
    const {done,position,step}=log.at(-1);
    if(!done){
      const next=turn(position,m);
      const expected=step?step.at+Number(faces.includes(m[0])):0;
      log.push({position:next,turn:m,...progress(level,next,expected)});
    }
    return read();
  }
  function undo(){
    if(log.length>1)log.pop();
    return read();
  }
  return {read,move,undo};
}
