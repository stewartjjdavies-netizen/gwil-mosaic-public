// The adviser is supplied by the caller. A lesson uses a disposable copy
// of the held stickers. It never reads or updates any saved entry.
import {turn,decode} from './model.mjs';
import {completed} from './input.mjs';
const notation=m=>typeof m==='string'&&/^[URFDLBxyz]['2]?$/.test(m);
const stages=['layer','place','twist'];
const empty={moves:[],ring:[],at:0,of:0,done:[],back:[]};
function guidance(start,turns,position,advise){
  // The hands-on goal is independent of any intermediate stage signal.
  if(completed(position))return {...empty,stage:'',say:'solved',done:stages};
  try{
    const a=advise(start,turns.slice());
    if(!a||!stages.includes(a.stage)||
       typeof a.say!=='string'||['solved','impossible'].includes(a.say)||!Array.isArray(a.moves)||!Array.isArray(a.ring)||
       !a.moves.every(notation)||!a.ring.every(k=>Number.isInteger(k)&&k>=0&&k<24)||
       !Number.isInteger(a.at)||!Number.isInteger(a.of)||a.at<0||a.of!==a.at+a.moves.length||
       (a.say==='righty'&&!(Number.isInteger(a.go)&&Number.isInteger(a.goes)&&a.go>=1&&a.go<=a.goes))||
       !Array.isArray(a.done)||!a.done.every(stage=>stages.includes(stage))||
       !Array.isArray(a.back)||!a.back.every(notation)||
       (a.say==='lost'?a.moves.length||!a.back.length:!a.moves.length))throw Error('advice');
    return {stage:a.stage,say:a.say,moves:a.moves.slice(),ring:a.ring.slice(),at:a.at,of:a.of,
      done:a.done.slice(),back:a.back.slice(),go:a.go,goes:a.goes,odd:a.odd};
  }catch{
    return {...empty,stage:'',say:'unavailable'};
  }
}
export function coaching(original,advise){
  decode(original);
  let start,turns,position,advice;
  function snapshot(){
    return {start,position,turns:turns.slice(),...advice,ring:advice.ring.slice(),moves:advice.moves.slice(),
      done:advice.done.slice(),back:advice.back.slice()};
  }
  function update(){
    advice=guidance(start,turns,position,advise);
    return snapshot();
  }
  function begin(s){
    position=start=s;turns=[];
    return update();
  }
  function move(m){
    if(completed(position))return snapshot();
    if(!notation(m))throw Error('move');
    position=turn(position,m);
    turns.push(m);
    return update();
  }
  function undo(){
    if(!turns.length)return snapshot();
    const m=turns.pop();
    position=turn(position,m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
    return update();
  }
  begin(original);
  return {read:snapshot,move,undo,reset:()=>begin(original),resume:()=>begin(position)};
}
