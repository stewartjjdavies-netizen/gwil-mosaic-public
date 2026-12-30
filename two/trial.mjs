import {faces,turn,replay,solved} from './model.mjs';
import {board,sides} from './board.mjs';

import {entry} from './entry.mjs';
import {verified,completed} from './input.mjs';
import {glance} from './guide.mjs';
import {shelf} from './shelf.mjs';

const $=id=>document.getElementById(id);
const cube=board(document.querySelector('canvas'),manual);
const hiddenFaces=glance($('hiddenFaces'));
const history=[];
let position=solved,busy=false,setup;
function say(text){$('feedback').textContent=text}
function sync(){
  $('undo').disabled=!history.length;
  hiddenFaces(position);cube.show(position);
}
function replace(s,message,moves){
  if(busy)return;
  position=s;setup=moves;history.length=0;sync();say(message);
}
async function apply(m){
  busy=true;
  const next=turn(position,m);
  await cube.animate(position,m,next);
  position=next;busy=false;sync();
}
function inverse(m){return m.endsWith('2')?m:m.length===1?m+"'":m[0]}
// Commit the logical move at the tap. The next input can now finish
// its animation immediately without racing a delayed state update.
function manual(m,undo=false){
  if(busy||$('controls').hidden)return;
  if(!undo)history.push(m);
  const from=position;
  position=turn(position,m);
  cube.animate(from,m,position);
  hiddenFaces(position);
  $('undo').disabled=!history.length;
  say(undo?'Last action undone':faces.includes(m[0])?'Last turn · '+m:'Whole cube turned');
}
function settleManual(){
  if(!$('controls').hidden)cube.settle();
}
$('play').addEventListener('click',settleManual,true);
$('play').addEventListener('pointerdown',settleManual,true);
function key(group,text,label,m){
  const b=document.createElement('button');
  b.textContent=text;b.dataset.move=m;b.setAttribute('aria-label',label);
  b.onclick=()=>manual(m);$(group).append(b);
}
for(const [i,m] of ['y',"y'",'x',"x'",'z',"z'"].entries()){
  key('hold',['←','→','↑','↓','↻','↺'][i],'Rotate cube '+['left','right','up','down','clockwise','anticlockwise'][i],m);
}
for(const dir of ['',"'"])for(const f of faces){
  key('keys',f+(dir?'′':''),'Turn '+sides[f]+(dir?' anticlockwise':' clockwise'),f+dir);
}
$('undo').onclick=()=>{
  if(!busy&&history.length)manual(inverse(history.pop()),true);
};
$('reset').onclick=()=>replace(solved,'White on top · green in front');
$('mix').onclick=()=>{
  const moves=[];
  for(let i=0;i<14;i++){
    const f=faces[Math.floor(Math.random()*6)];
    if(moves.at(-1)?.[0]!==f)moves.push(f+['',"'",'2'][Math.floor(Math.random()*3)]);
  }
  replace(replay(solved,moves),'Mixed · try solving it yourself');
};
sync();


const openEntry=entry((s,moves)=>replace(s,'Position ready · check the hold before solving',moves));
const openShelf=shelf(()=>[position,history.length?undefined:setup],replace,say);
$('saved').onclick=()=>{if(!busy)openShelf()};
$('paint').onclick=()=>{if(!busy)openEntry(true,position)};
$('type').onclick=()=>{if(!busy)openEntry(false,position)};

let worker,original,route,at,playing=false,timer;
function mode(next){
  if(next!=='answer')cube.guide('');
  $('answer').hidden=next!=='answer';
  $('cancel').hidden=next!=='search';
  $('controls').hidden=$('hold').hidden=next!=='manual';
  $('undo').hidden=next!=='manual';
}
function cancel(message){
  worker?.terminate();worker=null;
  mode('manual');say(message);
}
$('cancel').onclick=()=>cancel('Search cancelled');
$('solve').onclick=()=>{
  if(busy)return;
  if(completed(position)){say('Already solved · 0 moves');return}
  original=position;
  mode('search');say('Finding the shortest solution…');
  const failure=()=>cancel('Solver unavailable · try again');
  try{
    worker??=new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'});
    const request=worker;
    worker.onerror=worker.onmessageerror=()=>{if(worker===request)failure()};
    worker.onmessage=({data})=>{
      if(worker!==request||$('cancel').hidden)return;
      if(!verified(original,data?.moves)){failure();return}
      route=data.moves;at=0;mode('answer');display();
    };
    worker.postMessage(original);
  }catch{failure()}
};
function display(){
  const done=at===route.length;
  $('steps').replaceChildren(...route.map((m,i)=>{
    const span=document.createElement('span');span.textContent=m.replace("'","′");
    if(i===at)span.setAttribute('aria-current','step');
    if(i<at)span.className='done';
    return span;
  }));
  $('auto').textContent=playing?'Pause':done?'Replay':'Play';
  $('prev').disabled=!at||playing||busy;
  $('next').disabled=done||playing||busy;
  $('restart').disabled=$('leave').disabled=busy;
  const count=route.length+(route.length===1?' move':' moves');
  $('proof').textContent='Proven shortest · '+count;
  if(!busy)cube.guide(route[at]||'');
  if(done){say('Solved · '+count+' · proven shortest');return}
  const m=route[at];
  say('Step '+(at+1)+' of '+route.length+' · '+sides[m[0]]+' '+(m[1]==='2'?'half turn':m[1]?'anticlockwise':'clockwise'));
}
async function step(delta){
  if(busy||at+delta<0||at+delta>route.length)return;
  const move=delta===1?route[at]:inverse(route[at-1]);
  const motion=apply(move);display();
  await motion;at+=delta;
  if(at===route.length)playing=false;
  display();
  if(playing)timer=setTimeout(()=>step(1),800);
}
function stop(){
  clearTimeout(timer);playing=false;
}
function restart(){
  stop();at=0;position=original;sync();display();
}
$('next').onclick=()=>step(1);
$('prev').onclick=()=>step(-1);
$('restart').onclick=restart;
$('leave').onclick=()=>{
  restart();mode('manual');say('Back at the starting position');
};
$('auto').onclick=()=>{
  if(playing){stop();display();return}
  if(busy)return;
  if(at===route.length)restart();
  playing=true;step(1);
};
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&playing){stop();display()}
});
