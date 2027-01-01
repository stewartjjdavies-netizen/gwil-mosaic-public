import {axes,solved,turn,inverse,apply} from './model.mjs';
import {createBoard,drawIllustration} from './board.mjs';
import {installEntry} from './entry.mjs';
import {installPlayback} from './playback.mjs';
const el=id=>document.getElementById(id);
let state=solved,history=[];
const status=message=>{el('status').textContent=message;};
const board=createBoard(el('board'),doTurn,status);
const isSolved=s=>[0,1,2,3].every(i=>new Set(s.slice(i*9,i*9+9)).size===1);
function refresh(message){
  el('undo').disabled=history.length===0;
  status(message??(isSolved(state)?'Solved':history.length+' turns'));
}
function doTurn(move){
  if(playback.isOpen())return;
  const before=state;state=turn(state,move);history.push(move);
  board.animate(before,move,state);
  refresh(isSolved(state)?'Solved':move+' · '+history.length+' turn'+(history.length===1?'':'s'));
}
function undo(){
  const previous=history.pop();if(!previous)return;
  const move=inverse(previous),before=state;state=turn(state,move);
  board.animate(before,move,state);refresh(isSolved(state)?'Solved':'Undid '+previous);
}
function setPuzzle(next,message){
  history=[];state=next;board.show(state);refresh(message);
}
for(const [id,tip] of [['layers',false],['tips',true]]){
  const names=['top','left','right','back'];
  for(const [i,axis] of [...axes].entries())for(const prime of [false,true]){
    const move=(tip?axis.toLowerCase():axis)+(prime?"'":'');
    const b=document.createElement('button');b.type='button';b.dataset.move=move;
    b.setAttribute('aria-label',names[i]+' '+(tip?'tip':'layer')+' '+(prime?'anticlockwise':'clockwise')+' ('+move+')');
    const symbol=document.createElement('span');symbol.textContent=prime?'↺':'↻';symbol.setAttribute('aria-hidden','true');
    b.append(move,symbol);b.addEventListener('click',()=>doTurn(move));el(id).append(b);
  }
}
el('undo').addEventListener('click',undo);
el('reset').addEventListener('click',()=>setPuzzle(solved,'Solved'));
el('scramble').addEventListener('click',()=>{
  const seq=[];let prev='';
  for(let i=0;i<12;i++){
    const choices=[...axes].filter(m=>m!==prev);
    const m=choices[Math.floor(Math.random()*choices.length)];prev=m;
    seq.push(m+(Math.random()<.5?"'":''));
  }
  for(const a of axes.toLowerCase()){
    const v=Math.floor(Math.random()*3);if(v)seq.push(a+(v===2?"'":''));
  }
  const next=apply(solved,seq);
  setPuzzle(next,'Scrambled. Start turning.');
});
el('left').addEventListener('click',()=>board.changeView(70,0));
el('right').addEventListener('click',()=>board.changeView(-70,0));
el('up').addEventListener('click',()=>board.changeView(0,-42));
el('down').addEventListener('click',()=>board.changeView(0,42));
el('view-reset').addEventListener('click',()=>board.resetView());
const playback=installPlayback(board,()=>state,()=>refresh());
installEntry(()=>state,next=>setPuzzle(next,'Puzzle entered.'));
// The standalone trial opens on the playable puzzle, as before. Back previews the start page without discarding state.
const start=el('start-screen'),settings=el('settings-dialog');
function startPage(show){
  if(playback.isOpen())el('exit-solve').click();
  start.hidden=!show;document.body.classList.toggle('starting',show);
  for(const id of ['entry-actions','turn-controls'])el(id).hidden=show;
  el('board').closest('.puzzle').hidden=show;
  if(show){drawIllustration(el('start-art'),turn(solved,'U'));el('start-play').focus();}
  else{board.show(state);el('screen-back').focus();}
}
el('screen-back').addEventListener('click',()=>{if(playback.isOpen())el('exit-solve').click();else if(start.hidden)startPage(true);else startPage(false);});
el('start-play').addEventListener('click',()=>startPage(false));
el('screen-settings').addEventListener('click',()=>settings.showModal());
el('settings-close').addEventListener('click',()=>settings.close());
el('settings-reset').addEventListener('click',()=>{board.resetView();settings.close();});
new ResizeObserver(()=>{if(!start.hidden)drawIllustration(el('start-art'),turn(solved,'U'));}).observe(el('start-art'));
board.show(state);refresh();
