import {axes,moves,apply,turn,inverse} from './model.mjs';
import {inspect} from './solver.mjs';
export function verifyAnswer(state,answer){
  const input=inspect(state);
  if(!input.ok||!answer?.ok||!Array.isArray(answer.moves)||answer.moves.some(m=>!moves.includes(m)))return false;
  if(answer.goal!==input.goal||
      !Number.isInteger(answer.coreLength)||answer.coreLength<0||answer.coreLength>11||
      !Number.isInteger(answer.tipLength)||answer.tipLength<0||answer.tipLength>4||
      answer.moves.length!==answer.coreLength+answer.tipLength)return false;
  if(answer.moves.slice(0,answer.coreLength).some(m=>m[0]!==m[0].toUpperCase())||
     answer.moves.slice(answer.coreLength).some(m=>m[0]!==m[0].toLowerCase()))return false;
  return apply(state,answer.moves)===input.goal;
}
function describe(move){
  const name=['top','left','right','back'][axes.indexOf(move[0].toUpperCase())];
  return name+' '+(move[0]===move[0].toLowerCase()?'tip':'layer')+' '+(move.length===1?'clockwise':'anticlockwise');
}
export function installPlayback(board,getCurrent,onExit){
  const e=id=>document.getElementById(id);
  let open=false,original,replay,answer,at=0,worker=null,request=0,timer=0,playing=false;
  const delay=900;
  function stopWorker(){worker?.terminate();worker=null;request++;}
  function pause(){if(timer)clearTimeout(timer);timer=0;playing=false;e('auto-play').textContent='Play';}
  function refresh(){
    const seq=answer.moves,complete=at===seq.length;
    [...e('path').children].forEach((li,i)=>{
      li.classList.toggle('done',i<at);li.classList.toggle('current',i===at);
      if(i===at)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
    });
    e('back-step').disabled=at===0;
    e('next-step').disabled=complete;e('auto-play').disabled=complete;
    e('step-status').textContent=complete?'Solved · '+at+' turns completed':
      (at===0?'Ready':at+' of '+seq.length+' turns completed')+'. Next: '+seq[at]+' — '+describe(seq[at])+'.';
    if(complete)pause();
  }
  function fail(message){
    stopWorker();pause();e('solve-status').textContent=message+' Return to the puzzle to retry.';
  }
  function receive(result){
    if(!verifyAnswer(original,result)){fail('The worker returned an answer that did not pass the sticker check.');return;}
    answer=result;at=0;replay=original;board.show(replay);
    e('solve-status').textContent='Proven shortest for this position.';
    e('proof').textContent=answer.coreLength+' layer turn'+(answer.coreLength!==1?'s':'')+' + '+answer.tipLength+' tip turn'+(answer.tipLength!==1?'s':'');
    const path=e('path');path.replaceChildren();
    for(const m of answer.moves){const li=document.createElement('li');li.textContent=m;li.title=describe(m);path.append(li);}
    e('solution-result').hidden=false;refresh();
  }
  function start(){
    if(open)return;
    open=true;original=getCurrent();answer=null;at=0;replay=original;
    document.body.classList.add('replaying');board.setOrbitOnly(true);
    e('board-instruction').textContent='Drag anywhere on the puzzle to match the view to your real puzzle.';
    e('status').textContent='Original position kept unchanged.';
    board.show(original);
    e('turn-controls').hidden=true;e('entry-actions').hidden=true;e('solution').hidden=false;
    e('solution-result').hidden=true;e('solve-status').textContent='Building the exact distance table…';
    const id=++request;
    try{
      worker=new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'});
      worker.onerror=()=>{if(open&&id===request)fail('Could not start the solver.');};
      worker.onmessageerror=()=>{if(open&&id===request)fail('Could not read the solver response.');};
      worker.onmessage=({data})=>{
        if(!open||id!==request||data?.id!==id)return;
        if(data.kind==='progress'){
          const {visited,total}=data.progress;
          e('solve-status').textContent='Exact table: '+Math.round(100*visited/total)+'%';
        }else if(data.kind==='answer'){
          stopWorker();
          if(!data.answer?.ok){fail(data.answer?.reason||'The puzzle was invalid.');return;}
          receive(data.answer);
        }else if(data.kind==='error')fail('The exact solver could not finish.');
      };
      worker.postMessage({id,state:original});
    }catch{fail('Could not start the solver.');}
  }
  function next(){
    if(!answer||at>=answer.moves.length)return;
    const move=answer.moves[at++],before=replay;replay=turn(replay,move);
    board.animate(before,move,replay);refresh();
  }
  function previous(){
    pause();if(!answer||at===0)return;
    const move=inverse(answer.moves[--at]),before=replay;replay=turn(replay,move);
    board.animate(before,move,replay);refresh();
  }
  function auto(){
    if(playing){pause();return;}
    if(!answer||at>=answer.moves.length)return;
    playing=true;e('auto-play').textContent='Pause';
    const tick=()=>{
      timer=0;if(!playing||!open)return;
      next();if(playing)timer=setTimeout(tick,delay);
    };
    tick();
  }
  function exit(){
    pause();stopWorker();open=false;answer=null;
    document.body.classList.remove('replaying');board.setOrbitOnly(false);
    e('board-instruction').textContent='Swipe a tip or layer to turn it. Drag outside the puzzle to look around.';
    board.show(original);e('solution').hidden=true;e('turn-controls').hidden=false;e('entry-actions').hidden=false;
    onExit();e('solve').focus({preventScroll:true});
  }
  e('solve').addEventListener('click',start);e('exit-solve').addEventListener('click',exit);
  e('next-step').addEventListener('click',()=>{pause();next();});e('back-step').addEventListener('click',previous);
  e('restart').addEventListener('click',()=>{pause();if(!answer)return;at=0;replay=original;board.show(replay);refresh();});
  e('auto-play').addEventListener('click',auto);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  return {isOpen:()=>open};
}
