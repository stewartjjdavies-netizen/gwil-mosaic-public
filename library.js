// My Scrambles · load after cube-check.js. All positions and routes use the original URFDLB hold.
(function(root){
'use strict';
const key='cubeQuest.scrambles.v1', mounts=new WeakMap();
const catalog=[
  ['tronto','2019-06-15','FMC 2019',1,'Sebastiano Tronto','FMC2019','https://www.youtube.com/watch?v=I0yjjwxonEE',
   "R' U' F D2 L2 F R2 U2 R2 B D2 L B2 D' B2 L' R' B D2 B U2 L U2 R' U' F",
   "D2 F' U2 D2 F' L2 D R2 D F B2 R' L2 F' U' D"],
  ['ashfield','2024-06-23','Ashfield Summer Challenge 2024',2,'Aedan Bryant · Levi Gibson','AshfieldSummerChallenge2024','https://github.com/kusano/fmc_optimal',
   "R' U' F L F' R2 F2 L' R' D2 R2 B R' F' D B L2 D2 B2 D2 R' U' F",
   "D' F B2 R' B2 L2 F2 R' F R F2 U2 L' U2 R D'"],
  ['brown','2024-10-26',"Rubik’s UK Championship FMC 2024",3,'Jacob Sherwen Brown','RubiksUKChampionshipFMC2024','https://www.speedsolving.com/reconstructions/jacob-sherwen-brown-16-moves-fmc-wr.37274/',
   "R' U' F U F R F' L' R' F2 R' U2 F2 R D2 B U L2 U R D U2 R' U' F",
   "U L D2 F' U2 F2 R' D2 L' U L R F2 L2 R D2"],
  ['raciti','2026-11-21','FMC Italy 2026',3,'Riccardo Raciti','FMCItaly2026','https://www.speedsolving.com/reconstructions/riccardo-raciti-16-moves-fmc-wr.41734/',
   "R' U' F L2 D' L2 B2 L2 D2 L2 F' R2 B U2 D L D' F' D L R' F2 D' R' U' F",
   "B2 D R2 U2 L2 F2 B2 L' D L U D2 R U D' B"]
];
const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(s);
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const date=n=>integer(n,1,8640000000000000);
const nameOf=s=>typeof s==='string'?Array.from(s.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ').trim()).slice(0,60).join(''):'';
const validCube=c=>typeof c==='string'&&CubeCheck.check(c).ok;
const copy=x=>JSON.parse(JSON.stringify(x));
function inverse(moves){
 return moves.slice().reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
}
function verified(cube,entered){
 if(!Array.isArray(entered)||entered.length>512||!CubeCheck.solves(cube,entered))return null;
 const setup=inverse(entered);
 return CubeCheck.replay(CubeCheck.solved,setup)===cube?entered.slice():null;
}
// Keep the original route even if the solver's preferred hold is unavailable during backup.
function route(cube,answer){
 const entered=verified(cube,answer?.entered);
 if(!entered)return null;
 const {hold,moves}=answer;
 if(root.CubeSolve?.held&&hold&&/^[URFDLB]$/.test(hold.U)&&/^[URFDLB]$/.test(hold.F)&&
    Array.isArray(moves)&&moves.length===entered.length){
  try{
   if(CubeCheck.solves(CubeSolve.held(cube,hold),moves))
    return {entered,moves:moves.slice(),hold:{U:hold.U,F:hold.F}}
  }catch{} // Invalid orientation data is recoverable using entered.
 }
 return {entered,moves:entered.slice(),hold:{U:'U',F:'F'}}
}
// WCA 4d1: white up, green front. The game's frame is white up, red front.
const toGame=text=>text.replace(/[FRBL]/g,f=>({F:'L',R:'F',B:'R',L:'B'})[f]);
const toWca=text=>text.replace(/[FRBL]/g,f=>({L:'F',F:'R',R:'B',B:'L'})[f]);
function readMoves(text){
 if(typeof text!=='string'||text.length>4096)return {error:'limit'};
 const tokens=text.trim().replace(/[‘’′]/g,"'").split(/\s+/);
 if(tokens.length>512)return {error:'limit'};
 const bad=tokens.findIndex(m=>!/^[URFDLB](?:2|')?$/.test(m));
 if(bad>=0)return {error:'badTurn',at:bad+1,token:tokens[bad].slice(0,24)};
 const scramble=toGame(tokens.join(' ')),cube=CubeCheck.replay(CubeCheck.solved,scramble);
 return cube===CubeCheck.solved?{error:'stillSolved'}:{scramble,cube,count:tokens.length}
}
function famous(){
 if(!collection)collection=catalog.map(([slug,day,event,number,people,competition,source,scramble,solution])=>{
  scramble=toGame(scramble);solution=toGame(solution);
  const cube=CubeCheck.replay(CubeCheck.solved,scramble);
  const best=route(cube,{entered:solution.split(' ')});
  if(best?.entered.length!==16)throw Error('Invalid competition route');
  return {id:'record-'+slug,slug,day,event,number,people,competition,source,scramble,cube,best,
   builtIn:true,date:Date.parse(day),name:translate('en')(slug),excluded:15,attempts:[]};
 });
 return collection
}
let collection,lastError=null;
function attempt(a){
 if(!a||!validId(a.id)||!date(a.at)||!integer(a.ms,0,Number.MAX_SAFE_INTEGER)||
    !['race','screen'].includes(a.kind)||typeof a.helped!=='boolean')return null;
 const base={id:a.id,at:a.at,ms:a.ms,kind:a.kind,helped:a.helped};
 if(a.kind==='screen')return integer(a.moves,0,1000000)?{...base,moves:a.moves}:null;
 if(![true,false,null].includes(a.won)||!integer(a.target,1,Number.MAX_SAFE_INTEGER))return null;
 return {...base,won:Math.floor(a.ms/10)===Math.floor(a.target/10)?null:a.won,target:a.target}
}
// `scramble` is what the player typed or a competition used. `setup` is turns we worked out for them, checked not to
// give the best answer away. Whichever a cube gets first is its set-up for good, even if a shorter answer turns up: someone may have written it down.
function combine(entry,other){
 if(!entry.scramble&&!entry.setup){
  if(other.scramble)entry.scramble=other.scramble;
  else if(other.setup)entry.setup=other.setup
 }
 entry.seen=!!(entry.seen||other.seen);
 const ids=new Set(entry.attempts.map(a=>a.id));
 for(const a of other.attempts)if(!ids.has(a.id)){entry.attempts.push(a);ids.add(a.id)}
 if(other.best&&(!entry.best||other.best.entered.length<entry.best.entered.length))entry.best=other.best;
 const bound=Math.max(entry.excluded,other.excluded);
 entry.excluded=entry.best&&bound<entry.best.entered.length?bound:-1;
 // A completed length and its old partial work must never coexist.
 if(entry.search&&!checkpointFor(entry,entry.search))delete entry.search;
 if(!needs18(entry))delete entry.allow18
}
function bound(best,n){
 return best&&integer(n,-1,best.entered.length-1)?n:-1
}
// Only the next unproven length has a resumable mask. The worker checks
// its engine version before using it. Never accept these fields from backups.
function checkpointFor(e,p){
 if(!e.best||!p||p.length!==e.excluded+1||p.length<12||p.length>=e.best.entered.length||
    !integer(p.way,0,1)||typeof p.engine!=='string'||!p.engine.length||p.engine.length>128||
    typeof p.done!=='string'||!/^[0-9a-f]{81}$/.test(p.done))return null;
 return {length:p.length,done:p.done,way:p.way,engine:p.engine}
}
function sameSearch(e,source){
 return e&&e.id===source.id&&e.cube===source.cube&&e.date===source.date&&
   e.excluded===source.excluded&&e.best&&e.best.entered.length===source.best?.entered?.length
}
// Permission is local to this saved cube, even before its first section finishes.
const needs18=e=>e.excluded===17&&e.best?.entered.length>18;
function allow18(source){
 return update(source.id,e=>{
  if(!sameSearch(e,source)||!needs18(e))throw Error('missing');
  e.allow18=true;return true
 })
}
function checkpoint(source,partial,ms){
 const {entries}=read(),e=entries.find(row=>row.id===source.id);
 if(!sameSearch(e,source))throw Error('missing');
 const next=checkpointFor(e,partial);
 if((partial&&!next)||!integer(ms,0,Number.MAX_SAFE_INTEGER))throw Error('invalid');
 if(next){
  const prev=e.search;
  if(prev&&prev.engine===next.engine&&prev.way===next.way)
   next.done=Array.from(next.done,(h,i)=>(parseInt(h,16)|parseInt(prev.done[i],16)).toString(16)).join('');
  e.search=next
 }else if(source.search&&source.search.engine===e.search?.engine){
  // Discard an incompatible engine's mask, never another tab's newer one.
  delete e.search
 }
 e.searchMs=Math.max(ms,e.searchMs||0);
 write(entries);return true
}
// Imports can provide replayable solutions, never a proof that shorter ones are impossible.
function parse(data,local){
 if(!data||data.version!==1||!Array.isArray(data.entries))throw Error('damaged');
 const map=new Map(),personal=new Map();let skipped=0;
 for(const row of data.entries){
  if(!row||!validId(row.id)||!validCube(row.cube)||!Array.isArray(row.attempts)){skipped++;continue}
  const fixed=famous().find(f=>f.id===row.id),name=nameOf(row.name);
  if(fixed?fixed.cube!==row.cube:row.id.startsWith('record-')||!name||!date(row.date)){skipped++;continue}
  const best=fixed?null:route(row.cube,row.best);
  const e={id:row.id,cube:row.cube,name:fixed?'':name,date:fixed?0:row.date,best,
   seen:row.seen===true,excluded:local?bound(best,row.excluded):-1,attempts:[]};
  if(local&&best){
   if(row.allow18===true&&needs18(e))e.allow18=true;
   const pending=checkpointFor(e,row.search);
   if(pending)e.search=pending;
   if(integer(row.searchMs,1,Number.MAX_SAFE_INTEGER))e.searchMs=row.searchMs
  }
  if(!fixed&&row.scramble!==undefined){
   const setup=typeof row.scramble==='string'&&row.scramble.length<=4096?readMoves(toWca(row.scramble)):{};
   if(setup.cube===e.cube)e.scramble=setup.scramble;
   else skipped++
  }
  // Anything wrong with a set-up just means working out another.
  const setup=!fixed&&!e.scramble&&setupFor(e.cube,row.setup,local?null:best);
  if(setup)e.setup=setup;
  if(!fixed&&row.best&&!best)skipped++;
  const seen=new Set();
  for(const item of row.attempts){
   const a=attempt(item);
   if(!a){skipped++;continue}
   if(!seen.has(a.id)){seen.add(a.id);e.attempts.push(a)}
  }
  const prev=map.get(e.id)||(!fixed&&personal.get(e.cube));
  if(!prev){map.set(e.id,e);if(!fixed)personal.set(e.cube,e)}
  else if(prev.cube===e.cube)combine(prev,e);
  else skipped++
 }
 return {entries:[...map.values()],skipped}
}
// Turns that make this cube, tidied, or undefined. New ones must be longer than the best answer. Once kept, they only have to make the cube.
function setupFor(cube,moves,best){
 if(typeof moves!=='string'||moves.length>400)return;
 const turns=readMoves(toWca(moves));
 if(turns.cube===cube&&!(best&&turns.count<=best.entered.length))return turns.scramble
}
function read(){
 let raw;
 try{raw=root.localStorage.getItem(key)}catch{throw Error('storage')}
 if(raw===null)return {entries:[],skipped:0};
 let data;try{data=JSON.parse(raw)}catch{throw Error('damaged')}
 return parse(data,true)
}
function write(entries){
 const json=JSON.stringify({version:1,entries});
 try{root.localStorage.setItem(key,json)}catch{throw Error('storage')}
}
function backup(){
 const {entries}=read();
 for(const e of entries){delete e.search;delete e.searchMs;delete e.allow18}
 return entries.length?{version:1,entries}:undefined
}
function validate(data){
 if(data===undefined)return true;
 try{const {entries,skipped}=parse(data,false);return !skipped||entries.length>0}catch{return false}
}
function restore(data){
 if(data===undefined)return {added:0,attempts:0,skipped:0};
 const parsed=parse(data,false),entries=read().entries,byId=new Map(entries.map(e=>[e.id,e]));
 const personal=new Map(entries.filter(e=>!e.id.startsWith('record-')).map(e=>[e.cube,e]));
 let {skipped}=parsed,added=0,attempts=0;
 for(const e of parsed.entries){
  const fixed=e.id.startsWith('record-');
  const prev=byId.get(e.id)||(!fixed&&personal.get(e.cube));
  if(!prev){
   entries.push(e);if(!fixed)added++;
   attempts+=e.attempts.length;
  }else if(prev.cube!==e.cube)skipped++;
  else{
   const n=prev.attempts.length;combine(prev,e);attempts+=prev.attempts.length-n
  }
 }
 if(parsed.entries.length)write(entries);
 return {added,attempts,skipped}
}
// A typed scramble starts with only its own reverse for an answer. That's no target until the solver has looked at it.
const untested=e=>!!e.scramble&&!!e.best&&e.excluded<0&&inverse(e.scramble.split(' ')).join(' ')===e.best.entered.join(' ');
function list(){
 const {entries,skipped}=read();
 return {saved:entries.filter(e=>!e.id.startsWith('record-')).map(e=>({...e,builtIn:false,untested:untested(e)})).sort((a,b)=>b.date-a.date),
  records:famous().map(f=>({...copy(f),seen:!!entries.find(e=>e.id===f.id)?.seen,attempts:entries.find(e=>e.id===f.id)?.attempts||[]})),skipped}
}
function get(id){
 const {saved,records}=list();
 return saved.find(e=>e.id===id)||records.find(e=>e.id===id)||null
}
function update(id,fn){
 const {entries}=read(),fixed=famous().find(f=>f.id===id);
 let e=entries.find(e=>e.id===id);
 if(!e&&fixed){e={id,cube:fixed.cube,name:'',date:0,best:null,excluded:-1,attempts:[]};entries.push(e)}
 if(!e)throw Error('missing');
 const result=fn(e,entries,!!fixed);
 write(entries);return result
}
function seen(id){
 return update(id,e=>{e.seen=true;return true})
}
// Help with a cube counts however it was put in, so find it by its colours. Nothing to do if it isn't saved.
function seenCube(cube){
 const ids=[...read().entries,...famous()].filter(e=>e.cube===cube).map(e=>e.id);
 for(const id of new Set(ids))seen(id);
 return ids.length>0
}
function record(id,data){
 if(!data||typeof data.ms!=='number'||data.ms<0)throw Error('invalid');
 const a=attempt({...data,id:data.id??uid(),at:data.at??Date.now(),ms:Math.round(data.ms),helped:data.helped??false});
 if(!a)throw Error('invalid');
 return update(id,e=>{
  const prior=e.attempts.find(x=>x.id===a.id);
  if(prior)return prior;
  a.helped=a.helped||!!e.seen;
  e.attempts.push(a);return a
 })
}
// Keeps turns that make this cube, unless it already has some.
function prepared(id,moves){
 return update(id,(e,_,fixed)=>{
  const setup=!fixed&&!e.scramble&&!e.setup&&setupFor(e.cube,moves,e.best);
  if(!setup)throw Error('invalid');
  e.setup=setup;return true
 })
}
function rename(id,name){
 return update(id,(e,_,fixed)=>{
  if(fixed||!nameOf(name))throw Error('invalid');
  e.name=nameOf(name);return e.name
 })
}
function remove(id){
 const removed=update(id,(e,entries,fixed)=>{
  if(fixed)throw Error('invalid');
  entries.splice(entries.indexOf(e),1);return true
 });
 // Also clear any residue from the standalone search preview.
 try{root.localStorage.removeItem('cubeQuest.shortest.v1.'+id)}catch{}
 return removed
}
function add({cube,name,best,excluded,language='en',progress},setup){
 if(!validCube(cube))throw Error('invalid');
 const entries=read().entries;
 const answer=route(cube,best),seen=entries.find(e=>e.cube===cube&&!e.id.startsWith('record-'));
 const incoming={seen:false,best:answer,excluded:bound(answer,excluded),attempts:[]};
 if(setup?.cube===cube)incoming.scramble=setup.scramble;
 // A late worker result must never recreate a deleted cube. Commit the
 // new answer/bound, time and removal of finished bits in one write.
 if(progress){
  if(!sameSearch(seen,progress.source))throw Error('missing');
  if(!answer||!integer(progress.ms,0,Number.MAX_SAFE_INTEGER))throw Error('invalid');
  seen.searchMs=Math.max(progress.ms,seen.searchMs||0);
  delete seen.search
 }
 if(seen){combine(seen,incoming);write(entries);return seen.id}
 const fixed=famous().find(f=>f.cube===cube);
 if(fixed)return fixed.id;
 const label=nameOf(name)||translate(language)('untitled')+' '+(entries.filter(e=>!e.id.startsWith('record-')).length+1);
 const e={id:uid(),cube,name:label,date:Date.now(),...incoming};
 entries.push(e);write(entries);return e.id
}
function safe(fn){
 return (...args)=>{
  lastError=null;
  try{return fn(...args)}catch(err){
   lastError=['storage','damaged','missing'].includes(err.message)?err.message:'invalid';return null
  }
 }
}
// English, Welsh, Spanish, Simplified Chinese, Japanese.
const strings={
 untitled:'Scramble|Cymysgiad|Mezcla|打乱|スクランブル',
 won:'Won|Ennill|Victoria|胜|勝ち',
 lost:'Lost|Colli|Derrota|负|負け',
 draw:'Draw|Cyfartal|Empate|平局|引き分け',
 enterMoves:'Type or paste moves|Teipio neu ludo troadau|Escribir o pegar movimientos|输入或粘贴转动步骤|手順を入力・貼り付け',
 frame:'Start solved. White on top, green in front (WCA).|Dechreua gyda chiwb wedi’i ddatrys. Gwyn ar ben, gwyrdd o dy flaen (WCA).|Empieza con el cubo resuelto. Blanco arriba y verde al frente (WCA).|从还原状态开始，白色朝上，绿色朝前（WCA）。|完成状態から白を上、緑を手前にします（WCA）。',
 syntax:"Use U R F D L B with spaces. Add ' for anticlockwise or 2 for a half turn.|Defnyddia U R F D L B gyda bylchau. Ychwanega ' am dro gwrthglocwedd neu 2 am hanner tro.|Usa U R F D L B con espacios. Añade ' para girar en sentido antihorario o 2 para media vuelta.|用空格分隔 U R F D L B。加 ' 表示逆时针，2 表示半圈。|U R F D L B を空白で区切ります。逆時計回りは '、半回転は 2 を付けます。",
 badTurn:'Check move|Gwiria dro rhif|Revisa el movimiento|请检查步骤|手順を確認',
 limit:'Up to 512 moves and 4096 characters|Hyd at 512 tro a 4096 nod|Hasta 512 movimientos y 4096 caracteres|最多512步，4096个字符|512手、4096文字まで',
 stillSolved:'These moves leave the cube solved.|Mae’r ciwb yn dal wedi’i ddatrys.|El cubo sigue resuelto.|魔方仍为还原状态。|この手順では完成状態に戻ります。',
 setupText:'Scramble moves (WCA)|Troadau cymysgu (WCA)|Mezcla (WCA)|打乱步骤（WCA）|スクランブル（WCA）',
 exists:'Already saved|Wedi’i gadw eisoes|Ya guardado|已保存|保存済み',
 title:'My scrambles|Fy Nghymysgiadau|Mis mezclas|我的打乱|マイスクランブル',
 mine:'Saved|Wedi’u cadw|Guardadas|已保存|保存済み',
 famous:'Match the record|Cyfartala’r record|Iguala el récord|挑战纪录|記録に挑戦',
 intro:'Four scrambles. Five record holders. Can you solve one in 16 moves?|Pedwar cymysgiad. Pum deiliad record. Elli di ddatrys un mewn 16 tro?|Cuatro mezclas. Cinco plusmarquistas. ¿Puedes resolver una en 16 movimientos?|四个打乱，五位纪录保持者。你能用16步还原其中一个吗？|4つのスクランブルと5人の記録保持者。16手で解けるかな？',
 empty:'Save your first scramble|Cadwa dy gymysgiad cyntaf|Guarda tu primera mezcla|保存第一个打乱|最初のスクランブルを保存',
 hint:'Scan a cube or enter its colours in My Cube. Once you’ve checked it, give it a name and save it here.|Sgania giwb neu rho’r lliwiau yn Fy Nghiwb. Ar ôl gwirio, rho enw iddo a’i gadw yma.|Escanea un cubo o introduce sus colores en Mi cubo. Compruébalo, ponle un nombre y guárdalo aquí.|在“我的魔方”中扫描魔方或输入颜色。确认后命名并保存。|マイキューブでスキャンするか色を入力し、確認して名前を付けて保存しよう。',
 back:'Back|Yn ôl|Volver|返回|戻る',
 exit:'Back to My Cube|Yn ôl i Fy Nghiwb|Volver a Mi cubo|返回我的魔方|マイキューブに戻る',
 name:'Name your scramble|Rho enw i dy gymysgiad|Nombre de la mezcla|为打乱命名|スクランブルの名前',
 save:'Save|Cadw|Guardar|保存|保存',
 rename:'Rename|Ailenwi|Cambiar nombre|重命名|名前を変更',
 delete:'Delete|Dileu|Eliminar|删除|削除',
 sure:'Delete this scramble and all its practice records?|Dileu’r cymysgiad hwn a’i holl gofnodion ymarfer?|¿Eliminar esta mezcla y todos sus registros de práctica?|删除此打乱及其所有练习记录？|このスクランブルとすべての練習記録を削除しますか？',
 cancel:'Cancel|Canslo|Cancelar|取消|キャンセル',
 play:'Solve on screen|Datrys ar y sgrin|Resolver en pantalla|在屏幕上还原|画面で解く',
 teach:'Teach me on this cube|Dysgu fi ar y ciwb hwn|Enséñame con este cubo|用这个魔方教我|このキューブで教えて',
 race:'Race the computer|Rasio’r cyfrifiadur|Competir con el ordenador|与电脑比赛|コンピューターと対決',
 setUp:'Set up on your cube|Paratoi dy giwb|Preparar tu cubo|在实物魔方上复现|実物のキューブで再現',
 search:'Find the shortest|Dod o hyd i’r byrraf|Buscar la más corta|寻找最短解|最短手順を探す',
 minimum18:'At least 18|O leiaf 18|Al menos 18|至少 18 步|最低でも18手',
 resumeSearch:'Resume search|Ailddechrau chwilio|Reanudar búsqueda|继续搜索|探索を再開',
 solve:'Show solution|Dangos yr ateb|Ver solución|查看解法|解法を見る',
 moves:'Moves|Troion|Movimientos|步数|手数',
 best:'Best found|Gorau hyd yma|Mejor hallada|目前最短|最良手数',
 shortest:'Proven shortest|Lleiafswm wedi’i brofi|Mínimo demostrado|已证明最短|最短と証明済み',
 final:'Final · attempt|Rownd derfynol · cynnig|Final · intento|决赛 · 第几次尝试|決勝・試技',
 tronto:'The Original 16|Yr 16 Wreiddiol|Los primeros 16|首次16步|初の16手',
 ashfield:'Double Trouble|Her Ddwbl|Reto doble|双人同创纪录|ダブルチャレンジ',
 brown:'The British 16|Yr 16 Brydeinig|Los 16 británicos|英国16步|英国の16手',
 raciti:'Third Time Lucky|Trydydd Cynnig Lwcus|A la tercera va la vencida|第三次的好运|三度目の正直',
 stats:'Practice records|Cofnodion ymarfer|Registros de práctica|练习记录|練習記録',
 attempts:'Attempts|Cynigion|Intentos|尝试次数|試技数',
 assisted:'With help|Gyda help|Con ayuda|有提示|ヒントあり',
 fastest:'Fastest|Cyflymaf|Más rápido|最快|最速',
 fewest:'Fewest moves|Lleiaf o droion|Menos movimientos|最少步数|最少手数',
 noattempts:'Your times and moves will appear here.|Bydd dy amseroedd a dy droion yn ymddangos yma.|Aquí verás tus tiempos y movimientos.|你的用时和步数会显示在这里。|タイムと手数がここに表示されます。',
 original:'Competition scramble|Cymysgiad y gystadleuaeth|Mezcla de competición|比赛打乱|大会のスクランブル',
 source:'Scramble source|Ffynhonnell y cymysgiad|Fuente de la mezcla|打乱来源|スクランブルの出典',
 storage:'Couldn’t save or access your scrambles. Check free space and storage permissions.|Methu cadw neu agor dy gymysgiadau. Gwiria’r lle rhydd a’r hawliau storio.|No se pudo guardar o leer. Comprueba el espacio y los permisos.|无法保存或读取。请检查空间和存储权限。|保存または読み込みができません。空き容量と権限を確認してください。',
 damaged:'Can’t read this library. Your saved data hasn’t been overwritten.|Methu darllen y llyfrgell. Nid yw dy ddata wedi’i drosysgrifo.|No se puede leer la colección. Tus datos siguen intactos.|无法读取。已保存的数据未被覆盖。|読み込めません。保存データは上書きされていません。',
 skipped:'Some damaged records were skipped.|Hepgorwyd rhai cofnodion diffygiol.|Se omitieron registros dañados.|已跳过损坏的记录。|破損した記録を飛ばしました。',
 missing:'This scramble is no longer saved.|Nid yw’r cymysgiad hwn wedi’i gadw bellach.|Esta mezcla ya no está guardada.|此打乱已被删除。|このスクランブルは削除されました。',
 invalid:'Couldn’t verify this result.|Methu gwirio’r canlyniad hwn.|No se pudo verificar el resultado.|无法验证此结果。|この結果を確認できませんでした。',
 retry:'Try again|Rho gynnig arall arni|Reintentar|重试|再試行'
};
function translate(language){
 const index=Math.max(0,['en','cy','es','zh','ja'].indexOf(language.split('-')[0]));
 return key=>(strings[key]||strings.invalid).split('|')[index]
}
const notice='This information is based on competition results owned and maintained by the World Cube Association, published at https://worldcubeassociation.org/results as of December 29, 2026.';
const style=`
:host{display:block;color:#142c44;font:500 16px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
*{box-sizing:border-box}
main{max-width:560px;margin:auto;padding:4px 2px 20px}
h1,h2,p{margin:0}h1{font-size:clamp(22px,6vw,30px);line-height:1.15;letter-spacing:-.035em}h2{font-size:18px}
textarea{width:100%;resize:vertical;font-family:monospace}.entry{width:100%}.sample{max-width:124px;margin:auto}.panel{min-width:0;grid-template-columns:minmax(0,1fr)}
button,input,textarea{font:inherit;color:inherit;min-height:46px;min-width:0;border:1px solid #b3cbd4;background:white;border-radius:14px;padding:10px 12px}
button{font-weight:750;cursor:pointer;touch-action:manipulation}
button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #1568bb;outline-offset:2px}
button:active{transform:translateY(1px)}
nav,.row,.head{display:flex;gap:8px;align-items:center}.head{justify-content:space-between;margin:4px 0 12px}
nav{padding:4px;border-radius:17px;background:#dcece9;margin-bottom:14px;gap:3px}
nav button{flex:1;align-self:stretch;background:transparent;border:0;font-size:14px;padding:7px}
nav [aria-pressed=true]{background:#143650;color:white;border-radius:13px}
.card,.panel{display:grid;gap:10px;background:white;border:1px solid #bed5da;border-radius:18px;padding:13px;margin:10px 0;box-shadow:0 3px 0 #13344d12}
.card{width:100%;grid-template-columns:minmax(54px,24%) 1fr auto;align-items:center;text-align:left;padding:10px;gap:9px}
.card:hover{border-color:#097355}.card strong{display:block;font-size:17px;line-height:1.25}
.meta,small{display:block;color:#426074;font-size:13px;font-weight:550;margin:3px 0}
.tag{display:inline-block;background:#e0f6e9;color:#075840;font-weight:750;font-size:13px;border-radius:8px;padding:4px 7px;margin-top:5px}
canvas{display:block;width:100%;aspect-ratio:1}
.hero{background:#e8f7f1;grid-template-columns:minmax(76px,32%) 1fr;align-items:center}
.arrow{font-size:25px;color:#0b6a59}.row{flex-wrap:wrap}.row>*{flex:1}
.actions{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0}
.primary{background:#ffe252;box-shadow:0 3px #142c44;border:2px solid #142c44;margin-bottom:3px}
.actions .primary,.actions .wide{grid-column:1/-1}
.link{background:none;border:none;font-size:14px;padding:7px 4px;color:#075e54}.danger,.error{color:#922833}
.stats{font-size:14px;display:grid;gap:6px}.stat{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-variant-numeric:tabular-nums}
details{border-top:1px solid #d2e4e6;padding:8px 0}summary{cursor:pointer;font-weight:700;padding:6px 0}
a{color:#085c75}input{width:100%}.empty{text-align:center;padding:20px 14px}.note{padding:8px 2px;font-size:13px;color:#405970}
@media(max-width:355px){.actions{grid-template-columns:1fr}.panel{padding:11px}.card strong{font-size:16px}}
`;
// A static preview when mounted outside the game. U has B above, R has F on the left.
function preview(c,cube){
 const ctx=c.getContext('2d'),colors={U:'#fff',R:'#1665cc',F:'#e72843',D:'#ffdf24',L:'#0ba062',B:'#ff811c'};
 ctx.scale(c.width/200,c.height/200);
 function side(start,x,y,dx,dy,ex,ey){
  for(let j=0;j<9;j++){
   const u=j%3,v=Math.floor(j/3);
   ctx.beginPath();
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]])ctx.lineTo(x+(u+a)*dx+(v+b)*ex,y+(u+a)*dy+(v+b)*ey);
   ctx.closePath();ctx.fillStyle=colors[cube[start+j]];ctx.fill();
   ctx.strokeStyle='#142c44';ctx.lineWidth=4;ctx.lineJoin='round';ctx.stroke()
  }
 }
 side(0,100,10,28,12,-28,12);side(18,16,46,28,12,0,34);side(9,100,82,28,-12,0,34)
}
function time(ms){
 const s=Math.floor(ms/1000);
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+'.'+String(Math.floor(ms/10)%100).padStart(2,'0')
}
function mount(host,options={}){
 mounts.get(host)?.close();
 const language=typeof options.language==='function'?options.language():options.language||'en',t=translate(language);
 const shell=document.createElement('div'),view=shell.attachShadow({mode:'open'});
 shell.lang=language;host.replaceChildren(shell);
 function el(parent,tag,text,cls){
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  parent.append(node);return node
 }
 el(view,'style',style);
 const main=el(view,'main');main.tabIndex=-1;
 let screen=null;
 let selected=options.open,tab=selected?.startsWith('record-')?'records':'saved',closed=false;
 const dateText=(value,day=false)=>new Date(value).toLocaleDateString(language,{day:'numeric',month:'short',year:'numeric',...(day?{timeZone:'UTC'}:{})});
 function message(key){
  const alert=el(main,'p',t(key),'error');alert.setAttribute('role','alert');main.prepend(alert)
 }
 function button(parent,label,fn,cls){
  const b=el(parent,'button',t(label),cls);b.type='button';b.dataset.action=label;
  b.onclick=()=>{if(!closed)try{fn()}catch(err){message(err.message)}};
  return b
 }
 function picture(parent,cube){
  const c=el(parent,'canvas');c.width=c.height=264;c.setAttribute('aria-hidden','true');
  if(options.paint)options.paint(c,cube,undefined,0,{yaw:.54-Math.PI/2,pitch:.42});
  else preview(c,cube)
 }
 const label=e=>e.slug?t(e.slug):e.name;
 function info(parent,e){
  if(e.slug)el(parent,'small',e.people);
  el(parent,'small',e.day?dateText(e.day,true):dateText(e.date));
  if(e.best&&!e.untested){
   const n=e.best.entered.length;
   el(parent,'span',t(e.slug?'moves':e.excluded===n-1?'shortest':'best')+' · '+n,'tag')
  }
 }
 function heading(title,back){
  const row=el(main,'div',null,'head');
  if(back)button(row,'back',()=>{selected=null;refresh()},'link');
  el(row,'h1',title)
 }
 function enterMoves(){
  main.replaceChildren();heading(t('enterMoves'),true);
  const form=el(main,'form',null,'panel');el(form,'strong',t('frame'));el(form,'small',t('syntax'));
  const moves=el(form,'textarea');moves.rows=3;moves.placeholder="R L' U2 F";moves.required=true;
  moves.spellcheck=false;moves.autocapitalize='characters';moves.setAttribute('aria-label',t('enterMoves'));
  const status=el(form,'div');status.setAttribute('aria-live','polite');
  const name=el(form,'input');name.placeholder=t('name');name.maxLength=60;name.pattern='.*\\S.*';name.required=true;name.setAttribute('aria-label',t('name'));
  const save=el(form,'button',t('save'),'primary');save.type='submit';
  function check(){
   const result=readMoves(moves.value);status.replaceChildren();
   save.disabled=!!result.error;
   if(!moves.value.trim())return;
   if(result.error){
    el(status,'p',t(result.error)+(result.at?' '+result.at+' · '+result.token:''),'error');return
   }
   picture(el(status,'div',null,'sample'),result.cube);
   const existing=dataMatch(result.cube);
   name.hidden=!!existing;name.required=!existing;
   save.textContent=existing?t('exists')+' · '+label(existing):t('save');
   return result
  }
  const data=list(),dataMatch=cube=>data.saved.find(e=>e.cube===cube)||data.records.find(e=>e.cube===cube);
  moves.oninput=check;check();moves.focus();
  form.onsubmit=ev=>{
   ev.preventDefault();const setup=check();
   if(!setup||(!name.hidden&&!nameOf(name.value)))return;
   try{
    const entered=inverse(setup.scramble.split(' '));
    selected=add({cube:setup.cube,name:name.value,best:{entered},language},setup);
    if(options.taught?.(setup.cube))seen(selected);
    tab=selected.startsWith('record-')?'records':'saved';refresh();main.focus()
   }catch(err){message(err.message)}
  }
 }
 function showList(data){
  heading(t('title'));
  const nav=el(main,'nav');nav.setAttribute('aria-label',t('title'));
  for(const [k,v] of [['mine','saved'],['famous','records']]){
   const b=button(nav,k,()=>{tab=v;refresh();view.querySelector('[data-action="'+k+'"]').focus()});
   b.setAttribute('aria-pressed',String(tab===v))
  }
  if(tab==='saved')button(main,'enterMoves',enterMoves,'primary entry');
  if(tab==='records')el(main,'p',t('intro'));
  else if(!data.saved.length){
   const panel=el(main,'div',null,'panel empty');el(panel,'h2',t('empty'));el(panel,'p',t('hint'));
   button(panel,'famous',()=>{tab='records';refresh()},'primary')
  }
  for(const e of data[tab]){
   const card=el(main,'button',null,'card');card.type='button';card.dataset.id=e.id;
   picture(card,e.cube);const body=el(card,'span');el(body,'strong',label(e));info(body,e);
   if(e.attempts.length)el(body,'small',t('attempts')+' · '+e.attempts.length);
   el(card,'span','›','arrow').setAttribute('aria-hidden','true');
   card.onclick=()=>{selected=e.id;refresh();main.focus()}
  }
  if(tab==='records')el(main,'p',notice,'note');
  if(options.onClose)button(main,'exit',()=>{close();options.onClose()},'link')
 }
 function stats(e){
  const box=el(main,'div',null,'panel stats');
  el(box,'h2',t('stats'));
  if(!e.attempts.length){el(box,'p',t('noattempts'));return}
  for(const mode of ['play','race']){
   const all=e.attempts.filter(a=>a.kind===(mode==='play'?'screen':'race'));
   if(!all.length)continue;
   const clean=all.filter(a=>!a.helped);
   el(box,'strong',t(mode));
   function line(title,value){
    const row=el(box,'div',null,'stat');el(row,'span',t(title));el(row,'b',value)
   }
   line('attempts',all.length);
   if(clean.length){
    // The clock runs from the first turn, so a solve in one turn has no time.
    const timed=clean.filter(a=>a.ms>0);
    if(timed.length)line('fastest',time(timed.reduce((m,a)=>Math.min(m,a.ms),Infinity)));
    if(mode==='play')line('fewest',clean.reduce((m,a)=>Math.min(m,a.moves),Infinity))
   }
   if(all.length>clean.length)line('assisted',all.length-clean.length);
   const history=el(box,'details');el(history,'summary',t('attempts')+' · '+all.length);
   for(const a of all.sort((a,b)=>b.at-a.at)){
    el(history,'small',[dateText(a.at),a.ms>0?time(a.ms):'',mode==='race'?t(a.won===null?'draw':a.won?'won':'lost')+' · '+time(a.target):t('moves')+' '+a.moves,a.helped?t('assisted'):''].filter(Boolean).join(' · '))
   }
  }
 }
 function manage(e){
  const panel=el(main,'div',null,'panel');
  const row=el(panel,'div',null,'row');
  button(row,'rename',()=>{
   panel.replaceChildren();
   const form=el(panel,'form'),input=el(form,'input');input.value=e.name;input.maxLength=60;
   input.setAttribute('aria-label',t('name'));input.required=true;
   const actions=el(form,'div',null,'row');
   el(actions,'button',t('save'),'primary').type='submit';button(actions,'cancel',refresh);
   form.onsubmit=ev=>{ev.preventDefault();try{rename(e.id,input.value);refresh()}catch(err){message(err.message)}};
   input.focus();input.select()
  },'link');
  button(row,'delete',()=>{
   panel.replaceChildren();el(panel,'p',t('sure'));
   const actions=el(panel,'div',null,'row');
   button(actions,'cancel',refresh).focus();
   button(actions,'delete',()=>{remove(e.id);selected=null;refresh()},'danger')
  },'link danger')
 }
 function detail(e){
  main.dataset.entry=e.id;
  heading(t(tab==='records'?'famous':'title'),true);
  const hero=el(main,'div',null,'panel hero');picture(hero,e.cube);
  const desc=el(hero,'div');el(desc,'h2',label(e));info(desc,e);
  if(needs18(e))el(desc,'small',t('minimum18'));
  if(e.slug){
   el(main,'strong',e.event);el(main,'small',t('final')+' '+e.number)
  }
  const buttons=el(main,'div',null,'actions');
  for(const k of ['play','race','setUp','teach','solve'])if(options[k])button(buttons,k,()=>options[k]({...copy(e),name:label(e)}),k==='play'?'primary':['teach','solve'].includes(k)?'wide':'');
  if(!e.builtIn&&e.best&&e.excluded<e.best.entered.length-1&&options.search&&root.CubeShortest){
   const b=button(buttons,e.search||e.searchMs||needs18(e)?'resumeSearch':'search',()=>{
    screen=root.CubeShortest.mount(main,{entry:e,language,search:options.search,onClose:()=>{
     screen=null;refresh();main.focus()
    }});
    main.focus()
   },'wide');
   b.dataset.action='search'
  }
  stats(e);
  const place=el(main,'div'),showSetup=setup=>{
   const d=el(place,'details');el(d,'summary',t(e.slug?'original':'setupText'));el(d,'small',t('frame'));
   const text=el(d,'textarea');text.readOnly=true;text.rows=3;text.value=toWca(setup);
   text.setAttribute('aria-label',t('setupText'));text.onclick=()=>text.select()
   if(e.slug)for(const [url,text] of [['https://www.worldcubeassociation.org/competitions/'+e.competition,e.event],[e.source,t('source')]]){
    const a=el(el(d,'p'),'a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer'
   }
  };
  if(e.scramble||e.setup)showSetup(e.scramble||e.setup);
  else options.prepare?.(copy(e)).then(list=>{if(list&&!closed&&place.isConnected)showSetup(list.join(' '))});
  if(e.slug)el(main,'p',notice,'note');else manage(e)
 }
 function refresh(){
  if(closed)return;
  screen?.close();screen=null;
  main.replaceChildren();delete main.dataset.entry;
  let data;
  try{data=list()}catch(err){
   heading(t('title'));message(err.message);button(main,'retry',refresh);
   if(options.onClose)button(main,'exit',()=>{close();options.onClose()});
   return
  }
  const e=data[tab].find(x=>x.id===selected);
  if(e)detail(e);else{selected=null;showList(data)}
  if(data.skipped)message('skipped');

 }
 function changed(ev){
  if(ev.key!==key&&ev.key!==null)return;
  if(screen){
   // A set-up or a different saved cube can change while we are searching.
   const current=root.CubeLibrary.get(selected);
   if(current&&screen.matches(current))return
  }
  refresh()
 }
 function close(){
  if(closed)return;
  screen?.close();screen=null;
  closed=true;root.removeEventListener('storage',changed);shell.remove();mounts.delete(host)
 }
 const api=Object.freeze({close,refresh});
 mounts.set(host,api);root.addEventListener('storage',changed);refresh();
 if(options.enterMoves&&!selected&&!main.querySelector('[role=alert]'))enterMoves();
 return api
}
root.CubeLibrary=Object.freeze({
 mount,allow18:safe(allow18),checkpoint:safe(checkpoint),add:safe(data=>add(data)),get:safe(get),record:safe(record),seen:safe(seen),seenCube:safe(seenCube),prepared:safe(prepared),backup,validate,
 restore:data=>safe(restore)(data)??false,
 get lastError(){return lastError}
});
})(globalThis);
