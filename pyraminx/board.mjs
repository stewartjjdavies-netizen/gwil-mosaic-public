import {axes, vertices, stickers} from './model.mjs';

const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(a,k)=>a.map(v=>v*k);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>mul(v,1/Math.hypot(...v));
const mean=ps=>mul(ps.reduce(add),1/ps.length);
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const norm=vertices.map(unit);
const TAU=2*Math.PI;
export const initialView=Object.freeze({yaw:Math.PI/3,pitch:.25});
export const palette=Object.freeze({Y:'#ffd735',R:'#ed3d49',G:'#08bd81',B:'#2585f4'});
const colourNames={Y:'yellow',R:'red',G:'green',B:'blue'};
const path=(ctx,ps)=>{ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath()};
// The shared .903 sticker inset and .14 edge corner radius, adapted to triangles.
// Render only: projectedStickers and hitTest still use the full physical triangle.
export function roundedSticker(ps){
  const centre=mean(ps),q=ps.map(p=>add(centre,mul(sub(p,centre),.903)));
  return q.map((corner,i)=>({corner,from:add(mul(corner,.86),mul(q[(i+q.length-1)%q.length],.14)),to:add(mul(corner,.86),mul(q[(i+1)%q.length],.14))}));
}
function stickerPath(ctx,ps){
  ctx.beginPath();roundedSticker(ps).forEach(({from,corner,to},i)=>{i?ctx.lineTo(...from):ctx.moveTo(...from);ctx.quadraticCurveTo(...corner,...to)});ctx.closePath()
}
function rotation(v,axis,angle){
  const n=norm[axis],c=Math.cos(angle),s=Math.sin(angle);
  return add(add(mul(v,c),mul(cross(n,v),s)),mul(n,dot(n,v)*(1-c)));
}
// `zoom` makes it bigger, and `drop` moves it down by that many units, as its middle is well below halfway.
// `reach` is how far it goes sideways, at its widest from any angle, and `room` is what's left beside it for the letters.
export function camera(width,height,{yaw,pitch,basis,zoom=1,drop=0,reach=2.83,room=24}=initialView){
  const {right,up,eye}=basis||basisOf({yaw,pitch});
  // Reserve room for the vertex names even on short landscape/replay canvases.
  const span=Math.min(width,height),fit=Math.max(1,Math.min(span/7.35,(span/2-25)/3)),scale=zoom===1?fit:Math.max(fit,Math.min(zoom*fit,(width/2-room)/reach));
  // Made bigger, it can be looked at from an angle where one end would be out of the picture. Move it only as far as it takes to keep both ends in.
  if(zoom!==1){
    const heights=vertices.map(v=>dot(v,up)),half=(height/2-Math.max(0,room-6))/scale,least=Math.max(...heights)-half;
    drop=clamp(drop,least,Math.max(least,Math.min(...heights)+half));
  }
  const project=v=>[width/2+scale*dot(v,right),height/2-scale*(dot(v,up)-drop)];
  const vector=v=>[dot(v,right),-dot(v,up)];
  return {eye,right,up,scale,project,vector};
}
function basisOf({yaw,pitch}){
  const eye=[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)],right=unit(cross([0,1,0],eye));
  return {right,up:cross(eye,right),eye};
}
const squared=(right,up)=>{right=unit(right);up=unit(sub(up,mul(right,dot(up,right))));return {right,up,eye:cross(right,up)}};
export function orbit(view,dx,dy){
  const yaw=(view.yaw-dx*.009)%TAU;
  return {...view,yaw,pitch:clamp(view.pitch+dy*.009,-1.39,1.39)};
}
// Freely, it goes round any way, for as long as they like, so it's kept as which way is right, up and towards them, and not as two angles.
export function roll(view,dx,dy,speed=.009){
  const {right,up,eye}=view.basis||basisOf(view),x=dx*speed,y=dy*speed;
  const across=add(mul(right,Math.cos(x)),mul(eye,Math.sin(x))),near=sub(mul(eye,Math.cos(x)),mul(right,Math.sin(x)));
  return {...view,basis:squared(across,sub(mul(up,Math.cos(y)),mul(near,Math.sin(y))))};
}
// The twelve ways of standing it on a side. `axes[a]` is where corner `a` goes, `from[id]` is the sticker that's then seen at `id`, and `put` turns a direction with it.
export const holds=Object.freeze([[0,1,2,3],[0,2,3,1],[0,3,1,2],[1,0,3,2],[1,2,0,3],[1,3,2,0],[2,0,1,3],[2,1,3,0],[2,3,0,1],[3,0,2,1],[3,1,0,2],[3,2,1,0]].map(to=>{
  // The corners add up to nothing, so a direction is shared out between them by how far it goes towards each.
  const size=dot(vertices[0],vertices[0]),put=v=>vertices.reduce((sum,c,i)=>add(sum,mul(vertices[to[i]],dot(v,c)*3/(4*size))),[0,0,0]);
  const from=Array(stickers.length);
  for(const s of stickers){const at=put(mean(s.points)),face=to[s.face];from[stickers.find(o=>o.face===face&&Math.hypot(...sub(mean(o.points),at))<1e-6).id]=s.id}
  return Object.freeze({axes:to,back:[0,1,2,3].map(a=>to.indexOf(a)),from,put});
}));
// The hold nearest to how it was left, and the view that looks the same from there.
function nearest(basis,home){
  let best=null;
  for(const hold of holds){const b={right:hold.put(basis.right),up:hold.put(basis.up),eye:hold.put(basis.eye)},score=dot(b.right,home.right)+dot(b.up,home.up)+dot(b.eye,home.eye);if(!best||score>best.score+1e-9)best={hold,basis:b,score}}
  return best;
}
const joined=(a,b)=>holds.find(h=>h.axes.every((v,i)=>v===b.axes[a.axes[i]]));
const renamed=(move,to)=>{const a=axes[to[axes.indexOf(move[0].toUpperCase())]];return (move[0]===move[0].toLowerCase()?a.toLowerCase():a)+move.slice(1)};
function activeMove(move){
  if(!move)return null;
  const id=axes.indexOf(move[0].toUpperCase());
  return {id,band:move[0]===move[0].toLowerCase()?2:1,angle:(move.length===2?1:-1)*TAU/3};
}
export function projectedStickers(cam,move='',fraction=0){
  const changing=activeMove(move);
  const ps=[];
  for(const s of stickers){
    const moving=changing&&s.bands[changing.id]>=changing.band;
    const transform=v=>moving?rotation(v,changing.id,changing.angle*fraction):v;
    const normal=transform(mul(norm[s.face],-1));
    if(dot(normal,cam.eye)<.005)continue;
    const points=s.points.map(transform),centre=mean(points);
    ps.push({id:s.id,points:points.map(cam.project),centre:cam.project(centre),
      depth:dot(centre,cam.eye),normal,part:moving?1:0});
  }
  // The physical seam exposes a triangular cut surface during a turn.
  if(changing&&fraction>0&&fraction<1){
    const {id,band,angle}=changing,ratio=band/3;
    const cut=vertices.filter((_,i)=>i!==id).map(v=>add(mul(vertices[id],ratio),mul(v,1-ratio)));
    for(const sign of [-1,1]){
      const normal=mul(norm[id],sign);
      if(dot(normal,cam.eye)<=.005)continue;
      const points=sign<0?cut.map(v=>rotation(v,id,angle*fraction)):cut;
      const centre=mean(points);
      ps.push({id:-1,points:points.map(cam.project),centre:cam.project(centre),depth:dot(centre,cam.eye),normal,part:sign<0?1:0});
    }
  }
  // The cut plane separates the moving and fixed solids. Draw the far
  // solid first, then sort by depth within each.
  const near=changing&&dot(norm[changing.id],cam.eye)>0;
  return ps.sort((a,b)=>(changing?(near?1:-1)*(a.part-b.part):0)||a.depth-b.depth);
}
const cross2=([x,y],[a,b])=>x*b-y*a;
function minEdgeDistance(p,tri){
  let side=0,min=Infinity;
  for(let i=0;i<3;i++){
    const a=tri[i],b=tri[(i+1)%3],d=sub(b,a),c=cross2(d,sub(p,a));
    if(Math.abs(c)>1e-8){
      const sign=Math.sign(c);
      if(side&&side!==sign)return -1;
      side=sign;
    }
    min=Math.min(min,Math.abs(c)/Math.hypot(...d));
  }
  return min;
}
// Use the entire triangle including its seam, not the inset sticker.
export function hitTest(projected,p){
  let best=null;
  for(const s of projected){
    if(s.id<0)continue;
    const distance=minEdgeDistance(p,s.points);
    if(distance>=0&&(!best||distance>=best.distance))best={id:s.id,distance};
  }
  return best?.id??-1;
}
export function candidates(id,cam){
  const s=stickers[id];if(!s)return [];
  const center=mean(s.points),tip=s.kind==='tip';
  return s.bands.flatMap((band,axis)=>{
    if(band<(tip?2:1))return [];
    // On an edge, two projected rotation tangents can nearly coincide.
    // Use the row direction along the face, signed by the actual 3D
    // clockwise tangent. Keep the tangent for tips and axial centres.
    const tangent=cross(center,norm[axis]);
    const row=cross(norm[s.face],norm[axis]);
    const direction=s.kind==='edge'?mul(row,Math.sign(dot(row,tangent))):tangent;
    const v=cam.vector(direction);
    if(Math.hypot(...v)<.16)return [];
    return [{move:tip?axes[axis].toLowerCase():axes[axis],vector:unit(v)}];
  });
}
export function classifySwipe(id,cam,dx,dy){
  const distance=Math.hypot(dx,dy);
  if(distance<13)return {move:'',reason:'short'};
  const v=[dx/distance,dy/distance];
  const ranked=candidates(id,cam).map(c=>{
    const score=dot(c.vector,v);
    return {move:c.move+(score<0?"'":''),score:Math.abs(score)};
  }).sort((a,b)=>b.score-a.score);
  const edge=stickers[id]?.kind==='edge';
  // If an edge row is too foreshortened, don't misassign it to the other.
  if(!ranked.length||(edge&&ranked.length!==2))return {move:'',reason:'direction'};
  if(ranked[0].score<(edge?.60:.50))return {move:'',reason:'direction'};
  if(ranked[1]&&ranked[0].score-ranked[1].score<.12)return {move:'',reason:'ambiguous'};
  return {move:ranked[0].move,reason:''};
}
// A static brand illustration, separate from the physical board palette.
export function drawIllustration(canvas,state,view=initialView){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio||1,3);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.lineJoin='round';
  const colours={Y:'#ffe062',R:'#fe7364',G:'#77e37a',B:'#40b4fd'};
  for(const {id,points,centre} of projectedStickers(camera(w,h,view))){
    if(id<0)continue;path(ctx,points);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
    stickerPath(ctx,points);ctx.fillStyle=colours[state[id]];ctx.fill();
  }
}
// How big a star is on a sticker, in pixels from its middle, and the smallest that's any use.
const starSize=({points,centre})=>.62*minEdgeDistance(centre,points),leastStar=3;
// `fixed` says when it can be looked round but always goes back. `free` lets it be stood on any side, with whoever asks for the turns using `real` to say which one a key means now.
// The game gives its own starting view, the colours the player has chosen, and the puzzle's name.
export function createBoard(canvas,onTurn,onNotice,{view:home=initialView,palette:inks=palette,label='Pyraminx',free=false,flick=null,fixed=()=>false}={}){
  const ctx=canvas.getContext('2d');
  let view={...home},state,cam,projected=[],drag=null,anim=null,frame=0,orbitOnly=false,marks=[],hold=holds[0];
  // The state, the stars and the turns outside are the puzzle's own. Only in here are they where they're seen.
  const real=move=>renamed(move,hold.back),seen=move=>move&&renamed(move,hold.axes);
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(s=state,move='',fraction=0){
    if(!s)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(w<1||h<1)return;
    const dpr=Math.min(devicePixelRatio||1,3),ww=Math.round(w*dpr),hh=Math.round(h*dpr);
    if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh;}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.lineJoin='round';
    cam=camera(w,h,view);
    const cells=projectedStickers(cam,move,fraction);
    if(!move)projected=cells;
    for(const cell of cells){
      const {id,points}=cell;
      path(ctx,points);ctx.fillStyle='#191b20';ctx.fill();ctx.strokeStyle='#191b20';ctx.lineWidth=1.2;ctx.stroke();
      if(id<0)continue;
      stickerPath(ctx,points);ctx.fillStyle=inks[s[hold.from[id]]]||'#a6b4c2';ctx.fill();
    }
    // A small eight-pointed star on the stickers a lesson is talking about.
    if(!move)for(const {id,points,centre} of cells)if(marks.includes(hold.from[id])){
      const r=starSize({points,centre});if(r<leastStar)continue;
      ctx.beginPath();for(let n=0;n<16;n++){const a=Math.PI*n/8,d=r*(n%2?.6:1);ctx[n?'lineTo':'moveTo'](centre[0]+d*Math.cos(a),centre[1]+d*Math.sin(a))}ctx.closePath();ctx.fillStyle='#8b1fe0';ctx.fill();
    }
    if(!move){
      ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
      for(let i=0;i<4;i++){
        // Label only vertices on a visible face. Place labels just outside
        // that projected vertex, never across a sticker.
        if(!cells.some(c=>c.id>=0&&stickers[c.id].bands[i]===2))continue;
        const p=cam.project(vertices[i]),centre=[w/2,h/2],d=sub(p,centre);
        if(Math.hypot(...d)<24)continue;
        const q=add(p,mul(unit(d),12));
        ctx.fillStyle=globalThis.CubeNight?.ink('#454b54')??'#454b54';ctx.fillText(axes[i],...q);
      }
    }
  }
  function mark(){
    canvas.dataset.puzzle=state;
    canvas.dataset.view=JSON.stringify(view);
    canvas.setAttribute('aria-label',label+'. '+[0,1,2,3].map(i=>'Face opposite '+axes[i]+': '+hold.from.slice(i*9,i*9+9).map(id=>state[id]).map(c=>colourNames[c]||'blank').join(', ')).join('. '));
  }
  function settle(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;anim=null;draw();
  }
  function show(next){settle();drag=null;state=next;mark();draw();}
  function animate(before,move,next,time=free?210:175){
    settle();state=next;mark();move=seen(move);
    if(reduced()){draw();return;}
    anim={before,move,start:performance.now()};
    function tick(t){
      if(!anim)return;
      const fraction=Math.min(1,(t-anim.start)/time);
      if(fraction>=1){anim=null;frame=0;draw();return;}
      draw(anim.before,anim.move,1-(1-fraction)**2);frame=requestAnimationFrame(tick);
    }
    anim.tick=tick;draw(before,move,0);frame=requestAnimationFrame(tick);
  }
  function changeView(dx,dy){
    settle();view=free?roll(view,dx,dy,4.5/Math.max(1,canvas.clientWidth)):orbit(view,dx,dy);mark();draw();
  }
  // Let go, it comes to rest on the nearest side, and the keys and letters are for that.
  function rest(time=220,done){
    if(!view.basis)return;
    const end=basisOf(home),best=fixed()?{basis:view.basis}:nearest(view.basis,end),from=best.basis;if(best.hold)hold=joined(hold,best.hold);
    const begin=performance.now(),tick=now=>{
      const t=reduced()?1:clamp((now-begin)/time,0,1),f=1-(1-t)**3,mix=k=>add(mul(from[k],1-f),mul(end[k],f));
      view=t<1?{...home,basis:squared(mix('right'),mix('up'))}:{...home};mark();draw();frame=t<1?requestAnimationFrame(tick):0;if(t===1)done?.();
    };
    tick(begin);
  }
  // Back to how it started, from however it's been stood. It says whether there's anything to wait for.
  function goHome(done){
    settle();if(hold===holds[0])return false;
    const back=holds.find(h=>joined(hold,h)===holds[0]),b=basisOf(home);hold=holds[0];view={...home,basis:{right:back.put(b.right),up:back.put(b.up),eye:back.put(b.eye)}};drag=null;orbitOnly=true;rest(420,done);return true;
  }
  function look(next){settle();view={...next};mark();draw();}
  function resetView(){settle();hold=holds[0];view={...home};mark();draw();}
  function local(e){const box=canvas.getBoundingClientRect();return [e.clientX-box.left,e.clientY-box.top];}
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary){if(drag){drag=null;rest();}return;}
    if(e.button!==0)return;
    const going=anim;e.preventDefault();settle();
    const point=local(e);
    drag={pointer:e.pointerId,start:point,last:point,id:orbitOnly?-1:hitTest(projected,point),cam,held:free&&flick?flick(e):null};
    // The last turn carries on while the next flick is on its way.
    if(going&&drag.held&&drag.id>=0){anim=going;frame=requestAnimationFrame(going.tick);}
    canvas.setPointerCapture(e.pointerId);
  });
  // Cancel the canvas touch default so a fast swipe does not swallow the
  // following native button tap, as seen during the 2×2 Chromium checks.
  canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
  canvas.addEventListener('pointermove',e=>{
    if(drag?.pointer!==e.pointerId)return;
    const point=local(e);
    // Held on to, it's the whole puzzle that moves, from wherever the finger is. A flick is only looked at when it's over.
    if(drag.id>=0&&drag.held?.(e)){drag.id=-1;drag.last=point;}
    if(drag.id<0){changeView(point[0]-drag.last[0],point[1]-drag.last[1]);}
    drag.last=point;
  });
  canvas.addEventListener('pointerup',e=>{
    if(drag?.pointer!==e.pointerId)return;
    const {start,id,cam}=drag;drag=null;
    if(id<0)return rest();
    const point=local(e),{move,reason}=classifySwipe(id,cam,point[0]-start[0],point[1]-start[1]);
    if(move)onTurn(real(move));
    else if(reason==='ambiguous')onNotice('That swipe could mean two turns. Try along one row, or use the turn buttons.');
    else if(reason==='direction')onNotice('Swipe along the turn direction, or use the turn buttons.');
  });
  canvas.addEventListener('pointercancel',()=>{if(drag){drag=null;rest();}});
  canvas.addEventListener('lostpointercapture',()=>{if(drag){drag=null;rest();}});
  new ResizeObserver(()=>{settle();if(!drag)rest();}).observe(canvas);
  function setOrbitOnly(value){orbitOnly=!!value;drag=null;}
  // Which stickers have a star. On one turned away, or nearly, it can't be seen. `visible` says where it can.
  // While a turn is being drawn, a new star waits for the end of it.
  function star(ids=[]){marks=[...ids];if(!anim)draw();}
  const visible=()=>projected.filter(c=>c.id>=0&&starSize(c)>=leastStar).map(c=>hold.from[c.id]);
  // Where to look from so that every one of these has been seen, after the starting view: round the back if that's enough, or as many stops as it takes.
  // On a short screen a star near an edge can be too small to see from the back.
  function tour(ids){
    ids=ids.map(id=>hold.from.indexOf(id));
    const w=canvas.clientWidth,h=canvas.clientHeight,stops=[];if(w<1||h<1)return stops;
    const from=v=>new Map(projectedStickers(camera(w,h,v)).filter(c=>c.id>=0&&starSize(c)>=leastStar).map(c=>[c.id,starSize(c)]));
    const first=from(home);let left=ids.filter(id=>!first.has(id));
    const back={...home,yaw:home.yaw+Math.PI,pitch:-.6},others=[];for(const pitch of [-.9,-.6,-.2,.25,.7,1.1])for(let n=0;n<24;n++)others.push({...home,pitch,yaw:home.yaw+(n-11)*Math.PI/12});
    while(left.length&&stops.length<4){
      let best=null;
      for(const v of [back,...others]){const seen=from(v),got=left.filter(id=>seen.has(id)),least=Math.min(...got.map(id=>seen.get(id)));if(got.length&&(!best||got.length>best.got.length||v!==back&&best.v!==back&&got.length===best.got.length&&least>best.least))best={v,got,least};if(v===back&&got.length===left.length)break;}
      if(!best)break;stops.push(best.v);left=left.filter(id=>!best.got.includes(id));
    }
    return stops;
  }
  return {star,visible,tour,look,real,seen,show,animate,changeView,resetView,goHome,settle,setOrbitOnly};
}
