'use strict';
const $=id=>document.getElementById(id);
const video=document.querySelector('video');
const faces='URFDLB', order='FRBLUD', above='UUUUBF';
const colours=['#ffffff','#1465cf','#db183b','#ffdf21','#18ae64','#ff8314'];
const ink=i=>[1,2].includes(i)?'white':'#10233f';
const strings={
resume:'Resume camera|Ailddechrau’r camera|Reanudar cámara|继续拍摄|カメラを再開',
cancel:'Back to review|Yn ôl i adolygu|Volver a revisar|返回检查|確認に戻る',
changed:'Check suggested colours|Gwiria’r lliwiau a awgrymir|Revisa los colores sugeridos|检查建议的颜色|提案された色を確認',
centreNote:'Check centre or rescan|Gwiria’r canol neu sgania eto|Revisa el centro o vuelve a escanear|检查中心或重扫|中央を確認または再撮影',
rotationNote:'Photo corrected clockwise|Llun wedi’i gywiro yn glocwedd|Foto corregida en sentido horario|照片已顺时针校正|写真を時計回りに補正',
duplicate:'Same centre as before. Check the next face.|Yr un canol ag o’r blaen. Gwiria’r wyneb nesaf.|Centro repetido. Comprueba la cara siguiente.|中心颜色重复，请检查下一面。|中央の色が重複。次の面を確認。',

title:'Camera trial|Prawf camera|Prueba de cámara|相机测试|カメラテスト',
intro:'Match the grid to each face. Keep the cube still. Try the same scramble by hand afterwards.|Alinia bob wyneb â’r grid. Cadwa’r ciwb yn llonydd. Rho’r un cymysgiad i mewn â llaw wedyn.|Alinea cada cara con la cuadrícula. Mantén el cubo quieto. Después introduce la misma mezcla a mano.|对齐网格，保持魔方静止。之后手动输入相同的打乱状态。|各面を枠に合わせ、動かさずに撮影。その後、同じ状態を手入力します。',
hold:'Start with red facing you and white on top. Check that blue is on the right. Turn the whole cube only.|Dechreua gyda choch o dy flaen a gwyn ar y top. Dylai glas fod ar y dde. Tro’r ciwb cyfan yn unig.|Empieza con rojo delante y blanco arriba. Comprueba que el azul esté a la derecha. Gira solo el cubo entero.|红色朝前，白色朝上，蓝色在右。只转动整个魔方。|赤を正面、白を上、青を右に。キューブ全体だけを回します。',
privacy:'Rear camera • On this device only • No photos saved|Camera cefn • Ar y ddyfais hon yn unig • Dim lluniau wedi’u cadw|Cámara trasera • Solo en este dispositivo • No se guardan fotos|后置摄像头 • 仅在本机处理 • 不保存照片|背面カメラ • 端末内で処理 • 写真は保存しません',
start:'Scan six faces|Sganio chwe wyneb|Escanear seis caras|扫描六面|6面を撮影',
manual:'Enter by hand|Rhoi i mewn â llaw|Introducir a mano|手动输入|手入力',
light:'Daylight,Warm light,Shadow|Golau dydd,Golau cynnes,Cysgod|Luz natural,Luz cálida,Sombra|日光,暖光,阴影|昼光,暖色光,影',
names:'White,Blue,Red,Yellow,Green,Orange|Gwyn,Glas,Coch,Melyn,Gwyrdd,Oren|Blanco,Azul,Rojo,Amarillo,Verde,Naranja|白,蓝,红,黄,绿,橙|白,青,赤,黄,緑,オレンジ',
front:'Front|Blaen|Frente|前|正面',top:'Top|Top|Arriba|上|上',
snap:'Capture|Tynnu llun|Capturar|拍摄|撮影',reset:'Start again|Dechrau eto|Reiniciar|重新开始|最初から',
again:'Rescan face|Ailsganio|Repetir cara|重扫此面|再撮影',
next:'Next face|Wyneb nesaf|Siguiente cara|下一面|次の面',finish:'Check cube|Gwirio’r ciwb|Comprobar cubo|检查魔方|確認',
paint:'Choose a colour, then tap a square. Check dashed squares.|Dewisa liw a tharo sgwâr. Gwiria’r sgwariau â llinellau toredig.|Elige un color y toca una casilla. Revisa las marcadas con guiones.|选择颜色后点击方格。检查虚线框。|色を選んでマスをタップ。破線のマスを確認。',
bad:'Impossible cube. Check the colours and top edge of each face.|Ciwb amhosibl. Gwiria liwiau ac ymyl uchaf pob wyneb.|Cubo imposible. Revisa los colores y el borde superior de cada cara.|状态无效。请检查各面颜色和顶边。|無効な状態です。各面の色と上辺を確認。',
error:'Camera unavailable. Check permission and HTTPS or enter by hand.|Camera ddim ar gael. Gwiria ganiatâd a HTTPS neu rho’r lliwiau â llaw.|Comprueba el permiso y HTTPS o introduce a mano.|请检查相机权限和 HTTPS，或手动输入。|カメラの許可とHTTPSを確認するか手入力してください。',
unstable:'Hold still and avoid glare. Try again.|Cadwa’n llonydd ac osgoi adlewyrchiadau. Rho gynnig arall arni.|Evita reflejos y movimiento. Inténtalo de nuevo.|请保持稳定，避免反光，重试。|動きや反射を避け、もう一度撮影。',
answer:'Legal cube. Does every sticker match the real cube?|Ciwb dilys. Ydy pob sticer yn cyfateb i’r ciwb go iawn?|Cubo válido. ¿Coinciden todas las pegatinas?|状态合法。每格都和实物一致吗？|有効な状態です。実物と全マスが一致しますか？',
yes:'All match|Pob un|Sí|全部一致|一致',no:'Mismatch|Anghywir|No|不一致|不一致',
logTitle:'Session results • Copy before closing|Canlyniadau • Copïa cyn cau|Resultados • Copia antes de cerrar|本次结果 • 关闭前复制|結果 • 閉じる前にコピー'
};
const t=k=>strings[k].split('|')[+$('lang').value];
const nameOf=f=>t('names').split(',')[faces.indexOf(f)];
function translate(){
  (document.documentElement.lang=["en","cy","es","zh","ja"][+$("lang").value]);
  const light=$('light').selectedIndex;
  for(const k of Object.keys(strings)) if($(k)&&k!=='light')$(k).textContent=t(k);
  $('light').replaceChildren(...t('light').split(',').map(s=>new Option(s)));
  $('light').selectedIndex=Math.max(0,light);
  if(active)render();
}
$('lang').onchange=translate;
for(let i=0;i<9;i++)$('mask').append(document.createElement('span'));

// Median RGB, then a perceptual distance to this cube's own six centres.
const median=a=>a.sort((x,y)=>x-y)[a.length>>1];
const mid=rows=>[0,1,2].map(i=>median(rows.map(row=>row[i])));
function lab(rgb){
  const [r,g,b]=rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  const f=v=>v>.008856?Math.cbrt(v):7.787*v+16/116;
  const x=f((.4124*r+.3576*g+.1805*b)/.95047),y=f(.2126*r+.7152*g+.0722*b),z=f((.0193*r+.1192*g+.9505*b)/1.08883);
  return [116*y-16,500*(x-y),200*(y-z)];
}
const delta=(a,b)=>Math.hypot(.65*(a[0]-b[0]),a[1]-b[1],a[2]-b[2]);
function frame(){
  const w=video.videoWidth,h=video.videoHeight,side=Math.min(w,h)*.84;
  if(!side)throw Error();
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=90;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(video,(w-side)/2,(h-side)/2,side,side,0,0,90,90);
  return Array.from({length:9},(_,i)=>{
    const x=30*(i%3),y=30*Math.floor(i/3);
    const size=i===4?22:10,offset=(30-size)/2;
    const a=ctx.getImageData(x+offset,y+offset,size,size).data;
    const pixels=[];
    for(let j=0;j<a.length;j+=4){
      const k=j/4;
      // Omit the central 40% of a centre sticker where logos usually sit.
      if(i===4&&Math.abs(k%size-10.5)<6&&Math.abs(Math.floor(k/size)-10.5)<6)continue;
      pixels.push(a.slice(j,j+3));
    }
    const centre=lab(mid(pixels));
    const spread=median(pixels.map(p=>delta(lab([...p]),centre)));
    return {centre,spread};
  });
}
let active=false,mode,stream,serial=0,stage,at,raw,tiles,flags,paint,started,stats,run;
let revision=0, previewTimer, previousPreview;
const manualEdits=new Set(), changes=new Set(), doubts=new Set();
const elapsed=()=>Math.round((performance.now()-started)/100)/10;
setInterval(()=>{if(active)$('clock').textContent=elapsed().toFixed(1)+' s'},100);
const state=()=>[...faces].map(f=>tiles[f].join('')).join('');

// Only observations go to the solver, never inferred completion values.
// A reset or interruption supersedes any work in flight, even on A → B → A.
function emit(s,kind){
  const detail={facelets:s,revision:++revision,kind};
  if(kind==='partial'||kind==='preview'){
    try{window.onFaces?.(s,revision)}catch(e){console.error(e)}
  }
  window.dispatchEvent(new CustomEvent('cube-'+kind,{detail}));
}
const invalidate=()=>emit('?'.repeat(54),'partial');
function observed(){
  return [...state()].map((x,i)=>{
    const f=faces[Math.floor(i/9)];
    return (mode==='camera'&&!raw[f])||doubts.has(f)||flags.has(f+i%9)?'?':x;
  }).join('');
}
function publish(){
  emit(observed(),'partial');
}
function stop(){
  serial++;
  clearInterval(previewTimer);
  previousPreview=null;
  stream?.getTracks().forEach(track=>track.stop());
  stream=null;
  video.srcObject=null;
}
function reset(confirmed=false){
  stop();
  if(!confirmed)invalidate();
  manualEdits.clear();changes.clear();doubts.clear();
  $('title').textContent=t('title');active=false;raw={};tiles={};flags=new Set();
  $('home').hidden=false;$('work').hidden=$('result').hidden=true;
  $('notice').textContent='';
  $('grid').replaceChildren();
}
$('reset').onclick=()=>reset();
function pause(){
  if(!active||stage!=='capture')return;
  stop();invalidate();stage='paused';render();
}
function back(){
  stop();stage='edit';render();publish();
}
$('cancel').onclick=back;
window.addEventListener('pagehide',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function start(camera){
  reset();
  mode=camera?'camera':'manual';
  active=true;started=performance.now();at=0;paint='U';
  stats={mode,light:['day','warm','shadow'][$('light').selectedIndex],turns:{},rescans:0,edits:0,retries:0};
  run=false;
  for(const f of faces)tiles[f]=Array.from({length:9},(_,i)=>i===4?f:'?');
  $('home').hidden=true;$('work').hidden=false;
  if(camera)openCamera();
  else {stage='edit';render()}
}
$('start').onclick=()=>start(true);
$('manual').onclick=()=>start(false);
async function openCamera(){
  stage='capture';render();
  $('snap').disabled=true;
  const id=++serial;
  try{
    const source=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
    if(id!==serial){source.getTracks().forEach(t=>t.stop());return}
    stream=source;video.srcObject=source;
    source.getVideoTracks()[0].onended=()=>{if(id===serial)pause()};
    await video.play();
    if(id!==serial)return;
    $('snap').disabled=false;
    if(!raw[order[at]]&&at)publish();
    previewTimer=setInterval(previewEdges,200);
  }catch{
    if(id!==serial)return;
    if(raw[order[at]])back();
    else if(at)pause();
    else reset();
    $('notice').textContent=t('error');
  }
}
const defaults=colours.map(c=>lab(c.slice(1).match(/../g).map(x=>parseInt(x,16))));
function refs(){
  return Array.from(faces,(f,i)=>raw[f]&&!doubts.has(f)?raw[f][4].centre:defaults[i]);
}
function rate(sample,palette){
  const costs=palette.map(p=>delta(sample.centre,p));
  const [a,b]=[0,1,2,3,4,5].sort((i,j)=>costs[i]-costs[j]);
  return {costs,value:faces[a],unsure:costs[a]>22||costs[b]-costs[a]<9||sample.spread>10};
}
// While lining up U, send only stable edge colours. Do not commit them to
// the scan. The actual capture replaces this entire prediction.
function previewEdges(){
  if(stage!=='capture'||at!==4||raw.U||$('snap').disabled||!video.videoWidth)return;
  const palette=refs();
  let samples;
  try{samples=frame()}catch{
    if(previousPreview?.sent)publish();
    previousPreview=null;return;
  }
  const key=[1,3,5,7].map(i=>{
    const r=rate(samples[i],palette);
    return r.unsure?'?':r.value;
  }).join('');
  const aligned=delta(samples[4].centre,defaults[0])<18&&samples[4].spread<10;
  if(!aligned||key==='????'||key!==previousPreview?.key){
    if(previousPreview?.sent)publish();
    previousPreview=aligned?{key}:null;
    return;
  }
  if(previousPreview.sent)return;
  const partial=[...observed()];
  [1,3,5,7].forEach((i,k)=>partial[i]=key[k]);
  previousPreview.sent=true;
  emit(partial.join(''),'preview');
}
function classify(){
  flags.clear();changes.clear();doubts.clear();
  const read=Object.keys(raw);
  for(const f of read){
    const c=raw[f][4];
    if(c.spread>10||c.unstable||delta(c.centre,defaults[faces.indexOf(f)])>38||
      read.some(g=>g!==f&&delta(c.centre,raw[g][4].centre)<12)){
      doubts.add(f);flags.add(f+4);
    }
  }
  const palette=refs(), samples=[],locked=[];
  for(const f of read)raw[f].forEach((s,i)=>{
    const k=f+i;
    if(i===4)return;
    if(manualEdits.has(k)){locked.push(tiles[f][i]);return}
    const r=rate(s,palette);
    tiles[f][i]=r.value;
    if(r.unsure)flags.add(k);
    samples.push({f,i,k,...r});
  });
  if(read.length!==6)return;
  const balanced=ScanCore.balance(samples.map(x=>x.costs),locked);
  if(balanced) samples.forEach(({f,i,k,value},j)=>{
    if(balanced[j]!==value){
      tiles[f][i]=balanced[j];
      changes.add(k);flags.add(k);
    }
  });
  // Never rotate previously hand-edited stickers behind the user's back.
  if(manualEdits.size||CubeCheck.check(state()).ok)return;
  const fix=ScanCore.repair(state());
  if(!fix)return;
  fix.turns.forEach((k,j)=>{
    if(!k)return;
    const f=faces[j];
    raw[f]=ScanCore.turn(raw[f],k);tiles[f]=ScanCore.turn(tiles[f],k);
    for(const set of [changes,flags]){
      const bits=ScanCore.turn(tiles[f].map((_,i)=>set.has(f+i)),k);
      bits.forEach((v,i)=>v?set.add(f+i):set.delete(f+i));
    }
    stats.turns[f]=((stats.turns[f]||0)+k)%4;
  });
}
$('snap').onclick=async()=>{
  if(stage==='paused')return openCamera();
  const id=serial;
  $('snap').disabled=true;$('notice').textContent='';
  const predicted=previousPreview?.sent;
  previousPreview=null;
  try{
    const samples=[];
    for(let j=0;j<5;j++){
      await new Promise(r=>setTimeout(r,65));
      if(id!==serial)return;
      samples.push(frame());
    }
    const values=samples[0].map((_,i)=>{
      const centres=samples.map(a=>a[i].centre),centre=mid(centres);
      const unstable=centre[0]<6||centres.some(c=>delta(c,centre)>12);
      if(i!==4&&unstable)throw Error();
      return {centre,unstable,spread:median(samples.map(a=>a[i].spread))};
    });
    const f=order[at],redo=!!raw[f];
    // Reject a repeat of the whole image, not merely a doubtful centre.
    if(Object.entries(raw).some(([g,v])=>g!==f&&v.every((s,i)=>delta(s.centre,values[i].centre)<5))){
      if(predicted)publish();
      stats.retries++;$('notice').textContent=t('duplicate');return;
    }
    raw[f]=values;
    if(redo){
      stats.rescans++;delete stats.turns[f];
      for(let i=0;i<9;i++)manualEdits.delete(f+i);
    }
    classify();publish();
    if(!redo&&at<5){at++;render();return}
    stop();
    if(!redo){
      at=0;
      Object.assign(stats,{initialFacelets:state(),initial:CubeCheck.check(state()).code,
        uncertain:flags.size,balanced:changes.size,captureSeconds:elapsed()});
    }
    stage='edit';render();
  }catch(e){
    if(id===serial){if(predicted)publish();stats.retries++;$('notice').textContent=t('unstable')}
  }finally{if(id===serial)$('snap').disabled=false}
};
function button(label,click){
  const b=document.createElement('button');
  b.textContent=label;b.onclick=click;return b;
}
function colour(b,f){
  const i=faces.indexOf(f);
  b.style.background=colours[i]||'#e6edf6';b.style.color=ink(i);
  b.setAttribute('aria-label',i<0?'?':nameOf(f));
}
function render(){
  const f=order[at],capture=stage!=='edit';
  $('title').textContent=t('title')+' · '+(at+1)+'/6';
  $('notice').textContent='';
  $('guide').textContent=t('front')+' — '+nameOf(f)+' · '+t('top')+' — '+nameOf(above[at]);
  $('camera').hidden=!capture;$('edit').hidden=capture;
  $('cancel').hidden=!raw[f]||!capture;
  $('snap').textContent=t(stage==='paused'?'resume':'snap');
  if(stage==='paused')$('snap').disabled=false;
  $('frame').hidden=stage==='paused';
  $('corrections').hidden=capture;
  if(capture)return;
  const notes=[];
  if(doubts.size)notes.push(t('centreNote')+' — '+[...doubts].join(', '));
  if(changes.size)notes.push(t('changed')+' — '+[...changes].map(k=>k[0]+(Number(k[1])+1)).join(', '));
  const rotations=Object.entries(stats.turns).filter(([,k])=>k).map(([g,k])=>g+' '+90*k+'°');
  if(rotations.length)notes.push(t('rotationNote')+' — '+rotations.join(', '));
  $('corrections').textContent=notes.join('\n');
  $('guide').textContent+='\n'+t('paint');
  $('tabs').replaceChildren(...[...order].map((g,i)=>{
    const b=button(g+(tiles[g].includes('?')?'…':[...flags].some(k=>k[0]===g)?'!':''),()=>{at=i;render()});
    b.setAttribute('aria-pressed',i===at);return b;
  }));
  $('palette').replaceChildren(...[...faces].map(g=>{
    const b=button(g,()=>{paint=g;render()});colour(b,g);
    b.setAttribute('aria-pressed',paint===g);return b;
  }));
  $('grid').replaceChildren(...tiles[f].map((g,i)=>{
    const b=button(g,()=>{
      $('result').hidden=true;run=false;if(g!==paint)stats.edits++;
      tiles[f][i]=paint;manualEdits.add(f+i);flags.delete(f+i);changes.delete(f+i);publish();render();
    });
    b.className='tile'+(flags.has(f+i)?' warn':'');
    colour(b,g);b.disabled=i===4;return b;
  }));
  $('again').hidden=mode==='manual';
  $('next').textContent=t(at===5?'finish':'next');
}
$('again').onclick=()=>{ $('result').hidden=true;run=false;invalidate();openCamera() };
$('next').onclick=()=>{
  if(at<5){at++;render();return}
  const check=CubeCheck.check(state());
  if(!check.ok){
    stats.failedChecks=(stats.failedChecks||0)+1;
    for(const i of check.indices)flags.add(faces[Math.floor(i/9)]+i%9);
    const incomplete=[...order].findIndex(f=>tiles[f].includes('?'));
    if(incomplete>=0)at=incomplete;
    else if(check.indices.length)at=order.indexOf(faces[Math.floor(check.indices[0]/9)]);
    render();$('notice').textContent=t('bad')+' ('+check.code+')';return;
  }
  run=state();stats.seconds=elapsed();
  $('result').hidden=false;$('result').scrollIntoView({block:'nearest'});
};
function record(match){
  if(!run||run!==state())return;
  $('log').hidden=false;
  $('log').querySelector('textarea').value+=JSON.stringify({...stats,match,facelets:run})+'\n';
  if(match)emit(run,'confirmed');
  reset(match);
}
$('yes').onclick=()=>record(true);
$('no').onclick=()=>record(false);
translate();reset();

// Optional integration test only. No solver files requested in the standalone trial.
if(new URLSearchParams(location.search).get('early')==='1'){
  const loadLocal=src=>new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=resolve;script.onerror=reject;script.src=src;
    document.head.append(script);
  });
  (window.CubeComplete?Promise.resolve():loadLocal('solver/complete.js')).then(()=>loadLocal('tests/head-start.js')).catch(()=>{
    $('proofTest').hidden=false;
    $('proofTest').textContent='solver/complete.js + tests/head-start.js ?';
  });
}
