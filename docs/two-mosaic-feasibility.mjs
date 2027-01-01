import {solved,faces,turn,replay} from '../two/model.mjs';
const moves=[...'URF'].flatMap(f=>[f,f+'2',f+"'"]);
function rot(s){return s[2]+s[0]+s[3]+s[1]}
const visited=new Set([solved]),best=new Map();let layer=[{state:solved,route:[]}],depth=0;
while(layer.length){
 const next=[],before=best.size;
 for(const {state,route} of layer){
  for(let f=0;f<6;f++){
   let p=state.slice(f*4,f*4+4);
   for(let i=0;i<4;i++){if(!best.has(p))best.set(p,{depth,route,face:f,rotation:i});p=rot(p)}
  }
 }
 console.log({depth,states:layer.length,patterns:best.size,new:best.size-before});
 if(best.size===6**4)break;
 for(const {state,route} of layer){
   for(const m of moves){
    const s=turn(state,m);if(visited.has(s))continue;visited.add(s);next.push({state:s,route:[...route,m]});
   }
 }
 layer=next;depth++;
}
for(const [p,s] of best){
 let x=replay(solved,s.route).slice(s.face*4,s.face*4+4);
 for(let i=0;i<s.rotation;i++)x=rot(x);
 if(x!==p)throw Error('Witness failed');
}
console.log('All witnesses replayed. Maximum minimum moves =',depth);
