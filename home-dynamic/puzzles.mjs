// A saved move history is replayed from the approved logo position. Never trust
// arbitrary facelets, or use the app's saved scrambles as a Home scratchpad.
import {geometry,renderer} from './cubes.mjs';
import {makeStickers} from './stickers.mjs';

const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
const undoAll=ms=>ms.slice().reverse().map(inverse);
const key=id=>'csp.home.v1.'+id;
const maxTurns=4096;
function storeGet(store,id){
  try {return store?.getItem(key(id))} catch {return null}
}
export function storePut(store,id,value){
  try {if(!store)return false;store.setItem(key(id),value);return true} catch {return false}
}
export function selected(order,store) {
  const saved=storeGet(store,'selected');
  return order.includes(saved)?saved:order[0];
}
export function cube(size,solution){
  return function(id,store,quiet,word){
    const model=geometry(size),view=renderer(model,quiet,word);
    const initial=model.replay(model.solved,undoAll(solution));
    const allowed=[...(model.faces+(size===3?'MES':''))].flatMap(m=>[m,m+"'"]);
    const icon=makeStickers(model,view,initial);
    let state=initial,turns=[];
    try {
      const moves=JSON.parse(storeGet(store,id));
      if(Array.isArray(moves)&&moves.length<=maxTurns&&moves.every(m=>allowed.includes(m))){
        state=model.replay(initial,moves);turns=moves;
      }
    } catch { /* damaged local entry, preserve unrelated app data */ }
    function save(){return storePut(store,id,JSON.stringify(turns))}
    return {
      id,icon,board:(c,onTurn,onSwitch,look)=>view.board(c,onTurn,onSwitch,false,look),start:initial,done:model.solved,allowed,label:()=>word("cube").replace("{n}",size+"×"+size),
      get position(){return state},
      get changed(){return state!==initial},
      get canUndo(){return !!turns.length},
      get solved(){return model.completed(state)},
      move(m){
        if(!allowed.includes(m))throw Error('Unsupported Home turn');
        if(turns.length>=maxTurns&&turns.at(-1)!==inverse(m))return null;
        state=model.turn(state,m);
        if(turns.at(-1)===inverse(m))turns.pop();else turns.push(m);
        return save();
      },
      undo(){if(!turns.length)return true;state=model.turn(state,inverse(turns.pop()));return save()},
      reset(){state=initial;turns=[];return save()},
      // Only the visual finish is accelerated. Never mutate the position handed off.
      finish(){
        if(model.completed(state))return [];
        const moves=[...undoAll(turns),...solution];
        let from=state;
        return moves.map(move=>{
          const to=model.turn(from,move),frame={from,move,to};
          from=to;return frame;
        });
      }
    };
  };
}

export const cubes=new Map([
  ['3x3',cube(3,"U' M2 U M U2 M' U M2 U".split(' '))],
  ['2x2',cube(2,undoAll("L2 D' L' B' L B2 D B' D L D'".split(' ')))]
]);
