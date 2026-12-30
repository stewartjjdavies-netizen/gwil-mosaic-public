import {faces,turn,replay,solved} from './model.mjs';
import {board,sides} from './board.mjs';

const $=id=>document.getElementById(id);
const cube=board(document.querySelector('canvas'),manual);
const history=[];
let position=solved,busy=false;
function say(text){$('feedback').textContent=text}
function sync(){
  $('undo').disabled=!history.length;
  cube.show(position);
}
function replace(s,message){
  if(busy)return;
  position=s;history.length=0;sync();say(message);
}
async function apply(m){
  busy=true;
  const next=turn(position,m);
  await cube.animate(position,m,next);
  position=next;busy=false;sync();
}
function inverse(m){return m.endsWith('2')?m:m.length===1?m+"'":m[0]}
async function manual(m){
  if(busy)return;
  history.push(m);
  await apply(m);
  say(faces.includes(m[0])?'Last turn · '+m:'Whole cube turned');
}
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
$('undo').onclick=async()=>{
  if(busy||!history.length)return;
  await apply(inverse(history.pop()));say('Last action undone');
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
