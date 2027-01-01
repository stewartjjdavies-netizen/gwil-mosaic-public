// Independent BFS across actual core stickers, not the solver's ranks.
// Compare every discovered state's graph distance to the coordinate table.
import assert from 'node:assert/strict';
import {axes,stickers,solved,permutation} from '../pyraminx/model.mjs';
import {inspect,distances,STATE_COUNT} from '../pyraminx/solver.mjs';
const ids=stickers.filter(s=>s.kind!=='tip').map(s=>s.id);
const key=ids.map(i=>solved[i]).join('');
const inversePerms=[...axes].flatMap(a=>[a,a+"'"]).map(move=>{
  const p=permutation(move),inv=Array(24);
  ids.forEach((id,i)=>{inv[ids.indexOf(p[id])]=i});
  assert.equal(new Set(inv).size,24);
  return inv;
});
const fill=k=>{
  const full=[...solved];ids.forEach((id,i)=>{full[id]=k[i]});return full.join('');
};
const {d,histogram}=distances(),seen=new Set([key]),ranks=new Uint8Array(STATE_COUNT);
let frontier=[key],depth=0;
const counts=[];
while(frontier.length){
  counts.push(frontier.length);
  assert.equal(frontier.length,histogram[depth]);
  const next=[];
  for(const k of frontier){
    const info=inspect(fill(k));
    assert(info.ok);assert.equal(d[info.index],depth);assert.equal(ranks[info.index],0);
    ranks[info.index]=1;
    for(const inv of inversePerms){
      let n='';for(let i=0;i<24;i++)n+=k[inv[i]];
      if(!seen.has(n)){seen.add(n);next.push(n);}
    }
  }
  console.log('depth',depth,frontier.length,'total seen',seen.size);
  frontier=next;depth++;
}
assert.equal(seen.size,STATE_COUNT);
assert.deepEqual(counts,histogram);
assert(ranks.every(v=>v===1));
console.log('PASS actual-sticker BFS and coordinate distances agree for all',seen.size,'positions');
