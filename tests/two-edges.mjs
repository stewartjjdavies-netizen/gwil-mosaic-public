// Exhaust the distance graph without calling the solver's transition or
// ranking functions. Also check its face convention on labelled stickers.
import assert from 'node:assert/strict';
import {turn,decode,faces,solved,replay} from '../two/model.mjs';
import {build,index,solve} from '../two/solver.mjs';
import {swipe} from '../two/board.mjs';

// Generate lexicographic lists and obtain ranks by looking up keys.
// Coordinates are URF, UFL, ULB, UBR, DFR, DLF, DRB. DBL stays home.
const permutations=[],twists=[];
function extend(prefix,letters,to,remove){
  if(prefix.length===(remove?7:6)){to.push(prefix);return}
  for(const c of letters)extend(prefix+c,remove?letters.replace(c,''):letters,to,remove);
}
extend('','0123456',permutations,true);
extend('','012',twists,false);
const cycles=[[0,1,2,3],[0,3,6,4],[0,4,5,1]];
function neighbours(states,twisting){
  const positions=new Map(states.map((s,i)=>[s,i]));
  return states.map(s=>{
    const start=[...s].map(Number);
    if(twisting)start.push((12-start.reduce((a,b)=>a+b))%3);
    const row=[];
    for(const [face,cycle] of cycles.entries()){
      const a=start.slice();
      for(let n=1;n<=4;n++){
        const from=a.slice();
        cycle.forEach((j,t)=>{
          a[j]=from[cycle[(t+3)%4]];
          if(twisting&&face)a[j]=(a[j]+((t+face)%2?1:2))%3;
        });
        if(n===4)assert.deepEqual(a,start);
        else row.push(positions.get(a.slice(0,s.length).join('')));
      }
    }
    assert(!row.includes(undefined));return row;
  });
}
const p=neighbours(permutations,false),o=neighbours(twists,true);
const table=build();
assert.equal(table[0],0);
assert.equal(table.length,p.length*o.length);
for(let i=0;i<p.length;i++)for(let j=0;j<o.length;j++){
  const x=i*729+j,d=table[x];
  let less=false;
  for(let k=0;k<9;k++){
    const other=table[p[i][k]*729+o[j][k]];
    if(Math.abs(d-other)>1)throw Error('distance jump at '+x);
    if(other<d)less=true;
  }
  if(x&&!less)throw Error('no predecessor at '+x);
}
console.log('PASS all 33,067,440 directed edges and descent from every non-goal');

// A single twist or mirror of any one corner should never be accepted.
const corners=[[3,4,9],[2,8,17],[0,16,21],[1,20,5],[13,11,6],[12,19,10],[15,7,22],[14,23,18]];
const holds=new Set([solved]);
for(const s of holds)for(const r of 'xyz')holds.add(turn(s,r));
for(const s of holds){
  for(const [i,j,k] of corners){
    const a=[...s];
    [a[i],a[j]]=[s[j],s[i]];
    assert.throws(()=>decode(a.join('')),/corner/);
    [a[i],a[j],a[k]]=[s[k],s[i],s[j]];
    assert.throws(()=>decode(a.join('')),/twist/);
  }
  for(const f of faces){
    const a=turn(s,f);
    assert.equal(index(s),0);
    assert.equal(table[index(a)],1);
    assert(holds.has(replay(a,solve(a,table))));
  }
}
// Swipe directions on the three visible faces, expressed in screen pixels.
for(const [face,dx,dy,targets] of [
  ['F',-50,-19,['U','U',"D'","D'"]],['F',0,-50,["L'",'R',"L'",'R']],
  ['R',-40,24,['U','U',"D'","D'"]],['R',0,-50,["F'",'B',"F'",'B']],
  ['U',-50,-19,['B','B',"F'","F'"]],['U',40,-24,["L'",'R',"L'",'R']]
]){
  for(let i=0;i<4;i++){
    const sticker=faces.indexOf(face)*4+i;
    const m=swipe(sticker,dx,dy);
    assert.equal(m,targets[i],face+' sticker '+i);
    const opposite=swipe(sticker,-dx,-dy);
    assert.equal(turn(turn(solved,m),opposite),solved);
  }
}
console.log('PASS single twists and mirrors across all holds, one-turn solutions and 48 swipe directions');
