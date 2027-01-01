// Guided four-face camera capture for the four-colour Pyraminx.
// The guide and sticker addresses come from the same outward face as manual entry.
// No image leaves the camera canvas. Only reviewed colour letters enter the solver.
import {flatFace} from './input.mjs';
import {inspect} from './solver.mjs';
import {basis,turnBasis,projected} from './scan-guide.mjs';

export const order=Object.freeze([3,1,2,0]);
export const size=360;
const colours='GRBY',blank='?'.repeat(36);
const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const norm=rgb=>{const hi=Math.max(...rgb);return hi<48?null:rgb.map(v=>v/hi)};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const mean=p=>p[0].map((_,i)=>p.reduce((n,v)=>n+v[i],0)/p.length);
export function geometry(face){
 const width=300,height=width*Math.sqrt(3)/2;
 return flatFace(face).cells.map(c=>({id:c.id,points:c.points.map(([x,y])=>[(size-width)/2+x*width,(size-height)/2+y*height])}));
}
export function classify(rgb){
 const [r,g,b]=rgb,hi=Math.max(...rgb),lo=Math.min(...rgb),d=hi-lo,s=d/(hi||1);
 const h=((hi===r?(g-b)/(d||1):hi===g?2+(b-r)/(d||1):4+(r-g)/(d||1))*60+360)%360;
 // Only four supported colours; an orange/white/grey or very dim patch is NOT guessed.
 // Broad ranges offer suggestions; their boundary bands always need a human check.
 if(hi<48||s<.30)return {id:'?',q:0};
 const id=h<23||h>=332?'R':h>=34&&h<=77?'Y':h>=82&&h<=174?'G':h>=181&&h<=268?'B':'?';
 const weak=hi<78||s<.47||[0,23,34,77,82,174,181,268,332].slice(1).some(x=>Math.abs(h-x)<7);
 return {id,q:id==='?'?0:weak?.48:1};
}
function pixel(data,p){
 const x=Math.max(0,Math.min(size-1,Math.round(p[0]))),y=Math.max(0,Math.min(size-1,Math.round(p[1])));
 const k=(y*size+x)*4;return [data[k],data[k+1],data[k+2]];
}
function edges(cells){
 const map=new Map(),key=p=>p.map(x=>x.toFixed(3)).join(',');
 for(const {points} of cells)for(let i=0;i<3;i++){
  const a=points[i],b=points[(i+1)%3],k=[key(a),key(b)].sort().join('/');
  const seen=map.get(k);if(seen)seen.count++;else map.set(k,{a,b,count:1})
 }
 return [...map.values()];
}
// An aligned face needs evidence of its outline AND its subdividing seams.
// This is deliberately a guide, not a free-position/perspective detector.
export function alignment(data,face){
 if(data?.length!==size*size*4)return {ok:false,inner:0,outer:0};
 const nominal=geometry(face),lines=edges(nominal);
 // Search around the displayed guide, not the whole frame. A person cannot
 // match a fixed triangle to the pixel while holding a phone in one hand.
 // Fit translation, scale, slight foreshortening and roll, then sample using
 // that same fit. Still demand outer AND internal seams; no colour-only match.
 function score(p){
  const [dx,dy,sx,sy,roll]=p,point=([x,y])=>[180+dx+(x-180)*sx-(y-180)*roll,180+dy+(y-180)*sy+(x-180)*roll];
  let inner=0,outer=0,evidence=0;
  for(const {a:aa,b:bb,count} of lines){
   const a=point(aa),b=point(bb),dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),n=[-dy/d,dx/d];
   let supported=0;
   for(const t of [.22,.36,.5,.64,.78]){
    const pt=mix(a,b,t),at=k=>pixel(data,pt.map((v,i)=>v+k*n[i]));
    const left=at(-10),right=at(10);
    const boundary=dist(left,right)>37;
    const seam=[-5,-2,0,2,5].some(k=>{const c=at(k);return dist(left,c)>33&&dist(right,c)>33&&Math.max(...c)<Math.max(...left)-12&&Math.max(...c)<Math.max(...right)-12});
    if(boundary||seam)supported++;
   }
   evidence+=supported;
   if(supported>=4){if(count===2)inner++;else outer++}
  }
  const ok=inner>=6&&outer>=6,quality=inner*1.4+outer+evidence*.12-.018*(Math.abs(p[0])+Math.abs(p[1]))-1.5*(Math.abs(sx-1)+Math.abs(sy-1))-Math.abs(roll);
  return {ok,inner,outer,quality,params:p,cells:nominal.map(c=>({...c,points:c.points.map(point)}))};
 }
 let best=score([0,0,1,1,0]);if(best.ok)return best;
 const keep=p=>{if(Math.abs(p[0])>18||Math.abs(p[1])>18||p[2]<.84||p[2]>1.13||p[3]<.84||p[3]>1.13||Math.abs(p[4])>.12)return;
  const r=score(p);if(r.ok&&!best.ok||r.ok===best.ok&&r.quality>best.quality)best=r};
 for(const dx of [-14,0,14])for(const dy of [-14,0,14])for(const scale of [.9,1,1.08])keep([dx,dy,scale,scale,0]);
 // Refine independently for a slightly tipped/rolled puzzle.
 for(const steps of [[7,7,.065,.065,.06],[3,3,.035,.035,.03]])for(let i=0;i<5;i++){
  const p=best.params.slice();for(const sign of [-1,1]){const q=p.slice();q[i]+=sign*steps[i];keep(q)}
 }
 return best;
}
function fromRefs(raw,refs){
 const v=norm(raw.rgb);if(!v||raw.purity<.6)return raw;
 const ranked=Object.entries(refs).map(([id,r])=>[id,dist(v,r)]).sort((a,b)=>a[1]-b[1]);
 // No lone reference can override a hue; all four must be reviewed first.
 if(ranked.length!==4)return raw;
 const [[id,d],[alt,other]]=ranked;
 if(d>.105||other-d<.095)return raw;
 return {...raw,id,q:Math.min(.88,raw.purity),alt};
}
export function readFace(data,face,refs={}){
 const aligned=alignment(data,face);
 if(!aligned.ok)return {...aligned,tiles:[]};
 const tiles=aligned.cells.map(({id,points})=>{
  const c=mean(points),patch=[];
  // Sample well inside each triangle: centre and rings toward its corners/edges.
  for(const target of [c,...points,...points.map((p,i)=>mix(p,points[(i+1)%3],.5))]){
   for(const f of [.22,.40,.55])patch.push(pixel(data,mix(c,target,f)));
  }
  const rgb=[0,1,2].map(i=>median(patch.map(p=>p[i]))),votes={};
  for(const p of patch){const r=classify(p);if(r.id!=='?')votes[r.id]=(votes[r.id]||0)+r.q}
  const best=Object.keys(votes).sort((a,b)=>votes[b]-votes[a])[0]||'?',purity=(votes[best]||0)/patch.length;
  const raw=classify(rgb),consistent=raw.id===best;
  const tile={sticker:id,rgb,purity,id:consistent&&purity>=.6?best:'?',q:consistent?purity:0};
  return fromRefs(tile,refs)
 });
 const coherent=tiles.filter(t=>t.id!=='?'&&t.purity>=.6).length;
 // A noisy or patterned background can have line contrast without nine
 // plausible sticker interiors. Require enough coherent colour patches too.
 return coherent>=6?{...aligned,tiles,coherent}:{...aligned,ok:false,tiles:[],coherent};
}
// Only reviewed samples from prior faces can supply references. Uncertain
// or non-colour samples are not used to calibrate the next side.
export function createSession(){
 let state=blank,pending=null,confirmed=new Set(),samples=new Map();
 function references(exclude,light){
  const votes={};
  for(const [face,tiles] of samples)if(face!==exclude)for(const t of tiles){
   if(!!t.light!==light)continue;
   const v=norm(t.rgb);if(v&&t.purity>=.6&&Math.max(...t.rgb)-Math.min(...t.rgb)>=55)(votes[t.reviewed]??=[]).push(v)
  }
  return Object.fromEntries(Object.entries(votes).map(([k,v])=>[k,[0,1,2].map(i=>median(v.map(p=>p[i])))]))
 }
 return {
  get state(){return state},get pending(){return pending},get complete(){return confirmed.size===4},
  done:face=>confirmed.has(face),
  capture(data,face,light=false){
   const r=readFace(data,face,references(face,light));if(r.ok)pending={face,tiles:r.tiles,values:r.tiles.map(t=>t.id),light};return r
  },
  // Reopen a previously confirmed face without changing its image-derived references.
  review(face){
   if(!confirmed.has(face))return false;
   const tiles=samples.get(face);pending={face,tiles,values:[...state.slice(face*9,face*9+9)],light:!!tiles[0]?.light};return true
  },
  set(index,id){
   if(!pending||!Number.isInteger(index)||index<0||index>=9||!colours.includes(id)||id.length!==1)return false;
   pending.values[index]=id;return true
  },
  confirm(){
   if(!pending||pending.values.some(c=>!colours.includes(c)))return false;
   const {face,values,tiles,light}=pending;
   state=state.slice(0,face*9)+values.join('')+state.slice(face*9+9);
   samples.set(face,tiles.map((t,i)=>({...t,reviewed:values[i],light})));confirmed.add(face);pending=null;return true
  },
  discard(){pending=null},
  result(){return confirmed.size===4?inspect(state):{ok:false}}
 }
}

const langIndex=lang=>Math.max(0,['en','cy','es','zh','ja'].indexOf(lang==='zh-Hans'?'zh':lang));
const words={
 intro:'Start with any face|Dechreua gydag unrhyw wyneb|Empieza por cualquier cara|从任意一面开始|どの面からでも開始',
 startCam:'Start camera|Cychwyn y camera|Iniciar cámara|启动相机|カメラを起動',
 turn:'Turn the whole puzzle|Tro’r pos cyfan|Gira todo el puzle|转动整个魔方|パズル全体を回す',
 tip:'Tip to see underneath|Gogwydda i weld oddi tano|Inclina para ver la base|倾斜以查看底面|底面が見えるように傾ける',
 replay:'Replay turn|Ailchwarae’r tro|Repetir giro|重播转动|回転をもう一度',
 scanning:'Scan this face|Sgania’r wyneb hwn|Escanea esta cara|扫描这一面|この面を読み取る',
 scanNow:'Scan now|Sganio nawr|Escanear ahora|立即识别|今すぐスキャン',
 check:'Check this face|Gwiria’r wyneb hwn|Comprueba esta cara|检查此面|この面を確認',
 finish:'Confirm puzzle|Cadarnhau’r pos|Confirmar puzle|确认魔方|パズルを確認',
 lightOn:'Light on|Golau ymlaen|Luz encendida|灯已开|ライト点灯中',
 lightOff:'Light off|Golau i ffwrdd|Luz apagada|灯已关|ライト消灯中',
 lightUnavailable:'Light unavailable|Dim golau ar gael|Luz no disponible|补光灯不可用|ライトを使えません',
 discard:'Leave this scan? Unfinished faces will be lost.|Gadael y sgan? Collir yr wynebau anorffenedig.|¿Salir del escaneo? Se perderán las caras sin terminar.|离开扫描？尚未完成的面将丢失。|スキャンを終了しますか？途中の面は失われます。',
 hold0:'Hold it with a point at the top and a side facing you.|Dalia fe gyda phwynt ar y brig ac ochr yn dy wynebu.|Sujétalo con una punta arriba y una cara hacia ti.|让一个尖角朝上，一面朝向你。|とがった角を上、1つの面を手前に。',
 hold1:'Keep that point at the top. Turn the whole puzzle left.|Cadwa’r pwynt hwnnw ar y brig. Tro’r pos cyfan i’r chwith.|Mantén esa punta arriba. Gira todo el puzle a la izquierda.|保持尖角朝上，把整个魔方向左转。|同じ角を上にしたまま全体を左へ。',
 hold2:'Turn the whole puzzle left once more.|Tro’r pos cyfan i’r chwith eto.|Gira todo el puzle otra vez a la izquierda.|再次向左转整个魔方。|もう一度全体を左へ。',
 hold3:'Turn left to the first side, then tip the top away to see underneath.|Tro i’r chwith i’r ochr gyntaf, yna gogwydda’r brig oddi wrthyt i weld oddi tano.|Gira a la izquierda a la primera cara, luego inclina la punta hacia atrás para ver la base.|向左转回第一面，然后向后倾斜尖角以查看底面。|左へ回して最初の面に戻し、角を奥に傾けて底面を見る。',
 start:'Starting camera…|Wrthi’n agor y camera…|Iniciando cámara…|正在启动相机…|カメラを起動中…',
 align:'Hold the face inside the guide and keep still. It scans automatically.|Dalia’r wyneb o fewn y canllaw a dal yn llonydd. Mae’n sganio’n awtomatig.|Mantén la cara dentro de la guía y quieta. Se escanea automáticamente.|将这一面放入引导框并保持不动，即可自动扫描。|面をガイドの中に合わせて静止すると、自動で読み取ります。',
 aligning:'Looking for the face|Chwilio am yr wyneb|Buscando la cara|寻找这一面|面を探しています',
 holdStill:'Hold steady|Dal yn llonydd|Mantén inmóvil|保持稳定|そのまま静止',
 adjusting:'Adjusting light…|Addasu’r golau…|Ajustando la luz…|正在调整光线…|明るさを調整中…',
 hold:'Aligned — hold still to capture automatically.|Wedi alinio — daliwch yn llonydd i sganio’n awtomatig.|Alineado: mantén la posición para capturar automáticamente.|已对齐——保持静止以自动识别。|合っています。そのまま保持すると自動撮影します。',
 capture:'Capture face|Tynnu llun yr ochr|Capturar cara|识别此面|面を読み取る',
 retry:'Retake face|Ailsganio’r ochr|Volver a capturar|重新识别|撮り直す',
 noMatch:'Not aligned yet. Adjust the triangle, use even light, and try again.|Heb alinio eto. Addasa’r triongl, defnyddia olau gwastad a rho gynnig arall.|Aún no está alineado. Ajusta el triángulo, usa luz uniforme e inténtalo otra vez.|尚未对齐。调整三角形，使用均匀光照后重试。|まだ合っていません。三角形を合わせ、均一な明るさでお試しください。',
 reviewTap:'Check all nine colours. Tap any mistake to correct it.|Gwiria’r naw lliw. Tapa unrhyw gamgymeriad i’w gywiro.|Comprueba los nueve colores. Toca cualquier error para corregirlo.|检查九个颜色，点击错误的色块进行更正。|9色を確認し、間違いをタップして修正してください。',
 pickColour:'What colour is the selected sticker?|Pa liw yw’r sticer sydd wedi’i ddewis?|¿De qué color es la pegatina seleccionada?|所选色块是什么颜色？|選んだステッカーは何色ですか？',
 cancel:'Cancel|Canslo|Cancelar|取消|キャンセル',
 rescan:'Rescan|Ailsganio|Volver a escanear|重新扫描|再スキャン',
 confirmShared:'Confirm this face|Cadarnhau’r ochr hon|Confirmar esta cara|确认这一面|この面を確認',
 four:'Four scans, then check the puzzle.|Pedwar sgan, yna gwirio’r pos.|Cuatro escaneos y luego comprueba el puzle.|扫描四面，然后检查整个魔方。|4面を読み取ってからパズルを確認します。',
 review:'Check all nine colours against your real puzzle. Choose a colour and tap any triangle to correct it.|Gwiria’r naw lliw ar dy bos go iawn. Dewisa liw a thapio triongl i’w gywiro.|Comprueba los nueve colores del rompecabezas real. Elige un color y toca un triángulo para corregirlo.|对照实物检查九个颜色。选择颜色并点击三角形进行修正。|実物と9色を照合し、色を選んで三角形をタップして修正してください。',
 confirm:'Confirm face|Cadarnhau’r ochr|Confirmar cara|确认此面|面を確認',
 ready:'All four faces checked. Compare them with your Pyraminx before solving.|Y pedair ochr wedi’u gwirio. Cymhara nhw â dy Byramincs cyn datrys.|Cuatro caras comprobadas. Compáralas con tu Pyraminx antes de resolver.|四面均已检查。求解前请与实物再次核对。|4面を確認しました。解く前に実物と比較してください。',
 invalid:'These colours do not form a possible Pyraminx. Review a face or retake it. Check the underside orientation too.|Dyw’r lliwiau hyn ddim yn Byramincs posibl. Gwiria ochr neu ailsgania hi. Gwiria gyfeiriad yr ochr isaf hefyd.|Estos colores no forman un Pyraminx posible. Revisa o vuelve a capturar una cara. Comprueba también la orientación de la base.|这些颜色无法组成有效的金字塔魔方。复查或重新识别某一面，并检查底面方向。|この色の並びは実在できません。各面を確認または撮り直し、底面の向きも確認してください。',
 permission:'Camera unavailable. Check permission, try again, or enter the colours by hand.|Camera ddim ar gael. Gwiria’r caniatâd, rho gynnig arall neu rho’r lliwiau â llaw.|Cámara no disponible. Comprueba el permiso, reintenta o introduce los colores manualmente.|相机不可用。请检查权限、重试或手动输入颜色。|カメラを利用できません。許可を確認して再試行するか、手動で色を入力してください。',
 type:'Type in the colours|Teipio’r lliwiau|Introducir los colores|输入颜色|色を手入力',
 manual:'Enter colours by hand|Rhoi’r lliwiau â llaw|Introducir colores a mano|手动输入颜色|色を手動入力',
 solve:'Solve it|Datrysa fe|Resuélvelo|开始求解|解く',
 again:'Try camera again|Rhoi cynnig arall ar y camera|Reintentar cámara|重试相机|カメラを再試行',
 previous:'Review previous face|Gwirio’r ochr flaenorol|Revisar la cara anterior|复查上一面|前の面を確認',
 back:'Back to four faces|Yn ôl at y pedair ochr|Volver a las cuatro caras|返回四面|4面に戻る',
 side:'Face|Ochr|Cara|面|面',
 blank:'Unknown|Anhysbys|Desconocido|未知|不明',
 red:'Red|Coch|Rojo|红|赤',green:'Green|Gwyrdd|Verde|绿|緑',blue:'Blue|Glas|Azul|蓝|青',yellow:'Yellow|Melyn|Amarillo|黄|黄',
 camera:'Camera is active during capture.|Mae’r camera ymlaen wrth sganio.|La cámara está activa durante la captura.|识别时相机处于活动状态。|読み取り中はカメラが作動します。'
};
const hex={R:'#e72843',G:'#0ba062',B:'#1665cc',Y:'#ffdf24','?':'#547188'};
export function mount(host,{language='en',holds,paint={},onConfirm,onManual,sure,createSurface}={}){
 const t=k=>words[k].split('|')[langIndex(language)],name=c=>t(({R:'red',G:'green',B:'blue',Y:'yellow','?':'blank'})[c]),fill={...hex,...paint};
 holds??=[0,1,2,3].map(i=>t('hold'+i));
 const shared=!!createSurface,surface=shared?createSurface(host,{language,size:3,embedded:true}):null;
 const session=createSession(),doc=host.ownerDocument,video=doc.createElement('video');
 video.muted=true;video.playsInline=true;video.autoplay=true;
 const canvas=doc.createElement('canvas'),raw=doc.createElement('canvas');
 canvas.width=canvas.height=raw.width=raw.height=size;
 const cx=canvas.getContext('2d'),rx=raw.getContext('2d',{willReadFrequently:true});
 let closed=false,stream=null,token=0,frame=0,face=order[0],mode=shared?'intro':'capture',failure=false,ink='G',status='',ready=false,loading=false,hasProgress=false,torch=false,light=false,guideFrame=0,guideTimer=0,guideFrom=3,lightChanging=false,lightSettles=-Infinity,picked=null;
 // Check alignment at roughly 8 Hz; require a continuous half-second hold.
 let lastCheck=-Infinity,alignedSince=null,aligned=false,autoBlocked=false,fitCells=null,lastPattern=null,lastVideoTime=-1;
 const checkEvery=125,holdFor=500,maxGap=300;
 function resetGuide(){lastCheck=-Infinity;alignedSince=null;aligned=false;autoBlocked=false;fitCells=null;lastPattern=null;lastVideoTime=-1;canvas.dataset.aligned='false'}
 function updateStatus(){const msg=root.querySelector('[data-pyr-status]');const value=failure?t('permission'):loading?t('start'):lightChanging?t('adjusting'):autoBlocked&&status?status:aligned?t('hold'):status||t('aligning');if(msg&&msg.textContent!==value)msg.textContent=value}
 const el=(tag,txt,cls)=>{const e=doc.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
 const button=(txt,act,primary=false)=>{const e=el('button',txt,primary?'pill':'button');e.type='button';e.addEventListener('click',act);return e};
 const root=shared?surface.view:el('div',null,'pyrScan');
 if(!shared){root.style.cssText='display:grid;gap:10px;max-width:460px;margin:auto;';host.append(root)}
 canvas.style.cssText='display:block;width:100%;height:auto;max-width:360px;margin:auto;border-radius:10px;background:#161b23';
 if(shared){canvas.style.cssText='display:block;width:100%;height:100%;object-fit:contain';root.getElementById('camera').replaceChildren(canvas,root.getElementById('count'))}
 canvas.setAttribute('aria-label',t('align'));canvas.setAttribute('role','img');
 function stopCamera(){
  token++;loading=false;ready=false;cancelAnimationFrame(frame);frame=0;stopGuide();resetGuide();light=false;lightChanging=false;lightSettles=-Infinity;
  stream?.getTracks().forEach(track=>track.stop());stream=null;video.pause();video.srcObject=null;
  rx.clearRect(0,0,size,size);cx.clearRect(0,0,size,size);
 }
 function close(){if(closed)return;closed=true;stopCamera();doc.removeEventListener('visibilitychange',hidden);globalThis.removeEventListener('pagehide',hidePage);(shared?surface.shell:root).remove()}
 function stopGuide(){if(guideFrame)cancelAnimationFrame(guideFrame);clearTimeout(guideTimer);guideFrame=guideTimer=0}
 function manual(){if(closed)return;const leave=()=>{if(closed)return;close();onManual?.()};if(shared&&hasProgress&&typeof sure==='function')return sure(leave);if(shared&&hasProgress&&!globalThis.confirm?.(t('discard')))return;leave()}
 function hidePage(){stopCamera();if(mode==='capture'){failure=true;render()}else if(mode==='turn'){mode='intro';render()}}
 function hidden(){if(doc.hidden)hidePage()}
 doc.addEventListener('visibilitychange',hidden);globalThis.addEventListener('pagehide',hidePage);
 function draw(now=performance.now()){
  if(closed||mode!=='capture'||!stream)return;
  if(video.readyState>=2&&video.videoWidth&&video.videoHeight){
   const n=Math.min(video.videoWidth,video.videoHeight),x=(video.videoWidth-n)/2,y=(video.videoHeight-n)/2;
   rx.drawImage(video,x,y,n,n,0,0,size,size);cx.drawImage(raw,0,0);ready=!lightChanging&&now>=lightSettles;
   const capture=root.querySelector('[data-pyr-capture]');if(capture)capture.disabled=!ready;
   if(!ready){resetGuide();updateStatus()}
   if(ready&&now-lastCheck>=checkEvery&&(!Number.isFinite(video.currentTime)||video.currentTime!==lastVideoTime)){
    lastVideoTime=video.currentTime;
    const data=rx.getImageData(0,0,size,size).data,reading=readFace(data,face),ok=reading.ok;
    fitCells=ok?reading.cells:null;
    const pattern=ok?reading.tiles.map(t=>t.id).join(''):null;
    if(pattern!==lastPattern){
     const compatible=pattern&&lastPattern&&[...pattern].filter((c,i)=>c!=='?'&&lastPattern[i]!=='?'&&c!==lastPattern[i]).length<=1;
     if(!compatible){alignedSince=null;autoBlocked=false}lastPattern=pattern;
    }
    if(!ok||now-lastCheck>maxGap){alignedSince=null;autoBlocked=false}
    lastCheck=now;aligned=ok;canvas.dataset.aligned=String(ok);if(shared)get('count').textContent=ok?t('holdStill'):t('aligning');
    if(ok&&!autoBlocked){if(alignedSince===null)alignedSince=now;status=''}
    updateStatus();
    if(ok&&!autoBlocked&&alignedSince!==null&&now-alignedSince>=holdFor){
     // The exact sampled frame still goes through all nine colour checks.
     if(take(data))return;
    }
   }
   for(const {points} of fitCells||geometry(face)){
    cx.beginPath();points.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();
    cx.strokeStyle='#101820';cx.lineWidth=3.5;cx.stroke();cx.strokeStyle=aligned?'#35ee7e':'#ffffff';cx.lineWidth=1.5;cx.stroke()
   }
  }else{
   ready=false;resetGuide();const capture=root.querySelector('[data-pyr-capture]');if(capture)capture.disabled=true;updateStatus()
  }
  frame=requestAnimationFrame(draw)
 }
 async function camera(){
  if(closed||loading||stream)return;
  const mine=++token;failure=false;loading=true;ready=false;render();
  try{
   const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
   if(closed||mine!==token){s.getTracks().forEach(track=>track.stop());return}
   stream=s;video.srcObject=s;
   s.getVideoTracks().forEach(track=>track.addEventListener('ended',()=>{if(stream===s){stopCamera();failure=true;render()}},{once:true}));
   await video.play();
   if(closed||mine!==token)return;
   const track=s.getVideoTracks()[0];
   if(shared&&torch&&track?.getCapabilities?.().torch){try{await track.applyConstraints({advanced:[{torch:true}]})}catch{}if(closed||mine!==token)return}
   light=!!track?.getSettings?.().torch;
   loading=false;render();draw()
  }catch{
   if(closed||mine!==token)return;stopCamera();failure=true;render()
  }
 }
 function take(data){
  if(!ready||closed||mode!=='capture'||!stream)return false;
  // Use the raw crop, never the overlaid preview. Nothing is saved as a photo.
  const result=session.capture(data??rx.getImageData(0,0,size,size).data,face,light);
  if(!result.ok){status=t('noMatch');alignedSince=null;autoBlocked=true;updateStatus();return false}
  hasProgress=true;picked=null;status='';mode='review';stopCamera();render();return true
 }
 function begin(f){resetGuide();session.discard();face=f;mode='capture';status='';failure=false;render();camera()}
 function previous(){
  stopCamera();session.discard();
  if(session.complete){mode='summary';render();return}
  const prior=order.slice(0,order.indexOf(face)).reverse().find(f=>session.done(f));
  if(prior!==undefined){face=prior;session.review(prior);mode='review';render()}
 }
 function approve(){
  if(!session.confirm())return;picked=null;
  const next=order.find(f=>!session.done(f));
  if(next!==undefined){if(shared){guideFrom=face;face=next;mode='turn';status='';render();playGuide()}else begin(next)}else{mode='summary';status='';render()}
 }
 function shape(f,values,editable){
  const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 40 360 280');svg.setAttribute('role',editable?'group':'img');svg.setAttribute('aria-label',t('side')+' '+(order.indexOf(f)+1));svg.style.cssText='display:block;width:100%;max-width:'+(editable?'320':'160')+'px;margin:auto';
  geometry(f).forEach(({points},i)=>{
   const p=doc.createElementNS(svg.namespaceURI,'polygon');p.setAttribute('points',points.map(v=>v.join(',')).join(' '));p.setAttribute('fill',fill[values[i]]||fill['?']);p.setAttribute('stroke','#1b202a');p.setAttribute('stroke-width','4');p.setAttribute('stroke-linejoin','round');
   if(editable){
    p.setAttribute('role','button');p.setAttribute('tabindex','0');p.setAttribute('aria-label',(i+1)+': '+name(values[i]));
    if(shared&&picked===i){p.setAttribute('stroke','#ffffff');p.setAttribute('stroke-width','7')}
    const set=()=>{if(shared){picked=i;render();return}session.set(i,ink);p.setAttribute('fill',fill[ink]);p.setAttribute('aria-label',(i+1)+': '+name(ink));values[i]=ink;root.querySelector('[data-pyr-confirm]').disabled=values.includes('?')};
    p.addEventListener('click',set);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set()}})
   }
   svg.append(p)
  });return svg
 }
 function render(){
  if(closed)return;
  if(shared){renderShared();return}
  root.replaceChildren();
  if(mode==='summary'){
   const valid=session.result().ok,msg=el('p',t(valid?'ready':'invalid'));msg.setAttribute('role',valid?'status':'alert');root.append(msg);
   const grid=el('div');grid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px';
   for(const f of order){const b=button(t('side')+' '+(order.indexOf(f)+1),()=>{face=f;session.review(f);picked=null;mode='review';render()});b.append(shape(f,[...session.state.slice(f*9,f*9+9)],false));grid.append(b)}
   root.append(grid);if(valid)root.append(button(t('solve'),()=>{const cube=session.state;if(!session.result().ok)return;close();onConfirm(cube)},true));root.append(button(t('manual'),()=>{manual()}));return
  }
  const index=order.indexOf(face);root.append(el('h2',t('side')+' '+(index+1)+' / 4'),el('p',holds[index]));
  if(mode==='review'){
   const values=session.pending.values;root.append(el('p',t('review')),shape(face,values,true));
   const row=el('div');row.style.cssText='display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px';
   for(const c of colours){
    const b=button(name(c),()=>{ink=c;for(const e of row.children){const selected=e.dataset.ink===ink;e.setAttribute('aria-pressed',String(selected));e.style.outline=selected?'2px solid currentColor':'none'}});b.dataset.ink=c;b.style.cssText='min-width:0;padding:8px 2px;overflow-wrap:anywhere;border:3px solid '+fill[c];b.setAttribute('aria-pressed',String(c===ink));b.style.outline=c===ink?'2px solid currentColor':'none';row.append(b)
   }
   root.append(row);const b=button(t('confirm'),approve,true);b.dataset.pyrConfirm='';b.disabled=values.includes('?');root.append(b,button(t('retry'),()=>begin(face)));
  }else{
   root.append(el('p',t('align')),canvas);
   const msg=el('p');msg.dataset.pyrStatus='';msg.setAttribute('role','status');root.append(msg);updateStatus();
   if(failure)root.append(button(t('again'),camera,true));else{const b=button(t('capture'),()=>take(),true);b.dataset.pyrCapture='';b.disabled=!ready;root.append(b)}
  }
  if(session.complete||order.slice(0,index).some(f=>session.done(f)))root.append(button(t(session.complete?'back':'previous'),previous));
  root.append(button(t('manual'),()=>{manual()}))
 }
 const get=id=>root.getElementById(id);
 function addAction(label,fn,primary=false){const b=button(label,fn,primary);if(primary)b.className='go';get('actions').append(b);return b}
 function preview(b){
  const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 260 220');svg.setAttribute('role','img');svg.setAttribute('aria-label',t('side')+' '+(order.indexOf(face)+1));
  for(const {id,face:side,points} of projected(b)){
   const p=doc.createElementNS(ns,'polygon');p.setAttribute('points',points.map(v=>v.join(',')).join(' '));
   p.setAttribute('fill',fill[session.state[id]]||fill['?']);p.setAttribute('fill-opacity',String(side===face?1:.88));p.setAttribute('stroke','#191b20');p.setAttribute('stroke-width','3');p.setAttribute('stroke-linejoin','round');svg.append(p)
  }
  get('scene').replaceChildren(svg)
 }
 function playGuide(explicit=false){
  stopGuide();if(closed||mode!=='turn')return;
  const from=guideFrom,to=face,legs=to===0?[from,3,0]:[from,to],duration=to===0?1700:950;
  const go=()=>{if(!closed&&mode==='turn')begin(face)};
  if(explicit||!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){
   const start=performance.now(),animate=now=>{
    if(closed||mode!=='turn')return;
    const progress=Math.min(1,Math.max(0,(now-start)/duration)),x=progress*(legs.length-1),leg=Math.min(legs.length-2,Math.floor(x)),t=x-leg;
    preview(turnBasis(legs[leg],legs[leg+1],t*t*(3-2*t)));
    if(progress<1)guideFrame=requestAnimationFrame(animate)
   };guideFrame=requestAnimationFrame(animate)
  }
  guideTimer=setTimeout(go,duration+1100)
 }
 async function toggleLight(b){
  const track=stream?.getVideoTracks()[0],mine=token;if(lightChanging||!track?.getCapabilities?.().torch)return;
  lightChanging=true;ready=false;resetGuide();b.disabled=true;updateStatus();
  try{await track.applyConstraints({advanced:[{torch:!light}]});if(closed||mine!==token)return;light=!!track.getSettings?.().torch;torch=light;b.textContent=t(light?'lightOn':'lightOff')}catch{if(!closed&&mine===token)b.textContent=t('lightUnavailable')}finally{if(!closed&&mine===token){lightChanging=false;lightSettles=performance.now()+350;resetGuide();b.disabled=false;updateStatus()}}
 }
 function renderShared(){
  const index=order.indexOf(face),isScan=mode==='capture',review=mode==='review',summary=mode==='summary';
  const steps=get('steps'),scene=get('scene'),msg=get('status'),actions=get('actions'),choices=get('choices');
  for(const x of [steps,scene,msg,actions,choices])x.replaceChildren();
  msg.dataset.pyrStatus='';get('camera').hidden=!isScan;scene.hidden=isScan;scene.style.height='';scene.dataset.pyrView=summary?'summary':review?'review':'guide';
  get('title').textContent=t(summary?'finish':review?'check':mode==='turn'?(face===0?'tip':'turn'):isScan?'scanning':'intro');
  get('hint').textContent=summary?t(session.result().ok?'ready':'invalid'):review?'':isScan?t('align'):holds[index];
  for(const [i,f] of order.entries()){
   const b=button('',()=>{if(!session.done(f))return;stopCamera();session.discard();face=f;session.review(f);picked=null;mode='review';render()});
   b.setAttribute('aria-current',String(f===face&&!summary));b.setAttribute('aria-label',t('side')+' '+(i+1));b.disabled=!session.done(f)||(!summary&&f===face)||isScan||mode==='turn';
   b.style.setProperty('--c',fill['?']);b.style.setProperty('--ink','#ffffff');b.append(el('i',session.done(f)?'✓':String(i+1)));steps.append(b)
  }
  if(summary){
   scene.style.height='auto';const grid=el('div');grid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;width:100%';
   for(const [i,f] of order.entries()){
    const b=button(t('side')+' '+(i+1),()=>{face=f;session.review(f);picked=null;mode='review';render()});
    b.style.cssText='padding:5px;font-size:12px';b.append(shape(f,[...session.state.slice(f*9,f*9+9)],false));grid.append(b)
   }scene.append(grid);
   if(session.result().ok)addAction(t('finish'),()=>{if(closed||!session.result().ok)return;const cube=session.state;close();onConfirm(cube)},true);
   addAction(t('type'),manual);return
  }
  if(review){
   const values=session.pending.values;
   scene.append(shape(face,values,true));
   msg.textContent=t(picked===null?'reviewTap':'pickColour');
   if(picked!==null){for(const c of colours){
    const b=button(name(c),()=>{session.set(picked,c);picked=null;render()});
    b.dataset.ink=c;const dot=el('i');dot.style.background=fill[c];b.prepend(dot);choices.append(b)
   }choices.append(button(t('cancel'),()=>{picked=null;render()}))}
   const b=addAction(t('confirmShared'),approve,true);b.dataset.pyrConfirm='';b.disabled=values.includes('?');addAction(t('rescan'),()=>begin(face));return
  }
  if(isScan){
   get('count').textContent=loading?t('start'):'';updateStatus();
   if(failure){addAction(t('again'),camera,true);addAction(t('type'),manual);return}
   // Automatic capture is the normal shared workflow; no extra tap is
   // needed while holding both the puzzle and the phone.
   const track=stream?.getVideoTracks()[0];if(track?.getCapabilities?.().torch){const b=addAction(t(light?'lightOn':'lightOff'),()=>toggleLight(b))}
   addAction(t('type'),manual);return
  }
  preview(mode==='intro'?turnBasis(2,face,.50):basis(face));
  if(mode==='turn'){addAction(t('scanNow'),()=>begin(face),true);addAction(t('replay'),()=>playGuide(true))}
  else{msg.textContent=t('four');addAction(t('startCam'),()=>begin(face),true);addAction(t('type'),manual)}
 }
 render();if(!shared)camera();return Object.freeze({close,get started(){return hasProgress}})

}
