// Guided four-face camera capture for the four-colour Pyraminx.
// The guide and sticker addresses come from the same outward face as manual entry.
// No image leaves the camera canvas. Only reviewed colour letters enter the solver.
import {flatFace} from './input.mjs';
import {inspect} from './solver.mjs';
import {lastFaces,suspects} from './last-face.mjs';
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
 const id=h<23||h>=332?'R':h>=34&&h<=83?'Y':h>=87&&h<=174?'G':h>=181&&h<=268?'B':'?';
 const weak=hi<78||s<.47||[23,34,83,87,174,181,268,332].some(x=>Math.abs(h-x)<(x>30&&x<90?4:7));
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
function brighten(data){
 const hist=new Uint32Array(256);let total=0;
 for(let y=60;y<300;y+=4)for(let x=60;x<300;x+=4){const i=(y*size+x)*4;hist[Math.max(data[i],data[i+1],data[i+2])]++;total++}
 let v=0,n=0;while(v<255){n+=hist[v];if(n>=total*.9)break;v++}
 if(v<45||v>=190)return data;
 const gain=Math.min(3,215/v),out=new Uint8ClampedArray(data);
 for(let i=0;i<out.length;i+=4)for(let c=0;c<3;c++)out[i+c]=data[i+c]*gain;
 return out
}
export function alignment(data,face){
 if(data?.length!==size*size*4)return {ok:false,inner:0,outer:0};
 data=brighten(data);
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
  return {ok,inner,outer,evidence,quality,params:p,cells:nominal.map(c=>({...c,points:c.points.map(point)}))};
 }
 let best=score([0,0,1,1,0]);if(best.inner>=9&&best.outer>=9&&best.evidence>=88)return best;
 const keep=p=>{if(Math.abs(p[0])>18||Math.abs(p[1])>18||p[2]<.84||p[2]>1.13||p[3]<.84||p[3]>1.13||Math.abs(p[4])>.12)return;
  const r=score(p);if(r.ok&&!best.ok||r.ok===best.ok&&r.quality>best.quality)best=r};
 for(const dx of [-14,0,14])for(const dy of [-14,0,14])for(const scale of [.9,1,1.08])keep([dx,dy,scale,scale,0]);
 // Refine independently for a slightly tipped/rolled puzzle.
 for(const steps of [[7,7,.065,.065,.06],[3,3,.035,.035,.03],[3,3,.02,.02,.02],[1.5,1.5,.01,.01,.01]])for(let i=0;i<5;i++){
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
// Sample towards each edge of the fitted triangle, still inset from
// its seams. A logo can be white, dark or another valid puzzle colour.
function checkBorder(data,points,c,tile){
 const probe=p=>{
  const rgb=pixel(data,p),{id,q}=classify(rgb);
  return {rgb,id:q>=.6?id:'?'}
 };
 const sides=points.map((a,i)=>[.20,.35,.50,.65,.80].map(t=>
  probe(mix(c,mix(a,points[(i+1)%3],t),.68))));
 const support=id=>sides.filter(side=>side.filter(p=>p.id===id).length>=4).length;
 if(tile.id!=='?'&&support(tile.id)===3)return tile;
 const corners=points.map(p=>probe(mix(c,p,.60)).id);
 for(const id of colours){
  if(id===tile.id)continue;
  if(support(id)===3){
   const edge=sides.flat().filter(p=>p.id===id);
   return {sticker:tile.sticker,id,rgb:[0,1,2].map(i=>median(edge.map(p=>p.rgb[i]))),
    purity:edge.length/15,q:.55,perimeter:true}
  }
 }
 // A very wide print may obscure all three edge midpoints. Never
 // accept the ink as a confident colour if the corners contradict it.
 if(tile.id!=='?'&&corners[0]!=='?'&&corners[0]!==tile.id&&corners.every(v=>v===corners[0]))
  return {...tile,id:'?',q:0,purity:0,perimeter:true}
 return tile
}
export function readFace(data,face,refs={}){
 const aligned=alignment(data,face);
 if(!aligned.ok)return {...aligned,tiles:[]};
 data=brighten(data);
 let coherent=0;
 const tiles=aligned.cells.map(({id,points})=>{
  const c=mean(points),patch=[];
  // Sample well inside each triangle: centre and rings toward its corners/edges.
  for(const target of [c,...points,...points.map((p,i)=>mix(p,points[(i+1)%3],.5))]){
   for(const f of [.16,.30,.44])patch.push(pixel(data,mix(c,target,f)));
  }
  const rgb=[0,1,2].map(i=>median(patch.map(p=>p[i]))),votes={};
  for(const p of patch){const r=classify(p);if(r.id!=='?')votes[r.id]=(votes[r.id]||0)+r.q}
  const best=Object.keys(votes).sort((a,b)=>votes[b]-votes[a])[0]||'?',purity=(votes[best]||0)/patch.length;
  const raw=classify(rgb),consistent=raw.id===best;
  const tile={sticker:id,rgb,purity,id:consistent&&purity>=.6?best:'?',q:consistent?purity:0};
  // Keep the original alignment gate independent of border suggestions.
  const original=fromRefs(tile,refs);
  if(original.id!=='?'&&original.purity>=.6)coherent++;
  const checked=checkBorder(data,points,c,tile);
  return checked.perimeter?checked:original
 });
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
   if(t.perimeter||!!t.light!==light||t.verified!==true)continue;
   const v=norm(t.rgb);if(v&&t.purity>=.6&&Math.max(...t.rgb)-Math.min(...t.rgb)>=55)(votes[t.reviewed]??=[]).push(v)
  }
  return Object.fromEntries(Object.entries(votes).map(([k,v])=>[k,[0,1,2].map(i=>median(v.map(p=>p[i])))]))
 }
 return {
  get state(){return state},get pending(){return pending},get complete(){return confirmed.size===4},
  done:face=>confirmed.has(face),
  flagged:face=>samples.get(face)?.some(t=>t.perimeter&&!t.verified),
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
  confirm({verified=true,allowUnknown=false}={}){
   if(!pending||pending.values.some(c=>!colours.includes(c)&&!(allowUnknown&&c==='?')))return false;
   const {face,values,tiles,light}=pending;
   state=state.slice(0,face*9)+values.join('')+state.slice(face*9+9);
   samples.set(face,tiles.map((t,i)=>({...t,reviewed:values[i],light,verified})));confirmed.add(face);pending=null;return true
  },
  discard(){pending=null},
  result(){return confirmed.size===4?inspect(state):{ok:false}}
 }
}

const langIndex=lang=>Math.max(0,['en','cy','es','zh','ja'].indexOf(lang==='zh-Hans'?'zh':lang));
const words={
 captured:'Face captured|Wyneb wedi’i sganio|Cara capturada|已扫描此面|面を読み取りました',
 moveAway:'Briefly move the puzzle out of the guide, then show the next face.|Symuda’r pos allan o’r canllaw am eiliad, yna dangosa’r wyneb nesaf.|Retira el puzle un momento y muestra la siguiente cara.|将魔方短暂移出引导框，然后展示下一面。|一度ガイドから外し、次の面を見せてください。',
 scanFront:'Scan the front face|Sgania’r wyneb blaen|Escanea la cara frontal|扫描正面|正面をスキャン',
 scanRight:'Scan the right face|Sgania’r wyneb dde|Escanea la cara derecha|扫描右面|右面をスキャン',
 scanLeft:'Scan the left face|Sgania’r wyneb chwith|Escanea la cara izquierda|扫描左面|左面をスキャン',
 scanBottom:'Scan the bottom face|Sgania’r gwaelod|Escanea la base|扫描底面|底面をスキャン',
 checkFront:'Check the front face|Gwiria’r wyneb blaen|Comprueba la cara frontal|检查正面|正面を確認',
 checkRight:'Check the right face|Gwiria’r wyneb dde|Comprueba la cara derecha|检查右面|右面を確認',
 checkLeft:'Check the left face|Gwiria’r wyneb chwith|Comprueba la cara izquierda|检查左面|左面を確認',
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
 bottom:'Bottom|Gwaelod|Base|底面|底面',
 checkBottom:'Check the bottom|Gwiria’r gwaelod|Comprueba la base|检查底面|底面を確認',
 confirmBase:'Confirm base|Cadarnhau’r gwaelod|Confirmar base|确认底面|底面を確定',
 saveChanges:'Save changes|Cadw newidiadau|Guardar cambios|保存更改|変更を保存',
 three:'Three scans, then check the bottom.|Tri sgan, yna gwirio’r gwaelod.|Tres escaneos, luego comprueba la base.|扫描三面，然后检查底面。|3面を読み取り、底面を確認します。',
 invalidAny:'These colours can’t all fit. Choose any face above to check. Rings are only suggestions.|Nid yw’r lliwiau hyn i gyd yn ffitio. Dewisa unrhyw ochr uchod i’w gwirio. Awgrymiadau yn unig yw’r cylchoedd.|Estos colores no encajan. Elige cualquier cara arriba para revisarla. Los círculos solo son sugerencias.|这些颜色无法组成合法状态。选择上方任一面检查。圆圈仅供参考。|色が一致しません。上の面を選んで確認してください。印は候補です。',
 ambiguous:'Check the bottom. Tap a question mark and choose its real colour.|Gwiria’r gwaelod. Tapa farc cwestiwn a dewisa ei wir liw.|Comprueba la base. Toca una interrogación y elige su color real.|检查底面。点击问号并选择实际颜色。|底面を確認し、疑問符をタップして実際の色を選んでください。',
 checkCalculated:'Compare the calculated bottom with your puzzle.|Cymhara’r gwaelod a gyfrifwyd â dy bos.|Compara la base calculada con tu puzle.|将推算的底面与实物比较。|計算された底面を実物と比較してください。',
 resetBase:'Reset bottom|Ailosod y gwaelod|Restablecer base|重置底面|底面をリセット',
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
 const scanOrder=order.slice(0,3),allScanned=()=>scanOrder.every(f=>session.done(f));
 let baseEdits=new Map(),baseValues=Array(9).fill('?'),invalid=false,hints=new Set(),checked=new Set(),gate=null,gateTimer=0,capturedTimer=0,scanStart=0,recovery=false,rescanOnly=false;
 // Compare colours at physical screen positions, not the model's differing
 // sticker-ID order on each side.
 function orderedReading(reading,f){
  const cells=geometry(f).map((c,i)=>({i,c:mean(c.points)})).sort((a,b)=>Math.round(a.c[1])-Math.round(b.c[1])||a.c[0]-b.c[0]);
  return cells.map(({i})=>reading.tiles[i])
 }
 function gateRead(reading){
  if(!gate||gate.ready)return;
  if(!reading.ok){gate.lost++;gate.changed=0;if(gate.lost>=2)gate.ready=true;return}
  gate.lost=0;
  const tiles=orderedReading(reading,face),pattern=tiles.map(t=>t.id).join(''),different=tiles.some((t,i)=>t.id!=='?'&&t.id!==gate.pattern[i]&&t.q>=.6);
  if(different){gate.changed=pattern===gate.candidate?gate.changed+1:1;gate.candidate=pattern;if(gate.changed>=2)gate.ready=true}
  else gate.changed=0
 }
 function watchTurn(){
  if(!shared||!gate||gate.ready||!stream||mode!=='turn')return;
  if(video.readyState>=2&&(!Number.isFinite(video.currentTime)||video.currentTime!==gate.time)){
   gate.time=video.currentTime;
   const n=Math.min(video.videoWidth,video.videoHeight);
   rx.drawImage(video,(video.videoWidth-n)/2,(video.videoHeight-n)/2,n,n,0,0,size,size);
   gateRead(readFace(rx.getImageData(0,0,size,size).data,face))
  }
  if(!gate.ready)gateTimer=setTimeout(watchTurn,125)
 }
 function infer(){
  const candidates=lastFaces(session.state),matches=candidates.filter(c=>[...baseEdits].every(([i,v])=>c[i]===v));
  invalid=!matches.length;hints=!candidates.length?suspects(session.state):new Set();
  const pool=matches.length?matches:candidates;
  baseValues=Array.from({length:9},(_,i)=>baseEdits.get(i)??(pool.length&&pool.every(c=>c[i]===pool[0][i])?pool[0][i]:'?'));
  if(invalid&&candidates.length)for(const i of baseEdits.keys())hints.add(i);
  return !invalid
 }
 const baseState=()=>baseValues.join('')+session.state.slice(9);
 function baseReview(){stopGuide();session.discard();if(allScanned())infer();face=0;mode='base';picked=null;render()}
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
  token++;loading=false;ready=false;cancelAnimationFrame(frame);frame=0;stopGuide();clearTimeout(capturedTimer);capturedTimer=0;resetGuide();light=false;lightChanging=false;lightSettles=-Infinity;
  stream?.getTracks().forEach(track=>track.stop());stream=null;video.pause();video.srcObject=null;
  rx.clearRect(0,0,size,size);cx.clearRect(0,0,size,size);
 }
 function close(){if(closed)return;closed=true;stopCamera();doc.removeEventListener('visibilitychange',hidden);globalThis.removeEventListener('pagehide',hidePage);(shared?surface.shell:root).remove()}
 function stopGuide(){if(guideFrame)cancelAnimationFrame(guideFrame);clearTimeout(guideTimer);clearTimeout(gateTimer);guideFrame=guideTimer=gateTimer=0}
 function manual(){if(closed)return;const leave=()=>{if(closed)return;close();onManual?.()};if(shared&&hasProgress&&typeof sure==='function')return sure(leave);if(shared&&hasProgress&&!globalThis.confirm?.(t('discard')))return;leave()}
 function hidePage(){stopCamera();if(mode==='capture'){failure=true;render()}else if(mode==='captured'){face=scanOrder.find(f=>!session.done(f))??0;if(face===0)baseReview();else{mode='intro';render()}}else if(mode==='turn'){if(face===0)baseReview();else{mode='intro';render()}}}
 function hidden(){if(doc.hidden)hidePage()}
 doc.addEventListener('visibilitychange',hidden);globalThis.addEventListener('pagehide',hidePage);
 function draw(now=performance.now()){
  if(closed||mode!=='capture'||!stream)return;
  if(video.readyState>=2&&video.videoWidth&&video.videoHeight){
   const n=Math.min(video.videoWidth,video.videoHeight),x=(video.videoWidth-n)/2,y=(video.videoHeight-n)/2;
   rx.drawImage(video,x,y,n,n,0,0,size,size);cx.drawImage(raw,0,0);ready=!lightChanging&&now>=lightSettles;
   const capture=root.querySelector('[data-pyr-capture]');if(capture)capture.disabled=!ready;
   if(!ready){resetGuide();updateStatus()}
   if(shared&&!rescanOnly&&!recovery&&now-scanStart>=10000){recovery=true;render()}
   if(ready&&now-lastCheck>=checkEvery&&(!Number.isFinite(video.currentTime)||video.currentTime!==lastVideoTime)){
    lastVideoTime=video.currentTime;
    const data=rx.getImageData(0,0,size,size).data,reading=readFace(data,face);
    if(shared&&!rescanOnly&&gate&&!gate.ready){
     gateRead(reading);
     if(!gate.ready){lastCheck=now;aligned=false;alignedSince=null;fitCells=null;status=t('moveAway');get('count').textContent=t('moveAway');updateStatus();frame=requestAnimationFrame(draw);return}
    }
    if(gate?.ready){gate=null;alignedSince=null;lastPattern=null;status=''}
    const ok=reading.ok;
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
   s.getVideoTracks().forEach(track=>track.addEventListener('ended',()=>{if(stream===s){stopCamera();failure=true;if(mode==='captured'||mode==='turn'&&face!==0){face=scanOrder.find(f=>!session.done(f))??face;mode='capture'}render()}},{once:true}));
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
  hasProgress=true;picked=null;status='';
  if(!shared||rescanOnly){rescanOnly=false;mode='review';stopCamera();render();return true}
  const pattern=orderedReading(result,face).map(t=>t.id).join('');
  if(!session.confirm({verified:false,allowUnknown:true}))return false;
  gate={pattern,ready:false,lost:0,changed:0,candidate:'',time:video.currentTime};
  mode='captured';cancelAnimationFrame(frame);frame=0;render();
  capturedTimer=setTimeout(()=>{
   if(closed||mode!=='captured')return;
   const next=scanOrder.find(f=>!session.done(f));
   if(next!==undefined){guideFrom=face;face=next;mode='turn';render();playGuide();return}
   stopCamera();gate=null;
   if(reviewUncertain())return;
   if(!infer()){session.review(face);mode='review';render();return}
   guideFrom=face;face=0;mode='turn';render();playGuide()
  },850);
  return true
 }
 function begin(f){stopGuide();resetGuide();session.discard();face=f;mode='capture';status='';failure=false;recovery=false;scanStart=performance.now();render();if(stream){draw();return}camera()}
 function previous(){
  stopCamera();session.discard();
  if(session.complete){mode='summary';render();return}
  const prior=order.slice(0,order.indexOf(face)).reverse().find(f=>session.done(f));
  if(prior!==undefined){face=prior;session.review(prior);mode='review';render()}
 }
 function reviewUncertain(){
  const f=scanOrder.find(f=>session.state.slice(f*9,f*9+9).includes('?')||session.flagged(f));
  if(f===undefined)return false;
  face=f;session.review(face);mode='review';picked=null;render();return true
 }
 function approve(){
  const revisiting=session.done(face);
  if(!session.confirm())return;checked.add(face);picked=null;
  if(!shared){const next=order.find(f=>!session.done(f));if(next!==undefined)begin(next);else{mode='summary';status='';render()}return}
  const next=scanOrder.find(f=>!session.done(f));
  if(next!==undefined){guideFrom=face;face=next;mode='turn';status='';render();playGuide();return}
  if(reviewUncertain())return;
  if(!infer()){session.review(face);mode='review';render();return}
  if(revisiting){baseReview();return}
  guideFrom=face;face=0;mode='turn';status='';render();playGuide()

 }
 function shape(f,values,editable){
  const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 40 360 280');svg.setAttribute('role',editable?'group':'img');svg.setAttribute('aria-label',t('side')+' '+(order.indexOf(f)+1));svg.style.cssText='display:block;width:100%;max-width:'+(editable?'320':'160')+'px;margin:auto';
  geometry(f).forEach(({points,id},i)=>{
   const p=doc.createElementNS(svg.namespaceURI,'polygon');p.setAttribute('points',points.map(v=>v.join(',')).join(' '));p.setAttribute('fill',fill[values[i]]||fill['?']);p.setAttribute('stroke','#1b202a');p.setAttribute('stroke-width','4');p.setAttribute('stroke-linejoin','round');
   if(editable){
    p.setAttribute('role','button');p.setAttribute('tabindex','0');p.setAttribute('aria-label',(i+1)+': '+name(values[i]));
    if(shared&&(values[i]==='?'||hints.has(id)||session.pending?.tiles[i]?.perimeter&&!checked.has(f))){p.setAttribute('stroke','#ffdf24');p.setAttribute('stroke-width','7')}
    if(shared&&picked===i){p.setAttribute('stroke','#ffffff');p.setAttribute('stroke-width','7')}
    const set=()=>{if(shared){picked=i;render();return}session.set(i,ink);p.setAttribute('fill',fill[ink]);p.setAttribute('aria-label',(i+1)+': '+name(ink));values[i]=ink;root.querySelector('[data-pyr-confirm]').disabled=values.includes('?')};
    p.addEventListener('click',set);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set()}})
   }
   svg.append(p);
   if(editable&&shared&&values[i]==='?'){const [x,y]=mean(points),q=doc.createElementNS(svg.namespaceURI,'text');q.setAttribute('x',x);q.setAttribute('y',y+7);q.setAttribute('text-anchor','middle');q.setAttribute('font-size','22');q.setAttribute('fill','#ffffff');q.setAttribute('pointer-events','none');q.textContent='?';svg.append(q)}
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
   p.setAttribute('fill',fill[side===0&&allScanned()?baseValues[id]:session.state[id]]||fill['?']);p.setAttribute('fill-opacity','1');p.setAttribute('stroke','#191b20');p.setAttribute('stroke-width','3');p.setAttribute('stroke-linejoin','round');svg.append(p)
  }
  get('scene').replaceChildren(svg)
 }
 function playGuide(explicit=false){
  stopGuide();if(closed||mode!=='turn')return;
  const from=guideFrom,to=face,legs=to===0?[from,3,0]:[from,to],duration=to===0?1700:950;
  const go=()=>{if(!closed&&mode==='turn'){if(face===0)baseReview();else begin(face)}};
  if(explicit||!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){
   const start=performance.now(),animate=now=>{
    if(closed||mode!=='turn')return;
    const progress=Math.min(1,Math.max(0,(now-start)/duration)),x=progress*(legs.length-1),leg=Math.min(legs.length-2,Math.floor(x)),t=x-leg;
    const blend=t<.25?t*1.6:t>.75?.6+(t-.75)*1.6:.4+(t-.25)*.4;
    preview(turnBasis(legs[leg],legs[leg+1],blend));
    if(progress<1)guideFrame=requestAnimationFrame(animate)
   };guideFrame=requestAnimationFrame(animate)
  }
  guideTimer=setTimeout(go,duration+1100);if(to!==0)watchTurn()
 }
 async function toggleLight(b){
  const track=stream?.getVideoTracks()[0],mine=token;if(lightChanging||!track?.getCapabilities?.().torch)return;
  lightChanging=true;ready=false;resetGuide();b.disabled=true;updateStatus();
  try{await track.applyConstraints({advanced:[{torch:!light}]});if(closed||mine!==token)return;light=!!track.getSettings?.().torch;torch=light;b.textContent=t(light?'lightOn':'lightOff')}catch{if(!closed&&mine===token)b.textContent=t('lightUnavailable')}finally{if(!closed&&mine===token){lightChanging=false;lightSettles=performance.now()+350;resetGuide();b.disabled=false;updateStatus()}}
 }
 function renderShared(){
  const index=order.indexOf(face),isScan=mode==='capture',base=mode==='base',review=mode==='review'||base,complete=allScanned(),captured=mode==='captured';
  const steps=get('steps'),scene=get('scene'),msg=get('status'),actions=get('actions'),choices=get('choices');
  for(const x of [steps,scene,msg,actions,choices])x.replaceChildren();
  msg.dataset.pyrStatus='';get('camera').hidden=!isScan;scene.hidden=isScan;scene.style.height='';scene.dataset.pyrView=review?'review':'guide';
  get('title').textContent=t(base?'checkBottom':captured?'captured':review?['checkFront','checkRight','checkLeft','checkBottom'][index]:mode==='turn'?(face===0?'tip':'turn'):isScan?['scanFront','scanRight','scanLeft','scanBottom'][index]:'intro');
  get('hint').textContent=review?'':isScan?t('align'):holds[index];
  for(const [i,f] of order.entries()){
   const available=f===0?complete:session.done(f);
   const b=button('',()=>{
    if(!available)return;stopCamera();
    // Moving between sides during the final check keeps any edits, even
    // if that side is still incomplete. It is not marked checked and
    // cannot supply colour references until explicitly approved.
    const pending=session.pending;
    if(mode==='review'&&pending&&session.done(pending.face)&&pending.values.join('')!==session.state.slice(pending.face*9,pending.face*9+9)){
     if(session.confirm({verified:false,allowUnknown:true})){
      checked.delete(pending.face);if(allScanned())infer()
     }
    }
    session.discard();picked=null;if(f===0){baseReview();return}face=f;session.review(f);mode='review';render()
   });
   b.setAttribute('aria-current',String(f===face));b.setAttribute('aria-label',f===0?t('bottom'):t('side')+' '+(i+1));b.disabled=!available||f===face||!review;
   b.style.setProperty('--c',fill['?']);b.style.setProperty('--ink','#ffffff');if(f!==0&&session.done(f)&&!checked.has(f))b.className='captured';b.append(el('i',f===0?'?':checked.has(f)?'✓':String(i+1)));steps.append(b)
  }
  if(captured){const pic=shape(face,[...session.state.slice(face*9,face*9+9)],false);pic.style.maxWidth='320px';scene.append(pic);return}
  if(review){
   const values=base?baseValues:session.pending.values;
   scene.append(shape(face,values,true));
   msg.textContent=t(picked!==null?'pickColour':invalid?'invalidAny':base?(values.includes('?')?'ambiguous':'checkCalculated'):'reviewTap');
   if(picked!==null){for(const c of colours){
    const b=button(name(c),()=>{if(base){baseEdits.set(picked,c);infer()}else session.set(picked,c);picked=null;render()});
    b.dataset.ink=c;const dot=el('i');dot.style.background=fill[c];b.prepend(dot);choices.append(b)
   }choices.append(button(t('cancel'),()=>{picked=null;render()}))}
   if(base){
    const b=addAction(t('confirmBase'),()=>{if(closed||invalid||baseValues.includes('?')||!inspect(baseState()).ok)return;const cube=baseState();close();onConfirm(cube)},true);
    b.disabled=invalid||values.includes('?')||!inspect(baseState()).ok;
    if(baseEdits.size)addAction(t('resetBase'),()=>{baseEdits.clear();infer();picked=null;render()});
    if(!invalid)addAction(t('replay'),()=>{guideFrom=2;mode='turn';render();playGuide(true)});
    return
   }
   const b=addAction(t(complete?'saveChanges':'confirmShared'),approve,true);b.dataset.pyrConfirm='';b.disabled=values.includes('?');addAction(t('rescan'),()=>{rescanOnly=true;gate=null;begin(face)});return
  }
  if(isScan){
   get('count').textContent=loading?t('start'):'';updateStatus();
   if(failure){addAction(t('again'),()=>begin(face),true);addAction(t('type'),manual);return}
   // Automatic capture is the normal shared workflow; no extra tap is
   // needed while holding both the puzzle and the phone.
   const track=stream?.getVideoTracks()[0];if(recovery||rescanOnly){if(track?.getCapabilities?.().torch){const b=addAction(t(light?'lightOn':'lightOff'),()=>toggleLight(b))}
   addAction(t('type'),manual)}return
  }
  preview(mode==='intro'?turnBasis(2,face,.50):turnBasis(face===0?3:guideFrom,face,.55));
  if(mode==='turn'){}
  else{msg.textContent=t('three');addAction(t('startCam'),()=>begin(face),true);addAction(t('type'),manual)}
 }
 render();if(!shared)camera();return Object.freeze({close,get started(){return hasProgress}})

}
