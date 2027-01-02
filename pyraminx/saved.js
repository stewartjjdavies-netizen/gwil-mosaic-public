// Saved Pyraminxes for My Scrambles, and the checks a backup needs. It has the puzzle's turns in a table, so it's ready at once, without waiting for
// pyraminx/model.mjs. tests/pyraminx-saved.mjs checks the one against the other.
// A cube here is 36 letters in that file's order. It's always kept with the turns that made it from a solved one, and those never change.
(root=>{
'use strict';
const key='cubeQuest.scrambles.pyraminx.v1',solved='YYYYYYYYYBBBBBBBBBRRRRRRRRRGGGGGGGGG',digits='0123456789abcdefghijklmnopqrstuvwxyz';
// Where the sticker that ends up in each place came from.
const from=Object.fromEntries(Object.entries({U:'0123456789abmlnfgqijkvuwopzrstcdexyh',L:'012svt67y9abcdefghi45l3no8qrmkujwxpz',R:'0db3a56g89urcsefxhijklmnopq21t4vw7yz',B:'ij2l45o7803b1de6gh9ckamnfpqrstuvwxyz',
 u:'0123456789abcdnfghijklmwopqrstuvexyz',l:'01234t6789abcdefghij5lmnopqrskuvwxyz',r:'01b3456789arcdefghijklmnopq2stuvwxyz',b:'i123456780abcdefgh9jklmnopqrstuvwxyz'}).map(([m,s])=>[m,[...s].map(c=>digits.indexOf(c))]));
const replay=(cube,turns)=>{for(const m of turns)for(let n=m[1]?2:1;n--;)cube=from[m[0]].map(i=>cube[i]).join('');return cube};
const isTurn=m=>typeof m==='string'&&/^[ULRBulrb]'?$/.test(m),route=(a,most=1000)=>Array.isArray(a)&&a.length>0&&a.length<=most&&a.every(isTurn),undo=turns=>turns.slice().reverse().map(m=>m[1]?m[0]:m+"'");
// Every side one colour, and no two the same. It can be held any way up, and not every make has its colours in the same places.
const done=cube=>/^(?:([YBRG])\1{8}){4}$/.test(cube)&&new Set([cube[0],cube[9],cube[18],cube[27]]).size===4;
const whole=(n,least=0)=>Number.isSafeInteger(n)&&n>=least,nameOf=v=>typeof v==='string'&&v.trim().length>0&&v.trim().length<=48?v.trim():'';
// Times on a real one, oldest first. The fastest is always one of those kept.
function times(list){
 const all=new Map();if(Array.isArray(list))for(const r of list)if(r&&whole(r.at,1)&&whole(r.ms,1))all.set(r.at,{at:r.at,ms:Math.min(r.ms,all.get(r.at)?.ms??Infinity)});
 const out=[...all.values()].sort((a,b)=>a.at-b.at);if(out.length<=100)return out;
 const best=out.reduce((m,r)=>r.ms<m.ms?r:m),late=out.slice(-100);return late.includes(best)?late:[best,...late.slice(1)]
}
// Solves on screen, oldest first: when, how long, how many turns, and whether there was help. The quickest and the shortest are always among those kept.
function plays(list){
 const all=new Map();if(Array.isArray(list))for(const r of list)if(r&&whole(r.at,1)&&whole(r.ms)&&whole(r.moves,1)&&typeof r.helped==='boolean'&&!all.has(r.at))all.set(r.at,{at:r.at,ms:r.ms,moves:r.moves,helped:r.helped});
 const out=[...all.values()].sort((a,b)=>a.at-b.at);if(out.length<=100)return out;
 const alone=out.filter(r=>!r.helped),least=(l,k)=>l.reduce((m,r)=>!m||r[k]<m[k]?r:m,null),must=[...new Set([least(alone.filter(r=>r.ms>0),'ms'),least(alone,'moves')])].filter(Boolean);
 // Those two have their places first, and the newest of the others fill the rest.
 return [...must,...out.filter(r=>!must.includes(r)).slice(must.length-100)].sort((a,b)=>a.at-b.at)
}
const asAttempts=list=>(list||[]).map(r=>({id:'play-'+r.at,kind:'screen',...r}));
const known=v=>!!v&&route(v.turns)&&whole(v.at,1)&&typeof v.helped==='boolean';
// An entry with only what's right about it, or null. `auto` is one the game saved by itself. What's been added to a cube is dropped by itself if it's wrong, and the cube is still good.
function clean(v){
 if(!v||typeof v.id!=='string'||!/^[\w-]{1,80}$/.test(v.id)||!nameOf(v.name)||!whole(v.date)||v.date>864e13||typeof v.cube!=='string'||v.cube.length!==36||typeof v.scramble!=='string')return null;
 const mix=v.scramble.split(' ');if(!route(mix,80)||done(v.cube)||!done(replay(v.cube,undo(mix))))return null;
 const e={id:v.id,name:nameOf(v.name),date:v.date,cube:v.cube,scramble:v.scramble},real=times(v.real),screen=plays(v.screen);
 if(v.auto===true)e.auto=true;
 if(v.fav===true)e.fav=true;
 if(known(v.mine)&&done(replay(v.cube,v.mine.turns)))e.mine={turns:[...v.mine.turns],at:v.mine.at,helped:v.mine.helped};
 if(real.length)e.real=real;
 if(screen.length)e.screen=screen;
 return e
}
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
// `other` is anything in the save that isn't understood. It's kept as it is.
function parse(data){
 const entries=[],other=[];
 if(data===null||data===undefined)return {entries,other};
 if(!plain(data)||data.version!==1||!Array.isArray(data.entries))throw Error('storage');
 for(const v of data.entries){const e=clean(v);if(e&&!entries.some(x=>x.cube===e.cube||x.id===e.id))entries.push(e);else other.push(v)}
 return {entries,other}
}
const uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
// Two in the same moment are still two.
const freshAt=list=>Math.max(Date.now(),(list?.at(-1)?.at||0)+1);
// Two saves as one, for a backup: this device's and the file's. A cube that's here keeps its name, its turns and the player's solution, and only gets what it hasn't got.
function join(mine,theirs){
 let a,b;try{a=parse(mine)}catch{return null}try{b=parse(theirs)}catch{b={entries:[],other:[]}}
 for(const e of b.entries){
  const had=a.entries.find(x=>x.cube===e.cube);
  if(!had){if(a.entries.some(x=>x.id===e.id))e.id=uid();a.entries.push(e);continue}
  if(!e.auto)delete had.auto;if(e.fav)had.fav=true;if(!had.mine&&e.mine)had.mine=e.mine;if(e.real)had.real=times([...had.real||[],...e.real]);if(e.screen)had.screen=plays([...had.screen||[],...e.screen])
 }
 return a.entries.length||a.other.length?{version:1,entries:[...a.entries,...a.other]}:null
}
// The name goes with the puzzle, whatever was written down with it.
const called=(cube,had)=>root.ScrambleNames?.saved('pyraminx',cube)||had,sameOne=(a,b)=>root.ScrambleNames?.same('pyraminx',a,b)??a===b;
// The same calls as two/shelf.mjs. An answer is the shortest there is, and it's replayed before it's believed.
function shelf(storage,worker=()=>new Worker(new URL('pyraminx/worker.mjs',document.baseURI),{type:'module'})){
 const answers=new Map(),failed=new Set();let w=null,queue=Promise.resolve(),skipped=0,working=false,ids=0;
 const read=()=>{let data;try{data=JSON.parse(storage.getItem(key))}catch{throw Error('storage')}const got=parse(data);skipped=got.other.length;return got};
 const write=({entries,other})=>{try{storage.setItem(key,JSON.stringify({version:1,entries:[...entries,...other]}))}catch{throw Error('storage')}};
 const change=(id,fn)=>{const all=read(),e=all.entries.find(e=>e.id===id);if(!e)throw Error('missing');fn(e,all);write(all)};
 const ask=cube=>queue=queue.catch(()=>{}).then(()=>new Promise((ok,no)=>{
  if(done(cube))return ok([]);
  const id=++ids,fail=()=>{w?.terminate();w=null;no(Error('worker'))};
  try{w??=worker()}catch{return fail()}
  w.onerror=w.onmessageerror=fail;
  w.onmessage=({data})=>{if(data?.id!==id||data.kind==='progress')return;const moves=data.answer?.moves;route(moves)&&done(replay(cube,moves))?ok([...moves]):fail()};
  w.postMessage({id,state:cube})
 }));
 const answer=async cube=>{if(!answers.has(cube))answers.set(cube,await ask(cube));return answers.get(cube)};
 return {
  list(){try{return read().entries.map(e=>({...e,name:called(e.cube,e.name),attempts:asAttempts(e.screen)}))}catch{skipped=1;return []}},get skipped(){return skipped>0},
  remove:id=>change(id,(e,all)=>{all.entries=all.entries.filter(x=>x!==e)}),
  favour:(id,on)=>change(id,e=>{if(on)e.fav=true;else delete e.fav}),
  keep:(id,{mine})=>change(id,e=>{if(mine&&known(mine)&&done(replay(e.cube,mine.turns)))e.mine=mine;else throw Error('invalid')}),
  // Both say when, which is what it's known by.
  time(id,ms,when){let at;change(id,e=>{if(!whole(ms,1))throw Error('invalid');at=whole(when,1)&&!e.real?.some(v=>v.at===when)?when:freshAt(e.real);e.real=times([...e.real||[],{at,ms}])});return at},
  // A solve on screen: {ms,moves,helped}.
  play(id,r,when){let at;change(id,e=>{at=whole(when,1)&&!e.screen?.some(v=>v.at===when)?when:freshAt(e.screen);const all=plays([...e.screen||[],{at,helped:false,...r}]);if(all.length===(e.screen||[]).length&&all.length<100)throw Error('invalid');e.screen=all});return at},
  // Saves one that may already be here, perhaps held another way, and says which it is. `scramble` is the turns that made it. `auto` is one the game saves by itself,
  // and it becomes the player's own once they save it too.
  add(cube,scramble,{auto}={}){
   const all=read(),had=all.entries.find(e=>sameOne(e.cube,cube));if(had){if(!auto&&had.auto){delete had.auto;write(all)}return had.id}
   const e=clean({id:uid(),name:called(cube,'Pyraminx'),date:Date.now(),cube,scramble,...auto?{auto}:{}});if(!e)throw Error('invalid');
   all.entries.push(e);write(all);return e.id
  },
  // Takes one solve away again, by when it was done: {play}, {real} or {mine}.
  take:(id,{play,real,mine})=>change(id,e=>{
   for(const [k,at] of [['screen',play],['real',real]])if(at&&e[k]){e[k]=e[k].filter(v=>v.at!==at);if(!e[k].length)delete e[k]}
   if(mine&&e.mine?.at===mine)delete e.mine
  }),
  // Turns that make one whose colours were put in by hand. Some random ones come first, so that backwards they aren't the shortest answer.
  async mixFor(cube){
   const best=await answer(cube);
   // Enough of them that the shortest way on is seldom just to turn them back.
   for(let tries=0;tries<60;tries++){
    const start=[];while(start.length<8){const m='ULRB'[Math.random()*4|0];if(m!==start.at(-1)?.[0])start.push(m+(Math.random()<.5?"'":''))}
    const rest=await ask(replay(cube,start)),all=[...start,...rest];if(all.length<best.length+3||start.at(-1)[0]===rest[0]?.[0])continue;
    return undo(all).join(' ')
   }
   throw Error('worker')
  },
  moves:cube=>answers.get(cube),after:replay,answer,prepare:()=>Promise.resolve(null),
  // Everything saved, and `more` if the page shows some that aren't.
  async work(ready,more=[]){
   if(working)return;
   const left=[...this.list().map(e=>e.cube),...more].filter(c=>!answers.has(c)&&!failed.has(c));if(!left.length)return;
   working=true;for(const c of left)try{await answer(c)}catch{failed.add(c)}working=false;ready()
  },
  close(){w?.terminate();w=null}
 }
}
// Which colours face the player and go underneath before the turns are made.
const hold=e=>{const was=replay(e.cube,undo(e.scramble.split(' ')));return {front:was[27],down:was[0]}};
root.PyraminxSaved=Object.freeze({key,solved,from,replay,done,undo,clean,parse,join,shelf,hold,plays,asAttempts,freshAt})
})(globalThis);
