import {faces,tiles} from './model.mjs';
export const colours={U:'#ffffff',R:'#f32749',F:'#08bc78',D:'#ffdf2b',L:'#ff841b',B:'#2185ff'};
export const names={U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'};
export const sides={U:'top',R:'right',F:'front',D:'bottom',L:'left',B:'back'};
const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const scale=(v,k)=>v.map(x=>x*k);
const add=(v,w)=>v.map((x,i)=>x+w[i]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>scale(v,1/Math.hypot(...v));
const eye=unit([.8,.69,1]), horizontal=unit(cross([0,1,0],eye)),vertical=cross(eye,horizontal);
const project=p=>[dot(p,horizontal),-dot(p,vertical)];
const axis=f=>tiles[faces.indexOf(f)*4].normal;
const faceOf=v=>[...faces].find(f=>dot(axis(f),v)===1);
function rotate(v,n,a){
  const c=Math.cos(a);
  return add(add(scale(v,c),scale(cross(v,n),Math.sin(a))),scale(n,dot(n,v)*(1-c)));
}

// Match the initial swipe to a tangent on the touched face. The starting
// sticker selects which layer, so crossing another sticker cannot change it.
export function swipe(i,dx,dy){
  if(Math.hypot(dx,dy)<12)return '';
  const {normal,point,up,right}=tiles[i];
  const score=v=>dot(unit(project(v)),unit([dx,dy]));
  const a=score(up),b=score(right);
  if(Math.abs(Math.abs(a)-Math.abs(b))<.08)return '';
  const tangent=Math.abs(a)>Math.abs(b)?scale(up,Math.sign(a)):scale(right,Math.sign(b));
  const n=cross(tangent,normal);
  return dot(point,n)>0?faceOf(n):faceOf(scale(n,-1))+"'";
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

export function board(canvas,onTurn){
  const ctx=canvas.getContext('2d');
  let hit=[],active=null,last,drag=null,cue='',marks=[];
  function draw(s,move='',fraction=0){
    last=s;hit=[];
    const h=canvas.clientHeight,w=canvas.clientWidth;
    const ratio=Math.min(devicePixelRatio||1,3);
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);
    const size=Math.min(w,h)/7.65;
    const screen=v=>add([w/2,h*.49],scale(project(v),size));
    const spin='xyz'.includes(move[0]);
    const n=move?axis(spin?'RUF'['xyz'.indexOf(move[0])]:move[0]):[0,0,0];
    const angle=fraction*Math.PI/2*(move[1]==='2'?2:move[1]?-1:1);
    // Six faces on each of the eight pieces, including internal plastic
    // revealed during a turn. Paint the far layer before the near layer.
    const quads=[];
    for(let i=0;i<24;i++){
      const {point,normal,up,right}=tiles[i];
      const side=dot(point,n),moving=spin||side>0;
      const transform=v=>moving?rotate(v,n,angle):v;
      for(const sign of [1,-1]){
        const outward=transform(scale(normal,sign));
        if(dot(outward,eye)<.001)continue;
        const mid=transform(add(point,scale(normal,.99*sign)));
        const quad=width=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>
          screen(add(mid,transform(add(scale(right,x*width),scale(up,y*width))))));
        quads.push({i,sign,quad,outward,depth:dot(mid,eye),layer:spin?0:side*dot(n,eye)});
      }
    }
    for(const {i,sign,quad,outward} of quads.sort((a,b)=>a.layer-b.layer||a.depth-b.depth)){
      const outline=rounded(quad(1),.10);
      ctx.fillStyle='#101e34';ctx.strokeStyle='#101e34';ctx.lineWidth=1;
      ctx.fill(outline);ctx.stroke(outline);
      if(sign<0)continue;
      const path=rounded(quad(.907),.17);
      const colour=colours[s[i]]||'#a3b4ca';
      ctx.fillStyle=colour;ctx.fill(path);
      ctx.fillStyle='rgba(9,24,53,'+(.055*(1-outward[1])+.065*outward[0])+')';
      ctx.fill(path);
      ctx.strokeStyle='#ffffff55';ctx.lineWidth=1.3;ctx.stroke(path);
      if(!move&&marks.includes(i)){
        const centre=quad(0)[0];
        ctx.beginPath();ctx.arc(...centre,size*.24,0,Math.PI*2);
        ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke();
        ctx.strokeStyle='#122945';ctx.lineWidth=2.5;ctx.stroke();
      }
      // The black seams belong to the neighbouring pieces too. Use the
      // full projected square, including the corners between four stickers.
      if(!move)hit.push([rounded(quad(1),0),i]);
    }
    // Draw the next clockwise arc in the local plane of the active face.
    // The outlined arrow is visible on every sticker colour.
    if(!move&&cue){
      const {normal,up,right}=tiles[faces.indexOf(cue[0])*4];
      const arc=a=>screen(add(scale(normal,2),add(scale(up,1.26*Math.cos(a)),scale(right,1.26*Math.sin(a)))));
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
      ctx.strokeStyle='#091b36';ctx.lineWidth=4;ctx.stroke(path);
    }
  }
  function show(s){
    drag=null;
    canvas.dataset.cube=s;
    canvas.setAttribute('aria-label',[...faces].map((f,i)=>sides[f]+' '+[...s.slice(i*4,i*4+4)].map(k=>names[k]||'blank').join(', ')).join('. '));
    draw(s);
  }
  let finish=null;
  function settle(){
    if(finish)finish();
  }
  function animate(s,m,next){
    settle();
    drag=null;cue='';marks=[];
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){show(next);return Promise.resolve()}
    return new Promise(resolve=>{
      finish=()=>{
        cancelAnimationFrame(active);
        active=null;finish=null;
        show(next);resolve();
      };
      const start=performance.now();
      function frame(t){
        const f=Math.min(1,Math.max(0,(t-start)/(m.endsWith('2')?370:245)));
        if(f===1){finish();return}
        draw(s,m,f*f*(3-2*f));active=requestAnimationFrame(frame);
      }
      active=requestAnimationFrame(frame);
    });
  }
  // This canvas handles the whole gesture using pointer events. Letting
  // Chromium also start a native fling can swallow the next button tap.
  canvas.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button||active!==null)return;
    const box=canvas.getBoundingClientRect();
    const x=(e.clientX-box.left)*canvas.width/box.width;
    const y=(e.clientY-box.top)*canvas.height/box.height;
    // Prefer an exact hit before allowing for the painted outline.
    ctx.save();ctx.lineWidth=2;
    const target=hit.find(([p])=>ctx.isPointInPath(p,x,y))||hit.find(([p])=>ctx.isPointInStroke(p,x,y));
    ctx.restore();
    if(!target)return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,i:target[1]};
  };
  canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
  canvas.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    const m=swipe(drag.i,e.clientX-drag.x,e.clientY-drag.y);
    drag=null;
    if(m)onTurn(m);
  };
  new ResizeObserver(()=>{if(last&&active===null)draw(last)}).observe(canvas);
  return {show,animate,settle,guide(m,ring=[]){cue=m;marks=ring;if(last&&active===null)draw(last)}};
}
