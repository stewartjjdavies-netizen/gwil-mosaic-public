// Mosaics for the 2×2. Each cube is four stickers of the picture, made on any side of it. The 3×3's pictures, drafts and records are in quest.js and index.html,
// and nothing here writes to them. The large pictures are the 3×3's own, read as they are. An 18×18 is 36 of those and 81 of these.
// Any four stickers can be made on a solved 2×2 in four turns or fewer: docs/two-mosaic-feasibility.mjs has the proof, and tests/mosaic-two.mjs checks it here.
(root=>{
'use strict';
const words={title:'Mosaics|Mosaigau|Mosaicos|马赛克|モザイク',intro:'Build a picture out of 2×2s, four stickers at a time.|Adeilada lun o giwbiau 2×2, pedwar sticer ar y tro.|Construye un dibujo con cubos 2×2, cuatro pegatinas cada vez.|用二阶魔方拼出图画，每次四个贴纸。|2×2で絵を作ろう。1個で4マス分だよ。',
 small:'Small|Bach|Pequeño|小|小',medium:'Medium|Canolig|Mediano|中|中',large:'Large|Mawr|Grande|大|大',cubes:'{0} cubes|{0} ciwb|{0} cubos|{0} 个魔方|{0}個',carry:'Carry on|Cario ymlaen|Continuar|继续|続ける',start:'Start|Dechrau|Empezar|开始|はじめる',
 tap:'Tap a cube to make it. The pale ones are still to do.|Tapia giwb i’w wneud. Mae’r rhai golau ar ôl i’w gwneud.|Toca un cubo para hacerlo. Los pálidos aún faltan.|点一个魔方来完成它。浅色的还没做。|キューブをタップして作ろう。うすい色はまだのもの。',
 nextCube:'Next cube|Y ciwb nesaf|Siguiente cubo|下一个魔方|次のキューブ',picture:'Back to the picture|Yn ôl at y llun|Volver al dibujo|返回图画|絵にもどる',pictures:'Choose a picture|Dewis llun|Elegir un dibujo|选择图画|絵をえらぶ',again:'Build it again|Ei adeiladu eto|Construirlo otra vez|再拼一次|もう一度作る',
 make:'Make this on any side of the cube. Any way round is fine.|Gwna hwn ar unrhyw ochr o’r ciwb. Mae unrhyw ffordd i fyny’n iawn.|Haz esto en cualquier cara del cubo. Vale en cualquier posición.|在魔方的任意一面做出这个图案，方向不限。|キューブのどこかの面に、これを作ろう。向きは自由だよ。',
 moves:'Moves|Symudiadau|Movimientos|步数|手数',fewest:'Fewest|Lleiaf|Mínimo|最少|最少',undo:'Undo is free.|Mae dadwneud am ddim.|Deshacer es gratis.|撤销不计步数。|元に戻しても手数は増えない。',show:'Show me the turns|Dangos y troeon|Enséñame los giros|演示步骤|手順を見る',now:'Now you try it.|Dy dro di nawr.|Ahora te toca a ti.|现在你来试试。|今度は自分でやってみよう。',try:'Try it|Rho gynnig arni|Probar|试试|やってみる',
 yes:'That’s it!|Dyna fe!|¡Eso es!|就是这样！|できた！',perfect:'Fewest turns!|Y nifer lleiaf o droeon!|¡El mínimo de giros!|最少步数！|最少の手数！',filled:'It fills {0} cubes in the picture.|Mae’n llenwi {0} ciwb yn y llun.|Completa {0} cubos del dibujo.|它填好了图画中的 {0} 个魔方。|絵の中の{0}個がうまった。',
 done:'You built it!|Rwyt ti wedi’i adeiladu!|¡Lo has construido!|拼好了！|完成！',total:'You made every different cube in {0} turns. The fewest possible is {1}.|Gwnest ti bob ciwb gwahanol mewn {0} tro. Y lleiaf posib yw {1}.|Hiciste cada cubo distinto en {0} giros. El mínimo posible es {1}.|每个不同的魔方共用了 {0} 步，最少可以是 {1} 步。|ちがうキューブを全部、合計{0}手で作った。最少は{1}手。',
 storage:'Progress couldn’t be saved on this device.|Doedd dim modd cadw’r cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進み具合を保存できませんでした。',
 own:'My drawing {0}|Fy llun {0}|Mi dibujo {0}|我的画作 {0}|自分の絵 {0}',
 world:'World map|Map o’r byd|Mapamundi|世界地图|世界地図',heart:'Heart|Calon|Corazón|爱心|ハート',smile:'Smile|Gwên|Sonrisa|笑脸|スマイル',flower:'Flower|Blodyn|Flor|花|花',fish:'Fish|Pysgodyn|Pez|鱼|さかな',house:'House|Tŷ|Casa|房子|家',mushroom:'Mushroom|Madarch|Seta|蘑菇|きのこ',rocket:'Rocket|Roced|Cohete|火箭|ロケット',rainbow:'Rainbow|Enfys|Arcoíris|彩虹|にじ',tree:'Tree|Coeden|Árbol|圣诞树|ツリー',duck:'Duck|Hwyaden|Pato|鸭子|あひる',cat:'Cat|Cath|Gato|猫|ねこ'};
const languages=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const art={
 6:{heart:'WRWWRW RRRRRR RRRRRR WRRRRW WWRRWW WWWWWW',smile:'BYYYYB YBYYBY YYYYYY YRYYRY YYRRYY BYYYYB',flower:'WWRRWW WRYYRW WRYYRW WWRRWW WGGGGW WWGGWW',fish:'BBOOBB OBOOOB OOOOWO OOOOOO OBOOOB BBOOBB',house:'BBRRBB BRRRRB RRRRRR YYYYYY YBYYOY YYYYOY',mushroom:'WRRRRW RRWWRR RWRRWR RRRRRR WYYYYW WYYYYW'},
 12:{heart:'WWWWWWWWWWWW WWRRRWWRRRWW WRRRRRRRRRRW WRWWRRRRRRRW WRWRRRRRRRRW WRRRRRRRRRRW WRRRRRRRRRRW WWRRRRRRRRWW WWWRRRRRRWWW WWWWRRRRWWWW WWWWWRRWWWWW WWWWWWWWWWWW',
  rocket:'BBBBBRRBBBBB BBBBRRRRBBBB BBBBWWWWBBBB BBBWWWWWWBBB BBBWWBBWWBBB BBBWWBBWWBBB BBBWWWWWWBBB BBRWWWWWWRBB BRRWWWWWWRRB BRRBWWWWBRRB BRBBBOOBBBRB BBBBBYYBBBBB',
  rainbow:'WWWWWWWWWWWW WWWWRRRRWWWW WWRROOOORRWW WRROOYYOORRW WROOYYYYOORW RROYYGGYYORR ROOYGGGGYOOR ROYYGBBGYYOR ROYGGBBGGYOR ROYGBBBBGYOR ROYGBWWBGYOR ROYGBWWBGYOR',
  tree:'BBBBBYYBBBBB BBBBBGGBBBBB BBBBGGGGBBBB BBBBGRGGBBBB BBBGGGGGGBBB BBBBGGGGBBBB BBBGGGOGGBBB BBGGRGGGGGBB BBBGGGGGGBBB BBGGGGGRGGBB BGGGOGGGGGGB BBBBBRRBBBBB',
  duck:'BBBBBBBBBBBB BBBYYYYBBBBB BBBYYYYYBBBB BBBYBYYYBBBB BOOYYYYYBBBB BBOYYYYYBBBB BBBBYYYBBBYB BBBYYYYYYYYB BBYYYYYYYYYB BBYYYWWWYYYB BBBYYYYYYYBB GGGGGGGGGGGG',
  world:'BBBBWWBBBBBB OOOBWWBBGGGB OOOBBRRGGGGG BOOBBRRGGGGB BOBBBRBGGGBG BOBBYYYGBGBB BBGBYYYBBBGB BBGGBBYYBBBB BBBGBBYBBOOB BBBGBBBBBOOB BBBGBBBBBBBB BWWWWBWWWWWB',
  cat:'GGGGGGGGGGGG GOGGGGGGGGOG GOOGGGGGGOOG GOOOOOOOOOOG GOOOOOOOOOOG GOWBOOOOWBOG GOOOOOOOOOOG GOOOORROOOOG GOOWWRRWWOOG GOOOWWWWOOOG GGOOOOOOOOGG GGGGGGGGGGGG'}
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
// A picture as cubes. With `row`, the ones that haven't been made are pale.
function drawOn(canvas,px,n,row,paint){
  const c=canvas.getContext('2d'),w=canvas.width,cell=w/n,gap=Math.max(.5,cell*.03);c.clearRect(0,0,w,w);c.fillStyle='#fff';c.fillRect(0,0,w,w);
  for(let k=0;k<n*n/4;k++){
   const s=piece(px,n,k),on=!row||plain(s)||row[same(s)],x=k%(n/2)*2*cell,y=Math.floor(k/(n/2))*2*cell;c.globalAlpha=1;
   if(on){c.fillStyle='#191b20';c.fillRect(x+gap,y+gap,2*cell-2*gap,2*cell-2*gap)}
   c.globalAlpha=on?1:.26;[...s].forEach((v,i)=>{c.fillStyle=!on&&v==='W'?'#9ca3af':paint[v];c.fillRect(x+i%2*cell+2*gap,y+(i>>1)*cell+2*gap,cell-4*gap+(i%2?0:gap),cell-4*gap+(i<2?gap:0))})
  }
  c.globalAlpha=1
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
 function choose(){
  board=null;const now=all.now&&standing(all.now,all),on={back:()=>stage.leave(),carry:()=>picture(all.now)},shelf=pictures(size),list=Object.keys(shelf);
  sizes.forEach(([n])=>{on['size'+n]=()=>{size=n;choose()}});list.forEach((k,i)=>{on['pic'+i]=()=>picture(size+':'+k)});
  stage.page({title:t('title')+' · 2×2',html:panel('<p>'+esc(t('intro'))+'</p>')+(now&&now.done<now.count?'<button type="button" class="action questStart" data-act="carry">'+esc(t('carry')+' · '+nameOf(all.now)+' · '+now.done+' / '+now.count)+'</button>':'')+
    '<div class="mosaicSizes" role="group">'+sizes.map(([n,k])=>'<button type="button" class="button" data-act="size'+n+'" aria-pressed="'+(n===size)+'"><b>'+esc(t(k))+'</b><small>'+esc(t('cubes',n*n/4))+'</small></button>').join('')+'</div>'+
    '<div class="mosaicShelf">'+list.map((k,i)=>{const s=all.pics[size+':'+k]?standing(size+':'+k,all):{};return '<button type="button" class="button" data-act="pic'+i+'"><canvas width="216" height="216" aria-hidden="true"></canvas><b>'+esc(nameOf(size+':'+k))+'</b><small>'+(s.begun?(s.done===s.count?'✓':s.done+' / '+s.count):'')+'</small></button>'}).join('')+'</div>'+warn(),on});
  // There are hundreds of the large ones, so each is drawn as it comes near the screen.
  const shown=[...root.document.querySelectorAll('#solo .mosaicShelf canvas')],n=size,one=c=>draw(c,shelf[list[shown.indexOf(c)]],n);
  if(!root.IntersectionObserver)return shown.forEach(one);
  const near=new root.IntersectionObserver(seen=>{for(const e of seen)if(e.isIntersecting){near.unobserve(e.target);one(e.target)}},{rootMargin:'600px'});shown.forEach(c=>near.observe(c))
 }
 const nextOf=s=>s.list.findIndex(k=>!plain(k)&&!s.row[k]);
 function picture(id){
  board=null;const px=pixelsOf(id);if(!px)return choose();
  if(all.now!==id){all.now=id;save()}const [n]=split(id),s=standing(id,all),next=nextOf(s),over=next<0,kinds=[...new Set(s.list.filter(k=>!plain(k)))],used=over?kinds.reduce((a,k)=>a+s.row[k],0):0,least=over?kinds.reduce((a,k)=>a+best.get(k).length,0):0;
  stage.page({title:nameOf(id),html:'<div class="panel gameUsed"><span><b>'+esc(nameOf(id))+'</b></span><span role="status"><b>'+s.done+' / '+s.count+'</b></span></div><div class="panel mosaicBoard"><canvas width="1008" height="1008" role="img" aria-label="'+esc(nameOf(id)+' '+s.done+' / '+s.count)+'"></canvas></div>'+
    (over?panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(t('total',used,least))+'</p>')+stage.shareButton:'<p class="gameNote">'+esc(t('tap'))+'</p>'+button('next',t(s.begun?'nextCube':'start'),true))+warn()+button('choose',t('pictures'),over),
   on:{back:choose,choose,next:()=>cube(id,next,px),share:b=>stage.card({title:t('title'),caption:nameOf(id)+' · 2×2 · '+s.count+' / '+s.count,name:'mosaic-2x2',picture:el('.mosaicBoard canvas'),label:t('done'),moves:used,fewest:least},b.nextElementSibling)}});
  const c=el('.mosaicBoard canvas');draw(c,px,n,s.row);
  c.onclick=e=>{const r=c.getBoundingClientRect(),at=v=>Math.min(n/2-1,Math.max(0,Math.floor(v*n/2))),k=at((e.clientY-r.top)/r.height)*n/2+at((e.clientX-r.left)/r.width);if(!plain(s.list[k]))cube(id,k,px)}
 }
 const goal=s=>'<div class="panel gameTarget mosaicGoal"><svg style="width:92px;height:92px" viewBox="0 0 100 100" role="img" aria-label="'+esc([...s].join(' '))+'"><rect width="100" height="100" rx="9" fill="#191b20"/>'+[...s].map((c,i)=>'<rect x="'+(6+i%2*46)+'" y="'+(6+(i>>1)*46)+'" width="42" height="42" rx="6" fill="'+paint[c]+'"/>').join('')+'</svg><p>'+esc(t('make'))+'</p></div>';
 function cube(id,k,px){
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
 const first=wanted;wanted='';if(first&&pixelsOf(first)){size=split(first)[0];picture(first)}else choose();return {leave(){board=null}}
}
// One to open at next time, for Draw.
let wanted='';const start=id=>{wanted=id};
root.CubeMosaicTwo=Object.freeze({start,draw:drawOn,words,art,read,join,ways,same,plain,pieces,sidesOf,note,pictures});
// The Pyraminx's are in games/mosaic-pyraminx.js, as part of the same game.
const pyra=()=>root.CubeMosaicPyraminx;
root.CubeGames?.add({id:'mosaics',puzzles:['2x2',...pyra()?['pyraminx']:[]],tint:{page:'#eef0f7',tile:'#dfe3ee',strong:'#c3cadb'},open:stage=>stage.puzzle==='pyraminx'?pyra().open(stage):open(stage),join:(a,b,puzzle)=>puzzle==='pyraminx'?pyra().join(a,b):join(a,b)});
})(globalThis);
