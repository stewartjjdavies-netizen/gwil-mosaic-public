import {solved,moves,turn,apply,inverse} from '../pyraminx/model.mjs';
import {exactSolve,inspect} from '../pyraminx/solver.mjs';
import {playbackPayload,createSolveRequest} from '../pyraminx/common-solve.mjs';
const check=(ok,message)=>{if(!ok)throw Error(message);};
let seed=394610;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
const permutations=(a)=>a.length<2?[a]:a.flatMap((c,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[c,...p]));
const schemes=permutations([...new Set(solved)]);
let cases=0;
for(const scheme of schemes){
  const map=Object.fromEntries([...new Set(solved)].map((c,i)=>[c,scheme[i]]));
  for(let k=0;k<30;k++){
    const original=apply(solved,Array.from({length:k%16},()=>moves[(rand()>>>16)%moves.length]));
    const cube=[...original].map(c=>map[c]).join('');
    const answer=exactSolve(cube);
    const payload=playbackPayload(cube,answer);
    check(payload&&payload.cube===cube&&payload.puzzle==='pyraminx','exact input/hold');
    check(apply(payload.cube,payload.moves)===inspect(cube).goal,'same physical goal');
    check(apply(payload.goal,[...payload.moves].reverse().map(inverse))===cube,'backward replay');
    check(Object.isFrozen(payload)&&Object.isFrozen(payload.moves)&&Object.isFrozen(payload.proof),'immutable payload');
    check(payload.moves.length===payload.proof.coreLength+payload.proof.tipLength,'metric');
    check(!playbackPayload(cube,{...answer,goal:'wrong'}),'reject wrong goal');
    check(!playbackPayload(cube,{...answer,coreLength:answer.coreLength+1}),'reject wrong count');
    check(!playbackPayload(cube,{...answer,moves:[...answer.moves,'u','u\''],tipLength:answer.tipLength+2}),'reject redundant tip pair');
    cases++;
  }
}
const events=[],workers=[];
function fake(){
  const w={terminateCount:0,postMessage(m){this.sent=m;},terminate(){this.terminateCount++;}};
  workers.push(w);return w;
}
const request=createSolveRequest({worker:fake,onChange:e=>events.push(e)});
const a=turn(solved,'R'),b=turn(solved,'u'),id1=request.start(a),w1=workers[0],late=w1.onmessage;
check(w1.sent.state===a&&w1.sent.id===id1,'request original state');
const id2=request.start(b),w2=workers[1];
check(w1.terminateCount===1,'retire previous');
const before=events.length;
late({data:{kind:'answer',id:id1,answer:exactSolve(a)}});
w2.onmessage({data:{kind:'answer',id:id1,answer:exactSolve(b)}});
check(events.length===before,'ignore stale worker and wrong request');
w2.onmessage({data:{kind:'progress',id:id2,progress:{visited:30,total:933120}}});
w2.onmessage({data:{kind:'progress',id:id2,progress:{visited:20,total:933120}}});
w2.onmessage({data:{kind:'progress',id:id2,progress:{visited:100,total:99}}});
check(events.length===before+1&&events.at(-1).visited===30,'monotonic valid progress only');
const final=w2.onmessage;
final({data:{kind:'answer',id:id2,answer:exactSolve(b)}});
check(events.at(-1).kind==='answer'&&events.at(-1).payload.cube===b&&w2.terminateCount===1,'answer/terminate');
final({data:{kind:'error',id:id2}});
check(events.at(-1).kind==='answer','late error ignored');
const invalid=request.start('Y');
check(events.at(-1).kind==='invalid'&&events.at(-1).id===invalid&&workers.length===2,'invalid without worker');
const zero=request.start(solved);
check(events.at(-1).kind==='answer'&&events.at(-1).id===zero&&events.at(-1).payload.moves.length===0&&workers.length===2,'solved without worker');
request.start(a);const w3=workers.at(-1),gone=w3.onmessage;request.close();
const count=events.length;
gone({data:{kind:'answer',id:w3.sent.id,answer:exactSolve(a)}});
check(events.length===count&&w3.terminateCount===1,'close ignores late answer');
const id4=request.start(a),w4=workers.at(-1);
w4.onmessage({data:{kind:'answer',id:id4,answer:{...exactSolve(a),moves:['R']}}});
check(events.at(-1).kind==='error'&&w4.terminateCount===1,'wrong replay rejected');
const failing=createSolveRequest({worker:()=>{throw Error('constructor');},onChange:e=>events.push(e)});
failing.start(a);check(events.at(-1).kind==='error','constructor failure');
const posting=createSolveRequest({worker:()=>({postMessage(){throw Error('post');},terminate(){}}),onChange:e=>events.push(e)});
posting.start(a);check(events.at(-1).kind==='error','posting failure');
let spawned=0;let reentrant;reentrant=createSolveRequest({worker:()=>{spawned++;return fake();},onChange:e=>{if(e.kind==='waiting')reentrant.cancel();}});
reentrant.start(a);check(spawned===0,'cancel while waiting callback');
console.log(cases+' exact physical position/replay/metric cases across 24 schemes; lifecycle/stale/invalid/zero/error/reentry passed');
