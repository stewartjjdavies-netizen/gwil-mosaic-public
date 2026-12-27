// A palette only changes how the six original sticker IDs are displayed.
(()=>{
 // An older cached solver may still be active on the first load after an update.
 if(!window.setSoloColours)return;
 const keys=Object.keys(col),defaults=Object.values(col),baseNames=Object.values(names);
 const copy=[
 ['Cube colours','Lliwiau’r ciwb','魔方颜色','キューブの色','Colores del cubo'],
 ['Choose a colour to change','Dewisa liw i’w newid','选择要更改的颜色','変えたい色を選ぼう','Elige el color que quieres cambiar'],
 ['Pick a replacement','Dewisa liw newydd','选择新颜色','新しい色を選ぼう','Elige el nuevo color'],
 ['Custom colour','Lliw personol','自定义颜色','好きな色','Color personalizado'],
 ['Reset colours','Ailosod lliwiau','重置颜色','初期の色に戻す','Restablecer colores'],
 ['Apply','Defnyddio','应用','適用','Aplicar'],
 ['Changes every design on this device. Picking a colour already in use swaps the two.','Mae hyn yn newid pob dyluniad ar y ddyfais hon. Mae dewis lliw sydd eisoes yn cael ei ddefnyddio yn cyfnewid y ddau.','更改此设备上的所有图案。选择已使用的颜色会交换两种颜色。','この端末のすべての絵に反映されます。使用中の色を選ぶと、２色が入れ替わります。','Cambia todos los diseños de este dispositivo. Si eliges un color en uso, se intercambiarán los dos.'],
 ['Tap or drag to paint. The last colour erases.','Tapia neu lusga i liwio. Mae’r lliw olaf yn dileu.','点按或拖动来涂色。用最后一种颜色擦除。','タップかドラッグでぬろう。最後の色で消せるよ。','Toca o arrastra para pintar. El último color sirve para borrar.'],
 ['These colours will only last for this session.','Dim ond am y sesiwn hon y bydd y lliwiau hyn yn para.','这些颜色仅在本次使用时有效。','この色は今回だけ有効です。','Estos colores solo se conservarán durante esta sesión.'],
 ['Purple','Porffor','紫色','紫','Morado'],['Pink','Pinc','粉色','ピンク','Rosa'],['Turquoise','Gwyrddlas','青绿色','ターコイズ','Turquesa'],
 ['Sky blue','Glas golau','天蓝色','水色','Azul celeste'],['Lime','Gwyrdd leim','黄绿色','黄緑','Verde lima'],['Gold','Aur','金色','金色','Dorado'],
 ['Black','Du','黑色','黒','Negro'],['Grey','Llwyd','灰色','グレー','Gris'],['Brown','Brown','棕色','茶色','Marrón'],
 ['Navy','Glas tywyll','深蓝色','紺色','Azul marino'],['Lilac','Lelog','淡紫色','薄紫','Lila'],['Cream','Hufen','奶油色','クリーム色','Crema']
 ];
 for(const row of copy) [welsh,dictionaries['zh-Hans'],dictionaries.ja,dictionaries.es].forEach((d,i)=>d[row[0]]=row[i+1]);
 ['Presets','Lliwiau parod','预设颜色','基本の色','Predefinidos'].forEach((v,i)=>{
  if(i)[welsh,dictionaries['zh-Hans'],dictionaries.ja,dictionaries.es][i-1].Presets=v
 });
 const samples=defaults.concat(['#8735db','#ff6bae','#00bfbb','#67caff','#a4de23','#e5aa17','#141414','#9098a3','#96502d','#153a73','#c2a0ff','#fff1cc']);
 const labels=baseNames.concat(copy.slice(9).map(r=>r[0]));
 const safe=a=>Array.isArray(a)&&a.length===6&&a.every(v=>typeof v==='string'&&/^#[0-9a-f]{6}$/.test(v))&&new Set(a).size===6;
 const rgb=v=>v.slice(1).match(/../g).map(x=>parseInt(x,16));
 const title=v=>{
  const a=rgb(v);
  let best=Infinity,index=0;
  samples.forEach((c,i)=>{
   const delta=rgb(c).reduce((sum,x,j)=>sum+(x-a[j])**2,0);
   if(delta<best){best=delta;index=i}
  });
  return labels[index]
 };
 const pencil=instructions.Pencil;
 const css=document.createElement('style');
 css.textContent=`
 #openPalette{grid-column:1/-1;display:flex;justify-content:space-between;padding:9px 14px;background:#eff6ff}
 #openPalette span{display:flex;gap:3px}
 #openPalette i{height:19px;width:16px;border:1.5px solid #172947;border-radius:5px}
 #pickSix{width:min(94vw,430px);padding:16px;max-height:94dvh}
 #pickSix .bar button{width:44px;flex:none}
 #pickSix h3{font-size:15px;margin:14px 0 8px}
 #pickSix p{font-size:13px;line-height:1.35;color:#3b526e}
 #pickSix .swatches{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}
 #pickSix .swatches button{border-radius:12px;min-width:0;min-height:44px;box-shadow:0 2px #172947;font-size:20px;padding:0}
 #pickSix .swatches button[aria-pressed=true]{outline:3px solid #172947;outline-offset:2px}
 #pickSix .sample{display:flex;align-items:center;gap:14px;background:#eaf4ff;border-radius:15px;padding:10px;margin-top:15px}
 #pickSix canvas{width:min(32vw,17dvh,135px);height:auto;border:1px solid #172947;border-radius:6px}
 #pickSix .picker{display:grid;flex:1;gap:6px;font-size:14px;line-height:1.2}
 #pickSix #customSix{min-height:44px;padding:5px;font-size:14px;border-radius:12px}
 #sixRanges label{display:grid;grid-template-columns:5em minmax(0,1fr) 2.2em;align-items:center;gap:5px;font-weight:bold;font-size:14px}
 #sixRanges output{text-align:right;font-variant-numeric:tabular-nums}
 #pickSix #sixRanges input{appearance:none;-webkit-appearance:none;margin:0;padding:0;width:100%;height:48px;border:0;background:var(--ramp) center/100% 14px no-repeat;cursor:pointer;touch-action:pan-y}
 #sixRanges input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:26px;height:26px;background:var(--shade);border:3px solid white;border-radius:50%;box-shadow:0 0 0 2px #172947}
 #sixRanges input::-moz-range-thumb{width:20px;height:20px;background:var(--shade);border:3px solid white;border-radius:50%;box-shadow:0 0 0 2px #172947}
 #sixRanges input:focus-visible{outline:2px solid #1964cc}
 #pickSix .bottom{display:flex;gap:12px;margin:14px 0 5px}
 #pickSix .bottom button{flex:1;font-size:14px;min-height:47px;padding:5px}
 @media(max-width:375px){#pickSix{padding:12px}#pickSix .swatches{gap:6px}#pickSix .picker{font-size:13px}}
 `;
 document.head.append(css);
 const open=document.createElement('button');open.id='openPalette';
 open.innerHTML='<b>Cube colours</b><span aria-hidden="true"></span>›';
 $('language').after(open);
 const box=document.createElement('dialog');box.className='pop';box.id='pickSix';box.setAttribute('aria-labelledby','sixTitle');
 box.innerHTML=`<div class="bar"><h2 id="sixTitle">Cube colours</h2><button id="cancelSix" aria-label="Close">×</button></div>
 <h3>Choose a colour to change</h3><div class="swatches" id="slotsSix"></div>
 <div class="sample"><canvas width="360" height="360" id="previewSix" aria-label="Preview"></canvas>
 <div class="picker"><strong id="pickedName" aria-live="polite"></strong><span id="pickedCode"></span>
 <button id="customSix" aria-expanded="false" aria-controls="sixRanges">Custom colour</button></div></div>
 <h3>Pick a replacement</h3><div class="swatches" id="samplesSix"></div>
 <div id="sixRanges" hidden>${['Red','Green','Blue'].map((name,i)=>`<label for="channel${i}"><span>${name}</span><input id="channel${i}" type="range" min="0" max="255" step="1"><output id="value${i}" for="channel${i}"></output></label>`).join('')}</div>
 <p>Changes every design on this device. Picking a colour already in use swaps the two.</p>
 <div class="bottom"><button id="resetSix">Reset colours</button><button id="applySix" class="primary">Apply</button></div>`;
 document.body.append(box);
 let draft,activeSlot=0,sliderBase;
 const channels=[0,1,2].map(i=>$('channel'+i));
 function customMode(enabled){
  $('customSix').setAttribute('aria-expanded',String(enabled));
  $('customSix').textContent=enabled?'Presets':'Custom colour';
  $('sixRanges').hidden=!enabled;
  $('samplesSix').hidden=enabled;
  sliderBase=draft.slice();
  show()
 }
 function show(){
  const v=draft[activeSlot];
  const parts=rgb(v);
  channels.forEach((input,i)=>{
   input.value=parts[i];$('value'+i).textContent=parts[i];
   const end=n=>'rgb('+parts.map((x,j)=>j===i?n:x).join(',')+')';
   input.style.setProperty('--ramp','linear-gradient(to right,'+end(0)+','+end(255)+')');
   input.style.setProperty('--shade',v)
  });
  $('pickedName').textContent=tr(baseNames[activeSlot])+' → '+tr(title(v));
  $('pickedCode').textContent=v.toUpperCase();
  for(const [id,values] of [['slotsSix',draft],['samplesSix',samples]]){
   [...$(id).children].forEach((b,i)=>{
    const hex=values[i],on=id==='slotsSix'?i===activeSlot:hex===v;
    b.style.background=hex;b.style.color=stickerInk(hex);
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',(id==='slotsSix'?i+1+' · ':'')+tr(title(hex))+' '+hex);
    b.textContent=on?'✓':id==='slotsSix'&&prefs.marks?glyph[keys[i]]:''
   })
  }
  const c=$('previewSix').getContext('2d'),unit=360/side;
  for(let i=0;i<pixels.length;i++){
   c.fillStyle=draft[keys.indexOf(pixels[i])];c.fillRect(i%side*unit,Math.floor(i/side)*unit,unit,unit)
  }
 }
 function replace(v){
  const other=draft.indexOf(v);
  if(other>=0)draft[other]=draft[activeSlot];
  draft[activeSlot]=v;show()
 }
 keys.forEach((k,i)=>control('slotsSix',()=>{activeSlot=i;sliderBase=draft.slice();show()}));
 samples.forEach(hex=>control('samplesSix',()=>replace(hex)));
 $('customSix').onclick=()=>customMode($('sixRanges').hidden);
 for(const input of channels)input.oninput=()=>{
  const hex='#'+channels.map(c=>Number(c.value).toString(16).padStart(2,'0')).join('');
  // Only swap on the current shade, not on colours passed during a drag.
  draft=sliderBase.slice();
  replace(hex)
 };
 open.onclick=()=>{draft=Object.values(col);activeSlot=inkEnabled?keys.indexOf(paint):0;customMode(false);box.showModal();box.scrollTop=0};
 $('cancelSix').onclick=()=>box.close();
 $('resetSix').onclick=()=>{draft=defaults.slice();sliderBase=draft.slice();show()};
 function install(values){
  const changed=values.some((v,i)=>v!==defaults[i]);
  keys.forEach((k,i)=>{col[k]=values[i];names[k]=title(values[i])});
  instructions.Pencil=values[5]===defaults[5]?pencil:copy[7][0];
  for(const id of ['palette','zoomPaint'])for(const b of $(id).children){
   b.style.background=col[b.dataset.k];b.style.color=stickerInk(col[b.dataset.k])
  }
  open.querySelector('span').replaceChildren(...values.map(v=>{const i=document.createElement('i');i.style.background=v;return i}));
  $('browse').querySelectorAll('rect').forEach((r,i)=>r.setAttribute('fill',col['RBWGYROWB'[i]]));
  window.setSoloColours(changed);
  describeBrush();colours();update()
 }
 $('applySix').onclick=()=>{
  if(!safe(draft))return;
  prefs.palette=draft.slice();install(prefs.palette);
  if(!putItem(prefKey,prefs))$('status').textContent=copy[8][0];
  box.close();$('settings').close()
 };
 install(safe(prefs.palette)?prefs.palette:defaults)
})();
