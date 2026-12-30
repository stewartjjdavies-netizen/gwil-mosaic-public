import {decode,faces} from './model.mjs';
import {fromMoves} from './input.mjs';
import {names,colours,sides} from './board.mjs';
const $=id=>document.getElementById(id);
const letter=c=>names[c][0].toUpperCase();
const errors={
  length:'Too many moves to read. Use at most 2,000 characters.',
  moves:'Use upper-case face turns such as R U′ F2.',
  colours:'Fill all 24 squares with four of each colour.',
  corner:'Check the corners and face directions. Your puzzle may use a different colour scheme.',
  duplicate:'Two corners have the same three colours. Check the squares.',
  twist:'The corner twists do not add up. Check your colours and face directions.'
};
export function entry(use){
  const dialog=$('entry'),cells=[],palette=[];
  let paint,stickers=Array(24).fill('?'),selected='U',current;
  function refresh(){
    $('problem').textContent='';
    cells.forEach((b,i)=>{
      const c=stickers[i];
      b.style.setProperty('--colour',colours[c]||'#dae5ef');
      b.textContent=c==='?'?'·':letter(c);
      b.setAttribute('aria-label',sides[faces[i>>2]]+' '+['upper left','upper right','lower left','lower right'][i%4]+', '+(names[c]||'blank'));
    });
    palette.forEach((b,i)=>{
      const c=faces[i],used=stickers.filter(k=>k===c).length;
      b.setAttribute('aria-pressed',c===selected);
      b.textContent=letter(c)+' '+used;b.setAttribute('aria-label',names[c]+', '+used+' of 4 used');
    });
  }
  function button(parent,fn){
    const b=document.createElement('button');
    b.type='button';b.onclick=fn;parent.append(b);return b;
  }
  for(const [i,f] of [...faces].entries()){
    const box=document.createElement('div');
    box.style.gridArea=['1/2','2/3','2/2','3/2','2/1','2/4'][i];
    const label=document.createElement('b');label.textContent=sides[f];box.append(label);
    $('net').append(box);
    for(let k=0;k<4;k++){
      const j=4*i+k;
      cells.push(button(box,()=>{
        stickers[j]=stickers[j]===selected?'?':selected;refresh();
      }));
    }
    const b=button($('swatches'),()=>{selected=f;refresh()});
    b.style.setProperty('--colour',colours[f]);palette.push(b);
  }
  $('erase').onclick=()=>{stickers=Array(24).fill('?');refresh()};
  $('copy').onclick=()=>{stickers=[...current];refresh()};
  $('dismiss').onclick=()=>dialog.close();
  $('form').onsubmit=e=>{
    e.preventDefault();
    try{
      const s=paint?stickers.join(''):fromMoves($('moves').value);
      decode(s);dialog.close();
      use(s,paint?undefined:$('moves').value.trim());
      if(paint){stickers=Array(24).fill('?');selected='U'}
      else $('moves').value='';
    }catch(err){$('problem').textContent=errors[err.message]||'Check the position.'}
  };
  return (manual,s)=>{
    current=s;paint=manual;refresh();
    $('entryTitle').textContent=paint?'Enter colours':'Type scramble moves';
    $('manual').hidden=!paint;$('notation').hidden=paint;
    dialog.showModal();dialog.scrollTop=0;
    if(!paint)$('moves').focus();
  };
}
