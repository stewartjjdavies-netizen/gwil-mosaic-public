// Quicker Pyraminx: the last three edges (L3E), after tips, centres,
// bottom edges and top alignment. No UI, storage or changes to the existing lessons.
// Hold the completed face underneath (apex U), and one of its sides towards you.
// Left/right/front mean the three upright faces as held. The top edges are
// front-left (front then left sticker), front-right (front then right sticker),
// and back (left then right sticker). F/L/R in a key mean the corresponding
// face's centre colour, never a particular brand's sticker colours.
import {axes,stickers,inverse} from './model.mjs';
import {inspect} from './solver.mjs';

const freeze=Object.freeze;
const entry=(id,name,look,cue,text)=>{
  const moves=freeze(text.split(' '));
  return freeze({id,name,look,cue,moves,setup:freeze(moves.slice().reverse().map(inverse))});
};

// Five non-solved classes of the 12 legal states (3 even permutations ×
// 4 even flips). These sequences were derived and sticker-replayed on our
// own model. They preserve all completed pieces at the endpoint. Rotating
// the *hold*, not turning a layer, finds the view for each case.
export const lastEdgeCases=freeze([
  entry('flip-front','Flip two edges',
    'Each edge has the right colour pair for its place. Both front edges are reversed.',
    'LF RF LR',"U L U' R U' R' U L'"),
  entry('cycle-right','Cycle three edges — right colour',
    'None of the six top edge stickers matches its face centre. The front-left edge shows the right face colour on the front.',
    'RF RL FL',"L U L' U L U L'"),
  entry('cycle-left','Cycle three edges — left colour',
    'None of the six top edge stickers matches its face centre. The front-left edge shows the left face colour on the front.',
    'LR LF RF',"L U' L' U' L U' L'"),
  entry('mixed-right','Two matches — on the right',
    'Only two top edge stickers match their face centres: the front of the front-left edge and the right of the front-right edge.',
    'FR LR FL',"R B U B' U' R'"),
  entry('mixed-left','Two matches — on the left',
    'Only two top edge stickers match their face centres: the left of the front-left edge and the front of the front-right edge.',
    'RL FL RF',"L U R U' R' L'")
]);

const topEdge=(a,b,faces)=>faces.map(face=>stickers.find(s=>s.kind==='edge'&&s.face===face&&s.bands[a]===1&&s.bands[b]===1).id);
const even=a=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>x>y).length,0)%2===0;
const views=[0,1,2,3].map(bottom=>{
  const frame=[bottom,...[0,1,2,3].filter(i=>i!==bottom)];
  if(!even(frame))[frame[1],frame[2]]=[frame[2],frame[1]];
  const [u,l,r,b]=frame;
  return [[u,l,r,b],[u,r,b,l],[u,b,l,r]].map(frame=>{
    const [u,l,r,b]=frame;
    return {frame,ids:[topEdge(u,l,[b,r]),topEdge(u,r,[b,l]),topEdge(u,b,[r,l])],sides:[b,r,l]};
  });
});

// Returns null before the aligned last-edge stage (or for illegal input).
// frame tells which existing axes now play U,L,R,B. "moves" is already
// remapped to the player's unchanged input hold; case.moves and case.setup
// are the teaching notation in the matching view. Regripping is optional.
// A solved cube is a separate stage; no practice case for already-solved.
export function lastEdgeCase(state,bottomFace=0){
  if(!Number.isInteger(bottomFace)||bottomFace<0||bottomFace>3)return null;
  const input=inspect(state);
  if(!input.ok)return null;
  const {goal}=input;
  if(stickers.some(s=>(s.kind!=='edge'||s.bands[bottomFace]!==1)&&state[s.id]!==goal[s.id]))return null;
  if(state===goal)return {stage:'done',moves:[]};
  for(const {frame,ids,sides} of views[bottomFace]){
    const colours=new Map(sides.map((face,i)=>[goal[face*9],'FLR'[i]]));
    const cue=ids.map(pair=>pair.map(i=>colours.get(state[i])||'?').join('')).join(' ');
    const found=lastEdgeCases.find(e=>e.cue===cue);
    if(found)return {stage:'last-edges',id:found.id,case:found,frame:frame.map(i=>axes[i]),
      moves:found.moves.map(m=>axes[frame[axes.indexOf(m[0])]]+m.slice(1))};
  }
  return null;
}
