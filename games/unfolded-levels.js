// All three puzzles use the same level picker, saved-level policy and opening.
// The original engines still own turning, Undo and exact solution playback.
(function(root){
'use strict';
const C=root.Unfolded,P=root.UnfoldedPyraminx;
const levels=[1,2,3,4,5];
const py=p=>p==='pyraminx',size=p=>Number(p[0]),engine=p=>py(p)?P:C;
const W={
 level:'Level|Lefel|Nivel|关卡|レベル',levels:'Levels|Lefelau|Niveles|关卡|レベル',
 expert:'Expert|Arbenigwr|Experto|专家|上級',
 legacy:'Continue previous game|Parhau â’r gêm flaenorol|Continuar partida anterior|继续之前的游戏|前のゲームを続ける',
 carry:'Carry on|Dal ati|Continuar|继续|続ける',
 replay:'Replay opening|Ailchwarae’r agoriad|Repetir apertura|重播展开过程|展開をもう一度見る',
 next:'Next level|Lefel nesaf|Siguiente nivel|下一关|次のレベル',
 again:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
 first:'Tap R′ to put the stripe back.|Tapia R′ i roi’r stribed yn ôl.|Toca R′ para devolver la franja a su sitio.|点按 R′ 还原这一列。|R′で列を元に戻そう。',
 two:'Find the yellow stripe on green.|Chwilia am y stribed melyn ar y gwyrdd.|Busca la franja amarilla sobre el verde.|找出绿色面上的黄色条纹。|緑の面の黄色い列を探そう。',
 three:'Match each side to its centre.|Cyfateba bob ochr i’w chanol.|Haz coincidir cada cara con su centro.|让每一面与中心颜色一致。|各面を中央の色にそろえよう。',
 triangle:'Watch the outlined triangles. Tap R′.|Gwylia’r trionglau wedi’u hamlinellu. Tapia R′.|Fíjate en los triángulos marcados. Toca R′.|观察描边的三角形，点按 R′。|枠の付いた三角形を見て、R′を押そう。',
 tips:'Lowercase turns just the tip.|Mae llythyren fach yn troi’r pwynt yn unig.|Las minúsculas giran solo la punta.|小写字母只转动尖角。|小文字で先端だけを回せます。',
 layers:'Turn the corners to match all four faces.|Tro’r corneli i baru pob un o’r pedwar wyneb.|Gira las esquinas para completar las cuatro caras.|转动角块，让四面各自同色。|角を回して4面をそろえよう。',
 slices:'M, E and S turn the middle layers.|Mae M, E ac S yn troi’r haenau canol.|M, E y S giran las capas centrales.|M、E 和 S 转动中间层。|M・E・Sで中段を回せます。',
 turns:'Starting turns|Troadau cychwynnol|Giros iniciales|打乱步数|初期の手数',
 guide:'Guided first turn|Tro cyntaf gyda chymorth|Primer giro guiado|引导第一步|最初の一手をガイド',
 previous:'Previous game|Gêm flaenorol|Partida anterior|之前的游戏|前のゲーム'
};
const words=lang=>k=>W[k].split('|')[Math.max(0,['en','cy','es','zh','ja'].indexOf(String(lang).split('-')[0]))];
const lengths={'3x3':[1,2,3,5,9],'2x2':[1,2,3,5,7],pyraminx:[1,2,3,5,8]};
const key=(p,l)=>p+'-'+l;
function allowed(p,l,m){return !l||(py(p)?l>=4||m===m.toUpperCase():l===5||!/[MES]/.test(m))}
function generate(p,l,random=Math.random){
 const n=size(p),a=py(p)?P.fresh(0,random):C.newPuzzle(n,0,random);
 const count=lengths[p][l-1],axes=py(p)?['U','L','R','B']:['UD','RL','FB'];

 do{
  let last='',path=[];
  for(let i=0;i<count;i++){
   let options=axes.filter(x=>x!==last);
   const axis=options[Math.floor(random()*options.length)];
   let f=axis[Math.floor(random()*axis.length)];last=axis;
   if(py(p)&&l>=4&&(i===count-1||l===5&&i===2))f=f.toLowerCase();
   if(p==='3x3'&&l===5&&i===3)f=['E','M','S'][axes.indexOf(axis)];
   path.push(l===1?'R':f+(random()<.5?"'":''));
  }
  a.scramble=path;
 }while(engine(p).done(a));
 return a;
}
// A legacy attempt remains at its original address. Level attempts sit beside
// it. The game's host stores both square sizes under the same top-level key.
function valid(p,l,value){
 if(!value)return null;
 const n=size(p),a=py(p)?P.restore(value,l):C.restore({version:1,attempts:{[n]:value}},l).attempts[n];
 if(!a)return null;
 if(l&&(a.scramble.length!==lengths[p][l-1]||l===1&&a.scramble[0]!=='R'||![...a.scramble,...a.history].every(m=>allowed(p,l,m))))return null;
 return a;
}
function read(raw,p,l){
 if(raw?.version!==1)return null;
 return valid(p,l,l?raw.levels?.[key(p,l)]:py(p)?raw:raw.attempts?.[size(p)]);
}
// The tick records an unassisted finish, separately from the current board.
// Also recognise saves made before the tick was stored separately.
const earned=(p,a)=>!!a&&!a.assisted&&engine(p).done(a);
const cleared=(raw,p,l,a)=>raw?.version===1&&raw.cleared?.[key(p,l)]===true||earned(p,a);
function put(raw,p,l,a){
 const out={...raw,version:1};
 if(l){
  const id=key(p,l);
  out.levels={...out.levels,[id]:a};
  if(earned(p,a)||cleared(raw,p,l,read(raw,p,l)))out.cleared={...out.cleared,[id]:true};
 }
 else if(py(p))Object.assign(out,a);
 else {out.size=size(p);out.attempts={...out.attempts,[size(p)]:a}}
 return out;
}
function choose(p,l,x,y){
 if(!x||!y)return x||y;
 const done=engine(p).done,dx=done(x),dy=done(y);
 if(dx&&dy)return x.assisted&&!y.assisted?y:x;
 if(!dx&&!dy)return x;
 // Level 1 is always R. Higher levels can have a different game in progress.
 const same=l===1||(py(p)?x.id===y.id:x.scramble.join(' ')===y.scramble.join(' '));
 return dx===same?x:y;
}
function join(a,b,p){
 const legacy=engine(p).join(a,b),saved={},ticks={};
 for(const kind of py(p)?['pyraminx']:['2x2','3x3'])for(const l of levels){
  const x=read(a,kind,l),y=read(b,kind,l),id=key(kind,l);
  if(!x&&!y)continue;
  saved[id]=choose(kind,l,x,y);
  if(cleared(a,kind,l,x)||cleared(b,kind,l,y))ticks[id]=true;
 }
 return Object.keys(saved).length?{...legacy,version:1,levels:saved,cleared:ticks}:legacy;
}
// The canvas is a temporary copy of the live sticker polygons. In the flat
// frame every corner is exactly at its DOM position. Hinges share their axes.
function opening(box,p,reduce,finish){
 const net=box.querySelector('[data-part=net]'),rect=net.getBoundingClientRect(),w=rect.width,h=rect.height;
 const canvas=document.createElement('canvas'),scale=Math.min(3,root.devicePixelRatio||1);
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const ctx=canvas.getContext('2d');ctx.scale(scale,scale);
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8';
 canvas.setAttribute('aria-hidden','true');net.parentElement.append(canvas);
 const pts=[],faces={},tri=py(p);
 if(tri){
  const matrix=net.getScreenCTM();
  for(const c of P.layout.cells){
   const el=net.querySelector('[data-i="'+c.id+'"]');
   pts.push({f:c.face,color:el.getAttribute('fill'),points:c.points.map(([x,y])=>{
    const v=new DOMPoint(x,y).matrixTransform(matrix);return [v.x-rect.left,v.y-rect.top];
   })});
  }
 }else{
  for(const face of net.querySelectorAll('.uf-face')){
   const f=face.dataset.face,b=face.getBoundingClientRect();faces[f]=[b.x-rect.left,b.y-rect.top,b.width];
   for(const el of face.querySelectorAll('.uf-sticker')){
    const a=el.getBoundingClientRect(),x=a.x-rect.x,y=a.y-rect.y;
    pts.push({f,color:el.style.backgroundColor,points:[[x,y],[x+a.width,y],[x+a.width,y+a.height],[x,y+a.height]]});
   }
  }
 }
 const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
 const rot=([x,y],a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
 function frame(t){
  const k=1-smooth(t),polys=[];
  const [fx,fy,s]=faces.F||[0,0,0],cx=fx+s/2,cy=fy+s/2;
  const v=tri?net.viewBox.baseVal:null,unit=tri?Math.min(w/v.width,h/v.height):1;
  const a=k*Math.PI/2,dihedral=k*Math.acos(-1/3);
  function fold(f,[x,y]){
   let z=0;
   if(tri){
    x-=w/2;y-=h/2;
    const off=P.layout.offsets[f];
    x-=off[0]*unit*k;y-=off[1]*unit*k;
    // The centroid of the central, inverted triangle in this viewBox.
    const mid=(200*Math.sqrt(3)-v.y-v.height/2)*unit;
    y-=mid;
    if(f!==3){
     const nx=off[0]/22,ny=off[1]/22;
     const d=x*nx+y*ny-50*Math.sqrt(3)*unit;
     x+=nx*d*(Math.cos(dihedral)-1);y+=ny*d*(Math.cos(dihedral)-1);z=-d*Math.sin(dihedral);
    }
    z+=k*60*unit;
    // Stand the tetrahedron on a horizontal base and look down slightly.
    [x,y]=rot([x,y],k*Math.PI/3);
    [y,z]=rot([y,z],k*Math.asin(1/3));
    [x,z]=rot([x,z],k*.96);[y,z]=rot([y,z],-k*.24);
    return [x+w/2,y+h/2+mid*(1-k),z];
   }
   const gap=faces.R[0]-fx-s;
   x-=cx;y-=cy;
   if(f==='R'||f==='B'){
    x-=gap*k*(f==='B'?2:1);
    if(f==='B'){[x,z]=rot([x-1.5*s,z],-a);x+=1.5*s}
    [x,z]=rot([x-s/2,z],-a);x+=s/2;
   }else if(f==='L'){[x,z]=rot([x+s/2+gap*k,z],a);x-=s/2}
   else if(f==='U'){[y,z]=rot([y+s/2+gap*k,z],a);y-=s/2}
   else if(f==='D'){[y,z]=rot([y-s/2-gap*k,z],-a);y+=s/2}
   z+=s*k/2;
   [x,z]=rot([x,z],.62*k);[y,z]=rot([y,z],-.47*k);
   return [x+cx+(w/2-cx)*k,y+cy,z];
  }
  for(const item of pts){
   const corners=item.points.map(v=>fold(item.f,v));
   polys.push({...item,corners,z:corners.reduce((s,v)=>s+v[2],0)/corners.length});
  }
  const all=polys.flatMap(a=>a.corners),xs=all.map(c=>c[0]),ys=all.map(c=>c[1]);
  const left=Math.min(...xs),top=Math.min(...ys),right=Math.max(...xs),bottom=Math.max(...ys);
  const zoom=Math.min(1+k*(tri ? .49 : .7),(w-1)/(right-left),(h-1)/(bottom-top));
  const dx=(w-(right+left)*zoom)*.5,dy=(h-(bottom+top)*zoom)*.5;
  ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(dx,dy);ctx.scale(zoom,zoom);
  ctx.lineJoin='round';
  // Draw complete faces in depth order so the rear stickers never shine
  // through the gaps in the visible ones.
  const groups=new Map();
  for(const poly of polys){if(!groups.has(poly.f))groups.set(poly.f,[]);groups.get(poly.f).push(poly)}
  const depth=g=>g.reduce((total,poly)=>total+poly.z,0)/g.length;
  for(const g of [...groups.values()].sort((a,b)=>depth(a)-depth(b))){
   const colour='#191b20';
   for(const pass of [0,1])for(const {corners,color} of g){
    ctx.beginPath();corners.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    if(!pass){ctx.strokeStyle=colour;ctx.lineWidth=tri?1:3.5;ctx.globalAlpha=k;ctx.stroke();ctx.fillStyle=colour;ctx.fill();ctx.globalAlpha=1}
    else{ctx.fillStyle=color;ctx.fill();if(tri){ctx.lineWidth=6*unit;ctx.strokeStyle='rgb('+[255-230*k,255-228*k,255-223*k].join(',')+')';ctx.stroke()}}
   }
  }
  ctx.restore();
 }
 net.style.visibility='hidden';let handle=0,start=performance.now(),ended=false;
 function stop(){if(ended)return;ended=true;cancelAnimationFrame(handle);canvas.remove();net.style.visibility='';finish()}
 function tick(now){
  const elapsed=now-start;
  if(elapsed>=(reduce?600:1920))return stop();
  if(!reduce)frame(Math.max(0,(elapsed-450)/1470));
  handle=requestAnimationFrame(tick);
 }
 frame(0);handle=requestAnimationFrame(tick);return stop;
}
const css=`
[data-unfolded].uf-game{gap:7px}
[data-unfolded] .uf-stage{position:relative;margin:auto;width:100%;max-width:min(100%,calc((100svh - 482px) * 1.33));min-width:min(188px,100%)}
[data-unfolded] .uf-stage .uf-net{margin:0}
#solo [data-unfolded].uf-game .uf-panel{padding:8px 7px;gap:4px}
#solo [data-unfolded].uf-game .uf-panel p{margin:0}
[data-unfolded].uf-game .uf-hint:empty{display:none}
[data-unfolded].uf-game[data-tip-keys] .uf-stage{max-width:min(100%,calc((100svh - 505px) * 1.15))}
[data-unfolded].uf-game .uf-status{padding:0 6px 5px;font-weight:700}
[data-unfolded].uf-game .uf-status b{font-size:16px}
[data-unfolded].uf-game .uf-hint{font-size:13px;min-height:0;line-height:1.35;padding:0 4px}
#solo#solo#solo [data-unfolded].uf-game button{margin:0;width:100%;padding:4px;min-height:40px}
#solo#solo#solo [data-unfolded].uf-game .uf-tabs button{min-height:34px;font-size:14px}
#solo#solo#solo [data-unfolded] .uf-main-keys button{position:relative;font-size:18px;border-radius:11px}
#solo#solo#solo [data-unfolded] .uf-main-keys button:nth-child(even){background:#ffbd7b}
#solo#solo#solo [data-unfolded] .uf-main-keys button::before{content:'';position:absolute;left:5px;top:5px;background:var(--dot);width:8px;height:8px;border-radius:50%;border:1px solid #0004}
#solo#solo#solo [data-unfolded] .uf-main-keys button.guide{outline:3px solid #2476ae;outline-offset:-3px}
[data-unfolded].uf-game .uf-main-keys{display:grid;gap:5px}
[data-unfolded].uf-game .uf-main-keys .uf-keys{grid-template-columns:repeat(4,minmax(0,1fr));margin:0}
[data-unfolded].uf-game .uf-main-keys .uf-keys[data-full]{grid-template-columns:repeat(6,minmax(0,1fr))}
[data-unfolded].uf-game .uf-actions{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
#solo#solo#solo [data-unfolded].uf-game .uf-actions button{font-size:13px}
#solo#solo#solo [data-unfolded].uf-game button.uf-replay{min-height:31px;font-size:12px;background:transparent;text-decoration:underline}
[data-unfolded].uf-game .uf-turn{display:none}
[data-unfolded].uf-game .uf-status [data-part=state]:empty{display:none}
[data-unfolded].uf-game .uf-status [data-part=state]{font-size:12px}
[data-unfolded].uf-game .uf-panel:focus-within{outline:0}
[data-unfolded].uf-game .uf-tools{display:grid;gap:6px;grid-template-columns:1fr 1fr}
[data-unfolded].uf-game .uf-tools:has([hidden]){grid-template-columns:1fr}
[data-unfolded].uf-game .uf-net .uf-face.selected{outline-color:transparent}
#solo#solo#solo [data-unfolded].uf-game .uf-main-keys button.is-selected{box-shadow:inset 0 0 0 2px #3485b9}
@media(max-height:690px){
 [data-unfolded].uf-game{gap:5px}
 [data-unfolded].uf-game[data-tip-keys] .uf-stage{max-width:min(100%,calc((100svh - 460px) * 1.15))}
 #solo [data-unfolded].uf-game .uf-panel{padding-block:4px;gap:1px}
 [data-unfolded].uf-game .uf-stage{max-width: min(100%,calc((100svh - 450px) * 1.33))}
 #solo#solo#solo [data-unfolded].uf-game .uf-main-keys button{min-height:35px}
 [data-unfolded].uf-game .uf-hint{font-size:12px}
}
`;
function open(stage){
 const p=stage.puzzle,isPy=py(p),n=size(p),E=engine(p),lang=stage.lang,t=E.words(lang),w=words(lang);
 const label=l=>l===0?w('previous'):l===5?w('expert'):w('level')+' '+l;
 let session=null,cancel=null,live=true,screen=0;
 const clone=a=>JSON.parse(JSON.stringify(a));
 function clear(){screen++;cancel?.();cancel=null;session?.leave();session=null}
 function exit(){if(live){clear();live=false;stage.leave()}}
 function tabs(box){
  const row=box.querySelector('.uf-tabs');row.prepend(row.querySelector('[data-size="3"]'));
  for(const el of row.querySelectorAll('button')){
   const to=el.dataset.size==='pyraminx'?'pyraminx':el.dataset.size+'x'+el.dataset.size;
   el.setAttribute('aria-pressed',String(to===p));
   el.onclick=()=>{if(live&&to!==p)stage.switchPuzzle(to)};
  }
 }
 function load(){return stage.load()||null}
 function menu(){
  if(!live)return;clear();const raw=load(),old=read(raw,p,0);
  const on={back:exit},rows=[];
  if(old&&!E.done(old)){
   on.legacy=()=>play(0);
   rows.push('<button class="gameRow" data-act="legacy"><b>'+w('legacy')+'</b><span>'+t('moves')+' '+old.history.length+'</span></button>');
  }
  for(const l of levels){
   const a=read(raw,p,l),finished=a&&E.done(a);
   const note=a&&!finished?w('carry'):l===1?w('guide'):w('turns')+' · '+lengths[p][l-1];
   rows.push('<button class="gameRow" data-act="level'+l+'"><b>'+label(l)+'</b><span>'+note+(cleared(raw,p,l,a)?' ✓':'')+'</span></button>');
   on['level'+l]=()=>play(l);
  }
  stage.page({title:t('title'),html:'<style>'+C.css+css+'</style><div data-unfolded class="uf-game">'+C.tabs(t,true)+'</div>'+rows.join(''),on});
  tabs(document.querySelector('.gamePage [data-unfolded]'));
 }
 function play(l,fresh=false){
  if(!live)return;
  clear();const id=screen,raw=load(),previous=read(raw,p,l);
  if(!l&&!previous)return menu();
  const initial=fresh||!previous||l&&E.done(previous)?generate(p,l):previous;
  let current=initial,base=JSON.stringify(previous),failed=false,locked=false;
  const active=()=>live&&id===screen;
  function conflict(){
   if(!active())return;screen++;cancel?.();cancel=null;
   stage.page({title:t('title'),html:'<div class="panel" role="alert">'+C.words(lang)('conflict')+'</div><button class="pill" data-act="reload">'+C.words(lang)('reload')+'</button>',on:{back:exit,reload:menu}});
  }
  const wrap=a=>isPy?a:{version:1,size:n,attempts:{[n]:a}};
  function write(a){
   if(!active())return false;
   const latest=load();
   if(latest&&latest.version!==1||JSON.stringify(read(latest,p,l))!==base){conflict();return false}
   current=clone(a);
   failed=stage.save(put(latest,p,l,current))===false;
   if(!failed)base=JSON.stringify(current);
   return !failed;
  }
  if(initial!==previous)write(initial);
  if(!active())return;
  stage.page({title:t('title'),html:E.markup(t,true)+'<style>'+css+'</style>',on:{back:menu}});
  const box=document.querySelector('.gamePage [data-unfolded]'),part=k=>box.querySelector('[data-part="'+k+'"]');
  box.classList.add('uf-game');
  if(isPy&&(!l||l>=4))box.dataset.tipKeys='';
  const status=box.querySelector('.uf-status'),net=part('net');
  const add=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls;if(text)el.textContent=text;return el};
  status.prepend(add('span','',label(l)));
  const holder=add('div','uf-stage');net.before(holder);holder.append(net);
  const replay=add('button','uf-replay','↻ '+w('replay'));holder.after(replay);
  const levelBtn=add('button','',w('levels'));levelBtn.dataset.part='levels';levelBtn.onclick=menu;
  const keys=add('div','uf-main-keys'),actions=box.querySelector('.uf-actions');
  actions.append(levelBtn);actions.before(keys);
  const main=part(isPy?'layers':'keys'),extra=part(isPy?'tips':'slices');
  keys.append(main,extra);box.querySelector('details').remove();
  const tools=add('div','uf-tools');actions.after(tools);tools.append(part('solve'),part('mix'));
  const title=()=>isPy?l>=4?w('tips'):w('layers'):n===3?l===5?w('slices'):w('three'):t('intro');
  const guide=()=>isPy?w('triangle'):w(n===2?'two':'three')+' '+w('first');
  function sync(a,finished,busy,showing,mark){
   if(!active())return;locked=busy;
   const teach=l===1&&!a.history.length&&!finished&&!busy;
   replay.disabled=busy;levelBtn.disabled=busy&&!showing;
   part('mix').hidden=finished||l===1||!l;
   for(const b of keys.querySelectorAll('.is-selected'))b.classList.remove('is-selected');
   const focus=main.querySelector('[data-move="R\u0027"]');
   focus?.classList.toggle('guide',teach);
   if(teach){part('hint').textContent=guide();mark?.('R')}
   else if(finished&&!busy){part('hint').textContent='';part('solve').textContent=l&&l<5?w('next'):l?t('mix'):w('levels')}
   else if(!busy&&!a.history.length)part('hint').textContent=l?title():t('intro');
   if(finished){part('reset').textContent=w('again');part('reset').disabled=busy}
   else part('reset').textContent=t('reset');
  }
  const opts={level:l,lang,puzzle:p,switchPuzzle:to=>stage.switchPuzzle(to),onSync:sync,
   onNext:a=>{if(!active())return;if(!l)return menu();if(E.done(a)&&l<5)play(l+1);else play(l,true)},
   onConflict:conflict,opening:()=>!!cancel,load:()=>wrap(clone(current)),save:v=>write(isPy?v:v.attempts[n]),
   reduce:()=>stage.reducedMotion,sound:()=>stage.moveSound?.()};
  session=E.mount(box,opts);tabs(box);
  if(failed){part('warning').hidden=false;part('warning').textContent=t('storage')}
  const colours=isPy?{U:'#ffe062',L:'#77e37a',R:'#fe7364',B:'#40b4fd'}:
   l?{U:'#fff',D:'#ffe062',R:'#fe7364',L:'#ff962f',F:'#77e37a',B:'#40b4fd'}:
     {U:'#ffe062',D:'#fff',R:'#ff962f',L:'#fe7364',F:'#77e37a',B:'#40b4fd'};
  const full=!isPy&&n===3&&(!l||l===5);
  const order=full?'RLMUDEFBS':'RLUDFB';
  const buttons=[...keys.querySelectorAll('[data-move]')];
  for(const b of buttons)b.style.setProperty('--dot',colours[b.dataset.move[0].toUpperCase()]||'#a3b1bc');
  if(!isPy){
   if(full)main.dataset.full='';
   for(const f of order)for(const b of buttons)if(b.dataset.move[0]===f)main.append(b);
   extra.hidden=true;
  }
  // Tapping a face selects its pair of visible keys. A swipe remains a move.
  const select=()=>{const f=part('ccw').textContent.slice(2);
   if(locked||E.done(current))return;
   for(const b of buttons)b.classList.toggle('is-selected',b.getAttribute('aria-label').startsWith(f+' '))};
  net.addEventListener('pointerup',select);net.addEventListener('keydown',select);

  const reset=part('reset').onclick;
  part('reset').onclick=()=>{reset();if(active())part('hint').textContent=l===1?guide():l?title():t('intro')};
  function start(){
   if(!active()||cancel||locked)return;
   box.inert=true;
   cancel=opening(box,p,stage.reducedMotion,()=>{box.inert=false;cancel=null});
  }
  replay.onclick=start;
  if(l&&initial!==previous)start();
 }
 const raw=load(),legacy=read(raw,p,0),saved=levels.some(l=>read(raw,p,l));
 if(legacy&&!E.done(legacy)||saved)menu();else play(1);
 return {leave(){clear();live=false},snapshot:()=>session?.snapshot()};
}
root.UnfoldedLevels=Object.freeze({open,generate,allowed,read,put,join,lengths});
})(globalThis);
