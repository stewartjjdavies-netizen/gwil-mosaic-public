// Mosaics for the 2×2. Each cube is four stickers of the picture, made on any side of it. The 3×3's pictures, drafts and records are in quest.js and index.html,
// and nothing here writes to them. The large pictures are the 3×3's own, read as they are. An 18×18 is 36 of those and 81 of these.
// Any four stickers can be made on a solved 2×2 in four turns or fewer: docs/two-mosaic-feasibility.mjs has the proof, and tests/mosaic-two.mjs checks it here.
(root=>{
'use strict';
// One gallery for the three boards. The count and difficulty are view state only.
// A repeated face (including rotations) costs one solve on the two smaller games.
// Keep fixed cut-offs so adding drawings can't change the levels of other pictures.
root.MosaicShelf=(()=>{
 const escape=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
 const puzzles=[['3x3','3×3'],['2x2','2×2'],['pyraminx','Pyraminx']];
 function tabs(current){
  return '<div class="mosaicTabs" role="group" aria-label="'+escape(tr('Mosaics'))+'">'+puzzles.map(([id,label])=>
   '<button type="button" data-mosaic-puzzle="'+id+'" aria-pressed="'+(id===current)+'">'+label+'</button>').join('')+'</div>'
 }
 function bindTabs(parent,current,swap){
  const strip=parent.querySelector('.mosaicTabs');
  if(!strip)return;
  strip.onclick=e=>{
   const to=e.target.closest('[data-mosaic-puzzle]')?.dataset.mosaicPuzzle;
   if(strip.isConnected&&to!==current&&puzzles.some(([id])=>id===to))swap(to)
  }
 }
 // Let the current game release its own session before opening the other puzzle.
 // Both calls run in the same turn. No save or selection is copied between games.
 function switchGame(stage,next){
  if(!root.cubeHost.can('mosaics',next))return;
  stage.leave();
  return root.cubeHost.go('mosaics',{puzzle:next})
 }
 // Deterministic like startingColours in quest.js. Use the actual centres
 // of the tiles so an irregular Pyraminx outline needs no rectangular grid.
 function covers(px,list,positions,inks,alphabet){
  const spacing=alphabet.length===4?1/Math.sqrt(3):1;
  let seed=2166136261;
  for(const c of px)seed=Math.imul(seed^c.charCodeAt(0),16777619);
  // Top to bottom leaves at most two previously assigned neighbours.
  const chosen=[],order=positions.map((_,i)=>i).sort((a,b)=>positions[a][1]-positions[b][1]||positions[a][0]-positions[b][0]);
  for(const i of order){
   const [x,y]=positions[i],neighbours=new Set();
   for(const j of order){
    if(j===i)break;
    const [a,b]=positions[j];
    if(Math.hypot(x-a,y-b)<spacing+.001)neighbours.add(chosen[j])
   }
   const pool=[...alphabet].filter(c=>!neighbours.has(c)&&list[i]!==c.repeat(list[i].length));
   seed=seed+0x6D2B79F5|0;
   let t=Math.imul(seed^seed>>>15,1|seed);
   t=t+Math.imul(t^t>>>7,61|t)^t;
   chosen[i]=pool[Math.floor(((t^t>>>14)>>>0)/4294967296*pool.length)]
  }
  return chosen.map(c=>inks[c])
 }
 // One diagonal wave for both geometries. Amount 0 is the artwork and 1 is
 // the unfinished face. Only the picture renderer sees these values.
 function motion(stage){
  // A solid face takes no turns. Let a tap uncover it before the first
  // solve. Keep the existing save rule that a real solve includes all solids.
  const free=new Set();
  function progress(s,plain){
   const done=s.list.map(k=>plain(k)?s.begun||free.has(k):!!s.row[k]);
   return {...s,visible:done,done:done.filter(Boolean).length}
  }
  function uncover(s,i,repaint){
   if(!s.visible[i]){free.add(s.list[i]);repaint()}
  }
  let previous=null,stop=()=>{};
  function reset(){stop();previous=null;free.clear()}
  function show({canvas,id,px,done,positions,render,button}){
   stop();
   const old=previous?.id===id&&previous.px===px?previous.done:null;
   previous={id,px,done};
   const hidden=done.map(v=>v?0:1),full=done.map(()=>0);
   // Re-entering from a solve reveals only what was just made, including repeats.
   let state=old?old.map(v=>v?0:1):full,frame=0,preview=false;
   let playing=false;
   stop=()=>{
    if(frame)root.cancelAnimationFrame(frame);frame=0;
    if(playing){stage.mosaicMix(0);playing=false}
   };
   function run(target,delay){
    stop();
    const from=state,changing=from.flatMap((v,i)=>v===target[i]?[]:[i]);
    if(!changing.length||!root.requestAnimationFrame||stage.reducedMotion||root.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
     state=target;render(state);return
    }
    const reveal=changing.some(i=>from[i]>target[i]);
    const waves=positions.map(([x,y])=>reveal?x-y:y-x);
    const start=Math.min(...changing.map(i=>waves[i]));
    const [step,duration]=done.length<=9?[190,500]:done.length<=36?[90,410]:[55,320];
    const length=(Math.max(...changing.map(i=>waves[i]))-start)*step+duration;
    const begin=root.performance.now()+delay;
    function tick(time){
     frame=0;if(!canvas.isConnected)return stop();
     const elapsed=time-begin;
     let more=false;
     if(elapsed>=0){
      if(!playing&&elapsed<length){
       stage.mosaicMix(length,elapsed);playing=true
      }
      state=from.slice();
      for(const i of changing){
       const u=Math.max(0,Math.min(1,(elapsed-(waves[i]-start)*step)/duration));
       state[i]=u===1?target[i]:from[i]+(target[i]-from[i])*u*u*(3-2*u);
       if(u<1)more=true
      }
      render(state)
     }
     if(elapsed<0||more)frame=root.requestAnimationFrame(tick);else stop()
    }
    render(state);frame=root.requestAnimationFrame(tick)
   }
   run(hidden,old?0:420);
   if(button)button.onclick=()=>{
    preview=!preview;button.setAttribute('aria-pressed',String(preview));
    run(preview?full:hidden,0)
   }
  }
  return {show,reset,progress,uncover,stop:()=>stop()}
 }
 const previewKey=()=>'<button type="button" class="mosaicPreview" aria-pressed="false">'+escape(tr('Preview'))+'</button>';
 const band=(pieces,cost,cuts)=>{
  let total=0;for(const face of new Set(pieces))total+=cost(face);
  return cuts.filter(n=>total>=n).length
 };
 const allCounts=()=>({cy:'Pob maint',es:'Todos los tamaños','zh-Hans':'所有尺寸',ja:'全サイズ'}[locale()]||'All sizes');
 const select=(key,label,chosen,options)=>'<select class="'+key+'" aria-label="'+escape(tr(label))+'">'+options.map(([n,name])=>
  '<option value="'+n+'"'+(n===chosen?' selected':'')+'>'+escape(name)+'</option>').join('')+'</select>';
 // These are gallery controls, never playable designs. Keep them out of the
 // observer, the difficulty counts and the catalogue of possible mysteries.
 const folder=['.OOOO.......','OYYYYOOOOOO.','OYYYYYYYYYYO','OWWWWWWWWWWO','BBBBBBBBBBBB','BWWWBBBBBBBB','BWWWBBBBBBBB','BBBBBBBBBBBB','BBBBBBBBBBBB','BBBBBBBBBBBB','.BBBBBBBBBB.'];
 const pencil=['.......RR.','......ROOR','.....OYYO.','....OYYO..','G..OYYO...','Y.OYYO....','BOYYO..R..','YWWO.BBY..','GB.YYGGY..','BBRGGYBB..'];
 function icon(rows){
  const inks={B:'#40b4fd',O:'#ff9029',W:rows===folder?'#eef2f9':'#ffc58a',R:'#8834da',G:'#12a76b',Y:'#ffdf34'};
  return '<svg aria-hidden="true" viewBox="-1 -1 '+(rows[0].length+2)+' '+(rows.length+2)+'">'+rows.map((row,y)=>[...row].map((v,x)=>v==='.'?'':'<rect x="'+x+'" y="'+y+'" width=".91" height=".91" rx=".14" fill="'+inks[v]+'"/>').join('')).join('')+'</svg>'
 }
 function actions(three,mine,topics=false){
  const tile=(id,label,image)=>'<button type="button" class="button mosaicAction" '+(three?'data-do':'data-act')+'="'+id+'">'+image+'<b>'+escape(label)+'</b></button>';
  const saved=mine?tile('myDesigns',tr('My Designs'),icon(folder)):'';
  if(topics)return saved;
  const label=three&&({cy:'Dewis categori arall',es:'Elegir otra categoría','zh-Hans':'选择其他类别',ja:'別のカテゴリーを選ぶ'}[locale()]||'Choose another category');
  return saved+(three?tile('pickPicture',label,'<span class="mosaicFour" aria-hidden="true">'+'<canvas width="126" height="126"></canvas>'.repeat(4)+'</span>'):'')+tile('drawOwn',tr('Draw your own'),icon(pencil))
 }
 function collage(parent){
  const pictures=artFor(18),names=['Happy panda','Dinosaur','Fox','Butterfly'];
  parent.querySelectorAll('.mosaicFour canvas').forEach((c,i)=>drawMosaicThumb(c,pictures[names[i]]||pictures.Gwil))
 }
 function lead(three,action,name,done,count){
  return '<button type="button" class="hubLead action questStart" '+(three?'data-do':'data-act')+'="'+action+'"><canvas width="180" height="180" aria-hidden="true"></canvas><span class="hubText"><b>▶ '+escape(tr(done?'Continue':'Start'))+'</b><small>'+escape(name)+' · '+done+' / '+count+'</small></span></button>'
 }
 function recommendation(stage,on,shelf,now,id,nameOf,picture){
  on.drawOwn=()=>stage.to('draw');on.myDesigns=()=>stage.to('myArt');
  if(now&&now.done<now.count)return {id,html:lead(false,'carry',nameOf(id),now.begun?now.done:0,now.count)};
  const first=shelf.first;
  if(!first)return {html:''};
  on.suggest=()=>picture(first.id);
  return {id:first.id,html:lead(false,'suggest',first.name,0,first.count)}
 }
 function view({rows,state,sizes,triangles,open,large=false,tiles=''}){
  const counts=triangles?[...new Set(rows.map(r=>r.count))].sort((a,b)=>a-b):[];
  if(!counts.includes(state.count))state.count=0;
  const pool=state.count?rows.filter(r=>r.count===state.count):rows;
  const ranks=levels.map((_,i)=>i).filter(i=>pool.some(r=>r.rank===i));
  if(!ranks.includes(state.rank))state.rank=-1;
  const visible=state.rank<0?pool:pool.filter(r=>r.rank===state.rank);
  const size=sizes||select('mosaicCount',allCounts(),state.count,[[0,allCounts()],...counts.map(n=>[n,triangles(n)])]);
  const difficulty=select('mosaicLevel','Difficulty',state.rank,[[-1,tr('All levels')],...ranks.map(i=>[i,tr(levels[i])])]);
  const html='<div class="mosaicPick">'+size+difficulty+'</div>'+
   '<div class="mosaicTiles">'+tiles+'<div class="mosaicShelf'+(triangles||large?' mosaicTriangles':'')+'">'+visible.map((r,i)=>{
    const level=levels[r.rank]?'<span class="mosaicRank l'+r.rank+'">'+escape(tr(levels[r.rank]))+'</span>':'';
    return '<button type="button" class="button" '+(open?'data-index':'data-act')+'="'+(open?i:'pic'+r.index)+'">'+
     '<canvas width="'+(triangles?324:270)+'" height="270" aria-hidden="true"></canvas><b>'+escape(r.name)+'</b>'+
     (r.note?'<small>'+escape(r.note)+'</small>':'')+level+'</button>'
   }).join('')+'</div></div>';
  function mount(parent,refresh,paint){
   for(const [selector,key] of [['.mosaicCount','count'],['.mosaicLevel','rank']]){
    const input=parent.querySelector(selector);if(!input)continue;
    input.onchange=()=>{state[key]=Number(input.value);refresh();root.document.querySelector('#solo '+selector)?.focus({preventScroll:true})}
   }
   const grid=parent.querySelector('.mosaicShelf');
   if(open)grid.onclick=e=>{const b=e.target.closest('button[data-index]');if(b)open(visible[+b.dataset.index])};
   const canvases=[...grid.querySelectorAll('canvas')];
   function paintOne(c){
    if(c.dataset.painted)return;
    paint(c,visible[+c.dataset.tile]);c.dataset.painted='1'
   }
   // Large shelves have hundreds of pictures. Only paint those near the viewport.
   const near=root.IntersectionObserver&&new IntersectionObserver(entries=>{
    for(const {target:c,isIntersecting} of entries){
     if(!c.isConnected)continue;
     if(isIntersecting)paintOne(c);
     else if(c.dataset.painted){
      // Free the bitmap on long shelves. Reuse the space and redraw on return.
      c.width=c.width;delete c.dataset.painted;
      c.parentElement.querySelector('.moveBadge')?.remove()
     }
    }
   },{rootMargin:'600px'});
   canvases.forEach((c,i)=>{c.dataset.tile=i;if(near)near.observe(c);else paintOne(c)});
   const stop=()=>{near?.disconnect();removed?.disconnect()};
   const removed=root.MutationObserver&&new MutationObserver(()=>{if(!grid.isConnected)stop()});
   removed?.observe(root.document.getElementById('solo'),{childList:true});
   return stop
  }
  return {html,mount,first:visible[0]}
 }
 const sizes=(items,current,label)=>'<div class="mosaicSizes" role="group" aria-label="'+escape(tr('Number of cubes'))+'">'+items.map(([z,n])=>
  '<button type="button" class="button" '+(label?'data-act':'data-do')+'="size'+z+'" aria-pressed="'+(current===z)+'" aria-label="'+escape(label?label(n):tr(n+' cubes'))+'">'+uiIcon('cube')+n+'</button>').join('')+'</div>';
// Gallery thumbnails only. Keep the actual board, drawings and print output untouched.
// Dark sticker seams inside each cube, a stronger edge between neighbouring cubes.
function drawMosaicThumb(canvas,s){
 const c=canvas.getContext('2d'),size=Math.sqrt(s.length),step=canvas.width/size;
 root.draw(c,s,false);
 for(let i=0;i<=size;i++){
  const group=i%3===0;
  c.fillStyle=group?'#191b20':'rgba(25,27,32,.72)';
  const width=group?Math.max(1.35,step*.09):Math.max(.8,step*.05),pos=i*step-width/2;
  c.fillRect(pos,0,width,canvas.height);c.fillRect(0,pos,canvas.width,width)
 }
}

 // The host owns its navigation and confirmation dialogs. The shared shelf only
 // supplies the public designs and hands back the original name for selection.
 const filters={};
 function three({box,drawPage,card,mine,help,open,refresh,swap}){
  const sizeBar=sizes([[9,9],[18,36],[30,100]],side);
  const rows=pictureNames.filter(name=>design(name)).map(id=>({id,name:tr(id),rank:ratings[side][id],px:design(id)}));
  const shelf=view({rows,state:filters,sizes:sizeBar,large:side>9,tiles:actions(true,mine),open:({id})=>open(id)});
  drawPage('Mosaic','<h2 class="mosaicTitle" id="soloHeading">'+escape(words.title.split('|')[Math.max(0,languages.indexOf(locale().split('-')[0]))])+'</h2><div class="gamePage">'+tabs('3x3')+
   card+shelf.html+help+'</div>');
  collage(box);
  bindTabs(box,'3x3',swap);
  shelf.mount(box,refresh,(canvas,r)=>{
   drawMosaicThumb(canvas,r.px);
   // It's painted again each time it's scrolled back to, and ticked only once.
   const name=canvas.nextElementSibling;if(pictureDone(r.px)&&!name.dataset.done){name.dataset.done='1';name.prepend('✓ ')}
   moveBadge(canvas.parentElement,r.px)
  })
 }
 if(root.document?.head){
  const css=root.document.createElement('style');
  css.textContent=`
#solo#solo[data-home] .mosaicTabs{display:flex;gap:4px;width:max-content;max-width:100%;margin:0 auto;padding:4px;border-radius:50px;background:#dfe3ee}
#solo#solo[data-home] .mosaicTabs button{width:auto;min-width:0;min-height:44px;margin:0;padding:0 clamp(12px,4.6vw,20px);font-size:15px;font-weight:700;color:#535a67;background:transparent;border-radius:50px;box-shadow:none}
#solo#solo[data-home] .mosaicTabs button[aria-pressed=true]{background:#16181d;color:#fff}
#solo#solo[data-home] .gameUsed:has(.mosaicPreview){align-items:center}
#solo#solo[data-home] .mosaicPreview{width:auto;min-height:44px;padding:5px 12px;font-size:13px}
#solo#solo[data-home] .mosaicPreview[aria-pressed=true]{background:#191b20;color:#fff}
#solo#solo[data-home] .mosaicTitle{text-align:center;font-size:16px;line-height:1.35;margin:-23px 0 10px}main:has(.mosaicTitle)>header h1{transform:translateY(-8px)}
#solo#solo[data-home] .mosaicTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#solo#solo[data-home] .mosaicTiles>.mosaicShelf{display:contents}
#solo#solo[data-home] .mosaicTiles .button{border-radius:18px;font-size:15px}
:is(#solo#solo[data-home],#gallery#gallery) .mosaicAction{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;background:white;color:#191b20;min-width:0;padding:10px 6px;overflow-wrap:anywhere;line-height:1.25}
/* Pixel-art tiles use filled squares. The global line-icon stroke would cover them. */
:is(#solo#solo[data-home],#gallery#gallery) .mosaicAction svg{stroke:none}
:is(#solo#solo[data-home],#gallery#gallery) .mosaicAction :is(svg,.mosaicFour){width:86%;height:auto;aspect-ratio:1;max-width:160px;margin:0}
.mosaicFour{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
:is(#solo#solo[data-home],#gallery#gallery) .mosaicFour canvas{display:block;width:100%;height:auto;margin:0;border-radius:6px}
#solo#solo[data-home] .mosaicPick{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center;gap:7px}
#solo#solo[data-home] .mosaicPick:has(.mosaicCount){grid-template-columns:repeat(2,minmax(0,1fr))}
#solo#solo[data-home] .mosaicPick select{min-width:0;width:100%;height:46px;border:none;border-radius:14px;padding:0 6px;background:#fff;color:#191b20;font:600 14px CSPPoppins,system-ui,sans-serif;text-overflow:ellipsis}
#solo#solo[data-home] .mosaicPick .mosaicSizes{gap:2px;background:white;border-radius:15px}
#solo#solo[data-home] .mosaicPick .button{display:flex;align-items:center;justify-content:center;gap:3px;min-width:0;min-height:46px;padding:0;font-size:14px;border-radius:14px}
#solo#solo[data-home] .mosaicPick .button[aria-pressed=false]{background:white}
#solo#solo[data-home] .mosaicPick .uicon{width:16px;height:16px}
#solo#solo[data-home] .mosaicShelf .button{min-width:0;grid-template-columns:minmax(0,1fr);background:#fff;overflow-wrap:anywhere;padding:7px 6px;gap:5px}
#solo#solo[data-home] .mosaicShelf canvas{display:block;min-width:0;max-width:100%;margin:0}
#solo#solo[data-home] .mosaicShelf :is(.mosaicRank,.moveBadge){font-size:11px;line-height:1.25;border-radius:10px;padding:3px 6px;max-width:100%;margin:0;white-space:normal}
#solo#solo[data-home] .mosaicShelf .mosaicRank{background:var(--tint);color:var(--ink);font-weight:700}
#solo#solo[data-home] .mosaicShelf .moveBadge{background:none;color:#454b54;padding:0;font-weight:500}
#solo#solo[data-home] .mosaicShelf .moveBadge:empty{display:none}
#solo#solo[data-home] .gamePage:has(.mosaicPick) .hubLead{margin:0;padding:7px 13px;min-height:60px;border-radius:32px;background:#191b20;color:white}
#solo#solo[data-home] .gamePage:has(.mosaicPick) .hubLead canvas{width:46px;background:white;padding:2px}
#solo#solo[data-home] .gamePage:has(.mosaicPick) .hubLead::after{content:'›';font-size:24px;margin-left:auto}
#solo#solo[data-home] .mosaicShelf .mosaicRank.l2{color:#914100}
@container(max-width:335px){#solo#solo[data-home] .mosaicPick .uicon{display:none}#solo#solo[data-home] .mosaicPick select{font-size:13px}}
/* Leave One Face alone. In the picture browser the five named levels still have accessible labels. */
#gallery#gallery#gallery:has(#extras:not([hidden])) #filters{grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}
#gallery#gallery#gallery:has(#extras:not([hidden])) #filters button{min-height:44px;padding:2px 0;font-size:12px}
#gallery#gallery#gallery:has(#extras:not([hidden])) #filters .level{font-size:0;gap:0;padding:0}
#gallery#gallery#gallery:has(#extras:not([hidden])) #filters .pips{display:flex;gap:2px;padding:2px}
#gallery#gallery#gallery:has(#extras:not([hidden])) #filters .pips i{width:clamp(4px,1.5vw,8px);height:clamp(4px,1.5vw,8px)}
`;
  root.document.head.append(css)
 }
 return Object.freeze({actions,collage,lead,recommendation,band,view,sizes,three,thumb:drawMosaicThumb,tabs,bindTabs,switchGame,motion,covers,previewKey})
})();

const words={title:'Mosaics|Mosaigau|Mosaicos|马赛克|モザイク',intro:'Build a picture out of 2×2s, four stickers at a time.|Adeilada lun o giwbiau 2×2, pedwar sticer ar y tro.|Construye un dibujo con cubos 2×2, cuatro pegatinas cada vez.|用二阶魔方拼出图画，每次四个贴纸。|2×2で絵を作ろう。1個で4マス分だよ。',
 small:'Small|Bach|Pequeño|小|小',medium:'Medium|Canolig|Mediano|中|中',large:'Large|Mawr|Grande|大|大',cubes:'{0} cubes|{0} ciwb|{0} cubos|{0} 个魔方|{0}個',carry:'Carry on|Cario ymlaen|Continuar|继续|続ける',start:'Start|Dechrau|Empezar|开始|はじめる',
 tap:'Tap a cube to start solving.|Tapia giwb i ddechrau datrys.|Toca un cubo para empezar.|点一个魔方开始拼图。|キューブをタップして始めよう。',
 nextCube:'Next cube|Y ciwb nesaf|Siguiente cubo|下一个魔方|次のキューブ',picture:'Back to the picture|Yn ôl at y llun|Volver al dibujo|返回图画|絵にもどる',pictures:'Choose a picture|Dewis llun|Elegir un dibujo|选择图画|絵をえらぶ',again:'Build it again|Ei adeiladu eto|Construirlo otra vez|再拼一次|もう一度作る',
 make:'Make this on any side of the cube. Any way round is fine.|Gwna hwn ar unrhyw ochr o’r ciwb. Mae unrhyw ffordd i fyny’n iawn.|Haz esto en cualquier cara del cubo. Vale en cualquier posición.|在魔方的任意一面做出这个图案，方向不限。|キューブのどこかの面に、これを作ろう。向きは自由だよ。',
 moves:'Moves|Symudiadau|Movimientos|步数|手数',fewest:'Fewest|Lleiaf|Mínimo|最少|最少',undo:'Undo is free.|Mae dadwneud am ddim.|Deshacer es gratis.|撤销不计步数。|元に戻しても手数は増えない。',show:'Show me the turns|Dangos y troeon|Enséñame los giros|演示步骤|手順を見る',now:'Now you try it.|Dy dro di nawr.|Ahora te toca a ti.|现在你来试试。|今度は自分でやってみよう。',try:'Try it|Rho gynnig arni|Probar|试试|やってみる',
 yes:'That’s it!|Dyna fe!|¡Eso es!|就是这样！|できた！',perfect:'Fewest turns!|Y nifer lleiaf o droeon!|¡El mínimo de giros!|最少步数！|最少の手数！',filled:'It fills {0} cubes in the picture.|Mae’n llenwi {0} ciwb yn y llun.|Completa {0} cubos del dibujo.|它填好了图画中的 {0} 个魔方。|絵の中の{0}個がうまった。',
 done:'You built it!|Rwyt ti wedi’i adeiladu!|¡Lo has construido!|拼好了！|完成！',total:'You made every different cube in {0} turns. The fewest possible is {1}.|Gwnest ti bob ciwb gwahanol mewn {0} tro. Y lleiaf posib yw {1}.|Hiciste cada cubo distinto en {0} giros. El mínimo posible es {1}.|每个不同的魔方共用了 {0} 步，最少可以是 {1} 步。|ちがうキューブを全部、合計{0}手で作った。最少は{1}手。',
 storage:'Progress couldn’t be saved on this device.|Doedd dim modd cadw’r cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進み具合を保存できませんでした。',
 own:'My drawing {0}|Fy llun {0}|Mi dibujo {0}|我的画作 {0}|自分の絵 {0}',
 boat:'Boat|Cwch|Barco|小船|船',
 berry:'Strawberry|Mefusen|Fresa|草莓|いちご',
 crown:'Crown|Coron|Corona|王冠|王冠',
 ghost:'Ghost|Ysbryd|Fantasma|幽灵|おばけ',
 bow:'Bow|Bwa|Lazo|蝴蝶结|リボン',
 cactus:'Cactus|Cactws|Cactus|仙人掌|サボテン',
 butterfly:'Butterfly|Glöyn byw|Mariposa|蝴蝶|ちょう',
 penguin:'Penguin|Pengwin|Pingüino|企鹅|ペンギン',
 apple:'Apple|Afal|Manzana|苹果|りんご',
 star:'Star|Seren|Estrella|星星|星',
 cherry:'Cherries|Ceirios|Cerezas|樱桃|さくらんぼ',
 crab:'Crab|Cranc|Cangrejo|螃蟹|カニ',
 whale:'Whale|Morfil|Ballena|鲸鱼|クジラ',
 gem:'Diamond|Diemwnt|Diamante|钻石|ダイヤ',
 bee:'Bee|Gwenynen|Abeja|蜜蜂|ハチ',
 chick:'Chick|Cyw|Pollito|小鸡|ひよこ',
 car:'Car|Car|Coche|汽车|車',
 moon:'Moon|Lleuad|Luna|月亮|月',
 owl:'Owl|Tylluan|Búho|猫头鹰|フクロウ',
 fox:'Fox|Llwynog|Zorro|狐狸|キツネ',
 castle:'Castle|Castell|Castillo|城堡|お城',
 ladybird:'Ladybird|Buwch goch gota|Mariquita|瓢虫|テントウムシ',
 sunset:'Sunset|Machlud|Atardecer|日落|夕焼け',
 panda:'Panda|Panda|Panda|熊猫|パンダ',
 tulip:'Tulip|Tiwlip|Tulipán|郁金香|チューリップ',
 planet:'Planet|Planed|Planeta|行星|惑星',
 cake:'Cake|Cacen|Tarta|蛋糕|ケーキ',
 frog:'Frog|Broga|Rana|青蛙|カエル',
 camera:'Camera|Camera|Cámara|相机|カメラ',
 balloon:'Balloon|Balŵn|Globo|气球|風船',
 pizza:'Pizza|Pitsa|Pizza|披萨|ピザ',
 turtle:'Turtle|Crwban|Tortuga|海龟|カメ',
 world:'World map|Map o’r byd|Mapamundi|世界地图|世界地図',heart:'Heart|Calon|Corazón|爱心|ハート',smile:'Smile|Gwên|Sonrisa|笑脸|スマイル',flower:'Flower|Blodyn|Flor|花|花',fish:'Fish|Pysgodyn|Pez|鱼|さかな',house:'House|Tŷ|Casa|房子|家',mushroom:'Mushroom|Madarch|Seta|蘑菇|きのこ',rocket:'Rocket|Roced|Cohete|火箭|ロケット',rainbow:'Rainbow|Enfys|Arcoíris|彩虹|にじ',tree:'Tree|Coeden|Árbol|圣诞树|ツリー',duck:'Duck|Hwyaden|Pato|鸭子|あひる',cat:'Cat|Cath|Gato|猫|ねこ'};
const languages=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const art={
 6:{heart:'WRWWRW RRRRRR RRRRRR WRRRRW WWRRWW WWWWWW',smile:'BYYYYB YBYYBY YYYYYY YRYYRY YYRRYY BYYYYB',flower:'WWRRWW WRYYRW WRYYRW WWRRWW WGGGGW WWGGWW',fish:'BBOOBB OBOOOB OOOOWO OOOOOO OBOOOB BBOOBB',house:'BBRRBB BRRRRB RRRRRR YYYYYY YBYYOY YYYYOY',mushroom:'WRRRRW RRWWRR RWRRWR RRRRRR WYYYYW WYYYYW',
 boat:'BBRBBB BBRWBB BYRWWB YYRWWW ROOOOR BBRRBB',
 berry:'WWGGWW WGGGGW RRYRRR RYRRYR WRRYRW WWRRWW',
 crown:'BBBBBB YBYYBY YYYYYY YRYYRY YYYYYY BBBBBB',
 ghost:'BBWWBB BWWWWB WBWWBW WWWWWW WWWWWW WBWWBW',
 bow:'WWWWWW RRWWRR RROORR RROORR RRWWRR WRWWRW',
 cactus:'WWGGWW GWGGWG GGGGWG WWGGGG WOOOOO WWOOOW',
 butterfly:'RBBBBR RRYYRR ROGGOR RRGGRR BOYYOB RRBBRR',
 penguin:'YYBBYY YBBBBY YWOOWY BBWWBB YBWWBY YOYYOY',
 apple:'WWWGGW WRRWRW RWRRRR RRRRRR RRRRRR WRRWRW',
 star:'BBYYBB BBYYBB YYYYYY BYYYYB BYOOYB YBBBBY',
 cherry:'WWWGGG WWGGWW WGWWGW RRWWRR RRRRRR WRWWRW',
 crab:'RBBBBR RBWWBR BRRRRB RRRRRR BRRRRB RBRRBR',
 whale:'WWBWWW WBBBWG BBBBBG BWBBBG WWWBBG GGGGGG',
 gem:'RYYYYR YYWWYY OYYYYO ROYYOR RROORR RRRRRR',
 bee:'GGWWGG GWWWWG BYBYBY BYBYBB GYBYBG GGGGGG',
 chick:'BBYYBB BYYYYB BYYBYO BYYYYB YYYYBB BOBOBB',
 car:'GGGGGG GRRRGG GRWWRG RRRRRR RRRRRR GBGGBG',
 moon:'BYYYBB YYBBBB YYBBBW YYBBBB BYYBBY BBYYYB'},
 12:{heart:'WWWWWWWWWWWW WWRRRWWRRRWW WRRRRRRRRRRW WRWWRRRRRRRW WRWRRRRRRRRW WRRRRRRRRRRW WRRRRRRRRRRW WWRRRRRRRRWW WWWRRRRRRWWW WWWWRRRRWWWW WWWWWRRWWWWW WWWWWWWWWWWW',
  rocket:'BBBBBRRBBBBB BBBBRRRRBBBB BBBBWWWWBBBB BBBWWWWWWBBB BBBWWBBWWBBB BBBWWBBWWBBB BBBWWWWWWBBB BBRWWWWWWRBB BRRWWWWWWRRB BRRBWWWWBRRB BRBBBOOBBBRB BBBBBYYBBBBB',
  rainbow:'WWWWWWWWWWWW WWWWRRRRWWWW WWRROOOORRWW WRROOYYOORRW WROOYYYYOORW RROYYGGYYORR ROOYGGGGYOOR ROYYGBBGYYOR ROYGGBBGGYOR ROYGBBBBGYOR ROYGBWWBGYOR ROYGBWWBGYOR',
  tree:'BBBBBYYBBBBB BBBBBGGBBBBB BBBBGGGGBBBB BBBBGRGGBBBB BBBGGGGGGBBB BBBBGGGGBBBB BBBGGGOGGBBB BBGGRGGGGGBB BBBGGGGGGBBB BBGGGGGRGGBB BGGGOGGGGGGB BBBBBRRBBBBB',
  duck:'BBBBBBBBBBBB BBBYYYYBBBBB BBBYYYYYBBBB BBBYBYYYBBBB BOOYYYYYBBBB BBOYYYYYBBBB BBBBYYYBBBYB BBBYYYYYYYYB BBYYYYYYYYYB BBYYYWWWYYYB BBBYYYYYYYBB GGGGGGGGGGGG',
  world:'BBBBWWBBBBBB OOOBWWBBGGGB OOOBBRRGGGGG BOOBBRRGGGGB BOBBBRBGGGBG BOBBYYYGBGBB BBGBYYYBBBGB BBGGBBYYBBBB BBBGBBYBBOOB BBBGBBBBBOOB BBBGBBBBBBBB BWWWWBWWWWWB',
  cat:'GGGGGGGGGGGG GOGGGGGGGGOG GOOGGGGGGOOG GOOOOOOOOOOG GOOOOOOOOOOG GOWBOOOOWBOG GOOOOOOOOOOG GOOOORROOOOG GOOWWRRWWOOG GOOOWWWWOOOG GGOOOOOOOOGG GGGGGGGGGGGG',
 owl:'GGGGGGGGGGGG GOGGGGGGGGOG GOOGGOOGGOOG GOOOOOOOOOOG GOYYYOOYYYOG GOWBWOOWBWOG GOYYYOOYYYOG GOOOORROOOOG GROOOYYOOORG GROYOOOOYORG GGRRRRRRRRGG GGGYYGGYYGGG',
 fox:'BBBBBBBBBBBB BOOBBBBBBOOB BOWOBBBBOWOB BOWOOOOOOWOB BOOOOOOOOOOB BOWBOOOOBWOB BWWWOOOOWWWB BBWWWOOWWWBB BBBWWBBWWBBB BBBBWWWWBBBB BBBBBBBBBBBB BBBBBBBBBBBB',
 castle:'BBBBYBBYBBBB BBBBRRRRBBBB BWBWRBBRWBWB BWWWRWWRWWWB BWBWWWWWWBWB BWWWWBBWWWWB BWWWWWWWWWWB BWWWRRRRWWWB BWOWRRRRWOWB BWWWRRRRWWWB GGGGOOOOGGGG GGGGOOOOGGGG',
 ladybird:'YYYYYYYYYYYY YYYYBYYBYYYY YYBBBBBBBBYY YBRRRBBRRRBY BRRBRBBRBRRB BRRRRBBRRRRB BRBBRBBRBBRB BRRRRBBRRRRB YBRBRBBRBRBY YBRRRBBRRRBY YYBBBBBBBBYY YYYYYYYYYYYY',
 panda:'GGGGGGGGGGGG GBBBGGGGBBBG GBBBWWWWBBBG GBBWWWWWWBBG GWBBBWWBBBWG GWBWBWWBWBWG GWBBBWWBBBWG GWWWWBBWWWWG GGWWWWWWWWGG GGGBWWWWBGGG GGGGGGGGGGGG GGGGGGGGGGGG',
 tulip:'BBBBBBBBBBBB BRBBBRRBBBRB BRRBRRRRBRRB BRRRRRRRRRRB BRRRRRRRRRRB BBRRRRRRRRBB BBBBRRRRBBBB BGBBBGGBBBGB BGGGBGGBGGGB BBGGGGGGGGBB BBBBGGGGBBBB GGGGGGGGGGGG',
 cake:'BBBBBBBBBBBB BBBYBBBBYBBB BBBOBBBBOBBB BBBWBBBBWBBB BWWWWWWWWWWB BWRWWRRWWRWB BOWOWWWWOWOB BOOOOOOOOOOB BRRRRRRRRRRB BOOOOOOOOOOB WWWWWWWWWWWW BBBBBBBBBBBB',
 frog:'RRRRRRRRRRRR RRGGGRRGGGRR RGWWWGGWWWGR RGWBWGGWBWGR RGGGGGGGGGGR GGGGGGGGGGGG GYGGGGGGGGYG GGGBBBBBBGGG RGGGGGGGGGGR RGGYYYYYYGGR RGGYYYYYYGGR GGGRGGGGRGGG',
 camera:'GGGGGGGGGGGG GGGGBBBBGGGG GGBBBBBBBBGG BBBBBBBBBBBB BYYBWWWWBYYB BBBWBBBBWBBB BBWBWBBWBWBB BBWBBBBBBWBB BBBWBBBBWBBB BBBBWWWWBBBB GGGGGGGGGGGG GGGGGGGGGGGG',
 balloon:'BBBBBBBBBBBB BBBRRRRRRBBB BBRWRRRRWRBB BRWRRRRRRWRB BRWRRRRRRWRB BRRRRRRRRRRB BBRRRRRRRRBB BBBRRRRRRBBB BBBBRRRRBBBB BBBBBBBBBBBB BBBBYYYYBBBB BBBBOOOOBBBB',
 pizza:'BBBBBBBBBBBB BOOOOOOOOOOB OYYYYYYYYYYO BYRRYGGYRRYB BYRRYYYYRRYB BBYYYGGYYYBB BBGYYYYYYGBB BBBYYRRYYBBB BBBGYYYYGBBB BBBBYYYYBBBB BBBBYYYYBBBB BBBBBYYBBBBB',
 turtle:'BBBGGGGGGBBB BBGGWGGWGGBB BBBGGGGGGBBB GGBYYYYYYBGG GGYGYGGYGYGG BYGGGYYGGGYB BYYGYGGYGYYB BBYGGYYGGYBB BGBYYYYYYBGB BGGGGBBGGGGB BGBBBBBBBBGB BBBBBBBBBBBB',
 butterfly:'BBBBBBBBBBBB RRBBGBBGBBRR RYRBBGGBBRYR RYYRBGGBRYYR ROOYRGGRYOOR BRROOGGOORRB BBBRRGGRRBBB BRRYOGGOYRRB BRYROGGORYRB BROORGGROORB BRRRBBBBRRRB BBBBBBBBBBBB',
 crab:'BBBBBBBBBBBB BRBRBBBBRBRB BRRRBWWBRRRB BBRBBWWBBRBB BBRRRRRRRRBB BBRRRRRRRRBB RRRRRRRRRRRR BBRRRRRRRRBB BRBRRRRRRBRB RBRBBBBBBRBR BRBBBBBBBBRB BBBBBBBBBBBB',
 bee:'GGGWWWWWWGGG GGWWWWWWWWGG GGWWWWWWWWGG GGGWWBBWWGGG BBYYBYYBYYBB BYYYBYYBYYYB BYBYBYYBYBYB BYYYBYYBYYYB GBYYBYYBYYBG GGBBBBBBBBGG GGGGGGGGGGGG GGGGGGGGGGGG',
 sunset:'RRRRRRRRRRRR RRRRRRRRRRRR RRRROOOORRRR OOOOYYYYOOOO OOOYYYYYYOOO OOYYYYYYYYOO BBBBBBBBBBBB BBBOOYYOOBBB BBBBYYYBBBBB WWBBBOOBBBWW BBBBOOBBBBBB BBBBBBBBBBBB',
 planet:'BBBBBBBBBBBB BWBBBBBBBBBB BBBBRRRRBBBB BBBRRRRRRBBY BBROOOOOOYYY BBRRRRRYYYRB BBRRRYYYRRBB BBYYYOOOORBB YYYRRRRRRBBB YBBBRRRRBBWB BBBBBBBBBBBB BBBBBBBBBBBB'}
};
for(const set of Object.values(art))for(const k in set)set[k]=set[k].replaceAll(' ','');
const sizes=[[6,'small'],[12,'medium'],[18,'large']];
// The same four stickers turned round are the same cube, so each goes by whichever of its four ways comes first.
const spin=s=>s[2]+s[0]+s[3]+s[1],same=s=>{const all=[s];while(all.length<4)all.push(spin(all.at(-1)));return all.sort()[0]},plain=s=>s===s[0].repeat(4);
const piece=(pixels,n,k)=>{const x=k%(n/2)*2,y=Math.floor(k/(n/2))*2;return pixels[y*n+x]+pixels[y*n+x+1]+pixels[(y+1)*n+x]+pixels[(y+1)*n+x+1]};
const pieces=(pixels,n)=>Array.from({length:n*n/4},(_,k)=>same(piece(pixels,n,k)));
const face={W:'U',R:'R',G:'F',Y:'D',O:'L',B:'B'},ink=Object.fromEntries(Object.entries(face).map(([a,b])=>[b,a]));
const sidesOf=cube=>[0,4,8,12,16,20].map(i=>same([...cube.slice(i,i+4)].map(c=>ink[c]).join('')));
// The fewest turns to each, from solved. Turning the opposite side instead is the same cube held another way, so three sides are enough.
// Where each sticker comes from when that side turns, as two/model.mjs has it. It's here as well so that a save can be checked without loading anything.
const from=Object.fromEntries([['U','cadbuvghefklmnopijstqrwx'],['R','ajclgehfinkpmwouqrstdvbx'],['F','abtrcfdhkiljgeopqmsnuvwx']].map(([f,s])=>[f,[...s].map(c=>c.charCodeAt()-97)]));
let found=null;
function ways(){
 if(found)return found;const solved='UUUURRRRFFFFDDDDLLLLBBBB',turn=(c,f)=>from[f].map(i=>c[i]).join('');found=new Map();let edge=[[solved,[]]];const seen=new Set([solved]);
 for(let depth=0;depth<5;depth++){
  const next=[];for(const [cube,path] of edge){for(const s of sidesOf(cube))if(!found.has(s))found.set(s,path);if(depth<4)for(const f of 'URF')if(path.at(-1)?.[0]!==f){let c=cube;for(const m of [f,f+'2',f+"'"]){c=turn(c,f);if(!seen.has(c)){seen.add(c);next.push([c,[...path,m]])}}}}
  edge=next
 }
 return found
}
// What's been built: for each picture, the turns each different cube took. A picture this version doesn't know is kept for one that does.
// Fewer turns than a cube can be made in isn't a real result, and would beat every real one.
const count=(k,n)=>Number.isSafeInteger(n)&&n<100000&&n>=(ways().get(k)?.length||1);
// A picture's size and name. The names are the ones in English, and some have accents.
const named=id=>typeof id==='string'&&/^(?:6|12|18):[^\u0000-\u001f<>]{1,60}$/.test(id);
function read(v){
 const out={version:1,now:'',pics:{}};if(!v||v.version!==1)return out;
 for(const [id,row] of Object.entries(v.pics&&typeof v.pics==='object'?v.pics:{}))if(named(id)&&row&&typeof row==='object'){const good=Object.entries(row).filter(([k,n])=>/^[WRGYOB]{4}$/.test(k)&&same(k)===k&&!plain(k)&&count(k,n));if(good.length)out.pics[id]=Object.fromEntries(good)}
 if(named(v.now))out.now=v.now;return out
}
// Two are joined to everything that's in either, with the better of each. `a` is the one in hand, so it says which picture they're on.
function join(a,b){
 a=read(a);b=read(b);const out={version:1,now:a.now||b.now,pics:{...a.pics}};
 for(const id in b.pics){const row={...out.pics[id]};for(const k in b.pics[id])row[k]=Math.min(row[k]??Infinity,b.pics[id][k]);out.pics[id]=row}
 return out.now||Object.keys(out.pics).length?out:null
}
// A few of the 3×3's, flags mostly, have nothing but solved 2×2s in them, so there'd be nothing to do. Those are left out.
const some={},work=(px,n)=>some[px]??=pieces(px,n).some(k=>!plain(k)),worth=(all,n)=>Object.fromEntries(Object.entries(all).filter(([,px])=>work(px,n)));
const large=()=>{try{return Object.fromEntries(Object.entries(artFor(18)).filter(([k,v])=>k!=='Blank'&&/^[WRGYOB]{324}$/.test(v)))}catch{return {}}};
// Their own drawings of that size come first. Those are in draw-two.js.
const pictures=n=>worth({...root.CubeDrawTwo?.pictures(n),...n===18?large():art[n]},n),split=id=>{const i=id.indexOf(':');return [+id.slice(0,i),id.slice(i+1)]},pixelsOf=id=>{const [n,name]=split(id),all=pictures(n)||{};return Object.hasOwn(all,name)?all[name]:null};
// It goes by the picture as it was shown, if that's given, as a drawing may be changed or deleted in another tab while a cube of it is being made.
const standing=(id,all,px=pixelsOf(id))=>{if(!px)return null;const list=pieces(px,split(id)[0]),row=all.pics[id]||{},done=list.filter(k=>plain(k)||row[k]).length;return {list,row,done,count:list.length,begun:Object.keys(row).length>0}};
// On Home, how much of the one they're on is built.
const note=raw=>{const all=read(raw),s=all.now&&standing(all.now,all);return s&&s.begun?(s.done===s.count?'✓ ':'')+s.done+' / '+s.count:''};
// Gallery and finished artwork keep their real colours. On the play board
// each row turns from those stickers into rounded Home stickers, or back.
function drawOn(canvas,px,n,row,paint,wave,shades){
 const c=canvas.getContext('2d'),w=canvas.width,cell=w/n,gap=Math.max(.5,cell*.03);
 c.clearRect(0,0,w,w);c.fillStyle='#fff';c.fillRect(0,0,w,w);
 for(let k=0;k<n*n/4;k++){
  const s=piece(px,n,k),x=k%(n/2)*2*cell,y=Math.floor(k/(n/2))*2*cell,amount=wave?.[k]||0;
  for(let j=0;j<2;j++){
   const a=Math.min(1,Math.max(0,amount*1.16-j*.16))*Math.PI/2;
   const front=Math.cos(a)/(Math.cos(a)+Math.sin(a)),other=1-front;
   for(const [cover,f,offset] of [[false,front,j?other:0],[true,other,j?0:front]]){
    if(f<.001)continue;
    c.save();c.translate(x+offset*2*cell,y+j*cell);c.scale(f,1);
    if(cover){
     const size=cell*.94*.903;
     c.fillStyle=shades[k];c.beginPath();
     for(let i=0;i<2;i++){
      const left=cell*(.06+(i+.5)*.94)-size/2,top=cell*(.06+(j+.5)*.94-j)-size/2;
      if(c.roundRect)c.roundRect(left,top,size,size,size*.14);else c.rect(left,top,size,size)
     }
     c.fill()
    }else{
     c.fillStyle='#191b20';c.fillRect(gap,j?0:gap,2*cell-2*gap,cell-gap);
     for(let i=0;i<2;i++){
      c.fillStyle=paint[s[j*2+i]];
      c.fillRect(i*cell+2*gap,2*gap,cell-4*gap+(i?0:gap),cell-4*gap+(j?0:gap))
     }
    }
    c.restore()
   }
  }
 }
}
function open(stage){
 const {rules}=stage,t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]),best=ways(),paint=stage.paint;
 const button=(id,label,main,more='')=>'<button type="button" class="'+(main?'pill':'button')+'" data-act="'+id+'" '+more+'>'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 const nameOf=id=>{const [n,name]=split(id);if(name.startsWith('own-'))return t('own',root.CubeDrawTwo?.numberOf(name)||1);return n===18?root.cubeHost.text(name):t(name)};
 let all=read(stage.load()),full=false,board=null,size=split(all.now||'6:')[0];
 // It may be open twice, so what's there is joined with what's here.
 const save=()=>{all=join(all,stage.load())||all;full=stage.save(all)===false},warn=()=>full?panel(esc(t('storage'))):'';
 const draw=(canvas,px,n,row)=>drawOn(canvas,px,n,row,paint);
 const el=q=>root.document.querySelector('#solo .gamePage '+q);
 const filters={},motion=root.MosaicShelf.motion(stage);let stopShelf;
 function choose(){
  motion.reset();stopShelf?.();board=null;
  const now=all.now&&standing(all.now,all),on={back:()=>stage.leave(),carry:()=>picture(all.now)};
  // Thresholds in turns, calibrated separately for each size of picture.
  const cuts={6:[7,12,14,17],12:[16,23,31,37],18:[13,25,35,45]}[size];
  const rows=Object.entries(pictures(size)).map(([k,px],index)=>{
   const id=size+':'+k,s=standing(id,all,px);
   on['pic'+index]=()=>picture(id);
   return {index,id,count:s.count,px,name:nameOf(id),note:s.begun?(s.done===s.count?'✓':s.done+' / '+s.count):'',
    rank:root.MosaicShelf.band(s.list,key=>best.get(key).length,cuts)}
  });
  sizes.forEach(([n])=>{on['size'+n]=()=>{size=n;choose()}});
  const sizeBar=root.MosaicShelf.sizes(sizes.map(([n])=>[n,n*n/4]),size,n=>t('cubes',n));
  const shelf=root.MosaicShelf.view({rows,state:filters,sizes:sizeBar,large:size===18,tiles:root.MosaicShelf.actions(false,Object.keys(root.CubeDrawTwo?.pictures()||{}).length)});
  const top=root.MosaicShelf.recommendation(stage,on,shelf,now,all.now,nameOf,picture);
  stage.page({title:t('title'),html:root.MosaicShelf.tabs('2x2')+top.html+shelf.html+warn(),on});
  const page=root.document.querySelector('#solo .gamePage'),thumb=page.querySelector('.hubLead canvas');
  if(thumb?.getContext&&top.id)draw(thumb,pixelsOf(top.id),split(top.id)[0]);
  root.MosaicShelf.bindTabs(page,'2x2',next=>root.MosaicShelf.switchGame(stage,next));
  stopShelf=shelf.mount(page,choose,(canvas,r)=>draw(canvas,r.px,size))
 }
 const nextOf=s=>s.list.findIndex(k=>!plain(k)&&!s.row[k]);
 function picture(id){
  stopShelf?.();
  board=null;const px=pixelsOf(id);if(!px)return choose();
  if(all.now!==id){all.now=id;save()}const [n]=split(id),s=motion.progress(standing(id,all),plain),next=nextOf(s),over=next<0,kinds=[...new Set(s.list.filter(k=>!plain(k)))],used=over?kinds.reduce((a,k)=>a+s.row[k],0):0,least=over?kinds.reduce((a,k)=>a+best.get(k).length,0):0;
  stage.page({title:nameOf(id),html:'<div class="panel gameUsed"><span><b>'+esc(nameOf(id))+'</b></span><span role="status"><b>'+s.done+' / '+s.count+'</b></span>'+(over?'':root.MosaicShelf.previewKey())+'</div><div class="panel mosaicBoard"><canvas width="1008" height="1008" role="img" aria-label="'+esc(nameOf(id)+' '+s.done+' / '+s.count)+'"></canvas></div>'+
    (over?panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(t('total',used,least))+'</p>')+(split(id)[1].startsWith('own-')?'':stage.shareButton):'<p class="gameNote">'+esc(t('tap'))+'</p>'+button('next',t(s.begun?'nextCube':'start'),true))+warn()+button('choose',t('pictures'),over),
   on:{back:choose,choose,next:()=>cube(id,next,px),share:b=>{motion.stop();drawOn(c,px,n,s.row,paint);stage.card({title:t('title'),caption:nameOf(id)+' · 2×2 · '+s.count+' / '+s.count,name:'mosaic-2x2',picture:el('.mosaicBoard canvas'),label:t('done'),moves:used,fewest:least},b.nextElementSibling)}}});
  const c=el('.mosaicBoard canvas');
  const positions=s.list.map((_,i)=>[i%(n/2),Math.floor(i/(n/2))]),shades=root.MosaicShelf.covers(px,s.list,positions,stage.mosaicPaint,"ROWYGB");
  motion.show({canvas:c,id,px,done:s.visible,positions,button:el('.mosaicPreview'),
   render:wave=>drawOn(c,px,n,s.row,paint,wave,shades)});
  c.onclick=e=>{const r=c.getBoundingClientRect(),at=v=>Math.min(n/2-1,Math.max(0,Math.floor(v*n/2))),k=at((e.clientY-r.top)/r.height)*n/2+at((e.clientX-r.left)/r.width);if(plain(s.list[k]))motion.uncover(s,k,()=>picture(id));else cube(id,k,px)}
 }
 const goal=s=>'<div class="panel gameTarget mosaicGoal"><svg style="width:92px;height:92px" viewBox="0 0 100 100" role="img" aria-label="'+esc([...s].join(' '))+'"><rect width="100" height="100" rx="9" fill="#191b20"/>'+[...s].map((c,i)=>'<rect x="'+(6+i%2*46)+'" y="'+(6+(i>>1)*46)+'" width="42" height="42" rx="6" fill="'+paint[c]+'"/>').join('')+'</svg><p>'+esc(t('make'))+'</p></div>';
 function cube(id,k,px){
  motion.stop();
  if(pixelsOf(id)!==px)return picture(id);
  const s=piece(px,split(id)[0],k),key=same(s),path=best.get(key),turns=[];let used=0;
  const head=()=>goal(s)+'<div class="panel gameUsed"><span role="status">'+esc(t('moves'))+' <b>'+used+'</b></span><span>'+esc(t('fewest'))+' <b>'+path.length+'</b></span></div>',foot='<p class="gameNote">'+esc(t('undo'))+'</p>'+button('show',t('show')),back=()=>picture(id);
  const b=board=stage.board({title:nameOf(id),cube:rules.solved,head:head(),foot,on:{back,show},turned({turns:list,cost,undo}){
   if(board!==b||!list.length)return;if(undo)used-=turns.pop();else{turns.push(cost);used+=cost}b.head(head());
   if(!sidesOf(b.cube).includes(key))return;
   board=null;b.lock(true);const was=standing(id,all,px).done,row=all.pics[id]||{};all.pics={...all.pics,[id]:{...row,[key]:Math.min(row[key]??Infinity,used)}};save();
   const now=standing(id,all,px),next=nextOf(now),many=now.done-was;
   // At the top, where the cube to make was, so it's seen without scrolling.
   b.foot('');b.head('<div class="panel gameWon" role="status"><h2>✓ '+esc(t('yes'))+'</h2>'+(used===path.length?'<b>👑 '+esc(t('perfect'))+'</b>':'')+(many>1?'<p>'+esc(t('filled',many))+'</p>':'')+'</div>'+warn()+(next<0?button('picture',t('picture'),true):button('next',t('nextCube'),true)+button('picture',t('picture'))));
   stage.on({back,picture:back,next:()=>cube(id,next,px)})
  }});
  // Watching doesn't count. Afterwards it's a solved cube again, and theirs to turn.
  async function show(){
   board=null;const w=stage.board({title:nameOf(id),cube:rules.solved,locked:true,head:goal(s),foot:'',on:{back}});board=w;await w.play(path);if(board!==w)return;
   w.lock(true);w.foot('<p class="gameNote" role="status"><b>'+esc(path.join(' ').replaceAll("'",'′'))+'</b><br>'+esc(t('now'))+'</p>'+button('try',t('try'),true));stage.on({back,try:()=>cube(id,k,px)})
  }
 }
 const first=wanted;wanted='';if(first&&pixelsOf(first)){size=split(first)[0];picture(first)}else choose();return {leave(){motion.reset();stopShelf?.();board=null}}
}
// One to open at next time, for Draw.
let wanted='';const start=id=>{wanted=id};
root.CubeMosaicTwo=Object.freeze({start,draw:drawOn,words,art,read,join,ways,same,plain,pieces,sidesOf,note,pictures});
// The Pyraminx's are in games/mosaic-pyraminx.js, as part of the same game.
const pyra=()=>root.CubeMosaicPyraminx;
root.CubeGames?.add({id:'mosaics',puzzles:['2x2',...pyra()?['pyraminx']:[]],tint:{page:'#eef0f7',tile:'#dfe3ee',strong:'#c3cadb'},open:stage=>stage.puzzle==='pyraminx'?pyra().open(stage):open(stage),join:(a,b,puzzle)=>puzzle==='pyraminx'?pyra().join(a,b):join(a,b)});
})(globalThis);
