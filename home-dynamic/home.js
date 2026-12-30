/* Puzzle-first Home, isolated component. Derived renderer from #44. */
(function(root){'use strict';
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
const routes=['own','challenge','dailyScramble','dailySolve','learn','faces','mosaic','saved','records','settings'];
function session(n=3){
 let model=geometry(n),level=0,position,turns,history;
 function begin(){position=model.replay(model.solved,[['R'],["F'"],['U'],['R','U'],['F','R']][level%5]);turns=0;history=[]}begin();
 function state(){return {size:model.n,position,turns,done:model.completed(position),canUndo:history.length>0,challenge:level%5}}
 function move(m){const next=model.turn(position,m);history.push({position,turns});position=next;if(!'xyz'.includes(m[0]))turns++;return state()}
 function undo(){const old=history.pop();if(old){position=old.position;turns=old.turns}return state()}
 function next(){level++;begin();return state()}
 function size(n){model=geometry(n);level=0;begin();return state()}
 function destination(name){if(!routes.includes(name))throw Error('destination');
  return name==='challenge'?{destination:name,puzzle:model.n+'x'+model.n,position,frame:'physical-URFDLB-WRGYOB'}:name==='own'?{destination:name,puzzle:model.n+'x'+model.n}:{destination:name}}
 return {state,move,undo,next,size,destination}
}
function copyContext(c){const count=v=>Number.isInteger(v)?Math.min(5,Math.max(0,v)):0,r=c?.resume;
 return {dailyScramble:count(c?.dailyScramble),dailySolve:count(c?.dailySolve),resume:r&&['dailyScramble','dailySolve','learn','mosaic','saved'].includes(r.destination)&&typeof r.label==='string'&&r.label.trim()?{destination:r.destination,label:r.label.slice(0,100)}:null}}
function presentation(s,c){
 if(s.done)return ['Solved!','Try another challenge, or solve a real puzzle.','Another challenge','next'];
 if(s.turns)return ['Keep going','Finish the puzzle, or follow the solution.','Solve this puzzle','challenge'];
 if(c.resume)return ['Welcome back','A puzzle is ready whenever you are.',c.resume.label,c.resume.destination];
 return [s.challenge<3?'One turn away':'A little challenge','Swipe a layer. Drag beside the cube to turn the whole puzzle.','Solve my own cube','own']
}
function renderer(model){const {n,faces,tiles}=model;
const colours={U:'#ffffff',R:'#f32749',F:'#08bc78',D:'#ffdf2b',L:'#ff841b',B:'#2185ff'};
const names={U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'};
const sides={U:'top',R:'right',F:'front',D:'bottom',L:'left',B:'back'};
const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const scale=(v,k)=>v.map(x=>x*k);
const add=(v,w)=>v.map((x,i)=>x+w[i]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>scale(v,1/Math.hypot(...v));
const eye=unit([.8,.69,1]), horizontal=unit(cross([0,1,0],eye)),vertical=cross(eye,horizontal);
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

function board(canvas,onTurn){
  const ctx=canvas.getContext('2d');
  let hit=[],active=null,last,drag=null,cue='',marks=[],cueFrame=null;
  function draw(s,move='',fraction=0){
    last=s;hit=[];canvas.dataset.previewMove=move;canvas.dataset.previewFraction=String(fraction);
    const h=canvas.clientHeight,w=canvas.clientWidth;
    const ratio=Math.min(devicePixelRatio||1,3);
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);
    const size=Math.min(w,h)/(3.825*n);
    const screen=v=>add([w/2,h*.49],scale(project(v),size));
    const spin=!!move&&'xyz'.includes(move[0]),slice=!!move&&'MES'.includes(move[0]);
    const ax=move?axis(spin?'RUF'['xyz'.indexOf(move[0])]:slice?'LDF'['MES'.indexOf(move[0])]:move[0]):[0,0,0];
    const angle=fraction*Math.PI/2*(move[1]==='2'?2:move[1]?-1:1);
    // Six faces on each of the eight pieces, including internal plastic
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
      ctx.strokeStyle='#091b36';ctx.lineWidth=4;ctx.stroke(path);
    }
  }
  function stopCue(){if(cueFrame!==null){cancelAnimationFrame(cueFrame);cueFrame=null}}
  function show(s){
    stopCue();drag=null;
    canvas.dataset.cube=s;
    canvas.setAttribute('aria-label',[...faces].map((f,i)=>sides[f]+' '+[...s.slice(i*n*n,(i+1)*n*n)].map(k=>names[k]||'blank').join(', ')).join('. '));
    draw(s);
  }
  let finish=null;
  function settle(){
    if(finish)finish();
  }
  function animate(s,m,next,from=0,to=1){
    settle();stopCue();drag=null;cue='';marks=[];
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){show(next);return Promise.resolve()}
    return new Promise(resolve=>{
      finish=()=>{cancelAnimationFrame(active);active=null;finish=null;show(next);resolve()};
      const start=performance.now(),duration=Math.max(75,(m.endsWith('2')?370:245)*Math.abs(to-from));
      function frame(t){
        const f=Math.min(1,Math.max(0,(t-start)/duration));
        if(f===1){finish();return}
        const ease=1-(1-f)**3;draw(s,m,from+(to-from)*ease);active=requestAnimationFrame(frame);
      }
      draw(s,m,from);active=requestAnimationFrame(frame);
    });
  }
  // A single gentle invitation, not a move. Any touch/key action interrupts it.
  function hint(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||active!==null||drag)return;
    const s=last,start=performance.now();stopCue();
    function tick(t){const f=(t-start-400)/760;if(f>=1){cueFrame=null;draw(s);return}if(f>=0)draw(s,'R',.20*Math.sin(Math.PI*f));cueFrame=requestAnimationFrame(tick)}
    cueFrame=requestAnimationFrame(tick)
  }
  function preview(e){
    if(drag?.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y,len=Math.hypot(dx,dy);
    let along=drag.dir?dx*drag.dir[0]+dy*drag.dir[1]:0;
    // Return to the starting pose before turning the opposite way.
    if(drag.dir&&along<0){drag.m='';drag.dir=null;drag.fraction=0;draw(drag.state)}
    if(!drag.dir){const m=drag.i!==null?swipe(drag.i,dx,dy):len<18?'':Math.abs(dx)>Math.abs(dy)?(dx>0?"y'":'y'):(dy>0?"x'":'x');
      if(!m)return;drag.m=m;drag.dir=[dx/len,dy/len];along=len}
    const distance=Math.max(46,Math.min(canvas.clientWidth,canvas.clientHeight)*.24);
    drag.fraction=Math.min(1,Math.max(0,along/distance));draw(drag.state,drag.m,drag.fraction)
  }
  function cancelDrag(){const d=drag;drag=null;if(!d)return;if(d.m&&d.fraction)animate(d.state,d.m,d.state,d.fraction,0);else draw(d.state)}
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
    if(drag?.id!==e.pointerId)return;preview(e);const d=drag;
    const distance=Math.hypot(e.clientX-d.x,e.clientY-d.y),quick=distance>=18&&distance/Math.max(1,performance.now()-d.start)>.7;
    if(d.m&&(d.fraction>=.32||quick)){drag=null;onTurn(d.m,d.fraction)}else cancelDrag();
  };
  const observer=new ResizeObserver(()=>{if(last&&active===null&&canvas.clientWidth&&canvas.clientHeight){if(drag?.m)draw(drag.state,drag.m,drag.fraction);else draw(last)}});observer.observe(canvas);
  function close(){settle();stopCue();observer.disconnect();canvas.removeEventListener('touchstart',touch);canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=null;drag=null}
  return {show,animate,settle,close,hint,guide(m,ring=[]){cue=m;marks=ring;if(last&&active===null)draw(last)}};
}

return {board,swipe}
}
function mount(host,{onRoute=()=>{},context={},size=3}={}){
 if(!host||typeof onRoute!=='function')throw Error('Home host or route callback');
 const root=document.createElement('section');root.className='cq-home';root.innerHTML="<style>.cq-home{box-sizing:border-box;max-width:560px;margin:auto;padding:10px 16px;min-height:min(690px,calc(100dvh - 16px));display:flex;flex-direction:column;color:#142c44;background:radial-gradient(ellipse at 50% 34%,#f5fffa 0,#e6f5f0 65%,#d5eee5 100%);border-radius:20px;font:1rem/1.4 system-ui,sans-serif}.cq-home *{box-sizing:border-box}.cq-home button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;touch-action:manipulation;min-height:44px;padding:6px 10px;border-radius:9px}.cq-home button:focus-visible,.cq-home summary:focus-visible{outline:3px solid #142c44;outline-offset:2px}.cq-home button:disabled{opacity:.35;cursor:default}.cq-home [hidden]{display:none!important}.cq-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cq-top strong{font-size:1.12rem;letter-spacing:-.035em;flex:1;min-width:106px;line-height:1.12}.cq-top .cq-settings{flex:none;color:#142c44;font-size:1.25rem;min-width:44px;padding:0;border:1px solid #142c44;background:white}.cq-switch{display:flex;border:2px solid #142c44;border-radius:11px;overflow:hidden;flex-shrink:0;background:white}.cq-switch button{min-width:44px;font-size:.88rem}.cq-switch [aria-pressed=true]{background:#142c44;color:white}.cq-stage{position:relative;flex:1;display:flex;align-items:center;min-height:230px;background:radial-gradient(ellipse 36% 7% at 50% 91%,#12354522,transparent)}.cq-stage canvas{display:block;touch-action:none;width:100%;height:clamp(230px,46dvh,420px);cursor:grab}.cq-stage canvas:active{cursor:grabbing}.cq-count{position:absolute;bottom:4px;right:4px;font-size:.84rem;color:#366259}.cq-home .cq-undo{position:absolute;top:2px;right:2px;font-size:.84rem;color:#366259}.cq-home h1{text-align:center;font-size:clamp(1.55rem,7vw,2.45rem);line-height:1.08;letter-spacing:-.04em;margin:2px 0 0;color:inherit}.cq-prompt{text-align:center;color:#31576b;min-height:2.8em;font-size:.88rem;margin:6px 0 10px}.cq-home .cq-primary{font-size:1.06rem;font-weight:800;padding:12px 10px;width:100%;color:#142c44;background:#ffe252;border:2px solid #142c44;box-shadow:0 4px #142c44;border-radius:15px;min-height:49px;overflow-wrap:anywhere}.cq-home .cq-primary:active{transform:translateY(2px);box-shadow:0 2px #142c44}.cq-home[data-state=solved] .cq-primary{background:#a9e5cb;color:#142c44}.cq-utility{display:flex;justify-content:center;gap:12px;align-items:flex-start;margin:4px 0}.cq-utility button,.cq-utility summary{font-size:.84rem;color:#31576b}.cq-utility details{min-width:100px}.cq-utility summary{cursor:pointer;padding:12px 5px;min-height:44px}.cq-utility:has(details[open]){flex-wrap:wrap}.cq-utility details[open]{flex:1 1 100%}.cq-keys{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}.cq-home .cq-keys button{min-width:44px;background:white;color:#142c44;border:1px solid #b5c9ce}.cq-dailies{display:flex;border-top:1px solid #142c4433;border-bottom:1px solid #142c4433;padding:5px 0;gap:4px}.cq-dailies button{flex:1;text-align:left;color:#142c44;min-width:0;overflow-wrap:anywhere}.cq-dailies button:last-child{text-align:right}.cq-dailies span{display:block;font-weight:750;font-size:.88rem}.cq-dailies small{display:block;color:#366259;font-size:.78rem}.cq-links{display:flex;flex-wrap:wrap;justify-content:center;column-gap:1px;padding-top:4px}.cq-links button{font-size:.84rem;color:#31576b;padding:4px 7px}@media(max-height:700px){.cq-home{min-height:0;padding-top:7px;padding-bottom:5px}.cq-stage{min-height:215px}.cq-stage canvas{height:clamp(215px,43dvh,340px)}.cq-prompt{min-height:0;margin:5px 0 8px}.cq-utility{margin:1px 0}.cq-home h1{font-size:1.7rem}}@media(max-width:350px){.cq-home{padding-inline:9px}.cq-top strong{font-size:1rem}.cq-links button{padding-inline:6px}}@media(orientation:landscape) and (max-height:500px){.cq-home{min-height:0;display:grid;grid-template-columns:1fr 1fr;align-items:center;column-gap:15px;max-width:840px}.cq-top,.cq-dailies,.cq-links{grid-column:1/-1}.cq-stage{grid-row:2/span 4;grid-column:1;min-height:230px}.cq-stage canvas{height:240px}.cq-home h1,.cq-prompt,.cq-primary,.cq-utility{grid-column:2}}</style><header class=\"cq-top\"><strong>Gwil’s Cube Quest</strong><div class=\"cq-switch\" role=\"group\" aria-label=\"Home challenge puzzle\"><button data-size=\"3\" aria-pressed=\"true\">3×3</button><button data-size=\"2\" aria-pressed=\"false\">2×2</button></div><button class=\"cq-settings\" data-route=\"settings\" aria-label=\"Settings\">⚙</button></header>\n<div class=\"cq-stage\"><canvas role=\"img\" aria-label=\"Interactive cube\"></canvas><span class=\"cq-count\" data-el=\"count\"></span><button class=\"cq-undo\" data-act=\"undo\">↶ Undo</button></div>\n<h1 data-el=\"cue\" aria-live=\"polite\"></h1><p class=\"cq-prompt\" data-el=\"prompt\"></p><button class=\"cq-primary\" data-act=\"primary\"></button>\n<div class=\"cq-utility\"><button data-act=\"next\">Another challenge</button><details><summary>Turn controls</summary><div class=\"cq-keys\" data-el=\"keys\" aria-label=\"Cube turns\"></div></details></div>\n<nav class=\"cq-dailies\" aria-label=\"Daily challenges\"><button data-route=\"dailyScramble\"><span>Daily Scramble</span><small data-el=\"scrambleCount\"></small></button><button data-route=\"dailySolve\"><span>Daily Solve</span><small data-el=\"solveCount\"></small></button></nav>\n<nav class=\"cq-links\" aria-label=\"Activities\"><button data-route=\"own\">My Cube</button><button data-route=\"learn\">Learn</button><button data-route=\"faces\">One Face</button><button data-route=\"mosaic\">Mosaic</button><button data-route=\"saved\">My scrambles</button><button data-route=\"records\">My records</button></nav>";host.append(root);
 const $=s=>root.querySelector(s),el=s=>$('[data-el="'+s+'"]'),act=s=>$('[data-act="'+s+'"]');
 root.querySelectorAll('button').forEach(b=>b.type='button');
 const game=session(size);let ctx=copyContext(context),board,closed=false;
 const labels={U:'Top',R:'Right',F:'Front',D:'Bottom',L:'Left',B:'Back',M:'Middle',E:'Equator',S:'Standing'};
 function buttons(){const keys=el('keys');keys.replaceChildren();
  for(const m of [...(faces+(game.state().size===3?'MES':''))].flatMap(f=>[f,f+"'"]).concat(['x',"x'",'y',"y'",'z',"z'"])){
   const b=document.createElement('button');b.type='button';b.dataset.move=m;
   const rot=['x',"x'",'y',"y'",'z',"z'"].indexOf(m);b.textContent=rot>=0?['↑','↓','←','→','↻','↺'][rot]:m.replace("'","′");
   b.setAttribute('aria-label',rot>=0?'Turn whole cube '+['up','down','left','right','clockwise','anticlockwise'][rot]:labels[m[0]]+(m[1]?' anticlockwise':' clockwise'));b.onclick=()=>move(m);keys.append(b)}}
 function update(){const s=game.state(),p=presentation(s,ctx);
  el('cue').textContent=p[0];el('prompt').textContent=p[1];act('primary').textContent=p[2];act('undo').disabled=!s.canUndo;
  el('count').textContent=s.turns?s.turns+' '+(s.turns===1?'turn':'turns'):'';el('scrambleCount').textContent=ctx.dailyScramble+' / 5';el('solveCount').textContent=ctx.dailySolve+' / 5';
  root.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===s.size));
  act('next').hidden=s.done;root.querySelector('[data-route="own"]').hidden=p[3]==='own';root.dataset.state=s.done?'solved':s.turns?'playing':'ready'}
 function move(m,progress=0){if(closed)return;board.settle();const from=game.state().position,s=game.move(m);board.animate(from,m,s.position,progress);update()}
 function show(){board.settle();board.show(game.state().position);update()}
 function next(){game.next();show()}
 function route(name){if(!closed)onRoute(game.destination(name))}
 function makeBoard(){if(board)board.close();board=renderer(geometry(game.state().size)).board($('canvas'),move);board.show(game.state().position);buttons();update()}
 root.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{const n=+b.dataset.size;if(n!==game.state().size){game.size(n);makeBoard()}});
 root.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>route(b.dataset.route));act('undo').onclick=()=>{game.undo();show()};act('next').onclick=next;
 act('primary').onclick=()=>{const p=presentation(game.state(),ctx);if(p[3]==='next')next();else route(p[3])};makeBoard();board.hint();
 return {state:game.state,updateContext(value){if(!closed){ctx=copyContext(value);update()}},close(){if(closed)return;closed=true;board.close();root.remove()}}
}
root.CubeQuestHome=Object.freeze({mount,geometry,session,copyContext,presentation,renderer});
})(globalThis);
