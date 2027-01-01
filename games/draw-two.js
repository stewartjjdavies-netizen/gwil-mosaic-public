// Draw for the 2×2: a picture of your own, saved, and built as a mosaic. Each four stickers of it are one cube. The building is mosaic-two.js's, which finds a
// drawing by its size and id, and keeps what's been made by the four stickers it made, so changing a drawing later loses nothing.
(root=>{
'use strict';
const words={title:'Draw|Tynnu llun|Dibujar|绘画|おえかき',hint:'Choose a colour, then tap or drag to paint.|Dewis liw, yna tapia neu lusgo i beintio.|Elige un color y toca o arrastra para pintar.|选一种颜色，然后点按或拖动来上色。|色を選んで、タップかドラッグでぬろう。',
 small:'Small|Bach|Pequeño|小|小',medium:'Medium|Canolig|Mediano|中|中',large:'Large|Mawr|Grande|大|大',cubes:'{0} cubes|{0} ciwb|{0} cubos|{0} 个魔方|{0}個',
 W:'White|Gwyn|Blanco|白色|白',R:'Red|Coch|Rojo|红色|赤',G:'Green|Gwyrdd|Verde|绿色|緑',Y:'Yellow|Melyn|Amarillo|黄色|黄',O:'Orange|Oren|Naranja|橙色|オレンジ',B:'Blue|Glas|Azul|蓝色|青',
 undo:'Undo|Dadwneud|Deshacer|撤销|元に戻す',redo:'Redo|Ailwneud|Rehacer|重做|やり直す',clear:'Clear|Clirio|Borrar|清空|消す',save:'Save|Cadw|Guardar|保存|保存',saved:'✓ Saved|✓ Wedi’i gadw|✓ Guardado|✓ 已保存|✓ 保存しました',
 make:'Make it from cubes|Ei wneud o giwbiau|Hacerlo con cubos|用魔方拼出来|キューブで作る',turns:'Fewest turns|Lleiaf o droeon|Mínimo de giros|最少步数|最少の手数',mine:'My drawings|Fy lluniau|Mis dibujos|我的画作|自分の絵',one:'My drawing {0}|Fy llun {0}|Mi dibujo {0}|我的画作 {0}|自分の絵 {0}',
 change:'Change it|Ei newid|Cambiarlo|修改|かきかえる',remove:'Delete|Dileu|Eliminar|删除|消す',sure:'Delete this drawing?|Dileu’r llun hwn?|¿Eliminar este dibujo?|要删除这幅画吗？|この絵を消しますか？',yes:'Delete it|Ei ddileu|Eliminarlo|删除|消す',no:'Keep it|Ei gadw|Conservarlo|保留|残す',
 storage:'This couldn’t be saved on this device.|Doedd dim modd cadw hwn ar y ddyfais hon.|No se pudo guardar en este dispositivo.|无法保存到此设备。|この端末に保存できませんでした。',full:'You have {0} drawings, which is the most there’s room for. Delete one to save another.|Mae gen ti {0} llun, sef y mwyaf y mae lle iddo. Dilea un i gadw un arall.|Tienes {0} dibujos, el máximo posible. Elimina uno para guardar otro.|你已有 {0} 幅画，达到上限。请先删除一幅再保存。|絵は{0}枚までです。1枚消すと、新しく保存できます。',
 board:'Your picture. Use the arrow keys to move, and Space to paint.|Dy lun. Defnyddia’r bysellau saeth i symud, a Space i beintio.|Tu dibujo. Usa las flechas para moverte y la barra espaciadora para pintar.|你的图画。用方向键移动，用空格键上色。|きみの絵。矢印キーで動き、スペースキーでぬる。'};
const languages=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),key='cubeQuest.game.draw.2x2.v1';
const sizes=[[6,'small'],[12,'medium'],[18,'large']],inks='ROYGBW',most=100,room=2000,blank=n=>'W'.repeat(n*n),right=(px,n)=>typeof px==='string'&&px.length===n*n&&/^[WRGYOB]+$/.test(px),idOf=v=>typeof v==='string'&&/^[a-z0-9]{6,24}$/.test(v)?v:null;
// {version,size,drafts:{6:{px,id}},list:[{id,n,px,at}]}. A draft is what's on the board for that size. Its id is the drawing it will change when it's saved, if it came from one.
// A hundred is the most they can save, but a backup can bring more, and those are all kept. There's only room for so many in all.
function read(v,limit=room){
 const out={version:1,size:6,drafts:{},list:[]};if(!v||typeof v!=='object'||v.version!==1)return out;
 if(sizes.some(([n])=>n===v.size))out.size=v.size;const seen=new Set();
 for(const e of Array.isArray(v.list)?v.list:[]){if(out.list.length>=limit)break;if(e&&sizes.some(([n])=>n===e.n)&&right(e.px,e.n)&&idOf(e.id)&&!seen.has(e.id)){seen.add(e.id);out.list.push({id:e.id,n:e.n,px:e.px,at:Number.isSafeInteger(e.at)&&e.at>0?e.at:1})}}
 for(const [n] of sizes){const d=v.drafts?.[n];if(d&&right(d.px,n)&&d.px!==blank(n))out.drafts[n]={px:d.px,id:out.list.some(e=>e.id===d.id&&e.n===n)?d.id:null}}
 return out
}
// Two as one: every drawing in either. One that's in both keeps the later version. Two that were drawn apart both stay, even if they look the same,
// because what's been built from each is kept under its own id. What's on the board here stays there.
function join(a,b){
 const mine=a?.version===1;a=read(a);b=read(b);const list=a.list.map(e=>({...e}));
 for(const e of b.list){const i=list.findIndex(v=>v.id===e.id);if(i>=0){if(e.at>list[i].at&&e.n===list[i].n)list[i]={...e}}else if(list.length<room)list.push({...e})}
 const out=read({version:1,size:mine?a.size:b.size,drafts:{...b.drafts,...a.drafts},list});return out.list.length||Object.keys(out.drafts).length?out:null
}
// Whether anything in a backup was left out of what came of joining it, so it can be said.
const short=(now,theirs)=>{const list=read(now).list;return read(theirs,Infinity).list.some(e=>!list.some(v=>v.id===e.id&&v.n===e.n&&v.at>=e.at))};
const stored=()=>{try{return read(JSON.parse(root.localStorage.getItem(key)))}catch{return read(null)}};
// For the mosaics: the drawings of one size, newest first, by the name each has there.
const pictures=n=>Object.fromEntries(stored().list.filter(e=>e.n===n).map(e=>['own-'+e.id,e.px]));
const numberOf=name=>stored().list.findIndex(e=>'own-'+e.id===name)+1;
// For My Art: every drawing, newest first, with the name it has here. Opening one from there starts at that drawing, and going back leaves.
const saved=lang=>stored().list.map((e,i)=>({...e,name:words.one.split('|')[Math.max(0,languages.indexOf(lang))].replace('{0}',i+1),cubes:e.n*e.n/4}));
let wanted='';const start=id=>{wanted=id};
function open(stage){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]),paint=stage.paint,M=root.CubeMosaicTwo,best=M.ways();
 const button=(id,label,main,more='')=>'<button type="button" class="'+(main?'pill':'button')+'" data-act="'+id+'" '+more+'>'+esc(label)+'</button>',$=q=>root.document.querySelector('#solo .gamePage '+q);
 let all=read(stage.load()),ink='R',past=[],future=[],failed='';const first=all.list.find(e=>e.id===wanted);wanted='';
 // It may be open twice. What's stored is read each time, and only the stickers and the drawing changed here since then are written to it.
 const of=(drafts,n)=>drafts[n]||{px:blank(n),id:null};let base=structuredClone(all.drafts);
 const save=change=>{
  const now=read(stage.load()),drafts={};if(change)now.list=change(now.list.map(e=>({...e})));
  for(const [n] of sizes){const m=of(all.drafts,n),b=of(base,n),s=of(now.drafts,n),px=m.px===b.px?s.px:[...m.px].map((c,i)=>c===b.px[i]?s.px[i]:c).join('');if(px!==blank(n))drafts[n]={px,id:m.id===b.id?s.id:m.id}}
  const ok=stage.save({version:1,size:all.size,drafts,list:now.list})!==false;failed=ok?'':t('storage');all.list=now.list;if(ok){all.drafts=drafts;base=structuredClone(drafts)}return ok
 };
 const draft=()=>all.drafts[all.size]||{px:blank(all.size),id:null},put=(px,id)=>{if(px===blank(all.size))delete all.drafts[all.size];else all.drafts[all.size]={px,id};save()};
 const kinds=(px,n)=>[...new Set(M.pieces(px,n).filter(k=>!M.plain(k)))],turns=(px,n)=>kinds(px,n).reduce((a,k)=>a+best.get(k).length,0),
  // Two drawn apart may look the same. If one of them was opened to be changed, it's that one and no other.
  keptAs=d=>{const own=all.list.find(e=>e.id===d.id&&e.n===all.size);return own?own.px===d.px?own:undefined:all.list.find(e=>e.n===all.size&&e.px===d.px)};
 const fresh=()=>{const chars='abcdefghijklmnopqrstuvwxyz0123456789';return Array.from(root.crypto.getRandomValues(new Uint8Array(12)),v=>chars[v%36]).join('')};
 // Saves what's on the board, and gives the drawing it is now. Nothing is saved twice.
 function keep(){
  // If the one being changed has been changed somewhere else as well, this is kept as another.
  const n=all.size,known=all.list.find(e=>e.id===draft().id)?.px;if(!save())return null;
  const d=draft(),same=keptAs(d),old=all.list.find(e=>e.id===d.id&&e.n===n&&e.px===known);if(d.px===blank(n))return null;if(same)return same;
  if(!old&&all.list.length>=most){failed=t('full',most);return null}
  const e={id:old?old.id:fresh(),n,px:d.px,at:Date.now()};all.drafts[n]={px:d.px,id:e.id};
  return save(list=>{const i=list.findIndex(v=>v.id===e.id);if(i>=0)list[i]=e;else list.unshift(e);return list})?e:null
 }
 const build=e=>{M.start(e.n+':own-'+e.id);stage.to('mosaics')},thumb=(c,e)=>M.draw(c,e.px,e.n,null,paint);
 function editor(){
  const n=all.size,on={back:()=>stage.leave(),undo:()=>step(past,future,1,2),redo:()=>step(future,past,2,1),clear:()=>{save();const was=draft();if(was.px!==blank(n)){all.drafts[n]={px:blank(n),id:null};keepStep(was);put(blank(n),null);editor()}},save:()=>{keep();editor()},make:()=>{const e=keep();if(e)build(e);else editor()}};
  sizes.forEach(([k])=>{on['size'+k]=()=>{if(k===all.size)return;all.size=k;past=[];future=[];save();editor()}});[...inks].forEach(c=>{on['ink'+c]=()=>{ink=c;show()}});all.list.forEach((e,i)=>{on['mine'+i]=()=>view(e)});
  stage.page({title:t('title')+' · 2×2',html:'<div class="mosaicSizes" role="group">'+sizes.map(([k,w])=>'<button type="button" class="button" data-act="size'+k+'" aria-pressed="'+(k===n)+'"><b>'+esc(t(w))+'</b><small>'+esc(t('cubes',k*k/4))+'</small></button>').join('')+'</div>'+
    '<div class="panel mosaicBoard drawBoard"><canvas width="1008" height="1008" tabindex="0" role="img" aria-label="'+esc(t('board'))+'"></canvas><div class="drawFoot"><span>'+esc(t('turns'))+' <b data-turns></b></span>'+button('save',t('save'))+'</div></div>'+
    '<p class="gameNote">'+esc(t('hint'))+'</p><div class="drawInks" role="group">'+[...inks].map(c=>'<button type="button" data-act="ink'+c+'" style="--ink:'+paint[c]+'" aria-label="'+esc(t(c))+'"></button>').join('')+'</div>'+
    '<div class="drawTools">'+button('undo',t('undo'))+button('redo',t('redo'))+button('clear',t('clear'))+'</div>'+button('make',t('make'),true)+'<div class="panel" role="alert" hidden></div>'+
    (all.list.length?'<h2 class="drawMine">'+esc(t('mine'))+'</h2><div class="mosaicShelf">'+all.list.map((e,i)=>'<button type="button" class="button" data-act="mine'+i+'" aria-label="'+esc(t('one',i+1))+'"><canvas width="216" height="216" aria-hidden="true"></canvas></button>').join('')+'</div>':''),on});
  root.document.querySelectorAll('#solo .mosaicShelf canvas').forEach((c,i)=>thumb(c,all.list[i]));
  const c=$('.drawBoard canvas');let at=null,last=null,cursor=0;
  const cell=e=>{const r=c.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*n),y=Math.floor((e.clientY-r.top)/r.height*n);return x<0||y<0||x>=n||y>=n?null:[x,y]};
  // From the last sticker to this one, so a quick drag leaves no gaps.
  const line=(from,to)=>{const d=draft(),px=[...d.px],k=Math.max(Math.abs(to[0]-from[0]),Math.abs(to[1]-from[1]),1);for(let i=0;i<=k;i++){const x=Math.round(from[0]+(to[0]-from[0])*i/k),y=Math.round(from[1]+(to[1]-from[1])*i/k);px[y*n+x]=ink}const now=px.join('');if(now!==d.px){all.drafts[n]={px:now,id:d.id};show()}};
  // One stroke is one Undo, and it's saved when it ends.
  const begin=()=>{at={px:draft().px,id:draft().id}},end=()=>{if(!at)return;const was=at;at=last=null;if(draft().px!==was.px){keepStep(was);put(draft().px,draft().id);show()}};
  c.onpointerdown=e=>{if(e.button||!e.isPrimary)return;e.preventDefault();c.focus({preventScroll:true});try{c.setPointerCapture(e.pointerId)}catch{}begin();last=cell(e);if(last)line(last,last)};
  c.onpointermove=e=>{if(!at||!e.isPrimary)return;const now=cell(e);if(now){line(last||now,now);last=now}else last=null};c.onpointerup=c.onpointercancel=c.onlostpointercapture=end;
  c.onkeydown=e=>{const go={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[e.key];if(go){e.preventDefault();const x=cursor%n,to=cursor+go;if(to>=0&&to<n*n&&(Math.abs(go)===n||Math.floor(to/n)===Math.floor(cursor/n)))cursor=to;show(true)}else if(e.key===' '||e.key==='Enter'){e.preventDefault();begin();const p=[cursor%n,Math.floor(cursor/n)];line(p,p);end();show(true)}};c.onblur=()=>show();
  function show(focus){
   const d=draft(),g=c.getContext('2d'),w=c.width,s=w/n;M.draw(c,d.px,n,null,paint);if(focus){g.strokeStyle='#8b1fe0';g.lineWidth=8;g.strokeRect(cursor%n*s+4,Math.floor(cursor/n)*s+4,s-8,s-8)}
   $('[data-turns]').textContent=turns(d.px,n);const kept=!!keptAs(d),empty=d.px===blank(n),sv=$('[data-act=save]');sv.disabled=kept||empty;sv.textContent=t(kept?'saved':'save');
   $('[data-act=undo]').disabled=!past.length;$('[data-act=redo]').disabled=!future.length;$('[data-act=clear]').disabled=empty;$('[data-act=make]').disabled=!kinds(d.px,n).length;
   for(const k of inks)$('[data-act=ink'+k+']').setAttribute('aria-pressed',String(k===ink));const a=$('[role=alert]');a.hidden=!failed;a.textContent=failed
  }
  // A step is only the stickers it changed, so Undo leaves alone what another tab has painted since.
  const keepStep=was=>{const d=draft(),spots=[];[...d.px].forEach((v,i)=>{if(v!==was.px[i])spots.push([i,was.px[i],v])});past.push({spots,id:[was.id,d.id]});if(past.length>200)past.shift();future=[]};
  const step=(from,to,a,b)=>{const s=from.pop();if(!s)return;save();const d=draft(),px=[...d.px];for(const v of s.spots)if(px[v[0]]===v[b])px[v[0]]=v[a];to.push(s);put(px.join(''),d.id===s.id[b-1]?s.id[a-1]:d.id);show()};
  show()
 }
 // One that's been saved: build it, change it, or let it go.
 function view(e,art=false){
  const i=all.list.findIndex(v=>v.id===e.id);if(i<0)return editor();
  stage.page({title:t('one',i+1),html:'<div class="panel mosaicBoard"><canvas width="1008" height="1008" role="img" aria-label="'+esc(t('one',i+1))+'"></canvas></div><div class="panel gameUsed"><span>'+esc(t('cubes',e.n*e.n/4))+'</span><span>'+esc(t('turns'))+' <b>'+turns(e.px,e.n)+'</b></span></div>'+(kinds(e.px,e.n).length?button('make',t('make'),true):'')+button('change',t('change'))+button('remove',t('remove')),
   on:{back:()=>art?stage.leave():editor(),make:()=>build(e),remove:()=>{
    stage.page({title:t('one',i+1),html:'<div class="panel"><h2>'+esc(t('sure'))+'</h2></div>'+button('no',t('no'),true)+button('yes',t('yes')),on:{back:()=>view(e,art),no:()=>view(e,art),yes:()=>{if(all.drafts[e.n]?.id===e.id)all.drafts[e.n]={...all.drafts[e.n],id:null};save(list=>list.filter(v=>v.id!==e.id||v.px!==e.px));editor()}}})
   },change:()=>{
    // What's on the board now is put away first, so nothing is lost by looking at another.
    all.size=e.n;if(draft().px!==e.px&&draft().px!==blank(e.n)&&!keep())return editor();all.drafts[e.n]={px:e.px,id:e.id};past=[];future=[];save();editor()
   }}});
  thumb(root.document.querySelector('#solo .mosaicBoard canvas'),e)
 }
 if(first)view(first,true);else editor();return {leave(){}}
}
root.CubeDrawTwo=Object.freeze({words,read,join,pictures,numberOf,saved,start});
root.CubeGames?.add({id:'draw',puzzles:['2x2'],tint:{page:'#eef0f7',tile:'#dfe3ee',strong:'#c3cadb'},open,join,short});
})(globalThis);
