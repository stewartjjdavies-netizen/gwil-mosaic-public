import {build,solve} from './solver.mjs';
let table;
self.onmessage=({data})=>{
  try{
    table??=build();
    self.postMessage({moves:solve(data,table)});
  }catch{
    self.postMessage({error:true});
  }
};
