// Host-neutral bridge from the real Pyraminx solver to common Solve.
// No DOM, storage, Home routing or 3x3/2x2 changes. The host must select
// a Pyraminx renderer/turn engine; never pass this position to CubeCheck.
import {inspect} from './solver.mjs';
import {verifyAnswer} from './playback.mjs';
export function playbackPayload(cube,answer){
  if(!verifyAnswer(cube,answer))return null;
  // Main turns advance the corresponding axial piece and tip together.
  // Their relative twist independently fixes the minimum tip count.
  const input=inspect(cube);
  const required=input.tips.filter((t,i)=>t!==input.twist[i]).length;
  if(answer.tipLength!==required)return null;
  return Object.freeze({
    puzzle:'pyraminx',cube,goal:input.goal,moves:Object.freeze([...answer.moves]),
    proof:Object.freeze({method:'exact-pyraminx-worker',metric:'layer-and-tip-turns',
      coreLength:answer.coreLength,tipLength:answer.tipLength})
  });
}
// One active request per mounted host. No callback from a retired worker
// may change the current screen, even if it arrives after termination.
// onChange receives immutable snapshots. It may start/cancel another request.
export function createSolveRequest({
  worker=()=>new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'}),
  onChange=()=>{}
}={}){
  let active=null,serial=0;
  const retire=()=>{
    const old=active;active=null;
    if(old?.worker){old.worker.onmessage=old.worker.onerror=old.worker.onmessageerror=null;
      old.worker.terminate();}
  };
  const emit=(r,value)=>{
    if(active!==r)return;
    onChange(Object.freeze({id:r.id,cube:r.cube,...value}));
  };
  const finish=(r,value)=>{
    if(active!==r)return;
    retire();
    onChange(Object.freeze({id:r.id,cube:r.cube,...value}));
  };
  function start(cube){
    retire();
    const r={id:++serial,cube,worker:null,visited:0};active=r;
    const input=inspect(cube);
    if(!input.ok){finish(r,{kind:'invalid',reason:input.reason});return r.id;}
    if(cube===input.goal){
      finish(r,{kind:'answer',payload:playbackPayload(cube,{ok:true,goal:input.goal,moves:[],coreLength:0,tipLength:0})});
      return r.id;
    }
    emit(r,{kind:'waiting'});
    if(active!==r)return r.id;
    const fail=()=>finish(r,{kind:'error',reason:'The exact solver could not finish.'});
    try{
      r.worker=worker();
      const w=r.worker;
      w.onerror=w.onmessageerror=fail;
      w.onmessage=({data})=>{
        if(active!==r||data?.id!==r.id)return;
        if(data.kind==='progress'){
          const {visited,total}=data.progress||{};
          if(!Number.isInteger(visited)||!Number.isInteger(total)||total!==933120||
             visited<r.visited||visited>total)return;
          r.visited=visited;
          emit(r,{kind:'progress',visited,total});
        }else if(data.kind==='answer'){
          const payload=playbackPayload(cube,data.answer);
          if(!payload)return fail();
          finish(r,{kind:'answer',payload});
        }else if(data.kind==='error')fail();
      };
      w.postMessage({id:r.id,state:cube});
    }catch{fail();}
    return r.id;
  }
  return Object.freeze({start,cancel:retire,close:retire});
}
