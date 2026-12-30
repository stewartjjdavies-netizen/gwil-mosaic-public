import {board,sides} from './board.mjs';
import {glance} from './guide.mjs';
import {faces} from './model.mjs';
import {examples,session} from './drills.mjs';

const $=id=>document.getElementById(id);
const cube=board(document.querySelector('canvas'),move);
const hiddenFaces=glance($('hiddenFaces'));
const lessons=[
  ['Finish the white layer','Make one white face. Check that the two stickers beside it match on each of the four sides.',
    'Look for the white, red and blue corner. It belongs between the red and blue pairs.',
    'The four pairs match around the white face. That makes a whole layer.'],
  ['Find each corner’s home','Keep the white layer. Put each yellow corner between its two matching side colours. Yellow can face sideways.',
    'Look for a yellow corner that already belongs between its two colours. The pattern leaves it there.',
    'Each yellow corner is between the right colours. Only the twists are left.'],
  ['Twist the last corners','The example has been turned over. Finish the yellow face underneath, then line up the sides.',
    'The cube may look worse part way through. Finish each group before moving the bottom layer.',
    'Every face is one colour. The white layer came back as the twists balanced out.']
];
let level,practice,hints=false;
const tabs=[...document.querySelectorAll('[data-lesson]')];
const keys=new Map();

function start(n){
  cube.settle();
  level=n;practice=session(n);hints=false;
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  $('title').textContent=lessons[n][0];$('goal').textContent=lessons[n][1];
  cube.show(practice.read().position);refresh();
}
function reason(at){
  if(level===0)return [
    'Open the space for the white, red and blue corner.',
    'Bring that corner over the gap.',
    'Put the white corner in and check all four pairs.'
  ][at];
  if(level===1)return at<4?'Move the three loose corners round. The white layer will look broken for a moment.':
    'Finish the pattern to bring back the white layer. Check side colours before worrying about yellow.';
  if(at<8)return 'Twist the first corner. Complete both groups of four turns before moving to the next corner.';
  if(at===8)return 'Bring the next corner round. Turn one face, keeping the rest of the cube still.';
  if(at<25)return 'Twist the next corner. Group '+(1+Math.floor((at-9)/4))+' of 4. The other pieces will come back.';
  return 'The corners are upright. Line up the two layers.';
}
function refresh(){
  const {done,state,turns,position,step}=practice.read();
  hiddenFaces(position);
  const cue=hints&&!done&&step?step.move:'';
  const visible=cue&&'URF'.includes(cue[0]);
  cube.guide(visible?cue:'');
  for(const [m,b] of keys)b.dataset.cue=String(m===cue);
  [...$('hiddenFaces').children].forEach((box,i)=>box.classList.toggle('lit',cue[0]==='LBD'[i]));
  $('undo').disabled=!turns.length;
  $('controls').hidden=$('hint').hidden=$('show').hidden=done;
  $('hint').setAttribute('aria-pressed',hints);
  $('hint').textContent=hints?'Hide hint':'Show hint';
  $('show').disabled=$('hint').disabled=!step;
  $('nextExercise').hidden=!done;
  $('nextExercise').textContent=level===2?'Practise again':'Next example';
  const [title,goal,tip,win]=lessons[level];
  let line='Try it yourself',why=tip;
  if(done){
    line=state==='solved'?'Cube solved':level===0?'White layer complete':'Corners in place';
    why=state==='solved'&&level!==2?'Every face is one colour. Your own method counts too.':win;
  }else if(!step){
    line=state==='face'?'White face, but check the pairs':'You’ve left the example';
    why='Keep trying your own way, or tap Undo until the example comes back.';
  }else if(cue){
    const dir=cue.endsWith("'")?'anticlockwise':'clockwise';
    line=(step.at+1)+' / '+examples[level].moves.length+' · '+cue.replace("'","′")+' · '+sides[cue[0]]+' '+dir;
    why=reason(step.at);
  }
  $('coach').dataset.mode=done?'won':cue?'hint':'';
  $('line').textContent=line;$('why').textContent=why;
}
function update(change,m){
  cube.settle();
  const before=practice.read().position;
  const after=change();
  cube.animate(before,m,after.position).then(refresh);
  refresh();
}
function move(m){
  if(!practice.read().done)update(()=>practice.move(m),m);
}
function key(group,m,text,label){
  const b=document.createElement('button');
  b.dataset.move=m;b.textContent=text;b.setAttribute('aria-label',label);
  b.onclick=()=>move(m);$(group).append(b);
  if(group==='keys')keys.set(m,b);
}
for(const dir of ['',"'"])for(const f of faces){
  key('keys',f+dir,f+(dir?'′':''),'Turn '+sides[f]+(dir?' anticlockwise':' clockwise'));
}
for(const [i,m] of ['y',"y'",'x',"x'",'z',"z'"].entries()){
  key('hold',m,['←','→','↑','↓','↻','↺'][i],'Rotate cube '+['left','right','up','down','clockwise','anticlockwise'][i]);
}
$('play').addEventListener('pointerdown',()=>cube.settle(),true);
$('undo').onclick=()=>{
  const m=practice.read().turns.at(-1);
  if(m)update(practice.undo,m.endsWith("'")?m[0]:m+"'");
};
$('hint').onclick=()=>{hints=!hints;refresh()};
$('show').onclick=()=>{
  const {step}=practice.read();
  if(step){hints=true;move(step.move)}
};
$('again').onclick=()=>start(level);
$('nextExercise').onclick=()=>{
  start((level+1)%3);tabs[level].focus();
};
$('help').onclick=()=>$('info').showModal();
$('closeInfo').onclick=()=>$('info').close();
tabs.forEach((b,i)=>b.onclick=()=>{if(i!==level)start(i)});
start(0);
