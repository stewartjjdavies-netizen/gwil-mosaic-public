import {board,sides} from './board.mjs';
import {glance} from './guide.mjs';
import {faces} from './model.mjs';
import {coaching} from './coaching.mjs';

const heading={layer:'Make the white layer',place:'Place the yellow corners',twist:'Twist the last corners'};
const goal={
  layer:'Make a white face with a matching pair along each side.',
  place:'Put each yellow corner between its two side colours. Yellow can face sideways.',
  twist:'Finish each pattern. The other pieces will come back.'
};
const spin={x:'tip the front up',"x'":'tip the front down',x2:'turn upside down over the top',
  y:'bring the right side to the front',"y'":'bring the left side to the front',y2:'bring the back to the front',
  z:'roll clockwise',"z'":'roll anticlockwise',z2:'roll upside down'};
function describe(m){
  if(spin[m])return 'Whole cube · '+spin[m];
  return 'Turn the '+sides[m[0]]+(m.endsWith('2')?' halfway':m.endsWith("'")?' anticlockwise':' clockwise');
}
function inverse(m){return m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'"}

// Installed only for a trial with a separately supplied lesson engine.
export function installCoach(advise){
  if(typeof advise!=='function'||document.getElementById('teachCurrent'))return;
  const trigger=document.createElement('button');
  trigger.id='teachCurrent';trigger.textContent='Teach me on this cube';
  document.getElementById('controls').append(trigger);
  const box=document.createElement('dialog');
  box.id='guide';box.setAttribute('aria-labelledby','guideTitle');
  box.innerHTML=`
    <div class="heading"><div><small>2×2 · PRACTISE</small><h2 id="guideTitle"></h2></div>
      <button class="exit">Close</button></div>
    <div class="stage">
      <canvas role="img" aria-label="Cube"></canvas><div class="previews" aria-hidden="true"></div>
      <div class="legend" aria-hidden="true"><span>Front</span><span>Right</span></div>
      <button class="back">↶ Undo</button>
    </div>
    <div class="callout" role="status" aria-atomic="true"><strong></strong><p></p></div>
    <div class="turns" aria-label="Next turns"></div>
    <div class="actions row">
      <button class="hint">Show hint</button><button class="show primary">Show one turn</button>
      <button class="resume primary">Carry on from here</button>
      <button class="finish primary">Back to my cube</button>
    </div>
    <div class="playable">
      <div class="faces" role="group" aria-label="Turn one face"></div>
      <div class="rotations" role="group" aria-label="Rotate the whole cube"><b>Rotate<br>cube</b></div>
    </div>
    <div class="row extras"><button class="reset">Start again</button><button class="leave">Back to my cube</button></div>
    <p class="tip">You’re practising on a copy. Turns are clockwise as you look straight at that face. A prime (′) means anticlockwise. Arrows rotate the whole cube.</p>`;
  document.body.append(box);
  const el=s=>box.querySelector(s);
  const cube=board(el('canvas'),move),preview=glance(el('.previews'));
  const keys=new Map();
  let lesson,hints;
  function key(group,m,text,label){
    const b=document.createElement('button');
    b.textContent=text;b.dataset.action=m;b.setAttribute('aria-label',label);
    b.onclick=()=>move(m);keys.set(m,b);el(group).append(b);
  }
  for(const d of ['',"'"])for(const f of faces)key('.faces',f+d,f+(d?'′':''),describe(f+d));
  for(const [i,m] of ['y',"y'",'x',"x'",'z',"z'"].entries())key('.rotations',m,['←','→','↑','↓','↻','↺'][i],describe(m));
  const symbol=m=>keys.get(m)?.textContent??m.replace("'","′");
  function refresh(){
    const data=lesson.read();
    const {position,turns,stage,say,moves,at,of,ring,back}=data;
    const solved=say==='solved',lost=say==='lost',error=say==='unavailable';
    const hint=hints&&moves.length>0;
    const m=hint?moves[0]:'';
    el('#guideTitle').textContent=solved?'Cube solved':say==='finish'?'One turn left':heading[stage]||'Practise on this cube';
    el('.back').disabled=!turns.length;
    el('.playable').hidden=el('.leave').hidden=solved;
    el('.finish').hidden=!solved;
    el('.hint').hidden=el('.show').hidden=!moves.length;
    el('.hint').textContent=hints?'Hide hint':'Show hint';
    el('.hint').setAttribute('aria-pressed',hints);
    el('.resume').hidden=!(lost||error);
    let title='Try it yourself',message=say==='finish'?'Look for the face that will line everything up.':goal[stage];
    if(solved){title='All six faces match';message='Practise again or return to your original cube.'}
    else if(lost){title='That turn changed the pattern';message='Undo or turn back with '+back.map(symbol).join(' ')+'. Carry on starts here and clears Undo.'}
    else if(error){title='Hints unavailable';message='Try again from here, or return to your cube.'}
    else if(hint){
      title=(of>1?(at+1)+' / '+of+' · ':'')+describe(m);
      message=explain(data);
    }
    el('.turns').hidden=!hint;
    el('.callout strong').textContent=title;el('.callout p').textContent=message;
    el('.turns').replaceChildren(...(hint?moves:[]).map(m=>{
      const span=document.createElement('span');span.textContent=symbol(m);
      span.title=describe(m);return span;
    }));
    for(const [id,b] of keys)b.classList.toggle('cue',id===m);
    preview(position);
    [...el('.previews').children].forEach((block,i)=>{
      const side='LBD'[i];
      block.classList.toggle('lit',side===m[0]);
      [...block.querySelectorAll('i')].forEach((item,k)=>item.classList.toggle('marked',hint&&ring.includes(faces.indexOf(side)*4+k)));
    });
    cube.guide(m&&'URF'.includes(m[0])?m:'',hint?ring:[]);
  }
  function sync(){
    cube.settle();cube.show(lesson.read().position);refresh();
  }
  function change(m,undo=false){
    if(!m)return;
    cube.settle();
    const from=lesson.read().position;
    const after=undo?lesson.undo():lesson.move(m);
    if(from!==after.position)cube.animate(from,m,after.position).then(refresh);
    refresh();
  }
  function move(m){change(m)}
  box.addEventListener('pointerdown',()=>cube.settle(),true);
  el('.back').onclick=()=>{
    const m=lesson.read().turns.at(-1);
    if(m)change(inverse(m),true);
  };
  el('.hint').onclick=()=>{hints=!hints;refresh()};
  el('.show').onclick=()=>{hints=true;move(lesson.read().moves[0])};
  el('.resume').onclick=()=>{lesson.resume();sync()};
  el('.reset').onclick=()=>{hints=false;lesson.reset();sync()};
  el('.exit').onclick=el('.leave').onclick=el('.finish').onclick=()=>box.close();
  box.onclose=()=>cube.settle();
  trigger.onclick=()=>{
    lesson=coaching(document.querySelector('#play canvas').dataset.cube,advise);
    hints=false;box.showModal();box.scrollTop=0;sync();
  };
}
function explain({stage,say,go,goes,odd}){
  if(say==='finish')return 'Line up the two layers to finish. A half turn takes two taps.';
  if(say==='hold')return stage==='layer'?'Turn the whole cube to work with white underneath.':'Turn the whole cube to bring the matching colours into view.';
  return ({
    line:stage==='twist'?'Line up the bottom layer with the top.':'Bring the white corner above its own space.',
    spin:'Bring the space for this white corner to the front right.',
    righty:'Righty '+go+' of '+goes+'. Finish all four turns to move the white corner.',
    stuck:'Bring the trapped white corner to the front right.',
    lift:'Take the trapped corner out, ready to put it back the right way.',
    top:odd?'A quarter turn changes which corners can be placed together.':'This starting turn saves work when you place the corners.',
    swap:'Cycle three yellow corners. Keep the matching corner in place.',
    none:'No yellow corner is home yet. Move three round to make a start.',
    over:'Turn the whole cube over so yellow is underneath.',
    twist:'Twist this corner. Keep going even when the white layer looks mixed.',
    next:'Bring another corner round. Turn one layer, keeping the rest still.'
  })[say]||goal[stage];
}
