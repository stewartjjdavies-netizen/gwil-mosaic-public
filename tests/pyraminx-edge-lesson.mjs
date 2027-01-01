// Exhaustive aligned-edge positions, plus colour/hold variants.
import assert from 'node:assert/strict';
import {axes,stickers,solved,apply,inverse} from '../pyraminx/model.mjs';
import {inspect} from '../pyraminx/solver.mjs';
import {edgeLesson} from '../pyraminx/edge-lesson.mjs';
const edges=[];
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)edges.push({a,b,ids:stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id)});
const nonEdges=stickers.filter(s=>s.kind!=='edge').map(s=>s.id);
const states=[];
function perms(prefix,rest,fn){if(!rest.length){fn(prefix);return;}
  rest.forEach(v=>perms([...prefix,v],rest.filter(x=>x!==v),fn));}
const even=p=>p.reduce((v,x,i)=>v^p.slice(i+1).reduce((n,y)=>n^+(x>y),0),0)===0;
perms([],[0,1,2,3,4,5],p=>{
  if(!even(p))return;
  for(let f=0;f<64;f++){
    if([...Array(6)].reduce((n,_,i)=>n^((f>>i)&1),0))continue;
    const s=[...solved];
    edges.forEach((e,i)=>{const colours=edges[p[i]].ids.map(j=>solved[j]);
      if((f>>i)&1)colours.reverse();
      e.ids.forEach((j,k)=>s[j]=colours[k]);});
    states.push(s.join(''));
  }
});
assert.equal(new Set(states).size,11520);
const same=(s,g,e)=>e.ids.every(i=>s[i]===g[i]);
let turns=0,steps=0,maxBottom=0,maxLast=0,preparations=0,maxPrep=0,alignments=0,shiftedStarts=0;
function exercise(start,bottomFace){
  let state=start,b=0,l=0,p=0,a=0;
  const goal=inspect(start).goal;
  const bottom=edges.filter(e=>e.a!==bottomFace&&e.b!==bottomFace);
  const seen=new Set();
  while(state!==goal){
    assert(!seen.has(state));seen.add(state);
    const advice=edgeLesson(state,bottomFace),n=advice.next;
    assert.equal(advice.ok,true);assert.equal(advice.goal,goal);
    assert.equal(advice.bottomColour,goal[bottomFace*9]);
    assert(!advice.solved);assert(n);
    assert.deepEqual(n.moves,[...n.setup,...n.sequence,...n.restore]);
    assert.deepEqual(n.restore,[]);
    assert.equal(n.frame[0],axes[bottomFace]);
    const expected=apply(state,n.moves);
    assert.equal(expected,n.expected);
    assert([[],[axes[bottomFace]],[axes[bottomFace]+"'"]].some(moves=>{const aligned=apply(expected,moves);return nonEdges.every(i=>aligned[i]===goal[i]);}));
    assert(bottom.every(e=>!same(state,goal,e)||same(expected,goal,e)));
    assert.equal(n.targets.length,n.phase==='align-top'?3:2);
    for(const t of n.targets){
      assert.equal(state[t.source],t.colour);assert.equal(goal[t.sticker],t.colour);
      assert.equal(state[t.reference],t.colour);
      assert.equal(stickers[t.reference].bands[bottomFace],0,'matching centre outside top layer');
      assert.equal(apply(state,n.setup)[t.reference],t.colour,'matching centre stays on face after setup');
      assert.equal(stickers[t.reference].kind,'centre');
      assert.equal(stickers[t.reference].face,stickers[t.sticker].face);
    }
    const before=bottom.filter(e=>same(state,goal,e)).length;
    const after=bottom.filter(e=>same(expected,goal,e)).length;
    if(before<3){
      b++;assert(['righty','lefty'].includes(n.name));assert.equal(n.sequence.length,4);
      const source=edges.find(e=>e.ids.includes(n.targets[0].source));
      assert(source&&source.ids.includes(n.targets[1].source));
      assert.equal(bottom.includes(source),n.phase==='prepare');
      if(n.phase==='prepare'){p++;preparations++;assert.equal(after,before);
        const wanted=n.targets.map(t=>t.colour).sort().join('');
        assert(edges.filter(e=>!bottom.includes(e)).some(e=>e.ids.map(i=>expected[i]).sort().join('')===wanted));
        const next=edgeLesson(expected,bottomFace);assert.equal(next.next.phase,'insert');}
      else{assert.equal(n.phase,'insert');assert(after>before);}
      assert.equal(n.gained.length,after-before);
    }else if(n.phase==='align-top'){
      assert.equal(advice.stage,'align-top');assert.equal(n.moves.length,1);assert(nonEdges.every(i=>expected[i]===goal[i]));assert.equal(after,3);a++;alignments++;
      for(const t of n.targets)assert.equal(expected[t.sticker],t.colour);
    }else{
      l++;assert(['cycle','flip'].includes(n.name));
      const top=edges.filter(e=>!bottom.includes(e));
      assert(top.every(e=>!same(state,goal,e)||same(expected,goal,e)));
      assert.equal(n.name,top.some(e=>same(state,goal,e))?'flip':'cycle');
      assert.equal(n.moves.length,n.name==='cycle'?7:8);
      assert.equal(after,3);
    }
    state=expected;steps++;turns+=n.moves.length;
    assert(b<=6);assert(l<=3);assert(a<=1);
  }
  const final=edgeLesson(state,bottomFace);assert(final.solved);assert.equal(final.next,null);
  maxBottom=Math.max(maxBottom,b);maxLast=Math.max(maxLast,l);maxPrep=Math.max(maxPrep,p);
}
for(let bottom=0;bottom<4;bottom++)for(const state of states)exercise(state,bottom);
let variants=0;
const colours=[...new Set(solved)];
perms([],colours,scheme=>{
  for(let bottom=0;bottom<4;bottom++)
    for(let k=0;k<16;k++){
      const state=states[(k*719+bottom*137+variants*11)%states.length];
      const recoloured=[...state].map(c=>scheme[colours.indexOf(c)]).join('');
      exercise(recoloured,bottom);variants++;
      for(const turn of [axes[bottom],axes[bottom]+"'"]){exercise(apply(recoloured,[turn]),bottom);shiftedStarts++;}
    }
});
assert.equal(edgeLesson(solved,4).ok,false);
assert.equal(edgeLesson('x'.repeat(36)).ok,false);
assert.equal(edgeLesson(apply(solved,['U']),1).stage,'early');
assert.equal(edgeLesson(apply(solved,['u']),0).stage,'early');
assert.equal(edgeLesson(apply(solved,['U']),0).stage,'align-top');
console.log({states:states.length,variants,steps,turns,maxBottom,maxLast,maxPrep,preparations,alignments,shiftedStarts});
