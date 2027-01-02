// First-install starters: ordinary saved puzzles, not completed attempts.
// The 3×3 routes use the saved (white up, red front) frame. Other puzzles
// use their own canonical frames. Teaching milestones are checked in tests.
(function(root){
 'use strict';
 const entries={
  '3x3':[
   ["Yellow corners|Corneli melyn|Esquinas amarillas|黄色角块|黄色の角","L' D R D' L D R' D'"],
   ["Yellow cross|Croes felen|Cruz amarilla|黄色十字|黄色の十字","B D R D' R' B'"],
   ["Middle layer|Haen ganol|Capa intermedia|中间层|中段","B' D' B D R D R' D' F' D' F D L D L' D'"]
  ],
  '2x2':[
   ["Last layer|Haen olaf|Última capa|最后一层|最終層","R D R' D R D2 R'"],
   ["First layer|Haen gyntaf|Primera capa|第一层|最初の層","R D R'"],
   ["Mixed corners|Corneli cymysg|Esquinas mezcladas|打乱角块|スクランブルした角","R U' F2 R2 U R' F U2"]
  ],
  pyraminx:[
   ["Last edges|Ymylon olaf|Últimas aristas|最后棱块|最後の辺","R U B U' B' R'"],
   ["Centres and edges|Canolau ac ymylon|Centros y aristas|中心和棱块|中心と辺","R L'"],
   ["Mixed puzzle|Pos cymysg|Puzle mezclado|打乱的金字塔|スクランブルしたパズル","U L' R B' U' L R' b r'"]
  ]
 };
 const languages=['en','cy','es','zh','ja'],lang=l=>Math.max(0,languages.indexOf(String(l||'en').split('-')[0]));
 const text=(s,l)=>s.split('|')[lang(l)],mark='cubeQuest.starters.v1';
 const inverse=route=>route.split(' ').reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
 const models=()=>({'3x3':root.CubeCheck,'2x2':root.CubeGameTwo,pyraminx:root.PyraminxSaved});
 const cache=new Map();
 function list(puzzle){
  const model=models()[puzzle];if(!model||!entries[puzzle])return [];
  if(cache.has(puzzle))return cache.get(puzzle);
  const result=entries[puzzle].map(([words,route],i)=>({id:'starter-v1-'+puzzle+'-'+(i+1),words,route,cube:model.replay(model.solved,route.split(' '))}));
  cache.set(puzzle,result);return result;
 }
 const prefix='cubeQuest.scrambles.2x2.v1.';
 function rows(puzzle){
  try{
   if(puzzle==='3x3')return root.CubeLibrary.list()||[];
   if(puzzle==='pyraminx')return root.PyraminxSaved.shelf(root.localStorage).list();
   const out=[];
   for(let i=0;i<root.localStorage.length;i++){
    const id=root.localStorage.key(i);if(!id?.startsWith(prefix))continue;
    try{const row=JSON.parse(root.localStorage.getItem(id));if(row?.puzzle==='2x2'&&root.CubeGameTwo.check(row.cube).ok)out.push({...row,id});}catch{}
   }
   return out;
  }catch{return [];}
 }
 function match(puzzle,cube){if(typeof cube!=='string')return null;return list(puzzle).find(e=>e.cube===cube||(puzzle!=='3x3'&&root.ScrambleNames?.same(puzzle,e.cube,cube)))||null;}
 const label=(puzzle,cube,language)=>{const e=match(puzzle,cube);return e?text(e.words,language):'';};
 // Never count a saved, viewed or helped puzzle as a completed independent solve.
 // A real time is a completion, not proof of any method; the coach still needs turns.
 function finished(e){return !!(e.mine&&!e.mine.helped||e.real?.length||e.attempts?.some(a=>!a.helped)||e.screen?.some(a=>!a.helped));}
 function pick(puzzle){
  const saved=rows(puzzle);
  for(const starter of list(puzzle)){
   const e=saved.find(row=>match(puzzle,row.cube)?.id===starter.id);
   if(e&&!finished(e))return {...e,kind:puzzle,starter};
  }
  return null;
 }
 const boat=()=>{
  const rows=Array.from({length:18},(_,y)=>Array(18).fill(y>=11?'B':'W'));
  for(const [x,y] of [[14,1],[15,1],[13,2],[14,2],[15,2],[16,2],[13,3],[14,3],[15,3],[16,3],[14,4],[15,4]])rows[y][x]='Y';
  // A hull, but no mast or sail: left for the player to add if they wish.
  for(let x=4;x<=13;x++)rows[9][x]='R';
  for(let x=5;x<=12;x++)rows[10][x]='O';
  for(let x=6;x<=11;x++)rows[11][x]='R';
  for(const [x,y] of [[1,13],[2,13],[3,13],[12,13],[13,13],[14,13],[6,15],[7,15],[8,15],[15,16],[16,16]])rows[y][x]='W';
  return rows.flat().join('');
 };
 function seed(fresh,saveArt,language){
  if(!fresh)return false;
  const s=root.localStorage;
  // Mark before writing. If storage refuses a write, don't resurrect a later
  // deletion or overwrite a user's data trying to finish seeding on reload.
  try{
   if(s.getItem(mark)!==null)return false;
   const at=Date.now();s.setItem(mark,JSON.stringify({at,artName:text('Boat at sea|Cwch ar y môr|Barco en el mar|海上的小船|海のボート',language)}));
   if(s.getItem('cubeQuest.scrambles.v1')===null){
    const three=list('3x3').map((e,i)=>({id:e.id,cube:e.cube,name:text(e.words,language),date:at-i,best:{entered:inverse(e.route)},excluded:-1,attempts:[],scramble:e.route}));
    if(root.CubeLibrary.restore({version:1,entries:three})===false)throw Error('Starter cube storage unavailable');
   }
   if(!rows('2x2').length)for(const [i,e] of list('2x2').entries()){
    const key=prefix+e.id;if(s.getItem(key)===null)s.setItem(key,JSON.stringify({version:1,puzzle:'2x2',cube:e.cube,name:text(e.words,language),date:at-i,scramble:e.route}));
   }
   if(s.getItem(root.PyraminxSaved.key)===null){
    const pyra=list('pyraminx').map((e,i)=>root.PyraminxSaved.clean({id:e.id,cube:e.cube,name:text(e.words,language),date:at-i,scramble:e.route}));
    if(pyra.some(e=>!e))throw Error('Invalid Pyraminx starter');
    s.setItem(root.PyraminxSaved.key,JSON.stringify({version:1,entries:pyra}));
   }
   saveArt(boat(),text('Boat at sea|Cwch ar y môr|Barco en el mar|海上的小船|海のボート',language),at);return true;
  }catch(e){console.error(e);return false;}
 }
 // Only discard untouched entries made by this installation, and only when
 // absent from a validated backup. Call after restore confirmation, before merge.
 // The artwork callbacks keep the ordinary collection/encoding rules in its host.
 function clear(file,{art=[],decodeArt,removeArt}={}){
  const raw=root.localStorage.getItem(mark);if(!raw)return 0;
  let seed;try{seed=JSON.parse(raw)}catch{return 0}
  if(!Number.isSafeInteger(seed?.at))return 0;
  const incoming={'3x3':file.scrambles?.entries||[],'2x2':file.pocketCubes||[],pyraminx:file.puzzles?.pyraminx?.entries||[]};
  if(!Object.values(incoming).every(Array.isArray))throw Error('Invalid starter backup');
  if(file.puzzles?.pyraminx!==undefined)root.PyraminxSaved.parse(file.puzzles.pyraminx);
  let removed=0;
  for(const p of Object.keys(entries))for(const [i,e] of list(p).entries()){
   const id=p==='2x2'?prefix+e.id:e.id,r=rows(p).find(x=>x.id===id);
   if(!r||r.cube!==e.cube||r.date!==seed.at-i||incoming[p].some(x=>x?.cube===e.cube))continue;
   if(r.fav||r.mine||r.part||r.seen||r.real?.length||r.screen?.length||r.attempts?.length||r.setup||r.search||r.excluded>=0)continue;
   if(p==='3x3'&&r.best?.entered?.join(' ')!==inverse(e.route).join(' '))continue;
   if(p==='3x3'){if(!root.CubeLibrary.remove(id))throw Error('Could not remove starter')}
   else if(p==='2x2')root.localStorage.removeItem(id);
   else root.PyraminxSaved.shelf(root.localStorage).remove(id);
   removed++;
  }
  if(decodeArt&&removeArt){
   const kept=art.find(a=>a.time===seed.at&&a.name===seed.artName&&decodeArt(a.code)===boat());
   if(kept&&!(file.designs||[]).some(a=>decodeArt(a.code)===boat())){removeArt(kept);removed++}
  }
  return removed;
 }
 root.CubeStarters=Object.freeze({list,label,match,pick,rows,finished,boat,seed,clear,tryWords:l=>text('Try this cube in My Scrambles|Rho gynnig ar y ciwb hwn yn Fy Nghymysgiadau|Prueba este cubo en Mis mezclas|在我的打乱中尝试这个魔方|マイスクランブルでこのキューブに挑戦',l)});
})(globalThis);
