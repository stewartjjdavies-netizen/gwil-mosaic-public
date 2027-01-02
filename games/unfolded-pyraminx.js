// Pyraminx Unfolded. Separate save slot via the host's puzzle-specific key.
// All 36 stickers and every turn are exact model geometry, including tips.
(function(root){'use strict';
 const M=root.UnfoldedPyraminxModel,MAX=10000,LIMIT=8;
 if(!M)throw Error('Pyraminx Unfolded model missing');
 const W={
 title:'Unfolded|Dadblygu|Desplegado|展开魔方|アンフォールド',
 pyraminx:'Pyraminx|Pyraminx|Pyraminx|金字塔魔方|ピラミンクス',
 intro:'Swipe along a row to turn a layer. Swipe a tip to turn just the tip. Make all four faces a single colour.|Swipia ar hyd rhes i droi haen. Swipia’r pwynt i droi’r pwynt yn unig. Gwna bob un o’r pedwar wyneb yn un lliw.|Desliza por una fila para girar una capa. Desliza una punta para girar solo la punta. Deja las cuatro caras de un solo color.|沿一排滑动可转动一层，滑动尖角仅转动尖角。让四个面各自成为单一颜色。|列に沿ってスワイプして層を回し、角をスワイプして角だけを回そう。4面をそれぞれ1色にそろえよう。',
 moves:'Moves|Symudiadau|Movimientos|步数|手数',undo:'Undo|Dadwneud|Deshacer|撤销|元に戻す',reset:'Start again|Dechrau eto|Reiniciar|重新开始|やり直す',
 solve:'Show solve|Dangos y datrysiad|Mostrar solución|演示解法|解き方を見る',stop:'Stop|Stopio|Detener|停止|停止',
 next:'Next Pyraminx|Pyraminx nesaf|Siguiente Pyraminx|下一个金字塔魔方|次のピラミンクス',mix:'New Pyraminx|Pyraminx newydd|Nuevo Pyraminx|新金字塔魔方|新しいピラミンクス',
 solved:'Solved!|Wedi’i ddatrys!|¡Resuelto!|完成！|完成！',shown:'Solution shown|Dangoswyd y datrysiad|Solución mostrada|已演示解法|解法を表示しました',
 showing:'Watch the turns|Gwylia’r troeon|Mira los giros|观看转动|回転を見よう',
 buttons:'Move buttons|Botymau symud|Botones de giro|转动按钮|回転ボタン',
 clockwise:'Clockwise|Clocwedd|Horario|顺时针|時計回り',anticlockwise:'Anticlockwise|Gwrthglocwedd|Antihorario|逆时针|反時計回り',
 U:'Top|Brig|Arriba|上|上',L:'Left|Chwith|Izquierda|左|左',R:'Right|De|Derecha|右|右',B:'Back|Cefn|Atrás|后|後',
 layer:'Layer|Haen|Capa|层|層',tip:'Tip|Pwynt|Punta|尖角|角',yellow:'Yellow|Melyn|Amarillo|黄|黄',green:'Green|Gwyrdd|Verde|绿|緑',red:'Red|Coch|Rojo|红|赤',blue:'Blue|Glas|Azul|蓝|青',
 storage:'Progress could not be saved.|Ni ellid cadw cynnydd.|No se pudo guardar el progreso.|无法保存进度。|進行状況を保存できません。',
 conflict:'Progress changed in another tab. Latest progress loaded.|Newidiodd cynnydd mewn tab arall. Llwythwyd y cynnydd diweddaraf.|El progreso cambió en otra pestaña. Se cargó el último progreso.|另一标签页已更新进度，已加载最新进度。|別のタブで進行状況が変わりました。最新の進行状況を読み込みました。'
 };
 const colours={Y:'yellow',B:'blue',R:'red',G:'green'},defaultPaint={Y:'#ffe062',B:'#40b4fd',R:'#fe7364',G:'#77e37a'};
 const language=lang=>Math.max(0,['en','cy','es','zh','ja'].indexOf(String(lang||'en').toLowerCase().split('-')[0]));
 const words=lang=>k=>W[k].split('|')[language(lang)];
 const copy=a=>JSON.parse(JSON.stringify(a)),fingerprint=a=>JSON.stringify(a),legal=m=>M.moves.includes(m),validRound=n=>Number.isInteger(n)&&n>=0&&n<=LIMIT;
 const stateOf=a=>a.shown?M.solved:M.replay(M.solved,[...a.scramble,...a.history]);
 const done=a=>stateOf(a)===M.solved;
 function fresh(round=0,random=Math.random){
  round=Math.max(0,Math.min(LIMIT,round));
  const scramble=[],length=Math.min(8,3+round);
  for(let i=0;i<length;i++){
   const faces=[...'ULRB'].filter(f=>f!==scramble.at(-1)?.[0]),f=faces[Math.floor(random()*faces.length)];
   scramble.push(f+(random()<.5?"'":''));
  }
  for(let i=0;i<Math.min(2,Math.floor(round/2));i++){
   const f='ulrb'[Math.floor(random()*4)];scramble.push(f+(random()<.5?"'":''));
  }
  if(M.replay(M.solved,scramble)===M.solved)scramble.push('U');
  const id=Date.now().toString(36)+'-'+Math.floor(random()*2**32).toString(36);
  return {version:1,puzzle:'pyraminx',id,round,scramble,history:[],assisted:false,shown:false};
 }
 function restore(a,level=0){
  try{
   if(!a||a.version!==1||a.puzzle!=='pyraminx'||typeof a.id!=='string'||!/^[a-z0-9]+-[a-z0-9]+$/.test(a.id)||a.id.length>40||!validRound(a.round)||
    !Array.isArray(a.scramble)||a.scramble.length<(level?1:3)||a.scramble.length>11||!a.scramble.every(legal)||!Array.isArray(a.history)||a.history.length>MAX||!a.history.every(legal)||
    typeof a.assisted!=='boolean'||typeof a.shown!=='boolean'||a.shown&&!a.assisted)return null;
   let s=M.replay(M.solved,a.scramble);
   if(s===M.solved)return null;
   for(const m of a.history){if(s===M.solved)return null;s=M.turn(s,m);}
   if(a.shown&&s===M.solved)return null;
   return {version:1,puzzle:'pyraminx',id:a.id,round:a.round,scramble:[...a.scramble],history:[...a.history],assisted:a.assisted,shown:a.shown};
  }catch{return null;}
 }
 // Same conflict rule as Unfolded's existing two sizes; avoid reviving
 // the identical completed attempt from an older backup.
 function join(mine,theirs){
  const a=restore(mine),b=restore(theirs);if(!a)return b;if(!b)return a;
  if(!done(a))return a;
  if(!done(b))return a.id===b.id?a:b;
  return b.round>a.round||b.round===a.round&&a.assisted&&!b.assisted?b:a;
 }
 function compact(path){
  const a=[];for(const m of path){
   if(a.at(-1)?.[0]!==m[0]){a.push(m);continue;}
   const n=((a.pop().length===2?2:1)+(m.length===2?2:1))%3;
   if(n)a.push(m[0]+(n===2?"'":''));
  }return a;
 }
 const solvePath=a=>compact([...a.scramble,...a.history]).reverse().map(M.inverse);
 // Explode the *display* net by translating its outer faces away from
 // the centre. Sticker IDs, winding, vertices within a face and swipe
 // tangent vectors are unchanged. The physical model is not edited.
 const gap=22,side=gap*Math.sqrt(3)/2,offsets=[[0,-gap],[side,gap/2],[-side,gap/2],[0,0]];
 const translate=(face,points)=>points.map(p=>[p[0]+offsets[face][0],p[1]+offsets[face][1]]);
 const cells=M.net.map(c=>({...c,points:translate(c.face,c.points)}));
 const outlines=M.outlines.map((p,f)=>translate(f,p));
 const bounds={x:-side-5,y:-gap-5,w:600+2*side+10,h:300*Math.sqrt(3)+gap*1.5+10};
 const viewBox=[bounds.x,bounds.y,bounds.w,bounds.h].map(v=>v.toFixed(2)).join(' ');
 // Derive motion from sticker identity, even when neighbours share a colour.
 const centres=cells.map(c=>[0,1].map(j=>c.points.reduce((sum,p)=>sum+p[j],0)/3));
 const labels='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 function flights(m){
  const layer=m.toUpperCase(),after=M.turn(labels,layer),to=i=>after.indexOf(labels[i]);
  const ids=M.affected(layer),tipOnly=m!==layer;
  return ids.filter(i=>cells[i].kind==='tip').map(tip=>{
   const group=ids.filter(i=>cells[i].face===cells[tip].face);
   const centre=group.find(i=>cells[i].kind==='centre');
   // A centre and its tip define the orientation of the entire patch.
   const bearing=(i,j)=>Math.atan2(centres[j][1]-centres[i][1],centres[j][0]-centres[i][0]);
   const delta=bearing(to(centre),to(tip))-bearing(centre,tip);
   const angle=Math.round(Math.atan2(Math.sin(delta),Math.cos(delta))*3/Math.PI)*60;
   const anchor=tipOnly?tip:centre;
   return {ids:tipOnly?[tip]:group,start:centres[anchor],end:centres[to(anchor)],angle};
  });
 }
 // Same 230 ms cubic-bezier(.2,.65,.3,1) as square Unfolded.
 function ease(x){
  let lo=0,hi=1;
  for(let i=0;i<14;i++){
   const u=(lo+hi)/2;
   if(u*(.6+u*(-.3+.7*u))<x)lo=u;else hi=u;
  }
  return hi*(1.95-hi*(.9+.05*hi));
 }
 // Work entirely in SVG coordinates. The short transfers bow away from
 // the crossing layer. Keep the rotating corners inside the phone viewport.
 function position({ids,start:[x,y],end:[u,v],angle},t){
  const mid=4*t*(1-t),layer=ids.length>1;
  const bend=Math.abs(angle)===60?-Math.sign(angle)*mid*(layer ? .49 : .24):0;
  const scale=layer?1-.28*mid:1;
  let tx=x+(u-x)*t-(v-y)*bend,ty=y+(v-y)*t+(u-x)*bend;
  const a=angle*t*Math.PI/180,c=scale*Math.cos(a),s=scale*Math.sin(a);
  for(const id of ids)for(const [px,py] of cells[id].points){
   const dx=c*(px-x)-s*(py-y),dy=s*(px-x)+c*(py-y);
   tx=Math.max(bounds.x+3-dx,Math.min(tx,bounds.x+bounds.w-3-dx));
   ty=Math.max(bounds.y+3-dy,Math.min(ty,bounds.y+bounds.h-3-dy));
  }
  return 'translate('+tx+' '+ty+') rotate('+angle*t+') scale('+scale+') translate('+(-x)+' '+(-y)+')';
 }
 // Use the square game's exact pastel palette and shared control CSS.
 // Stage paint is deliberately ignored here, as it is on 2×2 and 3×3.
 const palette=()=>Object.fromEntries(Object.entries(colours).map(([c,n])=>[c,root.Unfolded?.palette?.[n]??defaultPaint[c]]));
 const CSS=`
 /* The taller triangular net needs less surrounding space on a phone. */
 [data-unfolded-pyraminx]{gap:7px}
 [data-unfolded-pyraminx] .up-panel{padding-top:5px;padding-bottom:7px}
 [data-unfolded-pyraminx] .up-status{padding-bottom:0}
 [data-unfolded-pyraminx] .up-net{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;margin:0 auto}
 [data-unfolded-pyraminx] .up-hint{min-height:0;padding-bottom:2px}
 [data-unfolded-pyraminx] .up-cell{cursor:pointer;stroke:#fff;stroke-width:6;stroke-linejoin:round}
 [data-unfolded-pyraminx] .up-cell.moving{opacity:0}
 [data-unfolded-pyraminx] .up-cell:focus-visible{stroke:#2476ae;stroke-width:5;outline:none}
 [data-unfolded-pyraminx] .up-flight{pointer-events:none;stroke:#fff;stroke-width:6;stroke-linejoin:round}
 [data-unfolded-pyraminx] .up-outline{fill:none;stroke:#2476ae;stroke-width:5;stroke-linejoin:round;pointer-events:none}
 [data-unfolded-pyraminx] .up-keys{grid-template-columns:repeat(4,minmax(0,1fr))}
 `;
 const markup=(t,three=false)=>`<style>${root.Unfolded?.css??''}${CSS}</style><div data-unfolded data-unfolded-pyraminx>
 ${three?root.Unfolded.tabs(t,true):''}
 <section class="uf-panel up-panel"><div class="uf-status up-status"><span>${t('moves')} <b data-part="count">0</b></span><span data-part="state" role="status" aria-live="polite"></span></div>
 <svg class="up-net" data-part="net" viewBox="${viewBox}" aria-label="${t('title')}"></svg>
 <p class="uf-hint up-hint" data-part="hint">${t('intro')}</p><div class="uf-turn up-pair up-turn"><button data-part="ccw"></button><button data-part="cw"></button></div></section>
 <div class="uf-actions up-pair"><button data-part="undo">↶ ${t('undo')}</button><button data-part="reset">${t('reset')}</button></div>
 <button class="uf-primary up-primary" data-part="solve">${t('solve')}</button><button data-part="mix">${t('mix')}</button>
 <details class="uf-extra up-extra"><summary>${t('buttons')}</summary><div class="uf-keys up-keys" data-part="layers"></div><div class="uf-keys up-keys" data-part="tips"></div></details>
 <p class="uf-warning up-warning" data-part="warning" role="status" hidden></p></div>`;
 function mount(container,{level=0,onNext,onSync,opening=()=>false,lang='en',switchPuzzle,load=()=>null,save=()=>true,sound=()=>{},random=Math.random,reduce=()=>root.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false,sleep=ms=>new Promise(r=>setTimeout(r,ms))}={}){
  const t=words(lang),ink=palette(),$=k=>container.querySelector('[data-part="'+k+'"]'),doc=container.ownerDocument||root.document,net=$('net');
  const tips=!level||level>=4;
  const allowed=m=>!m||tips||m[0]===m[0].toUpperCase();
  const read=()=>{try{return {ok:true,value:restore(load(),level)};}catch{return {ok:false,value:null}}};
  const initial=read();let a=initial.value||fresh(0,random),base=fingerprint(initial.value),dirty=!initial.value,active=true,busy=false,showing=false,token=0,visual=stateOf(a),selected='U',drag=null;
  const els=[],keys=[],tabs=Array.from(container.querySelectorAll?.('[data-size]')||[]),word=m=>t(m[0].toUpperCase())+' · '+t(m[0]===m[0].toLowerCase()?'tip':'layer');
  function warn(k=''){$('warning').hidden=!k;$('warning').textContent=k?t(k):'';}
  // Paint selection above every white seam, independent of sticker order.
  const edges=[],paths=cells.map(c=>'M'+c.points.map(p=>p.join(',')).join('L')+'Z');
  function mark(m=''){
   const ids=m?M.affected(m):[];
   edges.forEach((el,f)=>el.setAttribute('d',ids.filter(i=>cells[i].face===f).map(i=>paths[i]).join('')));
  }
  function paintBoard(s=visual){els.forEach((el,i)=>{el.setAttribute('fill',ink[s[i]]);el.setAttribute('aria-label',t(colours[s[i]])+' · '+M.gestures[i].map(g=>word(tips?g.move:g.move.toUpperCase())).join(' / '));});mark();}
  function sync(){
   const finished=done(a),locked=busy||showing;
   $('count').textContent=a.history.length;$('state').textContent=showing?t('showing'):finished?t(a.assisted?'shown':'solved'):'';
   $('undo').disabled=locked||finished||!a.history.length;$('reset').disabled=locked||(!a.history.length&&!a.assisted&&!a.shown);
   $('mix').disabled=locked||finished;$('mix').hidden=finished;
   $('solve').disabled=busy&&!showing;$('solve').textContent=showing?t('stop'):finished?t('next'):t('solve');
   $('ccw').textContent='↶ '+word(selected);$('cw').textContent=word(selected)+' ↷';
   $('ccw').setAttribute('aria-label',word(selected)+' '+t('anticlockwise'));$('cw').setAttribute('aria-label',word(selected)+' '+t('clockwise'));
   for(const el of [...keys,$('ccw'),$('cw')])el.disabled=locked||finished;
   for(const el of tabs){el.setAttribute('aria-pressed',String(el.dataset.size==='pyraminx'));el.disabled=locked;}
   onSync?.(a,finished,locked,showing,mark);
  }
  function commit(next){
   if(!active)return false;
   const latest=read();
   // No idle/tab-exit overwrite. A stale tab reloads the newer progress
   // instead of overwriting it, including after a backup restore.
   if(latest.ok&&fingerprint(latest.value)!==base){
    a=latest.value||fresh(0,random);base=fingerprint(latest.value);dirty=false;busy=showing=false;drag=null;token++;
    visual=stateOf(a);paintBoard();sync();warn('conflict');$('hint').textContent=t('intro');return false;
   }
   a=next;dirty=true;
   if(latest.ok)try{if(save(copy(a))!==false){base=fingerprint(a);dirty=false;warn();return true;}}catch{}
   warn('storage');return true;
  }
  function polygon(points,cls,parent=net){
   const el=doc.createElementNS('http://www.w3.org/2000/svg','polygon');
   el.setAttribute('points',points.map(p=>p.join(',')).join(' '));el.setAttribute('class',cls);parent.append(el);return el;
  }
  for(const c of cells){const el=polygon(c.points,'up-cell');el.dataset.i=c.id;el.setAttribute('tabindex','0');el.setAttribute('role','button');els[c.id]=el;}
  for(let f=0;f<outlines.length;f++){
   const el=doc.createElementNS('http://www.w3.org/2000/svg','path');
   el.setAttribute('class','up-outline');el.setAttribute('aria-hidden','true');net.append(el);edges.push(el);
  }
  function select(i){const options=M.gestures[i];if(!options?.length)return;selected=tips?options[0].move:options[0].move.toUpperCase();sync();mark(selected);$('hint').textContent=word(selected);}
  function showMove(m){$('hint').textContent=m+' · '+word(m);mark(m);}
  let cancelFlight=null;
  function moveStickers(m){
   mark();
   const groups=flights(m);
   for(const g of groups){
    const el=doc.createElementNS('http://www.w3.org/2000/svg','g');
    el.setAttribute('aria-hidden','true');el.setAttribute('class','up-flight');
    for(const i of g.ids){
     polygon(cells[i].points,'up-piece',el).setAttribute('fill',ink[visual[i]]);
     els[i].classList.toggle('moving',true);
    }
    net.append(el);g.el=el;
   }
   return new Promise(resolve=>{
    let frame,start;
    const finish=()=>{
     root.cancelAnimationFrame(frame);
     for(const g of groups){
      g.el.remove();
      for(const i of g.ids)els[i].classList.toggle('moving',false);
     }
     cancelFlight=null;resolve();
    };
    function tick(now){
     if(cancelFlight!==finish)return;
     if(start===undefined)start=now;
     const elapsed=now-start;
     if(elapsed>=230){finish();return;}
     const t=elapsed?ease(elapsed/230):0;
     for(const g of groups)g.el.setAttribute('transform',position(g,t));
     frame=root.requestAnimationFrame(tick);
    }
    cancelFlight=finish;frame=root.requestAnimationFrame(tick);
   });
  }
  async function animate(m,id){
   showMove(m);
   if(!reduce()){
    if(root.requestAnimationFrame&&root.cancelAnimationFrame)await moveStickers(m);
    else await sleep(230);
   }
   if(!active||id!==token)return false;
   visual=M.turn(visual,m);paintBoard();return true;
  }
  async function turn(m,undo=false){
   if(!active||busy||showing||done(a)||opening()||!allowed(m)||!legal(m)||!undo&&a.history.length>=MAX)return;
   drag=null;
   const next=copy(a);
   if(undo){if(!next.history.length||M.inverse(next.history.at(-1))!==m)return;next.history.pop();}else next.history.push(m);
   if(!commit(next))return;
   try{sound()}catch{}selected=m[0];busy=true;const id=++token;sync();
   await animate(m,id);if(!active||id!==token)return;busy=false;sync();
  }
  function stopShow(){
   if(!showing)return;token++;cancelFlight?.();showing=busy=false;visual=stateOf(a);paintBoard();sync();$('hint').textContent=t('intro');
  }
  async function demonstrate(){
   if(!active||busy||showing||done(a))return;
   const path=solvePath(a),next={...copy(a),assisted:true};
   if(!commit(next))return;
   showing=true;drag=null;const id=++token;sync();
   for(const m of path){if(!active||id!==token||!await animate(m,id))return;await sleep(reduce()?180:110);}
   if(!active||id!==token)return;
   if(visual!==M.solved){stopShow();return;}
   if(!commit({...copy(a),shown:true}))return;
   showing=false;visual=stateOf(a);paintBoard();sync();$('hint').textContent=t('shown');
  }
  function next(){if(!active||busy||showing)return;if(onNext)return onNext(a);const n=fresh(a.round+Number(done(a)&&!a.assisted),random);if(!commit(n))return;selected='U';visual=stateOf(a);paintBoard();sync();$('hint').textContent=t('intro');}
  function reset(){if(!active||busy||showing)return;if(!commit({...copy(a),history:[],shown:false}))return;visual=stateOf(a);paintBoard();sync();$('hint').textContent=t('intro');}
  const sticker=e=>{const id=e.target.closest?.('[data-i]')?.dataset.i;return id===undefined?null:+id;};
  net.addEventListener('pointerdown',e=>{if(!active||opening()||busy||showing||done(a)||drag||e.isPrimary===false||e.button!==0)return;const i=sticker(e);if(i===null)return;drag={id:e.pointerId,i,x:e.clientX,y:e.clientY};net.setPointerCapture?.(e.pointerId);e.preventDefault();});
  net.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;const m=M.swipe(drag.i,e.clientX-drag.x,e.clientY-drag.y);if(m&&allowed(m))showMove(m);else mark();});
  function end(e,cancel=false){if(drag?.id!==e.pointerId)return;const d=drag;drag=null;mark();if(cancel){$('hint').textContent=t('intro');return;}const dx=e.clientX-d.x,dy=e.clientY-d.y,m=M.swipe(d.i,dx,dy);if(m)turn(m);else if(Math.hypot(dx,dy)<13)select(d.i);else $('hint').textContent=t('intro');}
  net.addEventListener('pointerup',e=>end(e));net.addEventListener('pointercancel',e=>end(e,true));net.addEventListener('lostpointercapture',e=>end(e,true));
  net.addEventListener('keydown',e=>{if(!active||busy||showing||done(a)||!['Enter',' '].includes(e.key))return;const i=sticker(e);if(i!==null){e.preventDefault();select(i);}});
  $('ccw').onclick=()=>turn(selected+"'");$('cw').onclick=()=>turn(selected);$('undo').onclick=()=>a.history.length&&turn(M.inverse(a.history.at(-1)),true);$('reset').onclick=reset;$('mix').onclick=next;
  $('solve').onclick=()=>showing?stopShow():done(a)?next():demonstrate();
  for(const el of tabs)el.onclick=()=>{if(active&&!busy&&!showing&&el.dataset.size!=='pyraminx')switchPuzzle?.(el.dataset.size==='2'?'2x2':'3x3');};
  for(const [id,axis] of [['layers','ULRB'],['tips','ulrb']])for(const f of axis)if(allowed(f))for(const suf of ['',"'"]){
   const el=doc.createElement('button'),m=f+suf;el.type='button';el.textContent=m;el.dataset.move=m;el.setAttribute('aria-label',word(m)+' '+t(suf?'anticlockwise':'clockwise'));el.onclick=()=>turn(m);$(id).append(el);keys.push(el);
  }
  if(!tips)$('tips').hidden=true;
  paintBoard();sync();if(dirty)commit(a);
  return {leave(){if(!active)return;if(dirty)commit(a);active=false;token++;cancelFlight?.();drag=null;mark();},snapshot:()=>copy(a)};
 }
 function open(stage){
  const t=words(stage.lang);let session;
  const three=typeof stage.switchPuzzle==='function';
  stage.page({title:t('title'),html:markup(t,three),on:{back:()=>{session?.leave();stage.leave();}}});
  const el=root.document.querySelector('.gamePage [data-unfolded-pyraminx]');if(!el)throw Error('Pyraminx Unfolded host missing');
  session=mount(el,{lang:stage.lang,switchPuzzle:three?p=>stage.switchPuzzle(p):undefined,load:()=>stage.load(),save:v=>stage.save(v),sound:()=>stage.moveSound?.(),reduce:()=>stage.reducedMotion});return session;
 }
 root.UnfoldedPyraminx=Object.freeze({fresh,restore,join,stateOf,done,solvePath,markup,words,mount,open,layout:Object.freeze({cells,outlines,offsets,viewBox}),palette});
})(globalThis);
