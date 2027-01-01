import {axes,faceColours} from './model.mjs';
import {fromMoves,flatFace,faceNames,names} from './input.mjs';
import {inspect} from './solver.mjs';
import {palette,roundedSticker} from './board.mjs';
export function installEntry(current,onUse){
  const e=id=>document.getElementById(id),dialog=e('entry-dialog');
  const faceOrder=[3,1,2,0];
  let mode,face=3,paint='G',draft='',original='';
  const error=message=>{e('entry-error').textContent=message||'';};
  function redraw(){
    const net=e('flat-face'),wrap=e('flat-wrap');
    net.replaceChildren();wrap.querySelectorAll('.corner-label').forEach(x=>x.remove());
    const layout=flatFace(face);
    net.classList.toggle('inverted',layout.inverted);
    const directions=['Return to Front. Tip the top away from you: the front edge is at the top, the rear tip at the bottom.','Turn the whole puzzle to see the right face. Keep the same tip at the top.','From Front, turn the whole puzzle to see the left face. Keep the same tip at the top.','Choose a side as Front. Keep the same tip at the top for all three side faces.'];
    e('face-guide').textContent=directions[face];
    for(const place of ['top','left','right']){
      const label=document.createElement('span');label.className='corner-label '+(layout.inverted?({top:'bottom',left:'upper-right',right:'upper-left'})[place]:place);
      label.textContent=axes[layout[place]];wrap.append(label);
    }
    for(const c of layout.cells){
      const b=document.createElement('button');b.type='button';b.className='flat-sticker';
      b.dataset.sticker=c.id;
      const xs=c.points.map(p=>p[0]),ys=c.points.map(p=>p[1]);
      const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
      const ps=c.points.map(([a,b])=>[(a-x)/w,(b-y)/h]);
      const up=ps.filter(p=>p[1]===1).length===2;if(up)b.classList.add('up');
      b.style.left=100*x+'%';b.style.top=100*y+'%';b.style.width=100*w+'%';b.style.height=100*h+'%';
      const centre=[0,1].map(i=>ps.reduce((sum,p)=>sum+p[i],0)/3);
      b.style.clipPath='polygon('+ps.map(p=>p.map((v,i)=>(centre[i]+(v-centre[i])*.91)*100+'%').join(' ')).join(',')+')';
      // Rounded visual triangle; keep the original polygon hit region and colour entry state.
      const ns='http://www.w3.org/2000/svg',art=document.createElementNS(ns,'svg'),shape=document.createElementNS(ns,'path');
      art.setAttribute('viewBox','0 0 100 100');art.setAttribute('preserveAspectRatio','none');art.setAttribute('aria-hidden','true');
      const xy=p=>p.map(v=>(100*v).toFixed(4)).join(' ');
      shape.setAttribute('d',roundedSticker(ps).map(({from,corner,to},i)=>(i?'L':'M')+xy(from)+' Q'+xy(corner)+' '+xy(to)).join(' ')+' Z');
      shape.setAttribute('fill','var(--sticker,#c7ccd4)');art.append(shape);b.append(art);
      const mark=document.createElement('span');b.append(mark);
      function sync(){const colour=draft[c.id]||'?';b.style.setProperty('--sticker',palette[colour]||'#526174');mark.textContent=colour;b.dataset.blank=String(colour==='?');
        b.setAttribute('aria-label',faceNames[face]+', sticker '+(c.id%9+1)+': '+names[colour]);}
      sync();
      b.addEventListener('click',()=>{draft=draft.slice(0,c.id)+paint+draft.slice(c.id+1);sync();error();});
      net.append(b);
    }
    e('face-choice').value=String(face);
    e('prev-face').disabled=face===faceOrder[0];e('next-face').disabled=face===faceOrder.at(-1);
    for(const b of e('palette').children)b.setAttribute('aria-pressed',String(b.dataset.colour===paint));
    e('erase').setAttribute('aria-pressed',String(paint==='?'));
  }
  for(const i of faceOrder){const name=faceNames[i];
    const option=document.createElement('option');option.value=i;option.textContent=name;e('face-choice').append(option);
  }
  for(const c of faceColours){
    const b=document.createElement('button');b.type='button';b.dataset.colour=c;b.style.setProperty('--sticker',palette[c]);
    b.textContent=names[c];b.addEventListener('click',()=>{paint=c;redraw();});e('palette').append(b);
  }
  e('face-choice').addEventListener('change',()=>{face=Number(e('face-choice').value);redraw();});
  e('prev-face').addEventListener('click',()=>{face=faceOrder[faceOrder.indexOf(face)-1];redraw();});
  e('next-face').addEventListener('click',()=>{face=faceOrder[faceOrder.indexOf(face)+1];redraw();});
  e('fill-current').addEventListener('click',()=>{draft=original;redraw();error();});
  e('clear-colours').addEventListener('click',()=>{draft='?'.repeat(36);redraw();error();});
  e('erase').addEventListener('click',()=>{paint='?';redraw();});
  function open(which){
    mode=which;original=current();error();e('entry-title').textContent=which==='type'?'Type a scramble':'Enter colours';
    e('type-panel').hidden=which!=='type';e('colour-panel').hidden=which!=='colours';
    if(which==='colours'){if(!draft){draft='?'.repeat(36);face=3;paint='G';}redraw();}
    dialog.showModal();
    if(which==='type')e('notation').focus();else e('face-choice').focus();
  }
  e('type').addEventListener('click',()=>open('type'));e('colours').addEventListener('click',()=>open('colours'));
  e('cancel-entry').addEventListener('click',()=>dialog.close());
  e('entry-form').addEventListener('submit',event=>{
    event.preventDefault();
    try{
      const next=mode==='type'?fromMoves(e('notation').value):draft,check=inspect(next);
      if(!check.ok){error(check.reason==='A Pyraminx cannot have an odd edge permutation.'?'Edges appear swapped. Check the colours.':check.reason);return;}
      draft='';dialog.close();onUse(next);
    }catch(err){error(String(err.message||err));}
  });
}
