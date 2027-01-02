// Home adapter for the reviewed Pyraminx model. No access to saved solves or scores.
import {solved,moves,turn,inverse,apply,axes,stickers} from '../pyraminx/model.mjs';
import {geometry,renderer} from './cubes.mjs';
import {makeStickers} from './stickers.mjs';
import {pyraminxTwist,paint as paintTwist} from './spin.mjs';
import {net,faces as netFaces,width as netWidth,height as netHeight} from '../pyraminx/net.mjs';
import {camera,projectedStickers,roundedSticker,hitTest,classifySwipe} from '../pyraminx/board.mjs';
const view={yaw:-Math.PI/3,pitch:.25};
// The playable one fills its space, so it looks as big as the cubes next to it.
export const large={...view,zoom:1.5,drop:.52,reach:2.45,room:12};
const colours={Y:'#ffe062',R:'#fe7364',G:'#77e37a',B:'#40b4fd','?':'#9ca3af'};
// Home's own Pyraminx is held like the logo: green on the left, red on the right, yellow behind and blue underneath. It's the same puzzle
// as the game's, picked up another way, so each letter is one of these here. Flat drawings, like the mosaic, keep the letters' own colours.
const held={Y:colours.B,R:colours.G,G:colours.R,B:colours.Y,'?':colours['?']};
const names={Y:'blue',R:'green',G:'red',B:'yellow'};
// One twist of a tip from solved, with the blue on the green side.
const logoTwist="b'",initial=apply(solved,[logoTwist]);
// Turns made from the old start, before the blue was moved, are under the name without a number, and would mean something else now.
const key=id=>'csp.home.v1.'+id+'.2',maxTurns=4096;
const reverse=ms=>ms.slice().reverse().map(inverse);
function paint(ctx,w,h,state,move='',fraction=0,from=view,edge=0){
  ctx.clearRect(0,0,w,h);ctx.lineJoin='round';
  const cam=camera(w,h,from),cells=projectedStickers(cam,move,fraction);
  const shape=points=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath()};
  // A white edge all the way round, for a coloured page.
  if(edge){ctx.strokeStyle='#fff';ctx.lineWidth=edge*2;for(const {points} of cells){shape(points);ctx.stroke()}}
  for(const {id,points} of cells){
    shape(points);
    ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
    if(id<0)continue;
    ctx.beginPath();roundedSticker(points).forEach(({from,corner,to},i)=>{
      i?ctx.lineTo(...from):ctx.moveTo(...from);ctx.quadraticCurveTo(...corner,...to);
    });ctx.closePath();ctx.fillStyle=held[state[id]];ctx.fill();
  }
  return {cam,cells};
}
function makeBoard(canvas,onTurn,onSwitch,quiet,word,{onTap,edge=0,room}={}){
  // Somewhere small, it fills what there is.
  const from=room===undefined?large:{...large,zoom:2.2,room:room/3};
  const ctx=canvas.getContext('2d');
  let state,layout,drag,anim,frame,closed=false;
  function draw(s=state,m='',f=0){
    if(closed||!s)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    const dpr=Math.min(globalThis.devicePixelRatio||1,3);
    const ww=Math.round(w*dpr),hh=Math.round(h*dpr);
    if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh}
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const result=paint(ctx,w,h,s,m,f,from,edge);if(!m)layout=result;
  }
  function mark(){
    canvas.dataset.cube=state;
    canvas.setAttribute('aria-label',word('puzzle.pyraminx')+'. '+[...axes].map((a,i)=>
      a+': '+[...state.slice(i*9,i*9+9)].map(c=>word(names[c])).join(', ')).join('. '));
  }
  function settle(){
    if(frame!==undefined)cancelAnimationFrame(frame);
    frame=undefined;const old=anim;anim=null;draw();old?.resolve();
  }
  function show(s){settle();drag=null;state=s;mark();draw()}
  function animate(from,move,to,start=0,end=1,duration=175){
    settle();state=to;mark();
    if(closed||quiet()||duration<=0){draw();return Promise.resolve()}
    return new Promise(resolve=>{
      const a=anim={resolve,startTime:performance.now()};
      function tick(t){
        if(anim!==a)return;
        const p=Math.min(1,Math.max(0,(t-a.startTime)/duration));
        if(p===1){settle();return}
        draw(from,move,start+(end-start)*(1-(1-p)**2));frame=requestAnimationFrame(tick);
      }
      draw(from,move,start);frame=requestAnimationFrame(tick);
    });
  }
  const point=e=>{const b=canvas.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
  const handlers={
    pointerdown(e){
      if(closed||e.isPrimary===false||e.button!==0){drag=null;return}
      settle();if(!layout)return;
      const p=point(e);drag={pointer:e.pointerId,p,hit:hitTest(layout.cells,p),cam:layout.cam};
      canvas.setPointerCapture?.(e.pointerId);
    },
    pointerup(e){
      if(!drag||drag.pointer!==e.pointerId)return;
      const {p,hit,cam}=drag;drag=null;const [x,y]=point(e),dx=x-p[0],dy=y-p[1];
      if(onTap&&Math.hypot(dx,dy)<8){onTap();return}
      if(hit<0){if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.3)onSwitch(dx<0?1:-1);return}
      const {move}=classifySwipe(hit,cam,dx,dy);if(move)onTurn(move);
    },
    pointercancel(){drag=null},lostpointercapture(){drag=null}
  };
  for(const [ev,fn] of Object.entries(handlers))canvas.addEventListener(ev,fn);
  const ro=new ResizeObserver(()=>{drag=null;settle()});ro.observe(canvas);
  // Two whole turns on the spot, slowing down to face the front again.
  function spin(ms){
    settle();if(closed||quiet())return Promise.resolve();
    return new Promise(resolve=>{
      const a=anim={resolve,startTime:performance.now()},w=canvas.clientWidth,h=canvas.clientHeight,dpr=canvas.width/(w||1);
      function tick(t){
        if(anim!==a)return;
        const p=Math.min(1,Math.max(0,(t-a.startTime)/ms));if(p===1){settle();return}
        ctx.setTransform(dpr,0,0,dpr,0,0);paint(ctx,w,h,state,'',0,{...from,yaw:from.yaw+4*Math.PI*(1-(1-p)**3)},edge);frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    });
  }
  return {show,animate,settle,spin,close(){
    closed=true;drag=null;settle();ro.disconnect();
    for(const [ev,fn] of Object.entries(handlers))canvas.removeEventListener(ev,fn);
  }};
}
const genericModel=geometry(3);
const genericIcon=makeStickers(genericModel,renderer(genericModel),genericModel.solved);
// Six physically achievable faces from the approved Pinwheel mosaic preview.
const mosaicPatterns=['BBBRGYRGG','YRBGBBGRG','BGYBRBGGR','BGYBRBGGR','YRBGBBGRG','BBBRGYRGG'];
const mosaicFace=stickers.filter(s=>s.face===3);
function paintMosaic(ctx){
  const h=Math.sqrt(3)/2,faces=[
    [[0,0],[.5,-h],[-.5,-h]],
    [[-.5,-h],[-1,0],[0,0]],
    [[.5,-h],[0,0],[1,0]],
    [[-.5,h],[0,0],[-1,0]],
    [[.5,h],[1,0],[0,0]],
    [[0,0],[-.5,h],[.5,h]]
  ];
  const shrink=(ps,f)=>{
    const mid=[0,1].map(d=>ps.reduce((n,p)=>n+p[d],0)/3);
    return ps.map(p=>p.map((v,d)=>mid[d]+(v-mid[d])*f))
  };
  const triangle=(ps,colour)=>{
    ctx.beginPath();ps.forEach(([x,y],i)=>i?ctx.lineTo(106+94*x,106+94*y):ctx.moveTo(106+94*x,106+94*y));
    ctx.closePath();ctx.fillStyle=colour;ctx.fill();
  };
  for(const [k,ps] of faces.entries()){
    // The larger grey gutters mark individual puzzles; the narrow white
    // gutters mark the nine stickers. No square-cube pixels are used.
    const body=shrink(ps,.975);triangle(body,'#b1bbc8');
    const inner=shrink(ps,.94);triangle(inner,'#fff');
    mosaicFace.forEach((s,i)=>{
      const cell=s.corners.map(w=>[0,1].map(d=>w.slice(0,3).reduce((n,v,j)=>n+v*inner[j][d],0)/3));
      triangle(shrink(cell,.94),colours[mosaicPatterns[k][i]]);
    });
  }
}
function icon(k){
  if(k==='facePyra'){const c=document.createElement('canvas');c.width=c.height=212;c.setAttribute('aria-hidden','true');const ctx=c.getContext('2d'),ps=[[106,12],[8,182],[204,182]],pattern='BGGGGGGGG';const draw=(p,col)=>{ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=col;ctx.fill()};draw(ps,'#fff');mosaicFace.forEach((s,i)=>{const cell=s.corners.map(w=>[0,1].map(d=>w.slice(0,3).reduce((n,v,j)=>n+v*ps[j][d],0)/3)),mid=[0,1].map(d=>cell.reduce((n,q)=>n+q[d],0)/3);draw(cell.map(q=>q.map((v,d)=>mid[d]+(v-mid[d])*.84)),colours[pattern[i]])});return c}
  if(!['mosaic','draw','brand','race','raceLight','learn','rate','scramble','solve','fiveMix','fiveSolve','solveACube','unfolded','memory','plotTwist','blind','blindfolded','sliderPyra'].includes(k))return genericIcon(k);
  const c=document.createElement('canvas');c.width=212;c.height=212;c.setAttribute('aria-hidden','true');
  const ctx=c.getContext('2d');
  function mini(x,y,side,state,from=view){
    const m=document.createElement('canvas');m.width=m.height=side;
    paint(m.getContext('2d'),side,side,state,'',0,from);ctx.drawImage(m,x,y);
  }
  // These four primary tiles use a closer, uncropped view. Unlike the
  // playable board, there is no need to reserve room for vertex labels.
  const tileView={...large,zoom:1.7,reach:2.65,room:5};
  if(k==='sliderPyra'&&globalThis.TriangleSliderCore){
    const e=globalThis.TriangleSliderCore,p=e.puzzle(0,0),palette={R:'#e94b49',G:'#28a36d',B:'#368bdf',Y:'#f3d550'};
    for(let i=0;i<e.cells.length;i++){
      const ps=e.cells[i].map(e.xy),cx=ps.reduce((n,v)=>n+v[0],0)/3,cy=ps.reduce((n,v)=>n+v[1],0)/3;
      ctx.beginPath();ps.forEach(([x,y],j)=>{const X=106+48*(cx+(x-cx)*.91),Y=106+48*(cy+(y-cy)*.91);j?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});
      ctx.closePath();ctx.fillStyle=palette[p.start[i]]||'#343942';ctx.fill();ctx.strokeStyle=e.target.includes(i)?'#fff':'#383b42';ctx.lineWidth=2;ctx.stroke();
    }
  }else if(k==='mosaic'){
    paintMosaic(ctx);
  }else if(k==='draw'){
    // The same paper-and-crayon motif as the cube Draw tiles, but the
    // drawing itself is made entirely of the six real triangular faces.
    ctx.beginPath();ctx.roundRect(8,31,151,166,13);ctx.fillStyle='#fff';ctx.fill();
    ctx.strokeStyle='#b1bbc8';ctx.lineWidth=2;ctx.stroke();
    ctx.save();ctx.translate(12,51);ctx.scale(.69,.69);paintMosaic(ctx);ctx.restore();
    ctx.save();ctx.translate(160,82);ctx.rotate(.46);
    function crayonRect(x,y,w,h,colour,r=4){
      ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=colour;ctx.fill();
    }
    crayonRect(-19,-62,38,99,colours.Y,6);
    crayonRect(-19,-62,38,18,colours.R,5);
    crayonRect(-19,-39,38,8,colours.R,2);
    crayonRect(-19,20,38,17,colours.R,3);
    ctx.beginPath();ctx.moveTo(-19,37);ctx.lineTo(19,37);ctx.lineTo(0,66);ctx.closePath();
    ctx.fillStyle=colours.Y;ctx.fill();
    ctx.beginPath();ctx.moveTo(-7,55);ctx.lineTo(7,55);ctx.lineTo(0,66);ctx.closePath();
    ctx.fillStyle=colours.R;ctx.fill();ctx.restore();
  }else if(k==='race'||k==='raceLight'){
    mini(47,0,165,solved,tileView);mini(0,47,165,solved,tileView);
  }else if(k==='learn'||k==='brand'){
    paint(ctx,212,212,initial,'',0,tileView,k==='brand'?5:0);
  }else if(k==='fiveMix'||k==='fiveSolve'){
    // Like the square-cube daily icon: a large legal puzzle and the same
    // red, white-bordered five flag. Use the full triangular silhouette.
    const state=k==='fiveSolve'?solved:apply(solved,['U','R','L']);
    mini(5,45,167,state,{...large,zoom:1.65,room:3,reach:2.45});
    ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle='#fff';ctx.lineWidth=12;
    ctx.beginPath();ctx.moveTo(88,110);ctx.lineTo(88,13);ctx.stroke();
    ctx.beginPath();ctx.moveTo(88,13);ctx.bezierCurveTo(120,-1,149,24,199,9);
    ctx.lineTo(199,70);ctx.bezierCurveTo(151,86,126,60,88,73);ctx.closePath();
    ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke();ctx.fillStyle=colours.R;ctx.fill();
    // Vector 5, independent of device font availability.
    ctx.save();ctx.translate(127,21);ctx.scale(1.15,1.15);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(24,0);ctx.lineTo(24,7);ctx.lineTo(7,7);ctx.lineTo(7,13);
    ctx.quadraticCurveTo(10,11,14,11);ctx.bezierCurveTo(31,11,29,36,13,36);
    ctx.quadraticCurveTo(2,36,0,26);ctx.lineTo(8,25);ctx.quadraticCurveTo(9,30,14,29);
    ctx.bezierCurveTo(20,29,20,17,13,18);ctx.quadraticCurveTo(9,18,8,21);ctx.lineTo(0,20);ctx.closePath();
    ctx.fillStyle='#fff';ctx.fill();ctx.restore();
  }else if(k==='unfolded'){
    const mixed=apply(solved,['U','R','L',"b'"]),scale=192/netWidth,left=10,top=(212-netHeight*scale)/2;
    function tri(points){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(left+x*scale,top+y*scale):ctx.moveTo(left+x*scale,top+y*scale));ctx.closePath();}
    ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.lineWidth=2;
    for(const {id,points} of net){tri(points);ctx.fillStyle=colours[mixed[id]];ctx.fill();ctx.stroke();}
    ctx.strokeStyle='#fff';ctx.lineWidth=3;
    for(const face of netFaces){tri(Object.values(face));ctx.stroke();}
  }else if(k==='blindfolded'){
    paint(ctx,212,212,'?'.repeat(solved.length),'',0,tileView);
  }else if(k==='blind'){
    // This is the level-four certified bank entry r L b' B' R, using
    // its actual 14 physical hidden-sticker ids, not fake missing colours.
    const hidden=new Set([1,4,5,9,16,18,20,21,23,24,27,28,31,32]);
    const state=[...apply(solved,['r','L',"b'","B'",'R'])].map((v,i)=>hidden.has(i)?'?':v).join('');
    mini(6,4,196,state);
    ctx.beginPath();ctx.moveTo(99,156);ctx.quadraticCurveTo(145,114,191,156);
    ctx.quadraticCurveTo(145,198,99,156);ctx.closePath();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke();ctx.fillStyle=colours.B;ctx.fill();
    ctx.beginPath();ctx.arc(145,156,12,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();
  }else if(k==='plotTwist'){
    ctx.translate(18.6,7.8);ctx.scale(1.85,1.85);paintTwist(ctx,pyraminxTwist({left:held.R,right:held.G,back:held.B,dash:colours.B}));
  }else if(k==='memory'){
    // Same thought-bubble motif, with a genuine mixed Pyraminx.
    mini(12,46,190,apply(solved,['R','U']));
    ctx.beginPath();ctx.roundRect(29,7,153,57,24);ctx.fillStyle='#fff';ctx.fill();
    for(const [x,col] of [[54,colours.R],[91,colours.Y],[128,colours.B]]){
      ctx.beginPath();ctx.moveTo(x,19);ctx.lineTo(x+23,48);ctx.lineTo(x-12,48);ctx.closePath();
      ctx.fillStyle=col;ctx.fill();
    }
    for(const [x,y,r] of [[39,70,9],[25,84,5]]){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();}
  }else if(k==='solveACube'){
    // The same challenge/check design as the cube tile, with a real mixed tetrahedron.
    mini(0,0,198,apply(solved,['U','R','L',"b'"]),tileView);
    for(const [r,colour] of [[41,'#fff'],[34,colours.G]]){
      ctx.beginPath();ctx.arc(159,157,r,0,2*Math.PI);ctx.fillStyle=colour;ctx.fill();
    }
    ctx.beginPath();ctx.moveTo(142,157);ctx.lineTo(154,169);ctx.lineTo(177,145);
    ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.lineCap=ctx.lineJoin='round';ctx.stroke();
  }else if(k==='rate'){
    mini(11,32,190,initial,tileView);
    for(const [x,y,r] of [[48,35,14],[106,21,19],[164,35,14]]){
      ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.5:r;
        const p=[x+d*Math.cos(a),y+d*Math.sin(a)];i?ctx.lineTo(...p):ctx.moveTo(...p)}
      ctx.closePath();ctx.fillStyle='#ffe062';ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke();ctx.fill();
    }
  }else paint(ctx,212,212,k==='solve'?solved:k==='scramble'?apply(solved,['U','R','L']):initial);
  return c;
}
export function pyraminx(id,store,quiet=()=>false,word=k=>k){
  let state=initial,history=[];
  try{
    const ms=JSON.parse(store?.getItem(key(id)));
    if(Array.isArray(ms)&&ms.length<=maxTurns&&ms.every(m=>moves.includes(m))){
      history=ms;state=apply(initial,ms);
    }
  }catch{}
  function save(){try{if(!store)return false;store.setItem(key(id),JSON.stringify(history));return true}catch{return false}}
  return {id,icon,allowed:moves,label:()=>word('puzzle.pyraminx'),
    board:(c,onTurn,onSwitch,look)=>makeBoard(c,onTurn,onSwitch,quiet,word,look),start:initial,done:solved,
    get position(){return state},get changed(){return state!==initial},
    get canUndo(){return !!history.length},get solved(){return state===solved},
    move(m){
      if(!moves.includes(m))throw Error('Unsupported Home turn');
      if(history.length>=maxTurns&&history.at(-1)!==inverse(m))return null;
      state=turn(state,m);if(history.at(-1)===inverse(m))history.pop();else history.push(m);
      return save();
    },
    undo(){if(!history.length)return true;state=turn(state,inverse(history.pop()));return save()},
    reset(){state=initial;history=[];return save()},
    finish(){
      if(state===solved)return [];
      let from=state;return [...reverse(history),inverse(logoTwist)].map(move=>{
        const to=turn(from,move),frame={from,move,to};from=to;return frame;
      });
    }
  };
}
