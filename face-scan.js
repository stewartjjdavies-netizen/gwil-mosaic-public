// Embedded Face by face. Requires cube-check.js and solver/complete.js.
// Trial 04 uses a single planar grid. The two-view perspective tracker is not used.
(()=>{
'use strict';
// With orange underneath, the white grid is half a turn from game order.
const topOrder=[8,7,6,5,4,3,2,1,0];
// Work on a square 180px crop. Fit the four grid lines in each direction
// independently, with a small allowance for roll and foreshortening.
// The planar reader and per-run palette are shared; only the lattice and centre-specific evidence differ.
// Both sizes use the existing camera colour IDs (U white, F red, L green, D yellow, B orange, R blue).
function createFaceVision(size=3){
if(size!==2&&size!==3)throw Error('Unsupported scan size');
const N=180,F='URFDLB',area=size*size,small=size===2;
function locate(data,prev){
 const planes=[new Float32Array(N*N),new Float32Array(N*N)];
 for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){
   const i=y*N+x;
   for(let a=0;a<2;a++){
    const step=a?N:1,lo=(i-step)*4,hi=(i+step)*4;
    planes[a][a?x*N+y:i]=Math.min(1,(Math.abs(data[hi]-data[lo])+Math.abs(data[hi+1]-data[lo+1])+Math.abs(data[hi+2]-data[lo+2]))/105)
   }
 }
 function axis(a){
   let best={score:-1};
   for(let k=-4;k<=4;k++){
    const tilt=k*.05,h=new Float32Array(N);
    for(let y=small?44:45;y<(small?137:136);y+=2){
     const off=y*N+Math.round((y-90)*tilt);
     for(let x=3;x<177;x++)h[x]+=planes[a][off+x]||0
    }
    const v=h.map((t,i)=>Math.min(1,(t+.55*((h[i-1]||0)+(h[i+1]||0)))/49));
    for(let c=small?64:66;c<=(small?116:114);c++)for(let r=small?24:15;r<=(small?39:26);r++){
      if(small){
       if(c-2*r<3||c+2*r>176)continue;
       const mid=v[c],left=v[c-2*r],right=v[c+2*r],extra=Math.max(v[c-4*r]||0,v[c+4*r]||0);
       const score=mid+.75*(left+right)+.25*Math.min(left,right)-.35*extra-.005*Math.abs(c-90)-.006*Math.abs(r-32)-.01*Math.abs(k)-(prev?.[a]?Math.min(.14,.007*Math.abs(prev[a].c-c)+.012*Math.abs(prev[a].r-r)):0);
       if(score>best.score)best={score,c,r,tilt,mid,left,right,extra};continue
      }
      if(c-3*r<2||c+3*r>177)continue;
      const inner=v[c-r]+v[c+r],outer=v[c-3*r]+v[c+3*r];
      const score=inner+outer*.68-.006*Math.abs(c-90)-.009*Math.abs(r-22)-.01*Math.abs(k)-
      (prev?.[a]?Math.min(.16,.008*Math.abs(prev[a].c-c)+.014*Math.abs(prev[a].r-r)):0);
      if(score>best.score)best={score,c,r,tilt,inner,outer}
    }
   }
   return best
 }
 const x=axis(0),y=axis(1);
 const point=(i,j)=>{
   const a=x.c-90+i*x.r,b=y.c-90+j*y.r,d=1-x.tilt*y.tilt;
   return [90+(a+x.tilt*b)/d,90+(b+y.tilt*a)/d]
 };
 const ok=small?[x,y].every(a=>a.mid>.34&&a.left>.27&&a.right>.27&&a.score>1.05&&a.extra<.65)&&Math.abs(x.tilt+y.tilt)<=.25&&Math.abs(x.r-y.r)<=7:[x,y].every(a=>a.inner>.46&&a.score>1.03)&&Math.abs(x.tilt+y.tilt)<=.19&&Math.abs(x.r-y.r)<=6;
 return {axes:[x,y],point,ok}
}
function colour([r,g,b]){
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b),delta=hi-lo;
 const sat=delta/(hi||1);
 let h=hi===r?(g-b)/(delta||1):hi===g?2+(b-r)/(delta||1):4+(r-g)/(delta||1);
 h=(h*60+360)%360;
 // Automatic white balance can tint white blue OR warm yellow/orange.
 // Measured phone-like trials leave a wide saturation gap from true blue.
 // Ambiguous pale hues are suggestions (ringed), not confident colours.
 const pale=h>=185&&h<250||h>=18&&h<62,threshold=pale?.48:.27;
 const id=sat<threshold?'U':h<13||h>=333?'F':h<39?'B':h<78?'D':h<173?'L':'R';
 const weak=hi<48||pale&&sat>=.27&&sat<=.55||(sat>.19&&sat<.35)||id==='U'&&hi<88||[13,39,78,173,333].some(t=>Math.abs(h-t)<5);
 return {id,weak}
}
function sample(data,g,i){
 const votes={},rgb=[0,0,0];let weight=0;
 for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
   if(!small&&i===4&&Math.max(Math.abs(u),Math.abs(v))<3)continue;
   const spacing=small?.16:.175;
   const [x,y]=g.point(2*(i%size)-(size-1)+u*spacing,2*Math.floor(i/size)-(size-1)+v*spacing);
   const p=4*(N*Math.round(y)+Math.round(x));
   const triplet=[data[p],data[p+1],data[p+2]];
   const {id,weak}=colour(triplet),w=weak?.45:1;
   votes[id]=(votes[id]||0)+w;weight+=w;
   triplet.forEach((t,j)=>rgb[j]+=t)
 }
 const n=!small&&i===4?24:49;
 const [id,alt]=Object.keys(votes).sort((a,b)=>votes[b]-votes[a]);
 const raw={id,alt,q:votes[id]/n,rgb:rgb.map(t=>Math.round(t/n))};
 return checkBorder(data,g,i,raw)
}
// The print may be any colour. Require agreement across the sticker,
// not a single bright edge, the neighbouring sticker or a dark seam.
function checkBorder(data,g,i,raw){
 const cx=2*(i%size)-(size-1),cy=2*Math.floor(i/size)-(size-1);
 function probe(a,b){
  const [x,y]=g.point(cx+a,cy+b),u=Math.round(x),v=Math.round(y);
  if(u<0||u>=N||v<0||v>=N)return null;
  const p=4*(N*v+u),rgb=[data[p],data[p+1],data[p+2]];
  if(Math.max(...rgb)<88)return null;
  return {id:colour(rgb).id,rgb}
 }
 function band(radius){
  return [[-radius,0],[radius,0],[0,-radius],[0,radius]].map(([a,b])=>
   [-.42,-.21,0,.21,.42].map(t=>probe(a+(a?0:t),b+(b?0:t))))
 }
 const sides=band(.72);
 function support(groups,id){return groups.filter(side=>side.filter(p=>p?.id===id).length>=4).length}
 // Look slightly farther out for oversized or off-centre print. A
 // single inconsistent edge (reflection, finger) is never enough.
 const outer=band(.80);
 if(support(sides,raw.id)===4&&support(outer,raw.id)>=3)return raw;
 for(const id of F){
  if(id===raw.id)continue;
  const innerCount=support(sides,id),outerCount=support(outer,id);
  const count=Math.max(innerCount,outerCount);
  if(count<2)continue;
  const border=innerCount>=outerCount?sides:outer;
  const corners=[[-.67,-.67],[-.67,.67],[.67,-.67],[.67,.67]];
  const votes=corners.filter(([x,y])=>probe(x,y)?.id===id).length;
  // With a shifted mark, allow one missed corner only if both
  // bands have three agreeing sides and the centre also saw that colour.
  const shifted=count===3&&(votes===4||votes===3&&innerCount===3&&outerCount===3&&raw.alt===id);
  if(count===2&&(raw.q<=.58||votes<2&&Math.min(innerCount,outerCount)<2))continue;
  if(count<4&&!shifted){
   // Partial evidence cannot change the centre used to orient a 3×3.
   if(!small&&i===4)return raw;
   return {...raw,alt:id,q:Math.min(.55,raw.q),perimeter:true}
  }
  const edge=border.flat().filter(p=>p?.id===id);
  const rgb=[0,1,2].map(j=>edge.map(p=>p.rgb[j]).sort((a,b)=>a-b)[Math.floor(edge.length/2)]);
  // A suggestion only. Keep it ringed, even with calibrated references.
  return {id,alt:raw.id,q:.55,rgb,perimeter:true}
 }
 return raw
}
// Look beyond the logo without crossing the rounded sticker boundary.
// Keep the original centre sample for comparison and for faces without logos.
function corners(data,g){
 let white=0;const patches=[];
 for(const x of [-1,1])for(const y of [-1,1]){
  const sum=[0,0,0];
  for(const u of [.52,.62,.72])for(const v of [.52,.62,.72]){
   const [a,b]=g.point(x*u,y*v),p=4*(N*Math.round(b)+Math.round(a));
   sum.forEach((_,j)=>sum[j]+=data[p+j])
  }
  const rgb=sum.map(t=>Math.round(t/9));patches.push(rgb);
  if(Math.max(...rgb)>=67&&colour(rgb).id==='U')white++
 }
 return {white,patches}
}
// Compare camera order (orange below white) against canonical U.
// Keep separate evidence for each valid pattern. Never fill a missing
// sticker from an old camera location or promote an invalid pattern.
function whiteTracker(state){
 if(small)throw Error('White centre tracking requires a 3×3');
 const perm=topOrder;
 const middle=state.slice(9,27)+'????D????'+state.slice(36);
 const initial=CubeComplete.fits('????U????'+middle,'D',512);
 const cache=new Map(),history=new Map();
 function fits(pattern){
  if(!cache.has(pattern)){
   if(cache.size>96)cache.clear();
   const f=Array(9);perm.forEach((p,i)=>f[p]=pattern[i]);
   cache.set(pattern,initial.count==null?CubeComplete.fits(f.join('')+middle,'D',512).count:
    initial.cubes.filter(c=>perm.every((j,i)=>c[j]===pattern[i])).length);
  }
  return cache.get(pattern)
 }
 function observe(tiles,white,ms){
  for(const [id,h] of history)if(ms-h.last>850)history.delete(id);
  if(!tiles.length)return {count:null};
  const pattern=tiles.map((t,j)=>j===4?'U':t.id).join('');
  const count=fits(pattern),centre=tiles[4],outer=tiles.filter((_,j)=>j!==4);
  const anchor=white>=2||centre.id==='U'&&centre.q>=.34;
  if(!count||outer.filter(t=>t.q>=.58).length<5||outer.some(t=>t.q<.25))return {count};
  // A solid different centre is not sufficient evidence. Allow a logo
  // dropout only after a matching pattern had a real white anchor.
  let h=history.get(pattern);
  if(!anchor&&(!h||ms-h.anchor>650))return {count};
  if(!h){h={rows:[],anchor:ms};history.set(pattern,h)}
  if(anchor)h.anchor=ms;
  h.last=ms;h.rows=h.rows.filter(r=>ms-r.ms<=1000);
  h.rows.push({ms,tiles});
  const ready=h.rows.length>=3&&ms-h.rows[0].ms>=150;
  const reads=tiles.map((t,j)=>({id:pattern[j],alt:t.alt,sure:j===4||h.rows.filter(r=>r.tiles[j].q>=.58).length>=2}));
  return {count,reads,ready,rows:h.rows.map(r=>r.tiles)}
 }
 return {observe,count:initial.count,reset:()=>history.clear()}
}
function read(data,previous,white=false){
 const grid=locate(data,previous);
 return {grid,rim:!small&&white&&grid.ok?corners(data,grid):null,tiles:grid.ok?Array.from({length:area},(_,i)=>sample(data,grid,i)):[]}
}
// Use reviewed patches from this run, normalised for brightness. Never
// transfer a reference across torch states or guess from a lone warm colour.
function normal(rgb){
 const hi=Math.max(...rgb);
 if(hi<62||Math.min(...rgb)>245)return null;
 return rgb.map(x=>x/hi)
}
function palette(samples,values,light,exclude){
 const refs={};
 samples.forEach((sample,i)=>{
   if(!sample||sample.light!==light||Math.floor(i/area)===exclude)return;
   const id=values[i],v=normal(sample.rgb);
   if(!v||!F.includes(id))return;
   const seen=colour(sample.rgb);
   if(!small&&i===4&&seen.id!=='U')return; // white centre logo is not a calibration sample
   // In a centre-free scan, only a user-verified sticker can establish a reference.
   // A confident raw hue can be wrong under a strong colour cast; don't reject the confirmed correction.
   if(small?sample.confirmed!==true:seen.id!==id&&!((sample.confirmed===true||seen.weak)&&('BF'.includes(id)&&'BF'.includes(seen.id)||sample.confirmed===true&&'UR'.includes(id)&&'UR'.includes(seen.id))))return;
   (refs[id]??=[]).push(v)
 });
 for(const [id,group] of Object.entries(refs)){
   refs[id]=[0,1,2].map(j=>group.map(v=>v[j]).sort((a,b)=>a-b)[Math.floor(group.length/2)])
 }
 return refs
}
// A red/orange hue boundary is not an absolute colour reference: dim
// warm lighting can push a genuine orange patch into the raw red bin.
// Compare both confirmed, same-torch reference colours in normalised RGB.
// A confident 3×3 reading stays as-is unless the other colour wins
// decisively: shine can make both references a poor match. Low-confidence
// readings and incomplete 2×2 palettes still need the player's confirmation.
function warmPair(t,refs,v){
 if(!v||!['B','F'].includes(t.id)||!refs.B||!refs.F)return null;
 if(t.q<.42)return {...t,alt:t.id==='B'?'F':'B',q:Math.min(t.q,.55)};
 const distance=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
 const pair=['B','F'].map(id=>[id,distance(v,refs[id])]).sort((a,b)=>a[1]-b[1]);
 const [[id,d],[alt,other]]=pair, separation=distance(refs.B,refs.F);
 const outside=Object.entries(refs).some(([k,r])=>k!=='B'&&k!=='F'&&distance(v,r)<d);
 if(outside)return null;
 const decisive=separation>=.16&&d<=.10&&other-d>=.085&&d<=separation*.45;
 // A confident planar 3×3 hue is the existing baseline. Do not ring it
 // just because a reflection weakens both reference distances.
 if(!small&&t.q>.76&&(!decisive||id===t.id))return t;
 if(!decisive)return {...t,alt:t.id==='B'?'F':'B',q:Math.min(t.q,.55)};
 const all=Object.keys(refs).filter(k=>F.includes(k)).length===6;
 return {...t,id,alt,q:small&&!all?Math.min(t.q,.55):.82}
}
function calibrated(t,refs,trustRaw=false){
 // Conflicting centre/border evidence always stays ringed for final review.
 if(t.perimeter)return t;
 const v=normal(t.rgb),warm=warmPair(t,refs,v);
 if(v&&'UR'.includes(t.id)&&refs.U&&refs.R){
  const d=id=>Math.hypot(...v.map((x,j)=>x-refs[id][j])),rank=['U','R'].sort((a,b)=>d(a)-d(b)),[id,alt]=rank,
    separation=Math.hypot(...refs.U.map((x,j)=>x-refs.R[j]));
  if(separation>=.25&&d(id)<=.13&&d(alt)-d(id)>=.13&&Object.entries(refs).every(([k,c])=>k===id||Math.hypot(...v.map((x,j)=>x-c[j]))>=d(id)))return {...t,id,alt,q:small&&Object.keys(refs).length<6?Math.min(t.q,.55):.82};
 }
 if(warm)return warm;
 if(small){
  // With no fixed centre we cannot establish an absolute colour from hue alone.
  // Until all six same-light references have been verified, show a suggestion but require review.
  const rank=v?Object.entries(refs).filter(([id])=>F.includes(id)).map(([id,r])=>[id,Math.hypot(...v.map((x,j)=>x-r[j]))]).sort((a,b)=>a[1]-b[1]):[];
  if(rank.length===6&&rank[0][1]<.10&&rank[1][1]-rank[0][1]>.085){const id=rank[0][0];return {...t,id,alt:rank[1][0],q:.82}}
  return trustRaw?t:{...t,q:Math.min(t.q,.55)}
 }
 if(t.q>.76||t.q<.28)return t;
 if(!v)return t;
 const ranking=Object.entries(refs).map(([id,r])=>[id,Math.hypot(...v.map((x,j)=>x-r[j]))]).sort((a,b)=>a[1]-b[1]);
 if(!ranking.length)return t;
 const [id,d]=ranking[0];
 if(d>.084||ranking[1]&&ranking[1][1]-d<.085)return t;
 // A change of colour requires both sides of a close red/orange call.
 if(id!==t.id&&(!refs[t.id]||!'BF'.includes(id)||!'BF'.includes(t.id)||d>.05))return t;
 return {...t,id,alt:t.id===id?t.alt:t.id,q:.82}
}
function add(hist,tile){
 for(const key of F)hist[key]=(hist[key]||0)*.78;
 hist[tile.id]+=tile.q;
 const [id,alt]=[...F].sort((a,b)=>hist[b]-hist[a]);
 const sure=hist[id]>2.18&&hist[id]-hist[alt]>1.5&&tile.id===id&&tile.q>.58;
 return {id,alt:hist[alt]>.18?alt:tile.alt,sure}
}
return {read,add,palette,calibrated,whiteTracker}
}
const FaceVision=createFaceVision(3);

// A dim orange can still read as red. Only accept it as the fourth
// centre if it is distinctly more orange than this scan's red centre.
// Compare hue, not brightness. A brighter red or neutral glare won't do.
function orangeCentre(tile,red,light){
 if(tile?.id!=='F'||tile.q<.42||tile.perimeter||!red||red.light!==light)return false;
 const hue=([r,g,b])=>r>=62&&r>g&&r-b>=r*.45?(g-b)/(r-b):null;
 const a=hue(tile.rgb),b=hue(red.rgb);
 return a!==null&&b!==null&&a>=.12&&a-b>=.105
}
// Five views, never six. The yellow centre has no camera sample. Only
// compare two real anchors in one light, and never revise a user's edit.
function centreProposal(values,samples,manual){
 const out=values.slice(),normal=rgb=>{
  const hi=Math.max(...rgb);
  return hi>=62&&Math.min(...rgb)/hi<.65?rgb.map(v=>v/hi):null
 };
 for(const [a,b] of [['F','B'],['L','R']]){
  const one=samples['URFDLB'.indexOf(a)*9+4],two=samples['URFDLB'.indexOf(b)*9+4];
  if(!one||!two||one.light!==two.light)continue;
  const x=normal(one.rgb),y=normal(two.rgb),dist=(p,q)=>Math.hypot(...p.map((v,k)=>v-q[k]));
  if(!x||!y||dist(x,y)<.115)continue;
  samples.forEach((sample,i)=>{
   if(!sample||sample.light!==one.light||sample.confirmed||manual.has(i)||i%9===4||![a,b].includes(values[i]))return;
   const v=normal(sample.rgb);if(!v)return;
   const l=dist(x,v),r=dist(y,v);
   if(Math.min(l,r)<=.09&&Math.abs(l-r)>=.085)out[i]=l<r?a:b
  })
 }
 return out
}
// Try cap rotations as whole faces, including the green-front orientation
// conversion already applied by the reader. Deduplicate symmetrical turns.
// An incomplete search or a second legal cube means no recommendation.
function capProposal(values){
 const seen=new Map(),ids=values.map((_,i)=>i);
 const rotate=at=>{
  const row=ids.slice(at,at+9);
  [6,3,0,7,4,1,8,5,2].forEach((j,i)=>ids[at+i]=row[j])
 };
 const original=values.join(''),patterns=new Set([original]);
 for(let u=0;u<4;u++){
  for(let d=0;d<4;d++){
   const pattern=ids.map(i=>values[i]).join('');
   if(!patterns.has(pattern)){
    patterns.add(pattern);
    const fit=CubeComplete.fits(pattern,'D',2);
    if(fit.count===null||fit.count>1)return null;
    if(fit.count===1)seen.set(fit.cubes[0],{cube:fit.cubes[0],ids:ids.slice()});
    if(seen.size>1)return null
   }
   rotate(27)
  }
  rotate(0)
 }
 return seen.size===1?seen.values().next().value:null
}
const words=`Orange|Oren|Naranja|橙色|オレンジ
Green|Gwyrdd|Verde|绿色|緑
Red|Coch|Rojo|红色|赤
Blue|Glas|Azul|蓝色|青
White|Gwyn|Blanco|白色|白
Yellow|Melyn|Amarillo|黄色|黄
Unknown|Anhysbys|Desconocido|未知|不明
Close|Cau|Cerrar|关闭|閉じる
Restart|Ailddechrau|Reiniciar|重新开始|最初から
Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から
I see %. Start with green, white on top.|Rwy’n gweld %. Dechreua gyda gwyrdd a gwyn ar y brig.|Veo %. Empieza con verde y blanco arriba.|识别到%。请先对准绿色面，白色在上。|%が見えます。白を上にして緑から始めよう。
Does it look like this?|Ydy dy giwb yn edrych fel hyn?|¿Se ve así?|和你的魔方一样吗？|この形と同じかな？
Turn the cube to check every face.|Troa’r ciwb i wirio pob wyneb.|Gira el cubo para revisar cada cara.|转动魔方，检查每一面。|キューブを回して、全ての面を確認しよう。
Check the orientation of white and yellow.|Gwiria gyfeiriad y gwyn a’r melyn.|Comprueba la orientación de las caras blanca y amarilla.|检查白色面和黄色面的方向。|白と黄色の面の向きを確認しよう。
Check these colours against your cube.|Cymhara’r lliwiau hyn â dy giwb.|Compara estos colores con los de tu cubo.|请和你的魔方对照颜色。|自分のキューブの色と比べよう。
Use this cube|Defnyddio’r ciwb hwn|Usar este cubo|使用这个魔方|このキューブを使う
Check faces|Gwirio’r wynebau|Revisar caras|检查各面|各面を確認
Check the whole cube|Gwiria’r ciwb cyfan|Revisa el cubo entero|检查整个魔方|キューブ全体を確認
Choose any face above. Tap a sticker to change it.|Dewisa unrhyw wyneb uchod. Tapia sticer i’w newid.|Elige una cara arriba. Toca una pegatina para cambiarla.|在上方选择任意一面，点击色块即可修改。|上から面を選び、シールをタップして色を変えよう。
Base check|Gwirio’r gwaelod|Comprobar la base|检查底面|底面の確認
Face by face|Wyneb wrth wyneb|Cara a cara|逐面扫描|一面ずつ
Scan % of 5|Sgan % o 5|Escaneo % de 5|第 % 面，共 5 面|スキャン % / 5
White stays on top. Show the % centre.|Cadwa’r gwyn ar y top. Dangosa’r canol %.|Blanco arriba. Muestra el centro de color %.|白色朝上。对准%中心块。|白を上にしたまま、%の中心を見せてください。
White faces you. Orange is underneath.|Gwyn tuag atat ti. Oren oddi tano.|Blanco hacia ti. Naranja abajo.|白色朝向你，橙色朝下。|白を手前に、オレンジを下にします。
Yellow faces you. Orange is on top.|Melyn tuag atat ti. Oren ar y brig.|Amarillo hacia ti. Naranja arriba.|黄色朝向你，橙色朝上。|黄色を手前に、オレンジを上にします。
Start with green|Dechreua gyda gwyrdd|Empieza por el verde|先扫绿色面|緑から開始
Hold the white and yellow centres between finger and thumb. Keep white on top and green in front.|Dal y canol gwyn a’r canol melyn rhwng dy fys a dy fawd. Cadwa wyn ar y brig a gwyrdd o dy flaen.|Sujeta los centros blanco y amarillo entre el índice y el pulgar. Blanco arriba y verde al frente.|用食指和拇指捏住白色和黄色中心，白色朝上，绿色朝前。|白と黄色の中心を指で挟み、白を上、緑を手前にします。
After confirming, hold white on top and green in front.|Ar ôl cadarnhau, dal wyn ar y brig a gwyrdd o dy flaen.|Tras confirmar, coloca el blanco arriba y el verde al frente.|确认后，白色朝上，绿色朝前。|確認後は白を上、緑を手前にしてください。
Five scans, then check the yellow base.|Pum sgan, yna gwirio’r gwaelod melyn.|Escanea cinco caras y comprueba la base amarilla.|扫描五面，再检查黄色底面。|5面を読み取ってから黄色の底面を確認します。
Start camera|Cychwyn y camera|Iniciar cámara|启动相机|カメラを起動
Enter by hand|Llenwi â llaw|Introducir a mano|手动输入|手入力
Type in the colours|Teipio’r lliwiau|Introducir los colores|输入颜色|色を手入力
Roll through orange|Rholia heibio’r oren|Gira pasando por el naranja|转过橙色面|オレンジの面を経由
Tip white towards you|Gogwydda’r gwyn tuag atat ti|Inclina el blanco hacia ti|将白色面转向自己|白を手前に傾ける
Turn the whole cube|Tro’r ciwb cyfan|Gira todo el cubo|转动整个魔方|キューブ全体を回す
Bring orange back to the front, then keep rolling until yellow faces you.|Tyrd â’r oren i’r blaen eto a dal ati i rolio nes bod y melyn tuag atat ti.|Vuelve a poner el naranja delante y sigue girando hasta ver el amarillo.|先将橙色面转回正面，再继续转到黄色面朝向你。|オレンジを手前に戻し、そのまま黄色が手前に来るまで回します。
Tip the whole cube until orange is underneath.|Gogwydda’r ciwb cyfan nes bod yr oren oddi tano.|Inclina todo el cubo hasta que el naranja quede debajo.|倾斜整个魔方，让橙色朝下。|オレンジが下になるまでキューブ全体を傾けます。
Move the front face left. Bring % round from the right.|Symuda’r wyneb blaen i’r chwith. Tyrd â’r lliw % i’r blaen o’r dde.|Mueve la cara frontal a la izquierda. Trae el color % desde la derecha.|正面向左转，让右边的%面朝前。|正面を左へ回し、右から%の面を手前にします。
Scan % now|Sganio % nawr|Escanear % ahora|立即扫描%面|今すぐ%をスキャン
Replay turn|Ailchwarae’r tro|Repetir giro|重播转动|回転をもう一度
Scan %|Sganio %|Escanear %|扫描%面|%をスキャン
Scan the % face|Sgania’r wyneb %|Escanea la cara %|扫描%面|%の面をスキャン
Face captured|Wyneb wedi’i sganio|Cara capturada|已扫描此面|面を読み取りました
Turn the puzzle, then hold steady.|Tro’r pos, yna dal yn llonydd.|Gira el puzle y mantenlo quieto.|转动魔方，然后保持稳定。|パズルを回して静止してください。
Briefly move the puzzle out of the guide, then show the next face.|Symuda’r pos allan o’r canllaw am eiliad, yna dangosa’r wyneb nesaf.|Retira el puzle un momento y muestra la siguiente cara.|将魔方短暂移出引导框，然后展示下一面。|一度ガイドから外し、次の面を見せてください。
Check any ringed colours before confirming.|Gwiria unrhyw liwiau mewn cylch cyn cadarnhau.|Comprueba los colores marcados antes de confirmar.|确认前检查带圈的颜色。|確定前に丸印の色を確認してください。
Hold steady|Dal yn llonydd|Mantén el cubo quieto|保持稳定|そのまま静止
Opening camera…|Agor y camera…|Abriendo la cámara…|正在打开相机…|カメラを起動中…
Light on|Golau ymlaen|Luz encendida|灯已开|ライト点灯中
Light off|Golau i ffwrdd|Luz apagada|灯已关|ライト消灯中
Light unavailable|Dim golau ar gael|Luz no disponible|补光灯不可用|ライトを使えません
Use this view|Defnyddio’r olwg hon|Usar esta vista|使用此画面|この画像を使う
Adjusting light…|Addasu’r golau…|Ajustando la luz…|正在调整光线…|明るさを調整中…
% / 9 colours|% / 9 lliw|% / 9 colores|% / 9 个颜色|% / 9 色
Checking white|Gwirio’r gwyn|Comprobando el blanco|正在检查白色面|白を確認中
Keep orange underneath. Show all four edges.|Cadwa’r oren oddi tano. Dangosa bob un o’r pedair ymyl.|Naranja abajo. Muestra los cuatro bordes.|橙色朝下。让四条边都入镜。|オレンジを下にし、四辺をすべて映してください。
Check the centre|Gwiria’r canol|Comprueba el centro|检查中心块|中心を確認
Looking for the grid|Chwilio am y grid|Buscando la cuadrícula|正在寻找网格|枠を検出中
Show the % centre.|Dangosa’r canol %.|Muestra el centro de color %.|对准%中心块。|%の中心を見せてください。
Fill the square and show all four edges.|Llenwa’r sgwâr gan ddangos y pedair ymyl.|Llena el cuadrado mostrando los cuatro bordes.|填满方框，露出四条边。|四辺が見えるように枠いっぱいに映します。
These colours don’t fit the sides. Use this view to check them.|Nid yw’r lliwiau’n cyd-fynd â’r ochrau. Defnyddia’r olwg hon i’w gwirio.|Los colores no cuadran con los laterales. Usa esta vista para revisarlos.|颜色与侧面不符。请用此画面检查。|側面と色が合いません。この画像で確認してください。
Camera unavailable|Dim camera ar gael|Cámara no disponible|相机不可用|カメラを使えません
Allow camera access in your browser or enter the colours by hand.|Caniatâ i’r porwr ddefnyddio’r camera neu rho’r lliwiau i mewn â llaw.|Permite el acceso a la cámara o introduce los colores a mano.|请允许浏览器使用相机，或手动输入颜色。|ブラウザでカメラを許可するか、色を手入力してください。
Retry camera|Rhoi cynnig arall ar y camera|Reintentar cámara|重试相机|カメラを再試行
What colour is the selected square?|Pa liw yw’r sgwâr a ddewiswyd?|¿De qué color es la casilla seleccionada?|选中的方格是什么颜色？|選んだマスは何色ですか？
Other colours|Lliwiau eraill|Otros colores|其他颜色|他の色
Cancel|Canslo|Cancelar|取消|キャンセル
Check the yellow base|Gwiria’r gwaelod melyn|Comprueba la base amarilla|检查黄色底面|黄色の底面を確認
Check the % face|Gwiria’r wyneb %|Comprueba la cara de color %|检查%面|%の面を確認
Check the ringed squares. Tap any colour to correct it.|Gwiria’r sgwariau â chylch. Tapia unrhyw liw i’w gywiro.|Revisa las casillas marcadas con círculos. Toca cualquier color para corregirlo.|检查圈出的方格。点按任意颜色即可更正。|丸印のマスを確認し、色をタップして修正します。
More than one base fits. Tap a ringed ? to choose its colour.|Mae sawl gwaelod yn bosibl. Tapia ? mewn cylch i ddewis lliw.|Hay varias bases posibles. Toca un signo ? marcado para elegir el color.|底面有多种可能。点按带圈的问号选择颜色。|底面の候補が複数あります。丸印の「?」で色を選びます。
Tap each ? to fill it in.|Tapia bob ? i’w lenwi.|Toca cada ? para rellenarlo.|点按每个问号填入颜色。|各「?」をタップして色を選びます。
A ring means I’m unsure. Tap any mistakes. If it all looks right, confirm the face.|Mae cylch yn dangos ansicrwydd. Tapia unrhyw gamgymeriadau. Os yw popeth yn iawn, cadarnha’r wyneb.|Los círculos indican dudas. Toca los errores. Si todo está bien, confirma la cara.|圆圈表示不确定。点按错误处更正，全部正确后确认此面。|丸印は判定が不確かなマスです。間違いをタップし、正しければ面を確定します。
Check all nine colours. Tap any mistakes.|Gwiria’r naw lliw. Tapia unrhyw gamgymeriadau.|Comprueba los nueve colores. Toca los errores.|检查全部九格。点按错误处更正。|9マスすべての色を確認し、間違いをタップします。
Tap any square to correct it.|Tapia unrhyw sgwâr i’w gywiro.|Toca una casilla para corregirla.|点按任意方格更正。|マスをタップして修正します。
Confirm|Cadarnhau|Confirmar|确认|確認
Undo|Dadwneud|Deshacer|撤销|元に戻す
Rescan|Ailsganio|Volver a escanear|重新扫描|再スキャン
Check %|Gwirio %|Comprobar %|检查%|%を確認
These colours can’t all fit. Check the rings or choose a face above.|Nid yw’r lliwiau’n cyd-fynd. Gwiria’r cylchoedd neu dewis wyneb uchod.|Los colores no cuadran. Revisa los círculos o elige una cara arriba.|颜色不符。请检查圆圈或选择上方的面。|色が合いません。丸印を確認するか、上で面を選んでください。
These colours can’t all fit. Choose any face above to check. Rings are only suggestions.|Nid yw’r lliwiau’n cyd-fynd. Dewisa unrhyw wyneb uchod i'w wirio. Awgrymiadau yn unig yw’r cylchoedd.|Los colores no cuadran. Elige cualquier cara arriba para comprobarla. Los círculos son solo sugerencias.|颜色不符。请选择上方任意一面检查。圆圈仅为提示。|色が合いません。上で任意の面を確認してください。丸印は候補にすぎません。
These colours can’t all fit. Choose a face above to correct it.|Nid yw’r lliwiau’n cyd-fynd. Dewisa wyneb uchod i’w gywiro.|Los colores no cuadran. Elige una cara arriba para corregirlos.|颜色不符。请选择上方的面更正。|色が合いません。上で面を選んで修正します。
Discard this scan and start again?|Dileu’r sgan hwn a dechrau eto?|¿Descartar este escaneo y empezar de nuevo?|放弃本次扫描并重新开始？|今回のスキャンを破棄してやり直しますか？
Camera paused|Camera wedi’i oedi|Cámara en pausa|相机已暂停|カメラ一時停止
Resume|Ailddechrau|Continuar|继续|再開
Scan % of 4|Sgan % o 4|Escaneo % de 4|第 % 面，共 4 面|スキャン % / 4
Start with any face|Dechreua gydag unrhyw wyneb|Empieza por cualquier cara|从任意一面开始|どの面からでも開始
Choose a hold. Keep the top the same as you turn the whole cube. Do not turn its layers.|Dewisa sut i ddal y ciwb. Cadwa'r brig yr un fath wrth droi'r ciwb cyfan. Paid â throi'r haenau.|Elige cómo sujetar el cubo. Mantén la parte superior al girar el cubo entero. No gires las capas.|选择握法。转动整个魔方时保持顶面不变。不要转动各层。|持ち方を決め、キューブ全体を回すときは上面を変えないでください。層は回さないでください。
Check the top|Gwiria’r brig|Comprueba la parte superior|检查顶面|上面を確認
Check the bottom|Gwiria’r gwaelod|Comprueba la base|检查底面|底面を確認
Compare this calculated face with your real cube.|Cymhara’r wyneb a gyfrifwyd â dy giwb go iawn.|Compara esta cara calculada con el cubo real.|将推算的面与实物比较。|計算された面を実物と比べてください。
Yes, it matches|Ydy, mae'n cyfateb|Sí, coincide|是的，相符|はい、一致します
Review sides|Gwiria’r ochrau|Revisar lados|复查侧面|側面を確認
Leave this scan? Unfinished faces will be lost.|Gadael y sgan? Collir yr wynebau anorffenedig.|¿Salir del escaneo? Se perderán las caras sin terminar.|离开扫描？尚未完成的面将丢失。|スキャンを終了しますか？途中の面は失われます。
Five scans, then check the bottom.|Pum sgan, yna gwirio’r gwaelod.|Cinco escaneos y luego comprueba la base.|扫描五面，然后检查底面。|5面を読み取ってから底面を確認します。
Tip the top towards you|Gogwydda’r brig tuag atat ti|Inclina la parte superior hacia ti|将顶部朝向自己|上面を手前に傾ける
Tip the whole cube until the top faces you and the last side is underneath.|Gogwydda’r ciwb cyfan nes bod y brig yn dy wynebu a’r ochr olaf oddi tano.|Inclina el cubo entero hasta que la parte superior te mire y el último lado quede abajo.|倾斜整个魔方，顶部朝向自己，最后一侧朝下。|上面を手前、最後の側面を下にします。
Bring the last side back to the front, then roll until the bottom faces you.|Tyrd â’r ochr olaf i’r blaen eto, yna rholia nes bod y gwaelod yn dy wynebu.|Vuelve al último lado y gira hasta que la base te mire.|将最后一侧转回正面，再翻到下面朝向自己。|最後の側面を手前に戻し、底面が手前になるまで回します。
Four scans. The top and bottom are worked out for you.|Pedwar sgan. Caiff y brig a’r gwaelod eu gweithio allan i ti.|Cuatro escaneos. La parte superior y la inferior se deducen solas.|只需扫描四面。顶面和底面会自动推算。|読み取りは4面だけです。上面と下面は自動で求めます。
Front|Blaen|Frente|前面|前面
Right|Dde|Derecha|右面|右面
Back|Cefn|Atrás|后面|背面
Left|Chwith|Izquierda|左面|左面
Top|Brig|Arriba|顶面|上面
Bottom|Gwaelod|Abajo|底面|下面
Show this face. Keep its orientation as shown.|Dangosa'r wyneb hwn. Cadwa'r cyfeiriad fel y dangosir.|Muestra esta cara con la orientación indicada.|按图示方向对准这一面。|図の向きのまま、この面を見せてください。
Turn the whole cube left, keeping the same top.|Tro'r ciwb cyfan i'r chwith, gan gadw'r un brig.|Gira el cubo entero a la izquierda sin cambiar la parte superior.|整个魔方向左转，保持顶面不变。|上面を変えずにキューブ全体を左へ回します。
% / 4 colours|% / 4 lliw|% / 4 colores|% / 4 色|% / 4 色
Check all four colours.|Gwiria'r pedwar lliw.|Comprueba los cuatro colores.|检查四种颜色。|4つの色を確認してください。
`.trim().split('\n').map(line=>line.split('|'));
// Camera positions use the same physical hold and turns as the 3×3 workflow.
// A 2×2 has no centres: its initial front/top are arbitrary, and the output preserves that hold.
// UI values are in the older red-front camera frame; map both positions and colours for the pocket model.
function twoPosition(values){
 const frame='URFDLB';
 const toPhysical={U:'U',R:'B',F:'R',D:'D',L:'F',B:'L','?':'?'},row=f=>values.slice(frame.indexOf(f)*4,frame.indexOf(f)*4+4);
 const u=row('U'),d=row('D');
 return [u[1],u[3],u[0],u[2],...row('F'),...row('L'),d[1],d[3],d[0],d[2],...row('B'),...row('R')].map(v=>toPhysical[v]).join('')
}
const mounts=new WeakMap();
// A 2×2 shows its four sides. They have two colours of every corner, so complete(cube) works out the top and bottom, or gives null if the
// sides can't belong to one cube. The top and bottom have no centre to say which way round they're held, so they aren't scanned.
// Both camera engines mount into exactly this surface. Standalone mode is
// retained for v109; the new host supplies its own navigation and pills.
function createSurface(host,{language='en',size=3,embedded=false}={}){
 const shell=document.createElement('div'),view=shell.attachShadow({mode:'open'});
 shell.lang=language;if(embedded)shell.className='embedded';
 view.innerHTML=`<style>*{box-sizing:border-box} [hidden]{display:none!important}
:host{display:block;min-height:100%;text-align:left;margin:0;background:#fff0e0;color:#15181b;font:400 16px/1.35 CSPPoppins,system-ui,sans-serif;letter-spacing:-.015em}
main{max-width:500px;padding:max(12px,env(safe-area-inset-top)) 14px max(12px,env(safe-area-inset-bottom));margin:auto}
header,footer{display:flex;align-items:center;gap:10px;font-weight:800}
header{height:44px;margin:-2px -6px 0;font-size:0;background:url(home-dynamic/brand/wordmark.svg) center/min(50vw,230px) no-repeat}header svg{display:none}
button{font:inherit;font-weight:700;letter-spacing:-.03em;cursor:pointer;touch-action:manipulation;min-height:50px;border:0;border-radius:50px;color:inherit;background:#f0f2f6;padding:10px 14px}
header button,footer button{font-size:14px;margin-left:auto;background:transparent;border:none;padding:4px 6px;min-height:44px}
#steps,#actions,#choices{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#steps{margin:10px 0;gap:5px}
#steps button{padding:0;flex:1;display:grid;place-items:center;background:none;border-radius:14px}
#steps i{display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:var(--c);color:var(--ink);font:700 17px CSPPoppins,system-ui;box-shadow:inset 0 0 0 1px #15181b26}
#steps button.doubtful i{outline:2px solid #e6af00;outline-offset:2px}#steps button.captured i{box-shadow:inset 0 0 0 3px #ffffff66}#steps button[aria-current=true]{background:white;box-shadow:inset 0 0 0 3px #191b20}
button:disabled{cursor:default}
section{background:white;text-align:center;border-radius:19px;padding:18px 16px 16px}
#over{color:#545961;font-size:14px}
h1{font-size:clamp(24px,7vw,32px);font-weight:700;letter-spacing:-.05em;line-height:1.1;margin:6px 0 8px}
p{margin:0 auto;max-width:34ch;text-wrap:balance}
#scene{--size:min(59vw,31dvh,270px);height:calc(var(--size)*1.45);display:grid;place-items:center;perspective:1150px;background:radial-gradient(ellipse 39% 6% at 50% 92%,#1235451c,transparent)}
/* Edge-on 3D planes must not intercept taps outside the visible face. */
#scene.compare{grid-template-columns:1fr 1fr;--size:min(39vw,22dvh,160px);background:none}
:host(.embedded) #scene.compare{--size:min(38vw,22dvh,155px);height:calc(var(--size)*1.38)}
#orbit{--size:min(26vw,15dvh,110px);display:grid;place-items:center;width:100%;height:100%;touch-action:none;cursor:grab;perspective:1100px}
#model{position:relative;width:var(--size);height:var(--size);transform-style:preserve-3d;pointer-events:none}
#model .face{gap:2px;padding:3px;pointer-events:none}
#model span{display:grid;place-items:center;border-radius:12%;background:var(--c);color:var(--ink)}
#scene.proposal #orbit{--size:min(47vw,24dvh,184px)}
#scene.proposal #cube,#scene:not(.compare):not(.proposal) #orbit{display:none}
main>#reset{margin:5px auto;min-height:44px;padding:5px 16px;font-size:14px}
#cube{pointer-events:none}.face[aria-hidden="false"] button:enabled{pointer-events:auto}
#cube,.face{width:var(--size);height:var(--size);transform-style:preserve-3d}
.face{position:absolute;inset:0;background:#191b20;display:grid;grid-template-columns:repeat(${size},1fr);gap:3px;padding:4px;border-radius:8px;backface-visibility:hidden;transform:var(--turn) translateZ(calc(var(--size)/2))}
.face button{border-radius:14%;min-height:0;border:0;background:var(--c);color:var(--ink);padding:0;position:relative;font-size:22px}
.face button.ring:after,.face button.pick:after{content:"";position:absolute;inset:14%;border:4px solid #ffeb40;border-radius:50%;box-shadow:0 0 0 2px #112d45,inset 0 0 0 2px #112d45}
.face button.pick:after{inset:5%;border-color:white}
#actions button{flex:1 0 40%}#actions button.go{background:#191b20;color:#fff;flex-basis:100%;font-size:18px;margin-bottom:6px;min-height:54px}
#status{font-size:15px;font-weight:700;margin:6px 0 12px;color:#273942}
#choices:not(:empty){margin-bottom:12px}
#choices button{display:flex;align-items:center;gap:6px;padding:7px 10px;font-size:15px}
#choices i{height:21px;width:21px;border:1px solid #18354c55;border-radius:5px;background:var(--c)}
#camera{position:relative;aspect-ratio:1;background:#191b20;overflow:hidden;border-radius:16px;margin-top:10px}
video,canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#count{position:absolute;bottom:5px;left:50%;transform:translateX(-50%);color:white;background:#191b20dd;border-radius:50px;padding:4px 12px;white-space:nowrap;font-size:14px}
footer{font-size:13px;color:#366259;margin:5px}footer button{text-decoration:underline}
textarea{width:100%}
@media(max-height:690px){#steps{margin:3px 0}section{padding:11px}p{font-size:14px}#scene{height:calc(var(--size)*1.32)}}

#exit{order:-1;margin:0;font-size:24px;font-weight:400;width:44px;height:44px;padding:0;border-radius:50%;background:#fff}header{white-space:nowrap}button:focus-visible{outline:3px solid #195fb7;outline-offset:2px}
.face button span{display:inline-block}
/* Embedded layout: the host owns the wordmark, pills and navigation. */
:host(.embedded){min-height:0;background:transparent}
:host(.embedded) main{padding:0}
:host(.embedded) header{display:none}
:host(.embedded) section{background:#f5f5f7;padding:9px 10px;border-radius:18px}
:host(.embedded) #steps{margin:0 0 6px;gap:5px}
:host(.embedded) #steps button{min-height:32px}
:host(.embedded) #steps i{width:26px;height:26px;border-radius:50%;font-size:14px}
:host(.embedded) #over{display:none}
:host(.embedded) h1{font-size:clamp(17px,5vw,23px);margin:0 0 5px;line-height:1.1}
:host(.embedded) p{font-size:13px;line-height:1.25;max-width:42ch}
:host(.embedded) #scene{--size:min(47vw,25dvh,190px);height:calc(var(--size)*1.42);margin-bottom:8px}
:host(.embedded) #camera{width:min(100%,clamp(150px,calc(100dvh - 370px),300px));margin:4px auto;max-width:none}
:host(.embedded) #status{font-size:13px;line-height:1.2;margin:5px 0 7px}
:host(.embedded) #status:empty{display:none}
:host(.embedded) #actions,:host(.embedded) #choices{gap:5px}
:host(.embedded) #actions button{min-height:44px;font-size:14px;padding:6px 8px}
:host(.embedded) #actions button.go{order:-1;min-height:44px;font-size:16px;margin:0}
:host(.embedded) #choices button{min-height:40px;font-size:13px;padding:4px 6px}
:host(.embedded) #choices:not(:empty){margin-bottom:5px}
/* A triangular SVG must fit the scene's explicit grid area. Do not
   rely on its intrinsic aspect ratio to size a grid track. */
:host(.embedded) #scene[data-pyr-view]{height:calc(var(--size)*1.42);display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);min-height:0;overflow:hidden;margin-bottom:6px}
:host(.embedded) #scene[data-pyr-view]>svg{display:block;width:100%;height:100%;max-width:100%;max-height:100%;min-width:0;min-height:0;overflow:hidden;pointer-events:none}
:host(.embedded) #scene[data-pyr-view]>svg[role=group]{pointer-events:auto}
:host(.embedded) #scene[data-pyr-view=summary]{height:auto;grid-template-rows:auto;align-items:start}
:host(.embedded) #scene[data-pyr-view=summary]>div{min-width:0;width:100%}
:host(.embedded) #scene[data-pyr-view=summary] button{min-width:0}
:host(.embedded) #scene[data-pyr-view=summary] button svg{display:block;width:100%;height:auto;max-height:80px;pointer-events:none}
:host(.embedded) #scene polygon[role=button]{cursor:pointer;outline:none}
:host(.embedded) #scene polygon[role=button]:focus-visible{stroke:#195fb7;stroke-width:6}
@media(max-height:600px){:host(.embedded) section{padding:7px 8px}:host(.embedded) #camera{width:min(100%,clamp(142px,calc(100dvh - 395px),195px))}:host(.embedded) #steps{margin-bottom:4px}:host(.embedded) #scene{--size:min(45vw,23dvh,175px)}:host(.embedded) h1{font-size:17px}}
</style><main>
<header><svg width="30" height="32" viewBox="0 0 30 32" aria-hidden="true"><path d="M15 1 29 8 15 15 1 8Z" fill="#ffffff"/><path d="M1 10 14 17V31L1 24Z" fill="#0ba062"/><path d="M29 10 16 17V31L29 24Z" fill="#e72843"/></svg>Cube Solve Play <button id="reset">Restart</button><button id="exit">×</button></header>
<div id="steps"></div>
<section>
<div id="over">Face by face</div>
<h1 id="title" aria-live="polite"></h1><p id="hint"></p>
<div id="scene"><div id="cube"></div></div>
<div id="camera" hidden><video muted playsinline autoplay></video><canvas width="540" height="540"></canvas><div id="count"></div></div>
<div id="status" role="status"></div><div id="choices"></div><div id="actions"></div>
</section>
</main>`;
 host.replaceChildren(shell);
 if(embedded){
  const hint=view.getElementById('hint'),camera=view.getElementById('camera');
  camera.after?.(hint);
 }
 return {shell,view};
}
function mount(host,{language='en',size=3,complete,onConfirm=()=>{},onCancel=()=>{},onManual,sure,embedded=false}={}){
 if(size!==2&&size!==3)throw Error('Unsupported scan size');
 const small=size===2,area=size*size,vision=small?createFaceVision(2):FaceVision;
 if(small&&typeof complete!=='function')throw Error('The 2×2 needs a way to work out its top and bottom');
 mounts.get(host)?.close();
 const languageIndex=Math.max(0,['en','cy','es','zh','ja'].indexOf(language.split('-')[0]));
 const strings=new Map(words.map(row=>[row[0],row[languageIndex]]));
 const tr=(key,value='')=>strings.get(key).replace('%',value);
 const {shell,view}=createSurface(host,{language,size,embedded});

 const $=id=>view.getElementById(id),el=t=>document.createElement(t);
 const controller=new AbortController(),{signal}=controller;
 let closed=false,hasProgress=false;
 function close(){
  if(closed)return;
  closed=true;controller.abort();stop();$('cube').getAnimations().forEach(a=>a.cancel());mounts.delete(host);shell.remove()
 }
 $('exit').ariaLabel=tr('Close');
 $('exit').onclick=()=>{if(!closed){close();onCancel()}};
 $('reset').textContent=tr('Restart');
const order='LFRBUD',faces='URFDLB',names=Object.fromEntries([...'BLFRUD?'].map((f,i)=>[f,words[i][languageIndex]]));
const paints={U:'#ffffff',R:'#1665cc',F:'#e72843',D:'#ffdf24',L:'#0ba062',B:'#ff811c','?':'#547188'};
const opposite={F:'B',B:'F',L:'R',R:'L',D:'U',U:'D'};
const turns={F:'rotateY(0deg)',R:'rotateY(90deg)',B:'rotateY(180deg)',L:'rotateY(-90deg)',U:'rotateX(90deg)',D:'rotateX(-90deg)'};
const pose=i=>[0,0,0,0,-90,90][i],yaw=i=>[90,0,-90,-180,-180,-180][i];
const transform=(i,pitch=pose(i),heading=yaw(i))=>'rotateX('+pitch+'deg) rotateY('+heading+'deg)';
const offset=f=>faces.indexOf(f)*area;
const key=i=>faces[Math.floor(i/area)]+(i%area+1);
const scans=small&&!embedded?4:5,shown=scans===4?order.slice(0,4):order;
const scanName=f=>small?tr(['Front','Right','Back','Left','Top','Bottom'][order.indexOf(f)]):names[f];
const lineCount=small?'% / 4 colours':'% / 9 colours';
const video=view.querySelector('video'),canvas=view.querySelector('canvas'),pen=canvas.getContext('2d');
const buf=el('canvas');buf.width=buf.height=180;const ctx=buf.getContext('2d',{willReadFrequently:true});
let samples,confidence,invalid=false,declined='';
const guided=embedded&&!small;
if(guided){
 const holder=el('div'),inner=el('div');inner.id='model';holder.append(inner);holder.id='orbit';holder.tabIndex=0;holder.setAttribute('role','group');$('scene').append(holder);
 $('reset').textContent=tr('Start again');view.querySelector('main').append($('reset'))
}
let state,step,next,values,rings,picked,manual,alternatives,started,stream,timer,session=0,torch=false,history,legal,focus;
let checked=new Set(),uncertainCapture=new Set(),gate=null,gateTimer=0,rescanOnly=false;
function gateFrame(grid,tiles){
 if(!gate||gate.ready)return;
 if(!grid.ok){gate.lost++;gate.changed=0;if(gate.lost>=2)gate.ready=true;return}
 gate.lost=0;
 const pattern=tiles.map(t=>t.id).join(''),different=tiles.some((t,i)=>t.id!==gate.pattern[i]&&t.q>=.58);
 if(different){gate.changed=pattern===gate.candidate?gate.changed+1:1;gate.candidate=pattern;if(gate.changed>=2)gate.ready=true}
 else gate.changed=0
}
function watchTurn(){
 if(!embedded||!small||!gate||gate.ready||!stream)return;
 if(video.readyState>=2&&video.currentTime!==gate.time){
  gate.time=video.currentTime;const w=video.videoWidth,h=video.videoHeight,n=Math.min(w,h);
  ctx.drawImage(video,(w-n)/2,(h-n)/2,n,n,0,0,180,180);
  const {grid,tiles}=vision.read(ctx.getImageData(0,0,180,180).data);
  gateFrame(grid,tiles);
 }
 if(!gate.ready)gateTimer=setTimeout(watchTurn,100)
}
const now=()=>Math.round(performance.now()-started);

function button(parent,label,fn,cls=''){
 const b=el('button');b.textContent=label;b.type='button';b.onclick=e=>{if(!closed)fn(e)};b.className=cls;$(parent).append(b);return b
}
const act=(label,fn,cls)=>button('actions',label,fn,cls);
function paint(b,f){
 b.style.setProperty('--c',paints[f]);b.style.setProperty('--ink','UDB'.includes(f)?'#102b44':'white')
}
// Invalidate pending callbacks without closing the camera between faces.
function suspend(){session++;clearTimeout(timer);clearTimeout(gateTimer);gateTimer=0}
function stop(){
 suspend();

 stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;
}
function page(name,title,hint){
 clearTimeout(timer);state=name;
 if(guided){
  $('reset').hidden=name==='intro';
  const compare=invalid&&(name==='review'||name==='base');
  $('scene').className=compare?'compare':name==='proposal'?'proposal':'';
  if(compare){title=tr('Check the whole cube');hint=tr('Turn the cube to check every face.');compareView()}
 }
 $('over').textContent=step===5?tr('Base check'):name==='intro'?tr('Face by face'):tr(scans===4?'Scan % of 4':'Scan % of 5',step+1);
 $('title').textContent=title;$('hint').textContent=hint;
 for(const id of ['choices','actions','steps','status'])$(id).replaceChildren();
 $('camera').hidden=name!=='scan';$('scene').hidden=name==='scan';
 [...shown].forEach((f,i)=>{
   const available=i<Math.min(next,scans)||i===5&&next===5;
   const b=button('steps','',()=>{if(available&&i!==step)review(i)});
   b.disabled=!(name==='review'||name==='base')||i===step||!available;
   b.setAttribute('aria-current',String(i===step));b.ariaLabel=scanName(f);
   paint(b,small?'?':f);const mark=el('i');mark.textContent=(!embedded&&i<next||checked.has(i))?'✓':i===5?'?':i+1;if(embedded&&i<next&&!checked.has(i))b.className='captured';if(embedded&&(name==='review'||name==='base')&&Array.from({length:area},(_,j)=>offset(f)+j).some(j=>rings.has(j)))b.className+=' doubtful';b.append(mark)
 });
 host.scrollTop=0
}
// Keep the editable face flat. A separate non-interactive set of stickers
// can be turned for comparison without changing the input or face order.
function model(stickers){
 const holder=$('model');holder.replaceChildren();
 for(const f of faces){
  const plane=el('div');plane.className='face';plane.style.setProperty('--turn',turns[f]);
  for(let j=0;j<9;j++){
   const tile=el('span'),v=stickers[offset(f)+j];paint(tile,v);if(v==='?')tile.textContent='?';plane.append(tile)
  }
  holder.append(plane)
 }
}
function compareView(){
 const holder=$('orbit');let x=-23,y=64,drag=null;
 const show=()=>{$('model').style.transform='rotateX('+x+'deg) rotateY('+y+'deg)'};
 holder.onpointerdown=e=>{if(!e.isPrimary)return;holder.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y]};
 holder.onpointermove=e=>{if(!drag||!e.isPrimary)return;x=drag[2]-(e.clientY-drag[1]);y=drag[3]+e.clientX-drag[0];show()};
 holder.onlostpointercapture=()=>{drag=null};
 holder.onkeydown=e=>{
  const d={ArrowLeft:[0,-30],ArrowRight:[0,30],ArrowUp:[30,0],ArrowDown:[-30,0]}[e.key];
  if(d){e.preventDefault();x+=d[0];y+=d[1];show()}
 };
 holder.setAttribute('aria-label',tr('Turn the cube to check every face.'));show()
}
function offer(proposal){
 const {cube,ids}=proposal,prior=step;
 stop();picked=null;legal=null;rings.clear();focus.clear();
 page('proposal',tr('Does it look like this?'),tr('Turn the cube to check every face.'));
 $('status').textContent=tr(ids?'Check the orientation of white and yellow.':'Check these colours against your cube.');
 model(cube);compareView();
 const apply=act(tr('Use this cube'),()=>{
  if(state!=='proposal')return;
  if(ids){
   // The approved rotation moves each edit and its evidence with the sticker.
   const move=set=>new Set(ids.flatMap((j,i)=>set.has(j)?[i]:[]));
   manual=move(manual);uncertainCapture=move(uncertainCapture);
   samples=ids.map(j=>samples[j]);confidence=ids.map(j=>confidence[j]);
   alternatives=ids.map(j=>alternatives[j])
  }else for(let i=0;i<54;i++)if(values[i]!==cube[i]&&values[i]!=='?')uncertainCapture.add(i);
  values=[...cube];checked.clear();invalid=false;analyse()
 },'go');
 apply.dataset.acceptCube='';
 act(tr('Check faces'),()=>{declined=values.join('');wholeReview(prior)})
}
function wholeReview(i){
 invalid=true;legal=null;rings.clear();focus.clear();checked.clear();review(i)
}
function draw(){
 if(guided&&invalid&&(state==='review'||state==='base'))model(values);
 const editable=state==='review'||state==='base';
 $('cube').replaceChildren();
 for(const f of faces){
  const side=el('div');side.className='face';side.style.setProperty('--turn',turns[f]);
  const active=editable&&f===order[step];side.setAttribute('aria-hidden',String(!active));
  for(let j=0;j<area;j++){
   const i=offset(f)+j,b=el('button'),v=values[i];
   paint(b,v);b.disabled=!active||!small&&j===4;b.dataset.square=key(i);
   b.ariaLabel=key(i)+' '+names[v];if(active&&v==='?'){
    // Counter the roll of the face, without moving the sticker or its hit area.
    const mark=el('span');mark.textContent='?';
    if(f==='D'||f==='U')mark.style.transform='rotate(180deg)';
    b.append(mark)
   }
   if(active&&rings.has(i))b.className='ring';
   if(active&&picked===i)b.className='pick';
   if(!b.disabled)b.onclick=()=>{picked=i;draw();options()};
   side.append(b)
  }
  $('cube').append(side)
 }
}
function aim(i){
 return small?tr('Show this face. Keep its orientation as shown.'):i<4?tr('White stays on top. Show the % centre.',names[order[i]].toLowerCase()):i===4?tr('White faces you. Orange is underneath.'):tr('Yellow faces you. Orange is on top.')
}
function reset(){
 declined='';$('cube').getAnimations().forEach(a=>a.cancel());
 hasProgress=false;invalid=false;stop();checked.clear();uncertainCapture.clear();gate=null;rescanOnly=false;samples=[];confidence=[];started=performance.now();step=next=0;rings=new Set();manual=new Set();alternatives={};focus=new Set();torch=false;legal=null;
 values=small?Array(24).fill('?'):[...CubeCheck.solved].map((x,i)=>i%9===4?x:'?');
 page('intro',tr(small?'Start with any face':'Start with green'),tr(small?'Choose a hold. Keep the top the same as you turn the whole cube. Do not turn its layers.':'Hold the white and yellow centres between finger and thumb. Keep white on top and green in front.'));
 $('cube').style.transform=transform(0,-24,66)+' scale3d(.84,.84,.84)';draw();
 $('status').textContent=tr(small?(embedded?'Five scans, then check the bottom.':'Four scans. The top and bottom are worked out for you.'):'Five scans, then check the yellow base.');
 act(tr('Start camera'),()=>scan(0),'go');act(tr(embedded?'Type in the colours':'Enter by hand'),()=>embedded?manualExit():review(0))
}
function turn(from,to){
 const base=to===5;
 // Keep the user's last selected face if the scan is not a possible cube.
 if(base){step=from;if(!(small?analyseSmall(true):analyse(true)))return}
 step=to;
 page('turn',small?tr(base?'Turn the whole cube':to===4?'Tip the top towards you':'Turn the whole cube'):base?tr('Roll through orange'):to===4?tr('Tip white towards you'):tr('Turn the whole cube'),
 small?tr(base?'Bring the last side back to the front, then roll until the bottom faces you.':to===4?'Tip the whole cube until the top faces you and the last side is underneath.':'Turn the whole cube left, keeping the same top.'):base?tr('Bring orange back to the front, then keep rolling until yellow faces you.'):to===4?tr('Tip the whole cube until orange is underneath.'):tr('Move the front face left. Bring % round from the right.',names[order[to]].toLowerCase()));
 draw();
 const cube=$('cube');cube.style.transform=transform(to);
 const play=(explicit=false)=>{
   cube.getAnimations().forEach(a=>a.cancel());
   const frames=base?[transform(4),transform(3),transform(3),transform(5)]:[transform(from),transform(to)];
   if(!explicit&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   cube.animate(frames.map((transform,i)=>({transform,offset:base?[0,.42,.58,1][i]:i})),{duration:base?1950:980,easing:'ease-in-out'})
 };
 if(!small)$('status').textContent=aim(to);
 const go=()=>{if(closed||state!=='turn')return;cube.getAnimations().forEach(a=>a.cancel());clearTimeout(gateTimer);if(base)review(5);else scan(to)};
 const replay=(explicit=false)=>{
   clearTimeout(timer);play(explicit);
   timer=setTimeout(go,base?2700:2300)
 };
 replay();
 if(embedded&&!base)watchTurn();
 if(!embedded&&!base)act(tr('Scan % now',scanName(order[to]).toLowerCase()),go,'go');
 if(!embedded)act(tr('Replay turn'),()=>replay(true))
}
function outline(g,readings=[]){
 pen.clearRect(0,0,540,540);
 const radius=small?32:22,point=(i,j)=>g?.ok?g.point(i,j):[90+i*radius,90+j*radius];
 for(const v of small?[-2,0,2]:[-3,-1,1,3])for(let k=0;k<2;k++){
  const ends=[-size,size].map(t=>point(...(k?[v,t]:[t,v])));
  pen.beginPath();pen.moveTo(...ends[0].map(x=>x*3));pen.lineTo(...ends[1].map(x=>x*3));
  pen.strokeStyle='#0a1d3977';pen.lineWidth=5;pen.stroke();pen.strokeStyle=g?.ok?'#71ffcd':'#ffffffcc';pen.lineWidth=Math.abs(v)===size?3:1;pen.stroke()
 }
 for(let i=0;i<area;i++){
  const [x,y]=point(2*(i%size)-(size-1),2*Math.floor(i/size)-(size-1));
  if(!small&&i===4||readings[i]?.sure){
   pen.beginPath();pen.arc(3*x,3*y,!small&&i===4?21:12,0,7);pen.lineWidth=8;pen.strokeStyle='#142c44';pen.stroke();
   pen.strokeStyle='#fff';pen.lineWidth=3;pen.stroke();pen.fillStyle=paints[!small&&i===4?order[step]:readings[i].id];pen.fill()
  }
 }
}
async function scan(i){
 if(closed)return;
 suspend();step=i;
 if(document.hidden){stop();paused();return}
 if(stream&&stream.getVideoTracks()[0]?.readyState!=='live')stop();
 const token=session,reuse=!!stream;
 const f=order[i],a=offset(f);
 if(small){for(let j=0;j<area;j++){samples[a+j]=null;confidence[a+j]=undefined}}
 page('scan',tr(embedded?'Scan the % face':'Scan %',scanName(f).toLowerCase()),aim(i));outline();$('count').textContent=reuse?tr('Hold steady'):tr('Opening camera…');
 const hand=()=>{if(embedded)manualExit();else{stop();review(i)}};
 if(!embedded||rescanOnly)act(tr(embedded?'Type in the colours':'Enter by hand'),hand);
 try{
  const live=stream||await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
  if(session!==token){live.getTracks().forEach(t=>t.stop());return}
  if(!reuse){
   stream=live;video.srcObject=live;
   live.getVideoTracks()[0].addEventListener('ended',()=>{
    if(stream===live&&['scan','captured','turn'].includes(state)&&step<5){stop();paused()}
   },{once:true});
  }
  await video.play();if(session!==token)return;
  const track=stream.getVideoTracks()[0];
  const top=!small&&f==='U'?vision.whiteTracker(values.join('')):null;

  let recent=[],refs={},lit=false,changed=-Infinity;
  const scanStart=now();
  let hist,last,stable=0,seen=0,prevTime=reuse?video.currentTime:-1,best=null;
  function clear(){recent=[];hist=Array.from({length:area},()=>({}));last=null;stable=0;seen=0;best=null}
  function calibrate(){
   lit=!!track.getSettings?.().torch;
   refs=vision.palette(embedded?samples.map(s=>s?.confirmed?s:null):samples,values,lit,a/area);
   top?.reset();clear()
  }
  calibrate();
  function addLight(){if(track.getCapabilities?.().torch){
   const light=act(lit?tr('Light on'):tr('Light off'),()=>toggle(!torch));
   async function toggle(value){
    try{await track.applyConstraints({advanced:[{torch:value}]});if(session!==token)return;
      torch=track.getSettings().torch??value;light.textContent=torch?tr('Light on'):tr('Light off');changed=now();calibrate()
    }catch{if(session===token){light.textContent=tr('Light unavailable')}}
   }
  }}
  if(!embedded||rescanOnly)addLight();
  let recovery=false;
  if(token!==session)return;
  if(torch!==lit&&track.getCapabilities?.().torch){try{await track.applyConstraints({advanced:[{torch}]});calibrate()}catch{}}
  if(token!==session)return;
  const use=()=>{
   if(!best||token!==session)return;
   hasProgress=true;suspend();
   if(next===5&&step<5)clearBase();
   best.forEach((t,index)=>{
    const j=f==='U'?(small?3-index:topOrder[index]):index;
    const group=recent.map(frame=>frame[index]).filter(tile=>!tile.perimeter&&tile.id===t.id&&tile.q>=.32);
    samples[a+j]=group.length<3?null:{light:lit,rgb:[0,1,2].map(k=>group.map(tile=>tile.rgb[k]).sort((x,y)=>x-y)[Math.floor(group.length/2)])};
    if(!small&&j===4)return;manual.delete(a+j);
    values[a+j]=t.id;alternatives[a+j]=t.alt;
    confidence[a+j]=recent.reduce((sum,row)=>sum+(row[index].id===t.id?row[index].q:0),0)/recent.length;
    if(!t.sure){rings.add(a+j);uncertainCapture.add(a+j)}else{rings.delete(a+j);uncertainCapture.delete(a+j)}
   });
   if(!embedded||rescanOnly){rescanOnly=false;review(i);return}
   // Keep raw camera order for the next side; no inferred/predicted colour
   // may unlock an unchanged 2×2 face.
   if(small)gate={pattern:recent.at(-1).map(t=>t.id).join(''),ready:false,lost:0,changed:0,candidate:'',time:video.currentTime};
   next=Math.max(next,i+1);
   if(next===scans){stop();gate=null}
   page('captured',tr('Face captured'),aim(i));$('cube').style.transform=transform(i);draw();
   timer=setTimeout(()=>{
    if(closed||state!=='captured')return;
    if(next===scans){
     // All actual sides are now available. Only review after the camera is off.
     const unsure=[...order.slice(0,scans)].findIndex(f=>values.slice(offset(f),offset(f)+area).includes('?')||Array.from({length:area},(_,j)=>offset(f)+j).some(j=>rings.has(j)));
     if(unsure>=0&&guided&&CubeComplete.fits(values.join(''),'D',2).count===0)return analyse();
     if(unsure>=0){review(unsure);return}
     turn(i,5)
    }else turn(i,i+1)
   },850)
  };
  const take=embedded&&!rescanOnly?{hidden:true}:act(tr('Use this view'),use,'go');take.hidden=true;
  function loop(){
   if(session!==token)return;
   timer=setTimeout(loop,95);
   if(video.readyState<2||video.currentTime===prevTime)return;prevTime=video.currentTime;
   const w=video.videoWidth,h=video.videoHeight,s=Math.min(w,h);
   ctx.drawImage(video,(w-s)/2,(h-s)/2,s,s,0,0,180,180);
   const {grid,tiles,rim}=vision.read(ctx.getImageData(0,0,180,180).data,last,!!top);
   if(embedded&&!rescanOnly&&now()-scanStart>=10000&&!recovery){
    recovery=true;act(tr('Type in the colours'),hand);addLight()
   }
   if(embedded&&small&&!rescanOnly&&gate&&!gate.ready){
    gateFrame(grid,tiles);
    if(!gate.ready){clear();outline(grid);$('count').textContent=tr('Turn the puzzle, then hold steady.');$('status').textContent=tr('Briefly move the puzzle out of the guide, then show the next face.');return}
    clear();gate=null
   }
   let centre=tiles[4];
   if(guided&&f==='B'&&orangeCentre(centre,samples[offset('F')+4],lit)){
    centre={...centre,id:'B'};tiles[4]=centre
   }
   const adjusted=tiles.map((t,j)=>!small&&j===4?t:vision.calibrated(t,refs,embedded));
   const whiteAnchor=!!top&&grid.ok&&(rim.white>=2||centre.id==='U'&&centre.q>=.34);
   if(top&&grid.ok){
    const time=now();
    if(time-changed<600){outline(grid);$('count').textContent=tr('Adjusting light…');return}
    const check=top.observe(adjusted,rim.white,time);

    if(check.reads){
     clear();take.hidden=true;last=grid.axes;outline(grid,check.reads);
     $('count').textContent=tr('% / 9 colours',check.reads.filter(t=>t.sure).length);
     $('status').textContent=tr('Hold steady');
     if(check.ready){
      recent=check.rows;best=check.reads;use()
     }
     return
    }
    // If other faces contain a mistake, retain the normal review route
    // after a short wait. Do not accept an impossible layout on sight.
    if(time-scanStart<2500||!whiteAnchor){
     clear();take.hidden=true;outline(grid);$('count').textContent=tr('Checking white');
     $('status').textContent=tr('Keep orange underneath. Show all four edges.');return
    }
    // A real white rim is enough to present the view to the player even
    // if an earlier side was misread. Legality is checked after review,
    // not used as an unbreakable camera gate. Keep the logo-free anchor.
    adjusted[4]={...adjusted[4],id:'U',q:1};
   }
   if(!grid.ok||!small&&!whiteAnchor&&(centre?.id!==f||centre.q<.34)){
    clear();take.hidden=true;outline(grid);$('count').textContent=grid.ok&&!small?tr('Check the centre'):tr('Looking for the grid');
    $('status').textContent=guided&&i===0&&grid.ok&&centre?.q>=.42&&faces.includes(centre.id)&&centre.id!==f?tr('I see %. Start with green, white on top.',names[centre.id].toLowerCase()):grid.ok&&!small?tr('Show the % centre.',names[f].toLowerCase()):tr('Fill the square and show all four edges.');
    return
   }
   if(last&&grid.axes.some((v,k)=>Math.abs(v.c-last[k].c)>13||Math.abs(v.r-last[k].r)>4))clear();
   last=grid.axes;stable++;
   recent.push(adjusted);if(recent.length>7)recent.shift();
   const reads=adjusted.map((t,j)=>vision.add(hist[j],t));
   if(!small&&stable>=3)reads[4].sure=true;
   const n=reads.filter(t=>t.sure).length;

   outline(grid,reads);$('count').textContent=tr(lineCount,n);
   $('status').textContent=tr('Hold steady');
   if(stable>=3){
    if(!seen)seen=now();best=reads;take.hidden=false;
    if(top&&!embedded)$('status').textContent=tr('These colours don’t fit the sides. Use this view to check them.');
    if(stable>=5&&(n===area||n>=area-2&&now()-seen>950||now()-seen>1900))use()
   }
  }
  loop()
 }catch(e){
  if(token!==session)return;
  stop();$('count').textContent=tr('Camera unavailable');$('status').textContent=tr('Allow camera access in your browser or enter the colours by hand.');
  act(tr('Retry camera'),()=>scan(i),'go');if(embedded&&!rescanOnly)act(tr('Type in the colours'),hand)
 }
}
function clearBase(){
 const a=offset('D');for(let j=0;j<area;j++)if((small||j!==4)&&!manual.has(a+j))values[a+j]='?';
 legal=null
}
function options(all=false){
 $('choices').replaceChildren();
 if(picked==null)return;
 $('status').textContent=tr('What colour is the selected square?');
 const i=picked,v=values[i],pair=alternatives[i]||opposite[v];
 const possible=!small?legal?.cubes?.map(c=>c[i])||[]:[];
 const list=all?[...faces]:[...new Set(possible.length&&new Set(possible).size>1?possible:v==='?'?[...faces]:[v,pair])];
 for(const f of list){
  const b=button('choices',names[f],()=>{
    history.push({i,v,ring:rings.has(i),locked:manual.has(i),flag:focus.has(i),uncertain:uncertainCapture.has(i)});

    hasProgress=true;manual.add(i);values[i]=f;rings.delete(i);uncertainCapture.delete(i);focus.delete(i);picked=null;
    if(step<5&&next===5&&v!==f)clearBase();
    if(!small&&step===5&&legal?.count>1){
      const remains=legal.cubes.filter(c=>c[i]===f);
      if(remains.length){
        history.at(-1).before=legal;history.at(-1).fills=[];
        legal={count:remains.length,cubes:remains};
        for(let j=27;j<36;j++)if(values[j]==='?'&&remains.every(c=>c[j]===remains[0][j])){
          values[j]=remains[0][j];rings.delete(j);history.at(-1).fills.push(j)
        }
      }else legal=null
    }else legal=null;
    display()
  });const dot=el('i');paint(dot,f);b.prepend(dot)
 }
 if(list.length<6)button('choices',tr('Other colours'),()=>options(true));
 button('choices',tr('Cancel'),()=>{picked=null;display()})
}
function review(i){
 step=i;
 if(i>=scans-1||next>=scans)stop();else suspend();
 picked=null;history=[];
 $('cube').getAnimations().forEach(a=>a.cancel());$('cube').style.transform=transform(i);
 page(i===5?'base':'review',i===5?tr(small?'Check the bottom':'Check the yellow base'):tr('Check the % face',scanName(order[i]).toLowerCase()),small?'':aim(i));
 display()
}
function display(){
 const a=offset(order[step]),base=step===5;
 const local=values.slice(a,a+area),unknown=local.includes('?');
 const flags=local.filter((v,j)=>rings.has(a+j)).length;
 $('actions').replaceChildren();$('choices').replaceChildren();
 $('status').textContent=invalid&&guided?tr('Choose any face above. Tap a sticker to change it.'):invalid?tr('These colours can’t all fit. Choose any face above to check. Rings are only suggestions.'):focus.size?tr('Check the ringed squares. Tap any colour to correct it.'):unknown?(base?tr('More than one base fits. Tap a ringed ? to choose its colour.'):tr('Tap each ? to fill it in.')):flags?tr('A ring means I’m unsure. Tap any mistakes. If it all looks right, confirm the face.'):base?tr(small?'Compare this calculated face with your real cube.':'Check all nine colours. Tap any mistakes.'):small?tr('Check all four colours.')+' '+tr('Tap any square to correct it.'):tr('Tap any square to correct it.');
 if(base&&embedded&&[...rings].some(j=>Math.floor(j/area)!==faces.indexOf('D')))$('status').textContent+=' '+tr('Check any ringed colours before confirming.');
 if(base&&!small&&!unknown&&!invalid)$('status').textContent+=' '+tr('After confirming, hold white on top and green in front.');
 draw();
 const confirm=act(tr('Confirm'),()=>{

  for(let j=0;j<area;j++){rings.delete(a+j);uncertainCapture.delete(a+j);if(samples[a+j])samples[a+j].confirmed=true}checked.add(step);
  if(small){if(base)return analyseSmall(false,true);if(step===next){next++;if(next===4&&!embedded)return analyseSmall();return turn(step,next)}if(next===scans)return analyseSmall();return review(next)}
  if(base){
   if(CubeCheck.check(values.join('')).ok)return finish();
   return analyse()
  }
  if(step===next){
   next++;turn(step,next)
  }else if(next===5)analyse();
  else review(next)
 },'go');
 confirm.dataset.faceConfirm='';confirm.disabled=unknown;confirm.style.opacity=unknown?'.45':'1';
 if(history.length)act(tr('Undo'),()=>{
   const {i,v,ring,locked,flag,uncertain,before,fills=[]}=history.pop();if(before)legal=before;for(const j of fills){values[j]='?';rings.add(j)}
   values[i]=v;if(ring)rings.add(i);if(uncertain)uncertainCapture.add(i);if(flag)focus.add(i);if(!locked)manual.delete(i);picked=null;display()
 });
 if(!base)act(tr('Rescan'),()=>{rescanOnly=embedded;gate=null;scan(step)});
 else if(!invalid)act(tr('Replay turn'),()=>turn(4,5));
 // All faces stay available via the numbered buttons. No forced suspect-face navigation.
}
// Each impossible piece or duplicate must lose at least one reading.
// These cheap tests only rule pairs out. CubeComplete verifies every suggestion.
function pairHints(probe){
 const constraints=[];
 for(const groups of [
  [[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]],
  [[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]]
 ]){
  const seen=new Map();
  for(const group of groups){
   const known=group.filter(i=>probe[i]!=='?');
   const colours=known.map(i=>probe[i]);
   if(new Set(colours).size<known.length||colours.some(v=>colours.includes(opposite[v])))constraints.push(known);
   if(known.length!==group.length)continue;
   const id=colours.sort().join('');
   if(seen.has(id))constraints.push([...seen.get(id),...group]);
   else seen.set(id,group)
  }
  // Each colour occurs on four corners and four edges.
  for(const f of faces){
   const same=groups.flat().filter(i=>probe[i]===f);
   if(same.length>4)constraints.push(same)
  }
 }
 const rank=i=>(manual.has(i)?4:confidence[i]??1)+('FB'.includes(probe[i])?0:1);
 const ids=probe.map((_,i)=>i).filter(i=>i%9!==4&&probe[i]!=='?');
 const pairs=[];
 for(const i of ids)for(const j of ids){
  if(i>=j||constraints.some(group=>!group.includes(i)&&!group.includes(j)))continue;
  pairs.push([i,j,rank(i)+rank(j)])
 }
 pairs.sort((a,b)=>a[2]-b[2]);
 for(const [i,j] of pairs){
  const test=probe.slice();test[i]=test[j]='?';
  const fit=CubeComplete.fits(test.join(''),'D',256);
  if(!fit.count)continue;
  const cube=fit.cubes.find(c=>c[i]!==probe[i]&&c[j]!==probe[j]);
  if(!cube)continue;
  for(const k of [i,j])if(!focus.has(k)){focus.add(k);alternatives[k]=cube[k]}
 }
}
function analyse(beforeTurn=false){
 const s=values.join('');let result=CubeComplete.fits(s,'D',512);
 focus.clear();rings.clear();if(embedded)for(const i of uncertainCapture)rings.add(i);
 if(result.count){
  invalid=false;legal=result;
  for(let i=27;i<36;i++){
   values[i]=result.known[i];if(values[i]==='?')rings.add(i)
  }
  if(beforeTurn)return true;
  review(5);return
 }
 if(guided){
  if(result.count===0&&declined!==s){
   const suggestion=capProposal(values);
   if(suggestion)return offer(suggestion);
   const corrected=centreProposal(values,samples,manual);
   if(corrected.join('')!==s){
    const fit=CubeComplete.fits(corrected.join(''),'D',2);
    if(fit.count===1)return offer({cube:fit.cubes[0]})
   }
  }
  return wholeReview(step)
 }
 // Flag every single-sticker explanation. Never silently replace a reviewed colour.
 const probe=[...s];
 for(let i=27;i<36;i++)if(i!==31&&!manual.has(i))probe[i]='?';
 for(let i=0;i<54;i++){
  if(i%9===4||probe[i]==='?')continue;
  const old=probe[i];probe[i]='?';
  const fit=CubeComplete.fits(probe.join(''),'D',256);
  if(fit.count){focus.add(i);alternatives[i]=fit.cubes[0][i]}
  probe[i]=old
 }
 if(!focus.size&&result.count===0)pairHints(probe);
 if(!focus.size){
  const bad=CubeCheck.check(s);
  for(const j of bad.indices||[])if(j%9!==4&&probe[j]!=='?')focus.add(j);
  for(const f of faces)if(probe.filter(c=>c===f).length>9)probe.forEach((c,j)=>{if(c===f&&j%9!==4)focus.add(j)})
 }
 for(const i of focus)rings.add(i);
 invalid=true;legal=null;review(step);
}
// 2×2 completion determines both caps from the four sides. The new scan
// independently reads all four top stickers, and rejects a mismatch with
// them (or any bottom sticker explicitly entered by the user). The old
// four-scan standalone workflow is retained for the released app.
const smallMap=[1,3,0,2,8,9,10,11,16,17,18,19,13,15,12,14,20,21,22,23,4,5,6,7],smallBack={U:'U',R:'F',F:'L',D:'D',L:'B',B:'R'};
function smallPicture(whole){const v=Array(24);for(let i=0;i<24;i++)v[smallMap[i]]=smallBack[whole[i]];return v}
function analyseSmall(beforeTurn=false,confirmBottom=false){
 const fits=v=>{const whole=complete(twoPosition(v));if(!whole)return null;if(!embedded)return whole;
  const exact=smallPicture(whole);return v.every((c,i)=>c==='?'||i>=12&&i<16&&!manual.has(i)&&!confirmBottom||c===exact[i])?whole:null};
 const whole=fits(values);focus.clear();rings.clear();if(embedded)for(const i of uncertainCapture)rings.add(i);
 if(whole){
  invalid=false;if(!embedded)return finish(whole);
  const exact=smallPicture(whole);for(let j=0;j<4;j++)values[offset('D')+j]=exact[offset('D')+j];
  if(confirmBottom)return finish(whole);
  if(beforeTurn)return true;
  return review(5)
 }
 const mine=values.flatMap((c,i)=>c==='?'||embedded&&i>=12&&i<16&&!manual.has(i)?[]:[i]);
 // These are possible explanations only. Never replace a confirmed colour
 // or jump to a suspected face; the player chooses using the top buttons.
 for(const i of mine)for(const f of faces){if(f===values[i])continue;const copy=values.slice();copy[i]=f;if(fits(copy)){focus.add(i);alternatives[i]=f}}
 if(!focus.size)for(const f of faces)if(mine.filter(i=>values[i]===f).length>4)for(const i of mine)if(values[i]===f)focus.add(i);
 if(!focus.size)for(const i of mine)for(const j of mine){
  if(j<=i||values[i]===values[j])continue;const copy=values.slice();[copy[i],copy[j]]=[copy[j],copy[i]];
  if(fits(copy)){focus.add(i);focus.add(j);alternatives[i]=copy[i];alternatives[j]=copy[j]}
 }
 for(const i of focus)rings.add(i);
 invalid=true;review(step);
}
function manualExit(){if(closed)return;const leave=()=>{if(closed)return;close();onManual?.()};if(hasProgress&&typeof sure==='function')return sure(leave);if(hasProgress&&!confirm(tr('Leave this scan? Unfinished faces will be lost.')))return;leave()}
function finish(cube=values.join('')){
 if(closed)return;
 close();
 onConfirm(cube)
}
$('reset').onclick=()=>{if(state==='intro'||state==='done'||confirm(tr('Discard this scan and start again?')))reset()};
function paused(){
 page('paused',tr('Camera paused'),aim(step));draw();
 act(tr('Resume'),()=>scan(step),'go')
}
function pause(){
 if(state==='captured'&&embedded){if(next===scans){stop();if(small)analyseSmall();else analyse()}else{step=next;stop();paused()}}else if(state==='scan'||state==='turn'&&step<5){stop();paused()}else if(state==='turn'&&step===5){stop();review(5)}
 else if(stream)stop()
}

 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},{signal});
 window.addEventListener('pagehide',pause,{signal});
 const handle=Object.freeze({close,get started(){return hasProgress}});
 mounts.set(host,handle);
 reset();
 return handle
}
globalThis.FaceScan=Object.freeze({mount,vision:createFaceVision,twoPosition});
const puzzleMounts=new WeakMap();
function puzzleMount(host,{puzzle='3x3',language='en',complete,onConfirm=()=>{},onManual=()=>{},sure}={}){
 if(!['3x3','2x2','pyraminx'].includes(puzzle))throw Error('Unsupported puzzle');
 puzzleMounts.get(host)?.close();
 let closed=false,inner=null;
 const close=()=>{if(closed)return;closed=true;inner?.close();if(puzzleMounts.get(host)===handle)puzzleMounts.delete(host);host.replaceChildren()};
 const done=fn=>value=>{if(closed)return;close();fn(value)};
 const handle=Object.freeze({close,get started(){return !closed&&!!inner?.started}});
 puzzleMounts.set(host,handle);
 const options={language,complete,sure,onConfirm:done(onConfirm),onManual:done(onManual),onCancel:done(onManual),embedded:true};
 if(puzzle==='pyraminx'){
  const wait=document.createElement('p'),strings=words.find(row=>row[0]==='Opening camera…');wait.textContent=strings[Math.max(0,['en','cy','es','zh','ja'].indexOf(language.split('-')[0]))];host.replaceChildren(wait);
  import('./pyraminx/scan.mjs').then(module=>{if(!closed)inner=module.mount(host,{...options,createSurface})}).catch(()=>{if(!closed)done(onManual)()});
 }else inner=mount(host,{...options,size:puzzle==='2x2'?2:3});
 return handle
}
globalThis.PuzzleScan=Object.freeze({mount:puzzleMount});
})();
