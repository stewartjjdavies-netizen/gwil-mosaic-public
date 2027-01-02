(function(root){
'use strict';
// Cube geometry and continuous sticker gestures from the approved Home design.
const ink=Object.freeze({red:'#fe7364',green:'#77e37a',yellow:'#ffe062',blue:'#40b4fd',orange:'#ff962f',white:'#fff'});
const cubeNames=Object.freeze({U:'yellow',R:'orange',F:'green',D:'white',L:'red',B:'blue'});
const makePalette=names=>Object.freeze(Object.fromEntries(Object.entries(names).map(([k,name])=>[k,name==='white'?'#d0d7df':ink[name]])));
const cubePaint=makePalette(cubeNames);
const faces='URFDLB',vectors=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
function geometry(n){
 if(n!==2&&n!==3)throw Error('size');
 const area=n*n,edge=n-1,solved=[...faces].map(f=>f.repeat(area)).join('');
 const tiles=vectors.flatMap((normal,i)=>{const up=vectors[i===0?5:i===3?2:0],right=cross(up,normal);
 return Array.from({length:area},(_,k)=>({normal,up,right,point:normal.map((x,j)=>edge*x+(2*(k%n)-edge)*right[j]+(edge-2*Math.floor(k/n))*up[j])}))});
 const keys=new Map(tiles.map((t,i)=>[t.point.join(',')+';'+t.normal.join(','),i])),maps=new Map();
 for(const m of faces+'xyz'+(n===3?'MES':'')){
  const slice='MES'.includes(m),spin='xyz'.includes(m),ax=vectors[faces.indexOf(spin?'RUF'['xyz'.indexOf(m)]:slice?'LDF'['MES'.indexOf(m)]:m)];
  const rot=v=>cross(v,ax).map((x,i)=>x+ax[i]*dot(ax,v)),map=[];
  tiles.forEach(({point,normal},i)=>{if(!spin&&dot(point,ax)!==(slice?0:edge)){map[i]=i;return}
   const at=keys.get(rot(point).join(',')+';'+rot(normal).join(','));if(at===undefined)throw Error('rotation map');map[at]=i});
  if(new Set(map).size!==tiles.length)throw Error('rotation permutation');maps.set(m,map)
 }
 function turn(s,m){if(typeof s!=='string'||s.length!==6*area||typeof m!=='string'||!maps.has(m[0])||!/^[A-Za-z][2']?$/.test(m))throw Error('move');
  const map=maps.get(m[0]);for(let count=m[1]==='2'?2:m[1]?3:1;count;count--)s=map.map(i=>s[i]).join('');return s}
 function replay(s,ms){return (typeof ms==='string'?ms.trim().split(/\s+/).filter(Boolean):ms).reduce(turn,s)}
 function completed(s){return s.length===6*area&&[...faces].every((_,i)=>s.slice(i*area,(i+1)*area)===s[i*area].repeat(area))}
 return {n,faces,tiles,solved,turn,replay,completed}
}
// Flat net: exact geometry, with the same colour convention as Home.
const MODELS={2:geometry(2),3:geometry(3)}, FACES='URFDLB', PAINT=cubePaint;
function netSwipe(model,i,dx,dy){
 if(Math.hypot(dx,dy)<12||Math.abs(Math.abs(dx)-Math.abs(dy))<Math.hypot(dx,dy)*.12)return '';
 const t=model.tiles[i];if(!t)return '';
 const tangent=Math.abs(dx)>Math.abs(dy)?t.right.map(x=>x*Math.sign(dx)):t.up.map(x=>-x*Math.sign(dy));
 const ax=cross(tangent,t.normal),d=dot(t.point,ax),f=model.faces[vectors.findIndex(v=>dot(v,ax)===1)];
 return d===0?{L:'M',R:"M'",D:'E',U:"E'",F:'S',B:"S'"}[f]:d>0?f:model.faces[vectors.findIndex(v=>dot(v,ax)===-1)]+"'";
}
const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
function moveMap(model,move){
 const ids=Array.from({length:model.tiles.length},(_,i)=>String.fromCharCode(65+i)).join('');
 return [...model.turn(ids,move)].map(c=>c.charCodeAt(0)-65);
}
// Compact neighbouring equal-face turns. The replay is an exact inverse, not claimed optimal.
function compact(ms){
 const out=[];for(const m of ms){
  if(out.at(-1)?.[0]!==m[0]){out.push(m);continue;}
  const old=out.pop(),q=x=>x.endsWith('2')?2:x.endsWith("'")?3:1,n=(q(old)+q(m))%4;
  if(n)out.push(m[0]+['','','2',"'"][n]);
 }return out;
}
function solvePath(a){return compact([...a.scramble,...a.history]).reverse().map(inverse);}
const limit=n=>n===2?7:9;
function newPuzzle(n,round=0,random=Math.random){
 const model=MODELS[n],length=Math.min(limit(n),(n===2?3:4)+round),scramble=[];
 // No consecutive moves about the same axis; all positions come from legal turns.
 const axes={U:0,D:0,R:1,L:1,F:2,B:2};
 for(let i=0;i<length;i++){
  const last=scramble.at(-1),faces=[...FACES].filter(f=>!last||axes[f]!==axes[last[0]]);
  scramble.push(faces[Math.floor(random()*faces.length)]+(random()<.5?"'":""));
 }
 if(model.completed(model.replay(model.solved,scramble)))scramble.push('R');
 return {n,round:Math.min(round,limit(n)),scramble,history:[],assisted:false,shown:false};
}
const stateOf=a=>a.shown?MODELS[a.n].solved:MODELS[a.n].replay(MODELS[a.n].solved,[...a.scramble,...a.history]);
const done=a=>MODELS[a.n].completed(stateOf(a));
const legal=(m,n)=>typeof m==='string'&&new RegExp(n===2?"^[URFDLB][2']?$":"^[URFDLBMES][2']?$").test(m);
const fresh=()=>({version:1,size:2,attempts:{}});
function restore(raw,level=0){
 const data=fresh();if(!raw||raw.version!==1)return data;
 if(raw.size===2||raw.size===3)data.size=raw.size;
 for(const n of [2,3]){
  const a=raw.attempts?.[n];
  if(!a||a.n!==n||!Number.isInteger(a.round)||a.round<0||a.round>limit(n)||
    !Array.isArray(a.scramble)||a.scramble.length<1||a.scramble.length>limit(n)+1||
    !a.scramble.every(m=>legal(m,n)&&(level===5||FACES.includes(m[0])))||!Array.isArray(a.history)||
    !a.history.every(m=>legal(m,n))||typeof a.assisted!=='boolean'||typeof a.shown!=='boolean'||
    (a.shown&&!a.assisted))continue;
  if(MODELS[n].completed(MODELS[n].replay(MODELS[n].solved,a.scramble)))continue;
  data.attempts[n]={n,round:a.round,scramble:[...a.scramble],history:[...a.history],assisted:a.assisted,shown:a.shown};
 }return data;
}
// Each size has its own round and history. Keep local work in progress,
// then incoming work in progress, then the best completed round.
function join(mine,theirs){
 const a=restore(mine),b=restore(theirs),attempts={};
 for(const n of [2,3]){
  const x=a.attempts[n],y=b.attempts[n];
  if(!x&&!y)continue;
  const better=y&&x&&(y.round>x.round||(y.round===x.round&&x.assisted&&!y.assisted));
  attempts[n]=!x||(done(x)&&y&&(!done(y)||better))?y:x;
 }
 if(!Object.keys(attempts).length)return null;
 const size=a.attempts[a.size]?a.size:b.attempts[b.size]?b.size:attempts[2]?2:3;
 return {version:1,size,attempts};
}
const W={
 conflict:'Progress changed in another tab. Reload the saved game to carry on.|Newidiodd cynnydd mewn tab arall. Ail-lwytha’r gêm a gadwyd i ddal ati.|El progreso cambió en otra pestaña. Recarga la partida guardada para continuar.|另一标签页已更新进度。重新加载已保存的游戏以继续。|別のタブで進行状況が変わりました。保存されたゲームを再読み込みしてください。',
 reload:'Reload saved game|Ail-lwytho’r gêm a gadwyd|Recargar partida guardada|重新加载游戏|保存されたゲームを再読み込み',
 title:'Unfolded|Dadblygu|Desplegado|展开魔方|アンフォールド',
 pyraminx:'Pyraminx|Pyraminx|Pyraminx|金字塔魔方|ピラミンクス',
 intro:'Swipe the stickers. Make all six faces a single colour.|Llithrwch y sticeri. Gwnewch bob un o’r chwe wyneb yn un lliw.|Desliza las pegatinas. Deja las seis caras de un solo color.|滑动色块，让六个面各自成为单一颜色。|ステッカーをスワイプして、6面をそれぞれ1色にそろえよう。',
 moves:'Moves|Symudiadau|Movimientos|步数|手数',undo:'Undo|Dadwneud|Deshacer|撤销|元に戻す',
 reset:'Start again|Dechrau eto|Reiniciar|重新开始|やり直す',solve:'Show solve|Dangos y datrysiad|Mostrar solución|演示解法|解き方を見る',
 stop:'Stop|Stopio|Detener|停止|停止',next:'Next cube|Ciwb nesaf|Siguiente cubo|下一个魔方|次のキューブ',
 mix:'New cube|Ciwb newydd|Nuevo cubo|新魔方|新しいキューブ',solved:'Solved!|Wedi’i ddatrys!|¡Resuelto!|完成！|完成！',
 shown:'Solution shown|Dangoswyd y datrysiad|Solución mostrada|已演示解法|解法を表示しました',
 showing:'Watch the cube unfold|Gwyliwch y ciwb yn datblygu|Mira cómo se despliega|观看魔方变化|キューブの動きを見よう',
 choose:'Tap a face to turn it.|Tapiwch wyneb i’w droi.|Toca una cara para girarla.|点击一个面来转动。|面をタップして回転。',
 clockwise:'Clockwise|Clocwedd|Horario|顺时针|時計回り',anticlockwise:'Anticlockwise|Gwrthglocwedd|Antihorario|逆时针|反時計回り',
 buttons:'Move buttons|Botymau symud|Botones de giro|转动按钮|回転ボタン',
 U:'Top|Brig|Arriba|上|上',R:'Right|De|Derecha|右|右',F:'Front|Blaen|Frente|前|前',
 D:'Bottom|Gwaelod|Abajo|下|下',L:'Left|Chwith|Izquierda|左|左',B:'Back|Cefn|Atrás|后|後',
 M:'Middle|Canol|Central|中层|中段',E:'Middle|Canol|Central|中层|中段',S:'Middle|Canol|Central|中层|中段',
 yellow:'Yellow|Melyn|Amarillo|黄色|黄',orange:'Orange|Oren|Naranja|橙色|オレンジ',green:'Green|Gwyrdd|Verde|绿色|緑',white:'White|Gwyn|Blanco|白色|白',red:'Red|Coch|Rojo|红色|赤',blue:'Blue|Glas|Azul|蓝色|青',
 storage:'Progress could not be saved.|Ni ellid cadw cynnydd.|No se pudo guardar el progreso.|无法保存进度。|進行状況を保存できません。'
};
const colourNames={U:'yellow',R:'orange',F:'green',D:'white',L:'red',B:'blue'};
const CSS=`
[data-unfolded]{width:100%;min-width:0;max-width:540px;margin:auto;display:grid;gap:12px;color:#191b20;text-align:left;font:inherit}
[data-unfolded] *{box-sizing:border-box}
#solo#solo#solo [data-unfolded] button{font:inherit;font-weight:700;min-height:44px;min-width:0;border:0;border-radius:13px;cursor:pointer;touch-action:manipulation;color:#191b20;background:#fff;padding:7px 9px;box-shadow:none;text-transform:none}
#solo#solo#solo [data-unfolded] button:disabled{opacity:.42;cursor:default}
#solo#solo#solo [data-unfolded] button:focus-visible,[data-unfolded] [tabindex]:focus-visible{outline:3px solid #2476ae;outline-offset:2px}
[data-unfolded] .uf-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#d8eefb;padding:4px;border-radius:15px}
[data-unfolded] .uf-tabs[data-three]{grid-template-columns:minmax(0,1fr) minmax(0,1fr) max-content}
#solo#solo#solo [data-unfolded] .uf-tabs[data-three] button{white-space:nowrap;padding-inline:5px}
#solo#solo#solo [data-unfolded] .uf-tabs button{background:transparent}
#solo#solo#solo [data-unfolded] .uf-tabs button[aria-pressed=true]{background:#fff;box-shadow:0 1px 4px #00000012}
[data-unfolded] .uf-panel{background:white;border-radius:20px;padding:12px 7px 14px}
[data-unfolded] .uf-status{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:0 8px 8px;font-size:13px}
[data-unfolded] .uf-status b{font-size:20px;letter-spacing:-.5px}
[data-unfolded] .uf-net{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(3,auto);gap:5px;isolation:isolate;margin:4px 0 12px;user-select:none;-webkit-user-select:none}
[data-unfolded] .uf-face{aspect-ratio:1;min-width:0;position:relative;border-radius:7px;padding:2px;display:grid;gap:3px;grid-template-columns:repeat(var(--n),minmax(0,1fr));grid-template-rows:repeat(var(--n),minmax(0,1fr));touch-action:none;outline:2px solid transparent;outline-offset:0}
[data-unfolded] .uf-face.selected{outline-color:#80bce4}
[data-unfolded] .uf-face[data-face=U]{grid-area:1/2}
[data-unfolded] .uf-face[data-face=L]{grid-area:2/1}
[data-unfolded] .uf-face[data-face=F]{grid-area:2/2}
[data-unfolded] .uf-face[data-face=R]{grid-area:2/3}
[data-unfolded] .uf-face[data-face=B]{grid-area:2/4}
[data-unfolded] .uf-face[data-face=D]{grid-area:3/2}
[data-unfolded] .uf-sticker{border-radius:12%;min-width:0;min-height:0;touch-action:none;box-shadow:inset 0 0 0 1px #00000009}
[data-unfolded] .uf-sticker.moving{opacity:0}
[data-unfolded] .uf-sticker.mark{outline:2px solid #2476ae;outline-offset:-2px}
[data-unfolded] .uf-flight{position:absolute;z-index:6;pointer-events:none;border-radius:12%;box-shadow:0 2px 6px #0002}
[data-unfolded] .uf-hint{font-size:12px;text-align:center;min-height:33px;margin:0;padding:0 8px 5px;color:#4b5560}
[data-unfolded] .uf-turn,[data-unfolded] .uf-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#solo#solo#solo [data-unfolded] .uf-turn button{background:#eaf7ff;font-size:13px}
#solo#solo#solo [data-unfolded] .uf-actions button{font-size:13px}
#solo#solo#solo [data-unfolded] button.uf-primary{background:#191b20;color:white;width:100%;min-height:48px;border-radius:100px}
[data-unfolded] .uf-extra{background:#fff;border-radius:15px;padding:0 10px 10px;font-size:13px}
[data-unfolded] .uf-extra summary{cursor:pointer;min-height:44px;display:flex;align-items:center;justify-content:space-between;font-weight:700}
[data-unfolded] .uf-extra summary::after{content:'＋'}[data-unfolded] .uf-extra[open] summary::after{content:'−'}
[data-unfolded] .uf-keys{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
#solo#solo#solo [data-unfolded] .uf-keys button{min-height:44px;background:#eaf7ff;font-size:13px;border-radius:8px}
[data-unfolded] .uf-keys+.uf-keys{margin-top:6px}
[data-unfolded] [hidden]{display:none!important}
[data-unfolded] .uf-warning{font-size:12px;margin:0}
@media(max-width:360px){[data-unfolded] .uf-net{gap:3px}[data-unfolded] .uf-face{gap:2px;padding:1px}[data-unfolded] .uf-panel{padding-inline:5px}}
`;
const language=lang=>Math.max(0,['en','cy','es','zh','ja'].indexOf(String(lang||'en').toLowerCase().split('-')[0]));
const words=lang=>k=>W[k].split('|')[language(lang)];
// The first two tabs keep their original order. The third uses the same
// control when the host can switch to the separately saved Pyraminx.
const tabs=(t,three=false)=>`<div class="uf-tabs"${three?' data-three':''} aria-label="${t('title')}"><button data-size="2">2 × 2</button><button data-size="3">3 × 3</button>${three?'<button data-size="pyraminx">'+t('pyraminx')+'</button>':''}</div>`;
const markup=(t,three=false)=>`<style>${CSS}</style><div data-unfolded>
 ${tabs(t,three)}
 <section class="uf-panel"><div class="uf-status"><span>${t('moves')} <b data-part="count">0</b></span><span data-part="state" role="status" aria-live="polite"></span></div>
 <div class="uf-net" data-part="net" aria-label="${t('title')}"></div>
 <p class="uf-hint" data-part="hint">${t('intro')}</p><div class="uf-turn"><button data-part="ccw"></button><button data-part="cw"></button></div></section>
 <div class="uf-actions"><button data-part="undo">↶ ${t('undo')}</button><button data-part="reset">${t('reset')}</button></div>
 <button class="uf-primary" data-part="solve">${t('solve')}</button>
 <button data-part="mix">${t('mix')}</button>
 <details class="uf-extra"><summary>${t('buttons')}</summary><div class="uf-keys" data-part="keys"></div><div class="uf-keys" data-part="slices"></div></details>
 <p class="uf-warning" data-part="warning" hidden>${t('storage')}</p></div>`;
function mount(container,{level=0,onNext,onSync,opening=()=>false,lang='en',puzzle,switchPuzzle,onConflict,load=()=>null,save=()=>true,random=Math.random,reduce=()=>root.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false,sleep=ms=>new Promise(r=>setTimeout(r,ms))}={}){
 const names=level?{...colourNames,U:'white',D:'yellow',R:'red',L:'orange'}:colourNames;
 const PAINT=level?makePalette(names):cubePaint;
 const allowed=m=>!level||level===5||!m||!('MES'.includes(m[0]));
 const t=words(lang);let raw;try{raw=load()}catch{raw=null}
 const data=restore(raw,level);
 // Home selects the starting size; it must not erase either saved attempt.
 if(puzzle==='2x2'||puzzle==='3x3')data.size=puzzle==='2x2'?2:3;
 const $=k=>container.querySelector('[data-part="'+k+'"]'),doc=container.ownerDocument||root.document,net=$('net');
 let active=true,busy=false,showing=false,token=0,els=[],selected='F',drag=null,visual='',flights=[],frameAnims=[];
 const attempt=()=>data.attempts[data.size],model=()=>MODELS[data.size];
 // Keep each baseline with the board the player actually saw. A save
 // of the other size must never acknowledge changes to this one.
 const slot=(state,n)=>JSON.stringify(state?.attempts?.[n]);
 const seen={2:slot(raw,2),3:slot(raw,3)};
 const store=()=>{
  if(!active)return false;
  const n=data.size;
  let ok=false;
  try{
   const now=load();
   if((now?.version!=null&&now.version!==1)||slot(now,n)!==seen[n]){
    active=false;token++;clearFlights();
    if(onConflict)onConflict(n);
    else{$('warning').textContent=t('conflict');$('warning').hidden=false}
    return false;
   }
   const next={...now,version:1,size:n,attempts:{...now?.attempts,[n]:attempt()}};
   ok=save(JSON.parse(JSON.stringify(next)))!==false;
   if(ok)seen[n]=slot(next,n);
  }catch{}
  $('warning').hidden=ok;
  return true;
 };
 function getAttempt(){if(!attempt())data.attempts[data.size]=newPuzzle(data.size,0,random);visual=stateOf(attempt());}
 function paint(s=visual){els.forEach((el,i)=>{el.style.background=PAINT[s[i]];el.setAttribute('aria-label',t(names[s[i]]));el.classList.remove('moving','mark')});}
 function sync(){
  const a=attempt(),finished=done(a),locked=busy||showing;
  $('count').textContent=a.history.length;$('state').textContent=showing?t('showing'):finished?t(a.assisted?'shown':'solved'):'';
  $('undo').disabled=locked||finished||!a.history.length;$('reset').disabled=locked||(!a.history.length&&!a.assisted&&!a.shown);
  $('mix').disabled=locked||finished;$('mix').hidden=finished;
  $('solve').disabled=busy&&!showing;$('solve').textContent=showing?t('stop'):finished?t('next'):t('solve');
  $('ccw').textContent='↶ '+t(selected);$('cw').textContent=t(selected)+' ↷';$('ccw').setAttribute('aria-label',t(selected)+' '+t('anticlockwise'));$('cw').setAttribute('aria-label',t(selected)+' '+t('clockwise'));
  container.querySelectorAll('[data-size]').forEach(el=>{el.setAttribute('aria-pressed',String(+el.dataset.size===data.size));el.disabled=locked});
  container.querySelectorAll('[data-move],[data-part="ccw"],[data-part="cw"]').forEach(el=>el.disabled=locked||finished);
  net.querySelectorAll('.uf-face').forEach(el=>el.classList.toggle('selected',el.dataset.face===selected));
  onSync?.(a,finished,locked,showing);
 }
 function board(){
  net.replaceChildren();els=[];net.style.setProperty('--n',data.size);
  for(const f of FACES){const face=doc.createElement('div');face.className='uf-face';face.dataset.face=f;face.tabIndex=0;face.setAttribute('role','group');face.setAttribute('aria-label',t(f));
   for(let k=0;k<data.size**2;k++){const el=doc.createElement('div'),i=FACES.indexOf(f)*data.size**2+k;el.className='uf-sticker';el.dataset.i=i;face.append(el);els[i]=el;}net.append(face);}
  paint();sync();$('slices').hidden=data.size===2||!allowed('M');
 }
 function clearFlights(){frameAnims.forEach(a=>a.cancel());frameAnims=[];flights.forEach(e=>e.remove());flights=[];els.forEach(e=>e.classList.remove('moving','mark'));}
 async function animate(m,id){
  const old=visual,next=model().turn(old,m);
  if(!reduce()&&typeof els[0]?.animate==='function'){
   const rect=net.getBoundingClientRect(),map=moveMap(model(),m),promises=[];
   map.forEach((src,dst)=>{if(src===dst)return;const from=els[src].getBoundingClientRect(),to=els[dst].getBoundingClientRect(),ghost=doc.createElement('div');ghost.className='uf-flight';
    Object.assign(ghost.style,{left:from.left-rect.left+'px',top:from.top-rect.top+'px',width:from.width+'px',height:from.height+'px',background:PAINT[old[src]]});
    net.append(ghost);flights.push(ghost);els[dst].classList.add('moving');
    const anim=ghost.animate([{transform:'translate(0,0)'},{transform:'translate('+(to.left-from.left)+'px,'+(to.top-from.top)+'px)'}],{duration:230,easing:'cubic-bezier(.2,.65,.3,1)',fill:'forwards'});
    frameAnims.push(anim);promises.push(anim.finished.catch(()=>{}));
   });await Promise.all(promises);
  }
  if(!active||id!==token)return false;clearFlights();visual=next;paint();return true;
 }
 function showMove(m){$('hint').textContent=m+' · '+t(m[0]);}
 function highlight(m){els.forEach(e=>e.classList.remove('mark'));if(m)moveMap(model(),m).forEach((src,dst)=>{if(src!==dst)els[src].classList.add('mark')});}
 async function turn(m,undo=false){
  if(!active||busy||showing||done(attempt())||opening()||!allowed(m)||!legal(m,data.size))return;
  drag=null;busy=true;const id=++token,a=attempt();
  if(FACES.includes(m[0]))selected=m[0];
  // Commit before the animation, so closing midway does not lose an accepted move.
  if(undo)a.history.pop();else a.history.push(m);
  if(!store())return;
  showMove(m);sync();highlight('');await animate(m,id);
  if(!active||id!==token)return;busy=false;sync();
 }
 function stopShow(){
  if(!showing)return;token++;showing=false;busy=false;clearFlights();visual=stateOf(attempt());paint();sync();$('hint').textContent=t('intro');
 }
 async function demonstrate(){
  if(!active||busy||showing||done(attempt()))return;
  const a=attempt(),path=solvePath(a),id=++token;
  a.assisted=true;if(!store())return;showing=true;drag=null;sync();
  // Demonstration is a transaction: until the last animation, the stored board remains
  // the original playable attempt. Back/stop safely return to that position.
  for(const m of path){if(!active||id!==token)return;showMove(m);if(!await animate(m,id))return;await sleep(reduce()?200:110);}
  if(!active||id!==token)return;
  if(!model().completed(visual)){stopShow();return;}
  a.shown=true;showing=false;visual=stateOf(a);if(!store())return;paint();sync();$('hint').textContent=t('shown');
 }
 function next(){
  if(onNext)return onNext(attempt());
  const a=attempt();
  data.attempts[data.size]=newPuzzle(data.size,a.round+Number(done(a)&&!a.assisted),random);
  selected='F';getAttempt();board();if(!store())return;$('hint').textContent=t('intro');
 }
 function switchSize(n){if(busy||showing||!MODELS[n]||n===data.size)return;data.size=n;selected='F';drag=null;getAttempt();board();if(!store())return;$('hint').textContent=t('intro');}
 function reset(){if(busy||showing)return;const a=attempt();a.history=[];a.shown=false;/* Revealing a solution remains assisted until a new puzzle. */visual=stateOf(a);paint();sync();if(!store())return;$('hint').textContent=t('intro');}
 function select(f){selected=f;sync();$('hint').textContent=onSync?t(f):t('choose');}
 net.addEventListener('pointerdown',e=>{if(!active||opening()||busy||showing||done(attempt())||drag||e.button!==0)return;const sticker=e.target.closest('.uf-sticker'),face=e.target.closest('.uf-face');if(!face)return;drag={id:e.pointerId,i:sticker?+sticker.dataset.i:null,f:face.dataset.face,x:e.clientX,y:e.clientY};net.setPointerCapture(e.pointerId);e.preventDefault();});
 net.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId||drag.i===null)return;const m=netSwipe(model(),drag.i,e.clientX-drag.x,e.clientY-drag.y);highlight(allowed(m)?m:'');if(m&&allowed(m))showMove(m);});
 function end(e,cancel=false){if(drag?.id!==e.pointerId)return;const d=drag;drag=null;highlight('');if(cancel){$('hint').textContent=t('intro');return;}const dx=e.clientX-d.x,dy=e.clientY-d.y,m=d.i===null?'':netSwipe(model(),d.i,dx,dy);if(m)turn(m);else if(Math.hypot(dx,dy)<12)select(d.f);else $('hint').textContent=t('intro');}
 net.addEventListener('pointerup',e=>end(e));net.addEventListener('pointercancel',e=>end(e,true));net.addEventListener('lostpointercapture',e=>end(e,true));
 net.addEventListener('keydown',e=>{if(busy||showing)return;const f=e.target.closest('.uf-face')?.dataset.face;if(f&&['Enter',' '].includes(e.key)){e.preventDefault();select(f)}});
 container.querySelectorAll('[data-size]').forEach(el=>el.onclick=()=>{if(el.dataset.size==='pyraminx'){if(active&&!busy&&!showing)switchPuzzle?.('pyraminx');}else switchSize(+el.dataset.size);});
 $('ccw').onclick=()=>turn(selected+"'");$('cw').onclick=()=>turn(selected);$('undo').onclick=()=>{if(attempt().history.length)turn(inverse(attempt().history.at(-1)),true);};$('reset').onclick=reset;$('mix').onclick=()=>{if(!busy&&!showing)next();};
 $('solve').onclick=()=>showing?stopShow():done(attempt())?next():demonstrate();
 for(const [id,moves] of [['keys',FACES],['slices','MES']])for(const f of moves)if(allowed(f))for(const suf of ['',"'"]){const el=doc.createElement('button'),m=f+suf;el.textContent=m;el.dataset.move=m;el.setAttribute('aria-label',t(f)+' '+t(suf?'anticlockwise':'clockwise'));el.onclick=()=>turn(m);$(id).append(el);}
 container.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const f=e.key.toUpperCase();if(f.length===1&&(FACES+(data.size===3?'MES':'')).includes(f)){e.preventDefault();turn(f+(e.shiftKey?"'":''));}});
 getAttempt();board();if(!level)store();
 return {leave(){if(!active)return;if(seen[data.size]!==slot(data,data.size))store();active=false;token++;clearFlights();},snapshot:()=>JSON.parse(JSON.stringify(data))};
}
function open(stage){
 const t=words(stage.lang);let session;
 const three=!!root.UnfoldedPyraminx&&typeof stage.switchPuzzle==='function';
 function show(puzzle){
  stage.page({title:t('title'),html:markup(t,three),on:{back:()=>stage.leave()}});
  const el=root.document.querySelector('.gamePage [data-unfolded]');if(!el)throw Error('Unfolded host missing');
  session=mount(el,{lang:stage.lang,puzzle,switchPuzzle:three?p=>stage.switchPuzzle(p):undefined,load:()=>stage.load(),save:v=>stage.save(v),
   onConflict(n){
    stage.page({title:t('title'),html:'<div class="panel" role="alert">'+t('conflict')+'</div><button type="button" class="pill" data-act="reload">'+t('reload')+'</button>',
     on:{back:()=>stage.leave(),reload:()=>show(n===2?'2x2':'3x3')}});
   }});
 }
 show(stage.puzzle);
 return {leave:()=>session?.leave(),snapshot:()=>session?.snapshot()};
}
root.Unfolded=Object.freeze({MODELS,netSwipe,moveMap,inverse,compact,solvePath,newPuzzle,stateOf,done,restore,join,markup,words,mount,tabs,css:CSS,palette:ink});
// Retain the original shared 3×3/2×2 save and its join unchanged.
// The host assigns the new Pyraminx its own puzzle-specific slot.
const pyra=root.UnfoldedPyraminx;
root.CubeGames?.add({id:'unfolded',tint:{page:'#eaf7ff',tile:'#b2dfff',strong:'#40b4fd'},
 puzzles:pyra?['3x3','2x2','pyraminx']:['3x3','2x2'],
 open:stage=>root.UnfoldedLevels?root.UnfoldedLevels.open(stage):stage.puzzle==='pyraminx'?pyra?.open(stage):open(stage),
 join:(mine,theirs,puzzle='3x3')=>root.UnfoldedLevels?root.UnfoldedLevels.join(mine,theirs,puzzle):puzzle==='pyraminx'?pyra?.join(mine,theirs)??null:join(mine,theirs)});
})(globalThis);
