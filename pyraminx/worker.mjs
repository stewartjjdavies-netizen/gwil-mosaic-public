import {exactSolve} from './solver.mjs';
self.onmessage=({data})=>{
  const {id,state}=data||{};
  try{
    const answer=exactSolve(state,progress=>self.postMessage({id,kind:'progress',progress}));
    self.postMessage({id,kind:'answer',answer});
  }catch(error){self.postMessage({id,kind:'error',message:String(error?.message||error)});}
};
