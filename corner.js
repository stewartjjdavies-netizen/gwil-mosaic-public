// Trial companion to scan.js. Two views share U, rotated 180 degrees.
(()=>{
  'use strict';
  if(!window.CubeComplete)return;
  const copy={
    two:'Live scan · 2 views|Sgan byw · 2 olwg|Escaneo en vivo · 2 vistas|实时扫描 · 两个视角|ライブスキャン · 2方向',
    one:'White on top. Red on the left, blue on the right.|Gwyn ar y top. Coch ar y chwith, glas ar y dde.|Blanco arriba. Rojo a la izquierda y azul a la derecha.|白色在上，左红右蓝。|上は白、左は赤、右は青。',
    other:'Turn the whole cube 180° on the table. White on top, orange left, green right.|Tro’r ciwb cyfan 180° ar y bwrdd. Gwyn ar y top, oren ar y chwith, gwyrdd ar y dde.|Gira todo el cubo 180° sobre la mesa. Blanco arriba, naranja a la izquierda y verde a la derecha.|在桌上将整个魔方转180°。白色在上，左橙右绿。|机の上で全体を180°回します。上は白、左はオレンジ、右は緑。',
    liveHint:'Line up the three edges. Hold still until the bar fills.|Alinia’r tair ymyl. Arhosa’n llonydd nes bod y bar yn llawn.|Alinea las tres aristas y no te muevas hasta que se llene la barra.|对齐三条棱，保持稳定直到进度条填满。|3本の辺を合わせ、バーが満たされるまで静止してください。',
    up:'Try moving the phone slightly higher.|Tria symud y ffôn ychydig yn uwch.|Prueba a subir un poco el móvil.|试着把手机稍微抬高。|スマホを少し上に動かしてください。',
    left:'Try moving the phone slightly left.|Tria symud y ffôn ychydig i’r chwith.|Prueba a mover el móvil un poco a la izquierda.|试着把手机稍向左移。|スマホを少し左に動かしてください。',
    right:'Try moving the phone slightly right.|Tria symud y ffôn ychydig i’r dde.|Prueba a mover el móvil un poco a la derecha.|试着把手机稍向右移。|スマホを少し右に動かしてください。',
    hold:'Line up the Y again and hold still.|Alinia’r Y eto ac arhosa’n llonydd.|Vuelve a alinear la Y y mantén el móvil quieto.|重新对齐 Y 并保持稳定。|Yを合わせ直して静止してください。',
    reviewHint:'Tap each ? to check its colour.|Tapia bob ? i wirio’r lliw.|Toca cada ? para comprobar su color.|点按每个问号确认颜色。|各？をタップして色を確認してください。',
    remembered:'Top dots show the first reading after the half turn.|Mae’r dotiau’n dangos y darlleniad cyntaf ar ôl yr hanner tro.|Los puntos muestran la primera lectura tras el medio giro.|顶面圆点显示旋转半圈后的首次读数。|上面の丸は最初の読み取りを半回転した色です。',
    same:'All nine top colours match|Mae’r naw lliw ar y top yn cyfateb|Coinciden los nueve colores superiores|顶面九格一致|上面の9マスが一致',
    compare:'Top check · dot = expected colour|Gwiriad top · dot = lliw disgwyliedig|Comprobar arriba · punto = color esperado|检查顶面 · 圆点为预期颜色|上面を確認 · 丸は予想された色',
    adjust:'Adjust by hand|Addasu â llaw|Ajustar a mano|手动调整|手動で調整',
    fit:'Drag the seven dots onto the corners. Check the small circles sit inside the stickers.|Llusga’r saith dot i’r corneli. Gwna’n siŵr bod y cylchoedd o fewn y sticeri.|Arrastra los siete puntos a las esquinas. Comprueba los círculos dentro de las pegatinas.|拖动七个点到顶点，检查小圆圈都在色块内。|7個の点を角に合わせ、小さな丸が各マスに入るようにします。',
    use:'Read colours|Darllen lliwiau|Leer colores|读取颜色|色を読み取る',
    check:'Do these colours match? Tap a sticker to correct it.|Ydy’r lliwiau’n cyfateb? Tapia sticer i’w gywiro.|¿Coinciden los colores? Toca una pegatina para corregirla.|颜色是否一致？点击色块可修改。|色は合っていますか？マスをタップして修正できます。',
    confirm:'Confirm colours|Cadarnhau lliwiau|Confirmar colores|确认颜色|色を確認',
    redo:'Retake|Ail-dynnu|Repetir|重拍|再撮影',
    align:'Check alignment and lighting|Gwiria’r aliniad a’r golau|Revisa la alineación y la luz|检查对齐和光线|位置と照明を確認',
    conflict:'The two top faces disagree. Check the half turn and guides.|Nid yw’r ddau ben yn cyfateb. Gwiria’r hanner tro a’r canllawiau.|Las caras superiores no coinciden. Comprueba el giro y las guías.|两张顶面不一致。请检查半圈旋转和对齐。|上面が一致しません。半回転と位置を確認。',
    bottom:'Look at yellow underneath with red along its top edge.|Edrycha ar y melyn oddi tano gyda choch ar yr ymyl uchaf.|Mira la cara amarilla inferior con el rojo en el borde superior.|查看黄色底面，红色面在上边。|黄色の底面を赤い面が上側になる向きで確認。',
    ask:'Which colour is in the marked square?|Pa liw sydd yn y sgwâr wedi’i farcio?|¿Qué color tiene la casilla marcada?|标记格是什么颜色？|印のマスは何色ですか？',
    back:'Undo|Dadwneud|Deshacer|撤销|元に戻す',
    views:'Top · Front · Right · Back · Left|Top · Blaen · De · Cefn · Chwith|Arriba · Frente · Derecha · Atrás · Izquierda|上 · 前 · 右 · 后 · 左|上・前・右・後・左'
  };
  const word=k=>copy[k]?copy[k].split('|')[+$('lang').value]:t(k);
  const panel=$('corner'),size=720;
  const canvas=document.createElement('canvas'),photo=document.createElement('canvas');
  for(const c of [canvas,photo])c.width=c.height=size;
  const ctx=canvas.getContext('2d'),pic=photo.getContext('2d',{willReadFrequently:true});
  let reference=null,stable=0,lastSample=0,blocked=false;
  let hint=null,firstDoubt=null;
  const guidance=document.createElement('div');
  guidance.id='guidance';guidance.setAttribute('role','status');
  guidance.style.cssText='font-weight:700;color:#183654';
  function guide(next,aligned=true){
    hint=next;
    const f=hint&&Math.floor(hint.index/9);
    const message=hint?['↑','←','→'][f]+' '+hint.pair.map(nameOf).join(' / ')+'? '+word(['up','left','right'][f])+' '+word('hold'):word(aligned?'liveHint':'align');
    if(guidance.textContent!==message)guidance.textContent=message;
  }
  const meter=document.createElement('progress');meter.max=6;
  meter.style.cssText='display:block;width:100%;height:16px;accent-color:#177356;margin:8px auto';
  meter.setAttribute('aria-label','Scan');
  const initial=[[.50,.08],[.91,.25],[.89,.73],[.5,.93],[.11,.73],[.09,.25],[.5,.46]];
  // Corners of each face in its own reading order. The top's first sticker is the far corner, not the left one.
  const quads=[[0,1,6,5],[5,6,3,4],[6,1,2,3]];
  let draft,selected,regions=[],edits,points,drag,stage='idle',shots=[],answers=[],token=0,feed,raf,began,retries;
  // Unit square to a planar quadrilateral, preserving perspective.
  function project([a,b,c,d]){
    const [x,y]=a,dx=b[0]-c[0],dy=b[1]-c[1],ex=d[0]-c[0],ey=d[1]-c[1];
    const sx=x-b[0]+c[0]-d[0],sy=y-b[1]+c[1]-d[1],det=dx*ey-dy*ex;
    const g=(sx*ey-sy*ex)/det,h=(dx*sy-dy*sx)/det;
    return (u,v)=>a.map((z,i)=>(z+(b[i]*(1+g)-z)*u+(d[i]*(1+h)-z)*v)/(1+u*g+v*h));
  }
  function valid(quad){
    return quad.every(([x,y],i)=>{
      const b=quad[(i+1)%4],c=quad[(i+2)%4];
      return (b[0]-x)*(c[1]-y)-(b[1]-y)*(c[0]-x)>.022;
    });
  }
  function line(a,b){
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
  }
  function dot(p,r,colour){
    ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);
    if(colour){ctx.fillStyle=colour;ctx.fill()}
    ctx.stroke();
  }
  // First U in camera order becomes U[8-i] after a half turn. We only
  // draw on the visible canvas, never into the frame used for sampling.
  function topGuide(confirming){
    if(shots.length!==1)return;
    const map=project(quads[0].map(i=>points[i]));
    ctx.save();ctx.shadowBlur=0;
    for(let i=0;i<9;i++){
      const expected=shots[0][8-i];
      if(confirming&&draft.values[i]===expected)continue;
      // The white outline is the ninth reference. Leave its centre clear.
      if(!confirming&&i===4)continue;
      const p=map((i%3+.5)/3,(Math.floor(i/3)+.5)/3);
      ctx.strokeStyle='white';ctx.lineWidth=.005;
      dot(p,.027,'#10233f');
      ctx.lineWidth=.003;ctx.strokeStyle='#10233f';
      dot(p,.022,colours[faces.indexOf(expected)]);
      if(confirming){
        ctx.lineWidth=.005;ctx.strokeStyle='#ef2161';dot(p,.033);
      }
    }
    ctx.restore();
  }
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const expectedCentres=()=>shots.length?'UBL':'UFR';
  let aligned=[false,false,false];
  // Draw on the display only. Keep the real centre visible through the outline.
  function centreGuides(){
    ctx.save();ctx.shadowBlur=0;ctx.lineJoin='round';
    const pulse=reducedMotion.matches?0:Math.sin(performance.now()*Math.PI/850);
    quads.forEach((ids,i)=>{
      const map=project(ids.map(k=>points[k]));
      const colour=colours[faces.indexOf(expectedCentres()[i])];
      const half=aligned[i]?.13:.13+.012*pulse;
      ctx.beginPath();
      for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])
        ctx.lineTo(...map(.5+x*half,.5+y*half));
      ctx.closePath();
      ctx.lineWidth=.024;ctx.strokeStyle='#10233f';ctx.stroke();
      ctx.lineWidth=.013;ctx.strokeStyle=colour;ctx.stroke();
      if(aligned[i]){
        ctx.save();ctx.translate(...map(.63,.37));
        ctx.strokeStyle='#10233f';ctx.lineWidth=.006;
        dot([0,0],.034,'#087b4f');
        ctx.beginPath();ctx.moveTo(-.017,0);ctx.lineTo(-.005,.012);ctx.lineTo(.018,-.013);
        ctx.lineWidth=.009;ctx.strokeStyle='white';ctx.stroke();ctx.restore();
      }
    });
    ctx.restore();
  }
  function draw(){
    ctx.drawImage(photo,0,0);ctx.save();ctx.scale(size,size);
    ctx.strokeStyle='white';ctx.lineWidth=.003;ctx.shadowColor='#000';ctx.shadowBlur=4;
    for(const ids of quads){
      const q=ids.map(i=>points[i]);
      if(!valid(q))continue;
      const map=project(q);
      for(let i=0;i<=3;i+=stage==='fit'?1:3){line(map(i/3,0),map(i/3,1));line(map(0,i/3),map(1,i/3))}
      if(stage==='fit')for(let i=0;i<9;i++)dot(map((i%3+.5)/3,(Math.floor(i/3)+.5)/3),.009);
    }
    ctx.strokeStyle='#10233f';
    if(stage==='fit')for(const p of points)dot(p,.021,'#ffe354');
    else{
      ctx.lineCap='round';
      for(const [width,colour] of [[.018,'#10233f'],[.010,stable?'#64ffc1':'#ffe354']]){
        ctx.lineWidth=width;ctx.strokeStyle=colour;
        for(const i of [5,1,3])line(points[6],points[i]);
      }
      dot(points[6],.014,'white');topGuide(false);centreGuides();
      if(hint){
        const i=hint.index,f=Math.floor(i/9);
        const map=project(quads[f].map(k=>points[k]));
        const p=map((i%3+.5)/3,(Math.floor(i%9/3)+.5)/3);
        ctx.translate(...p);ctx.rotate([-Math.PI/2,Math.PI,0][f]);
        for(const [width,colour] of [[.019,'#10233f'],[.009,'#ffe354']]){
          ctx.lineWidth=width;ctx.strokeStyle=colour;
          dot([0,0],.039);line([.048,0],[.105,0]);
          for(const y of [-.022,.022])line([.082,y],[.105,0]);
        }
      }
    }
    ctx.restore();
  }
  function position(e){
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height].map(v=>Math.min(.99,Math.max(.01,v)));
  }
  canvas.onpointerdown=e=>{
    if(stage!=='fit')return;
    const [x,y]=position(e);
    const distances=points.map(p=>Math.hypot(x-p[0],y-p[1]));
    const d=Math.min(...distances);if(d>.08)return;
    drag=distances.indexOf(d);canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(drag==null||stage!=='fit')return;
    points[drag]=position(e);draw();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  function sample(ids,data){
    const q=ids.map(i=>points[i]);
    if(!valid(q))return null;
    const map=project(q);
    return Array.from({length:9},(_,i)=>{
      const pixels=[];
      for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
        if(i===4&&Math.max(Math.abs(u),Math.abs(v))<3)continue;
        const step=i===4?.10:.055;
        const [x,y]=map((i%3+.5+step*u)/3,(Math.floor(i/3)+.5+step*v)/3);
        const index=4*(Math.floor(x*size)+size*Math.floor(y*size));
        pixels.push([data[index],data[index+1],data[index+2]]);
      }
      const rgb=mid(pixels),centre=lab(rgb);
      return {rgb,centre,spread:median(pixels.map(rgb=>delta(lab(rgb),centre)))};
    });
  }
  function readRows(){
    const data=pic.getImageData(0,0,size,size).data;
    const rows=quads.map(ids=>sample(ids,data));
    // The top centre should be white. Limit correction for dark or coloured centres.
    const white=rows[0]?.[4];
    if(white && white.spread<10 && Math.min(...white.rgb)>=105 &&
       Math.max(...white.rgb)/Math.min(...white.rgb)<=2.1){
      const target=Math.max(...white.rgb);
      for(const s of rows.flat())if(s)
        s.centre=lab(s.rgb.map((v,i)=>Math.min(255,v*target/white.rgb[i])));
    }
    return rows;
  }
  function centreMatches(rows){
    const expected=expectedCentres();
    return rows.map((row,i)=>{
      if(!row)return false;
      const c=row[4].centre,dist=delta(c,defaults[faces.indexOf(expected[i])]);
      return row[4].spread<=16 && dist<40 && dist<=Math.min(...defaults.map(d=>delta(c,d)))+12;
    });
  }
  function sampleLive(now){
    if(now-lastSample<150)return;
    lastSample=now;
    const rows=readRows(),samples=rows.flat();
    aligned=centreMatches(rows);
    const label=[...expectedCentres()].map((f,i)=>nameOf(f)+(aligned[i]?' ✓':'')).join(', ');
    if(canvas.getAttribute('aria-label')!==label)canvas.setAttribute('aria-label',label);
    if(!aligned.every(Boolean)||samples.some(s=>s.spread>12||s.centre[0]<6)){
      stable=0;reference=null;blocked=false;meter.value=0;guide(null,false);return;
    }
    if(!reference||samples.some((s,i)=>delta(s.centre,reference[i])>8)){
      stable=0;blocked=false;reference=samples.map(s=>s.centre);guide(null);
      $('notice').textContent='';
    }
    if(blocked)return;
    // Suggest a more face-on angle. Only new, steady samples can clear a doubt.
    if(stable>=2){
      const reading=readColours(rows);
      const index=reading.uncertain.values().next().value;
      if(index!==undefined){
        firstDoubt??=now;
        const pair=reading.costs[index].map((d,k)=>({d,f:faces[k]}))
          .sort((a,b)=>a.d-b.d).slice(0,2).map(x=>x.f);
        guide({index,pair});
        if(now-firstDoubt<4000){meter.value=0;return}
      }else guide(null);
    }
    meter.value=++stable;
    if(stable>=meter.max){
      blocked=true;
      accept(rows);
    }
  }
  // Discard all image pixels before showing the interpreted colours.
  // A confirmed view is a string of 27 face symbols in viewing order.
  function readColours(rows){
    const palette=defaults.slice(),names=expectedCentres();
    rows.forEach((row,i)=>palette[faces.indexOf(names[i])]=row[4].centre);
    const values=[],uncertain=new Set(),costs=[];
    rows.forEach((row,j)=>row.forEach((sample,i)=>{
      const result=rate(sample,palette);costs.push(result.costs);
      values.push(i===4?names[j]:result.value);
      if(i!==4&&result.unsure)uncertain.add(9*j+i);
    }));
    return {values,uncertain,costs};
  }
  function identify(views){
    const seen=Array(54).fill('?');
    for(let j=0;j<views.length;j++){
      const names=j?'UBL':'UFR';
      for(let i=0;i<27;i++){
        const f=names[Math.floor(i/9)];
        const index=9*faces.indexOf(f)+(j&&i<9?8-i:i%9);
        if(seen[index]!=='?'&&seen[index]!==views[j][i])return {error:'conflict'};
        seen[index]=views[j][i];
      }
    }
    for(const [i,v] of answers)seen[i]=v;
    return {facelets:seen.join('')};
  }
  function preview(){
    const values=draft.values.join('');
    const result=identify([...shots,values]);
    if(!result.error&&shots.length&&!CubeComplete.fits(result.facelets).count)result.error='bad';
    if(result.error){
      invalidate();
    }else{
      const masked=[...result.facelets];
      for(const i of draft.uncertain){
        const f=(shots.length?'UBL':'UFR')[Math.floor(i/9)];
        masked[9*faces.indexOf(f)+(shots.length&&i<9?8-i:i%9)]='?';
      }
      emit(masked.join(''),'partial');
    }
    draft.error=result.error;
  }
  function drawColours(){
    ctx.clearRect(0,0,size,size);ctx.lineJoin='round';regions=[];
    quads.forEach((ids,f)=>{
      const map=project(ids.map(i=>points[i]));
      for(let j=0;j<9;j++){
        const index=f*9+j,u=j%3,v=Math.floor(j/3);
        const path=new Path2D();
        for(const [dx,dy] of [[0,0],[1,0],[1,1],[0,1]]){
          const [x,y]=map((u+dx)/3,(v+dy)/3);
          path.lineTo(x*size,y*size);
        }
        path.closePath();regions.push(path);
        ctx.fillStyle=colours[faces.indexOf(draft.values[index])];
        ctx.fill(path);ctx.strokeStyle='#132843';ctx.lineWidth=8;ctx.stroke(path);
      }
    });
    ctx.lineCap='round';ctx.lineWidth=14;
    for(const i of [5,1,3])line(points[6].map(x=>size*x),points[i].map(x=>size*x));
    for(const i of new Set([...draft.uncertain,selected])){
      if(i==null)continue;
      const map=project(quads[Math.floor(i/9)].map(k=>points[k]));
      const p=map((i%3+.5)/3,(Math.floor(i%9/3)+.5)/3).map(x=>x*size);
      ctx.lineWidth=5;ctx.strokeStyle='#132843';dot(p,17,i===selected?'#fff':'#ffe354');
      if(i!==selected){ctx.font='bold 23px system-ui';ctx.fillStyle='#132843';ctx.textAlign='center';ctx.fillText('?',p[0],p[1]+8)}
    }
    ctx.save();ctx.scale(size,size);topGuide(true);ctx.restore();
    canvas.setAttribute('aria-label',draft.values.map(nameOf).join(', '));
  }
  canvas.onclick=e=>{
    if(stage!=='confirm')return;
    const [x,y]=position(e);
    const k=regions.findIndex(path=>ctx.isPointInPath(path,x*size,y*size));
    if(k<0||k%9===4)return;
    selected=k;render();
  };
  function confirmView(){
    say(word('check'));if(draft.uncertain.size)say(word('reviewHint'));panel.append(canvas);drawColours();
    if(shots.length){
      const misses=draft.values.slice(0,9).filter((v,i)=>v!==shots[0][8-i]).length;
      const comparison=document.createElement('strong');
      comparison.id='top-check';comparison.style.color=misses?'#9b2346':'#116544';
      comparison.textContent=misses?word('compare')+' · '+(9-misses)+'/9':'✓ '+word('same');
      panel.append(comparison);
    }
    if(selected!=null){
      const palette=document.createElement('div');palette.className='choices';
      for(const f of faces){
        const b=button(f,()=>{
          if(draft.values[selected]!==f)edits++;
          draft.values[selected]=f;draft.uncertain.delete(selected);selected=null;
          preview();render();
        });
        colour(b,f);palette.append(b);
      }
      panel.append(palette);
    }
    const ok=primary('confirm',()=>{
      if(draft.error||draft.uncertain.size)return;
      shots.push(draft.values.join(''));draft=null;selected=null;
      emit(identify(shots).facelets,'partial');
      if(shots.length===1)open();
      else{stage='review';render()}
    });
    ok.id='confirm-view';
    ok.disabled=!!draft.uncertain.size||!!draft.error;
    if(draft.error)$('notice').textContent=word(draft.error);
    actions(ok,button(word('again'),retry));
  }
  function halt(){
    token++;cancelAnimationFrame(raf);feed?.getTracks().forEach(t=>t.stop());feed=null;video.srcObject=null;
  }
  function close(ok=false){
    halt();if(!ok)invalidate();
    pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    stage='idle';shots=[];answers=[];draft=null;reference=null;panel.replaceChildren();panel.hidden=true;
    $('home').hidden=false;$('title').textContent=t('title');$('notice').textContent='';
  }
  function actions(...buttons){
    const div=document.createElement('div');div.className='stack';
    div.append(...buttons,button(t('reset'),()=>close()));panel.append(div);
  }
  function primary(label,fn){
    const b=button(word(label),fn);b.className='primary';return b;
  }
  function say(msg,tag='p'){
    const el=document.createElement(tag);el.textContent=msg;panel.append(el);
  }
  function render(){
    panel.replaceChildren();$('notice').textContent='';
    $('title').textContent=word('two')+' · '+Math.min(2,shots.length+1)+'/2';
    if(stage==='review'){review();return}
    if(stage==='confirm'){confirmView();return}
    say(word(shots.length?'other':'one'));
    if(stage==='paused'){actions(primary('resume',open));return}
    panel.append(canvas);
    if(stage==='fit'){
      say(word('fit'),'small');
      actions(primary('use',accept),button(word('redo'),retry));
    }else{
      panel.append(meter);if(shots.length)say(word('remembered'),'small');guide(hint);panel.append(guidance);
      const b=button(word('adjust'),()=>{halt();stage='fit';draw();render()});
      b.disabled=stage!=='live';actions(b);
    }
  }
  function retry(){retries++;open()}
  async function open(){
    halt();if(!shots.length)invalidate();else emit(identify(shots).facelets,'partial');
    aligned=[false,false,false];lastSample=-Infinity;firstDoubt=null;guide(null);canvas.removeAttribute('aria-label');draft=null;reference=null;meter.value=stable=0;blocked=false;stage='opening';points=initial.map(p=>p.slice());drag=null;
    ctx.clearRect(0,0,size,size);render();
    const id=token;
    try{
      const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
      if(id!==token){s.getTracks().forEach(t=>t.stop());return}
      feed=s;video.srcObject=s;s.getVideoTracks()[0].onended=()=>{if(id===token)pauseCorner()};
      await video.play();if(id!==token)return;
      function paintFrame(){
        if(id!==token)return;
        const w=video.videoWidth,h=video.videoHeight,l=Math.min(w,h);
        if(l&&video.readyState>=2){
          pic.drawImage(video,(w-l)/2,(h-l)/2,l,l,0,0,size,size);
          if(stage==='opening'){stage='live';render()}
          sampleLive(performance.now());
          if(id!==token)return;
          draw();
        }
        raf=requestAnimationFrame(paintFrame);
      }
      paintFrame();
    }catch{
      if(id!==token)return;
      pauseCorner();$('notice').textContent=t('error');
    }
  }
  function pauseCorner(){
    if(!['live','opening','fit'].includes(stage))return;
    pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    halt();stage='paused';render();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseCorner()});
  window.addEventListener('pagehide',pauseCorner);
  function accept(input){
    const rows=Array.isArray(input)?input:readRows();
    if(rows.some(row=>!row||row[4].spread>16)){
      $('notice').textContent=word('align');return;
    }
    if(!centreMatches(rows).every(Boolean)){$('notice').textContent=word('align');return}
    halt();pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    reference=null;draft=readColours(rows);selected=null;
    stage='confirm';preview();render();
  }
  function review(){
    const s=identify(shots).facelets;
    const result=CubeComplete.fits(s);
    if(!result.count){answers.pop();review();$('notice').textContent=t('bad');return}
    emit(s,'partial');
    say(word('bottom'));
    const grid=document.createElement('div');grid.className='bottom';
    for(let i=27;i<36;i++){
      const b=document.createElement('b');b.textContent=result.known[i];colour(b,result.known[i]);
      if(i===result.ask)b.className='ask';
      grid.append(b);
    }
    panel.append(grid);
    const undo=button(word('back'),()=>{answers.pop();render()});
    const redo=button(word('again')+' · 2',()=>{answers=[];shots.pop();retry()});
    if(result.count>1){
      say(word('ask'));
      const choices=document.createElement('div');choices.className='choices';
      for(const f of faces){
        const b=button(f,()=>{answers.push([result.ask,f]);render()});
        colour(b,f);b.disabled=!result.cubes.some(c=>c[result.ask]===f);choices.append(b);
      }
      panel.append(choices);actions(...(answers.length?[undo]:[]),redo);return;
    }
    const cube=result.cubes[0];
    say(word('views'),'small');
    const views=document.createElement('div');views.className='views';
    for(const f of 'UFRBL'){
      const g=document.createElement('div'),off=faces.indexOf(f)*9;
      for(const x of cube.slice(off,off+9)){const b=document.createElement('span');colour(b,x);g.append(b)}
      views.append(g);
    }
    panel.append(views);say(t('answer'));
    const finish=match=>{
      $('log').hidden=false;
      $('log').querySelector('textarea').value+=JSON.stringify({mode:'two',edits,light:['day','warm','shadow'][$('light').selectedIndex],
        seconds:Math.round((performance.now()-began)/100)/10,retries,extra:answers.length,facelets:cube,match})+'\n';
      if(match)emit(cube,'confirmed');close(match);
    };
    actions(primary('yes',()=>finish(true)),button(t('no'),()=>finish(false)),...(answers.length?[undo]:[]),redo);
  }
  function language(){
    $('two').textContent=word('two');
    if(stage!=='idle')render();
  }
  $('two').hidden=false;language();$('lang').addEventListener('change',language);
  $('two').onclick=()=>{
    began=performance.now();retries=edits=0;$('home').hidden=true;panel.hidden=false;open();
  };
})();
