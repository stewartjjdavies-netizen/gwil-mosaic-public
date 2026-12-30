import {faces,replay,solved,decode} from './model.mjs';

export function fromMoves(raw){
  const text=raw.trim().replace(/[’′]/g,"'");
  if(text.length>2000)throw Error('length');
  if(!text||!/^(?:[URFDLB]['2]?\s*)+$/.test(text))throw Error('moves');
  return replay(solved,text.match(/[URFDLB]['2]?/g));
}
export function completed(s){
  decode(s);
  return faces.split('').every((_,i)=>s.slice(i*4,i*4+4)===s[i*4].repeat(4));
}
export function verified(start,moves){
  if(!Array.isArray(moves)||moves.length>11||
    !moves.every(m=>typeof m==='string'&&/^[URF]['2]?$/.test(m)))return false;
  return completed(replay(start,moves));
}
