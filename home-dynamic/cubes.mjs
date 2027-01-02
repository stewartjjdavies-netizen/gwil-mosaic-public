// Cube geometry and continuous sticker gestures from the approved Home design.
export const ink=Object.freeze({red:'#fe7364',green:'#77e37a',yellow:'#ffe062',blue:'#40b4fd',orange:'#ff962f',white:'#fff'});
const cubeNames=Object.freeze({U:'yellow',R:'orange',F:'green',D:'white',L:'red',B:'blue'});
const makePalette=names=>Object.freeze(Object.fromEntries(Object.entries(names).map(([k,name])=>[k,name==='white'?'#d0d7df':ink[name]])));
export const cubePaint=makePalette(cubeNames);
const faces='URFDLB',vectors=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
export function geometry(n){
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
export function renderer(model,quiet=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,word=k=>k){const {n,faces,tiles}=model;
const colours=cubePaint,names=cubeNames;
const sides={U:'topFace',R:'right',F:'front',D:'bottom',L:'left',B:'back'};
const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const scale=(v,k)=>v.map(x=>x*k);
const add=(v,w)=>v.map((x,i)=>x+w[i]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>scale(v,1/Math.hypot(...v));
const eye=unit([1,1,1]), horizontal=unit(cross([0,1,0],eye)),vertical=cross(eye,horizontal);
const project=p=>[dot(p,horizontal),-dot(p,vertical)];
const axis=f=>tiles[faces.indexOf(f)*n*n].normal;
const faceOf=v=>[...faces].find(f=>dot(axis(f),v)===1);
function rotate(v,n,a){
  const c=Math.cos(a);
  return add(add(scale(v,c),scale(cross(v,n),Math.sin(a))),scale(n,dot(n,v)*(1-c)));
}

// Match the initial swipe to a tangent on the touched face. The starting
// sticker selects which layer, so crossing another sticker cannot change it.
function swipe(i,dx,dy){
  if(Math.hypot(dx,dy)<12)return '';
  const {normal,point,up,right}=tiles[i];
  const score=v=>dot(unit(project(v)),unit([dx,dy]));
  const a=score(up),b=score(right);
  if(Math.abs(Math.abs(a)-Math.abs(b))<.08)return '';
  const tangent=Math.abs(a)>Math.abs(b)?scale(up,Math.sign(a)):scale(right,Math.sign(b));
  const n=cross(tangent,normal);
  const d=dot(point,n),f=faceOf(n);return d===0?{L:'M',R:"M'",D:'E',U:"E'",F:'S',B:"S'"}[f]:d>0?f:faceOf(scale(n,-1))+"'";
}

function rounded(p,r){
  const path=new Path2D();
  for(let i=0;i<4;i++){
    const a=p[(i+3)%4],b=p[i],c=p[(i+1)%4];
    const mix=q=>add(scale(b,1-r),scale(q,r));
    if(!i)path.moveTo(...mix(a));else path.lineTo(...mix(a));
    path.quadraticCurveTo(...b,...mix(c));
  }
  path.closePath();return path;
}

// `look`: room kept each side for something else, a white edge for a coloured page, and what a tap does.
function board(canvas,onTurn,onSwitch=()=>{},still=false,{room=83,edge=0,onTap}={}){
  const ctx=canvas.getContext('2d');
  let hit=[],active=null,last,drag=null,cue='',marks=[],cueFrame=null;
  function draw(s,move='',fraction=0){
    last=s;hit=[];canvas.dataset.previewMove=move;canvas.dataset.previewFraction=String(fraction);
    const h=still?canvas.height:canvas.clientHeight,w=still?canvas.width:canvas.clientWidth;
    const ratio=still?1:Math.min(devicePixelRatio||1,3);
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);
    const size=Math.min(Math.max(1,w-room)/2.83,(h-14)/3.275)/n;
    const screen=v=>add([w/2,h*.5],scale(project(v),size));
    const spin=!!move&&'xyz'.includes(move[0]),slice=!!move&&'MES'.includes(move[0]);
    const ax=move?axis(spin?'RUF'['xyz'.indexOf(move[0])]:slice?'LDF'['MES'.indexOf(move[0])]:move[0]):[0,0,0];
    const angle=fraction*Math.PI/2*(move[1]==='2'?2:move[1]?-1:1);
    // Paint the pieces, including internal plastic
    // revealed during a turn. Paint the far layer before the near layer.
    const quads=[];
    for(let i=0;i<tiles.length;i++){
      const {point,normal,up,right}=tiles[i];
      const side=dot(point,ax),moving=spin||(slice?side===0:side===n-1);
      const transform=v=>moving?rotate(v,ax,angle):v;
      for(const sign of [1,-1]){
        const outward=transform(scale(normal,sign));
        if(dot(outward,eye)<.001)continue;
        const mid=transform(add(point,scale(normal,.99*sign)));
        const quad=width=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>
          screen(add(mid,transform(add(scale(right,x*width),scale(up,y*width))))));
        quads.push({i,sign,quad,outward,depth:dot(mid,eye),layer:spin?0:side*dot(ax,eye)});
      }
    }
    if(edge){ctx.strokeStyle='#fff';ctx.lineWidth=edge*2;ctx.lineJoin='round';for(const {quad} of quads)ctx.stroke(rounded(quad(1),.10))}
    for(const {i,sign,quad,outward} of quads.sort((a,b)=>a.layer-b.layer||a.depth-b.depth)){
      const outline=rounded(quad(1),.10);
      ctx.fillStyle=sign<0?'#e9edf2':'#fff';ctx.strokeStyle='#fff';ctx.lineWidth=1;
      ctx.fill(outline);ctx.stroke(outline);
      if(sign<0)continue;
      const path=rounded(quad(.903),.14);
      const colour=colours[s[i]]||'#a3b4ca';
      ctx.fillStyle=colour;ctx.fill(path)
      
      ctx.strokeStyle='#ffffff55';ctx.lineWidth=1.3;ctx.stroke(path);
      if(!move&&marks.includes(i)){
        const centre=quad(0)[0];
        ctx.beginPath();ctx.arc(...centre,size*.24,0,Math.PI*2);
        ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke();
        ctx.strokeStyle='#40b4fd';ctx.lineWidth=2.5;ctx.stroke();
      }
      // The white seams belong to the neighbouring pieces too. Use the
      // full projected square, including the corners between four stickers.
      if(!move)hit.push([rounded(quad(1),0),i]);
    }
    // Draw the next clockwise arc in the local plane of the active face.
    // The outlined arrow is visible on every sticker colour.
    if(!move&&cue){
      const {normal,up,right}=tiles[faces.indexOf(cue[0])*n*n];
      const arc=a=>screen(add(scale(normal,n),add(scale(up,n*.63*Math.cos(a)),scale(right,n*.63*Math.sin(a)))));
      const dir=cue[1]==="'"?-1:1;
      const end=cue[1]==='2'?Math.PI:Math.PI/2;
      const path=new Path2D();
      for(let i=0;i<=28;i++){
        const p=arc(dir*end*i/28);
        if(!i)path.moveTo(...p);else path.lineTo(...p);
      }
      const tip=arc(dir*end),d=unit(add(arc(dir*(end-.04)),scale(tip,-1)));
      for(const sign of [-1,1]){
        path.moveTo(...tip);
        path.lineTo(...add(tip,add(scale(d,size*.28),scale([-d[1],d[0]],sign*size*.24))));
      }
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke(path);
      ctx.strokeStyle='#40b4fd';ctx.lineWidth=4;ctx.stroke(path);
    }
  }
  function stopCue(){if(cueFrame!==null){cancelAnimationFrame(cueFrame);cueFrame=null}}
  function show(s){
    stopCue();drag=null;
    canvas.dataset.cube=s;
    canvas.setAttribute('aria-label',[...faces].map((f,i)=>word(sides[f])+' '+[...s.slice(i*n*n,(i+1)*n*n)].map(k=>word(names[k])).join(', ')).join('. '));
    draw(s);
  }
  let finish=null;
  function settle(){
    if(finish)finish();
  }
  function animate(s,m,next,from=0,to=1,ms=0){
    settle();stopCue();drag=null;cue='';marks=[];
    if(quiet()){show(next);return Promise.resolve()}
    return new Promise(resolve=>{
      finish=()=>{cancelAnimationFrame(active);active=null;finish=null;show(next);resolve()};
      const start=performance.now(),duration=ms||Math.max(75,(m.endsWith('2')?370:245)*Math.abs(to-from));
      function frame(t){
        const f=Math.min(1,Math.max(0,(t-start)/duration));
        if(f===1){finish();return}
        const ease=1-(1-f)**3;draw(s,m,from+(to-from)*ease);active=requestAnimationFrame(frame);
      }
      draw(s,m,from);active=requestAnimationFrame(frame);
    });
  }
  // Two whole turns on the spot. Both ends look the same only if it's solved.
  const spin=ms=>animate(last,'y',last,0,8,ms);
  function preview(e){
    if(drag?.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y,len=Math.hypot(dx,dy);
    if(drag.i===null){if(!drag.backgroundAxis&&len>10)drag.backgroundAxis=Math.abs(dy)>Math.abs(dx)?'vertical':'horizontal';if(drag.backgroundAxis==='vertical'){window.scrollBy(0,(drag.lastY??drag.y)-e.clientY);drag.lastY=e.clientY;}return;}
    let along=drag.dir?dx*drag.dir[0]+dy*drag.dir[1]:0;
    // Return to the starting pose before turning the opposite way.
    if(drag.dir&&along<0){drag.m='';drag.dir=null;drag.fraction=0;draw(drag.state)}
    if(!drag.dir){const m=drag.i!==null?swipe(drag.i,dx,dy):'';
      if(!m)return;drag.m=m;drag.dir=[dx/len,dy/len];along=len}
    const distance=Math.max(46,Math.min(canvas.clientWidth,canvas.clientHeight)*.24);
    drag.fraction=Math.min(1,Math.max(0,along/distance));draw(drag.state,drag.m,drag.fraction)
  }
  function cancelDrag(){const d=drag;drag=null;if(!d)return;if(d.m&&d.fraction)animate(d.state,d.m,d.state,d.fraction,0);else draw(d.state)}
  if(still)return {show};
  // This canvas handles the whole gesture using pointer events. Letting
  // Chromium also start a native fling can swallow the next button tap.
  const touch=e=>{if(e.cancelable)e.preventDefault()};canvas.addEventListener('touchstart',touch,{passive:false});
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button||active!==null||drag)return;
    if(cueFrame!==null){stopCue();draw(last)}
    const box=canvas.getBoundingClientRect();
    const x=(e.clientX-box.left)*canvas.width/box.width;
    const y=(e.clientY-box.top)*canvas.height/box.height;
    // Prefer an exact hit before allowing for the painted outline.
    ctx.save();ctx.lineWidth=2;
    const target=hit.find(([p])=>ctx.isPointInPath(p,x,y))||hit.find(([p])=>ctx.isPointInStroke(p,x,y));
    ctx.restore();
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,i:target?target[1]:null,state:last,m:'',dir:null,fraction:0,start:performance.now()};
  };
  canvas.onpointermove=preview;
  canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(drag?.id===e.pointerId)cancelDrag()};
  canvas.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;const d=drag;
    if(onTap&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<8){drag=null;draw(d.state);onTap();return}
    if(d.i===null){drag=null;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(d.backgroundAxis!=='vertical'&&Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2)onSwitch(dx<0?1:-1);return;}preview(e);
    const distance=Math.hypot(e.clientX-d.x,e.clientY-d.y),quick=distance>=18&&distance/Math.max(1,performance.now()-d.start)>.7;
    if(d.m&&(d.fraction>=.32||quick)){drag=null;onTurn(d.m,d.fraction)}else cancelDrag();
  };
  const observer=new ResizeObserver(()=>{if(last&&active===null&&canvas.clientWidth&&canvas.clientHeight){if(drag?.m)draw(drag.state,drag.m,drag.fraction);else draw(last)}});observer.observe(canvas);
  function close(){settle();stopCue();observer.disconnect();canvas.removeEventListener('touchstart',touch);canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=null;drag=null}
  return {show,animate,settle,spin,close,guide(m,ring=[]){cue=m;marks=ring;if(last&&active===null)draw(last)}};
}

return {board,swipe,snapshot(canvas,state){board(canvas,null,undefined,true).show(state);return canvas}}
}
