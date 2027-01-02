// The saved 2×2 cubes, for the My Scrambles page in library.js. Each one is found by its own storage key.
import {replay,faces,solved} from './model.mjs';
import {completed,verified} from './input.mjs';
import {collection,makes,times,plays} from './saves.mjs';

// The name goes with the cube, whatever was written down with it.
const nameOf=(cube,had)=>globalThis.ScrambleNames?.saved('2x2',cube)||had,sameCube=(a,b)=>globalThis.ScrambleNames?.same('2x2',a,b)??a===b;
const inverse=list=>list.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'"),quarters=m=>m[1]==='2'?2:m[1]?3:1;
function tidy(list){
  const out=[];
  for(const m of list){
    if(out.at(-1)?.[0]!==m[0]){out.push(m);continue}
    const n=(quarters(out.pop())+quarters(m))%4;if(n)out.push(m[0]+['','','2',"'"][n]);
  }
  return out;
}
export function shelf(storage,worker=()=>new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'})){
  const store=collection(storage),known=new Map(),failed=new Set();let w,queue=Promise.resolve(),found=null,working=false;
  // One at a time. An answer is replayed before it's believed.
  const ask=cube=>queue=queue.catch(()=>{}).then(()=>new Promise((ok,no)=>{
    if(completed(cube))return ok([]);
    w??=worker();
    w.onmessage=({data})=>verified(cube,data?.moves)?ok(data.moves):no(Error('answer'));
    w.onerror=w.onmessageerror=()=>{w?.terminate();w=null;no(Error('worker'))};
    w.postMessage(cube);
  }));
  const rows=()=>{try{found=store.read()}catch{found={rows:[],skipped:0}}return found.rows},row=id=>{const r=rows().find(r=>r.key===id);if(!r)throw Error('missing');return r};
  // The library's own words for what went wrong.
  const safely=fn=>{try{return fn()}catch(e){throw Error(['missing','changed'].includes(e.message)?'missing':'storage')}};
  // Turns that make this cube from a solved one. A few random turns come first, so that read backwards it isn't the shortest answer.
  // Once it has some they never change.
  const made=new Map();
  async function mixFor(cube){
    const best=await ask(cube);
    for(let tries=0;tries<20;tries++){
      // The far corner never moves, here or in an answer, so one that began white on top and green in front still makes the same one held the same way.
      const start=[];while(start.length<6){const m='URF'[Math.random()*3|0]+['',"'",'2'][Math.random()*3|0];if(m[0]!==start.at(-1)?.[0])start.push(m)}
      const on=replay(cube,start),rest=await ask(on),end=replay(on,rest);
      // The end is a solved cube, held some way or other. Call each side by its colour, and the turns fit one held the usual way.
      const list=inverse(tidy([...start,...rest])).map(m=>end[4*faces.indexOf(m[0])]+m.slice(1));
      if(list.length>=best.length+3&&makes(list,cube))return list;
    }
    return null;
  }
  async function setup(id){
    const had=r=>(r.scramble||r.setup)?.match(/[URFDLB]['2]?/g),r=row(id);if(had(r))return had(r);
    const list=await mixFor(r.cube);if(!list)return null;
    const now=row(id);if(had(now))return had(now);
    store.change(now,{setup:list.join(' ')});return list;
  }
  return {
    // The cube these turns make, held with white on top and green in front.
    from:moves=>replay(solved,moves),after:(cube,moves)=>replay(cube,moves),
    list:()=>rows().map(({key,raw,...r})=>({...r,name:nameOf(r.cube,r.name),id:key,attempts:(r.screen||[]).map(v=>({id:'play-'+v.at,kind:'screen',...v}))})),
    get skipped(){return (found?.skipped||0)>0},
    remove:id=>safely(()=>store.remove(row(id))),
    favour:(id,on)=>safely(()=>store.change(row(id),{fav:on?true:null})),
    // `when` is for one that wasn't just now.
    time:(id,ms,when)=>safely(()=>{const r=row(id),at=when&&!r.real?.some(v=>v.at===when)?when:Math.max(Date.now(),(r.real?.at(-1)?.at||0)+1);store.change(r,{real:times([...r.real||[],{at,ms}])});return at}),
    // A solve on screen: {ms,moves,helped}. Two in the same moment are still two.
    play:(id,v,when)=>safely(()=>{const r=row(id),had=r.screen||[],at=Number.isSafeInteger(when)&&when>0&&!had.some(v=>v.at===when)?when:Math.max(Date.now(),(had.at(-1)?.at||0)+1),all=plays([...had,{at,helped:false,...v}]);if(all.length===had.length&&all.length<100)throw Error('storage');store.change(r,{screen:all});return at}),
    keep:(id,more)=>safely(()=>store.change(row(id),more)),
    // Saves a cube that may already be here, perhaps held another way, and says which one it is. `auto` is one the game saves by itself, and it
    // becomes the player's own once they save it too. `setup` is turns that were shown for making it.
    add:(cube,scramble,{auto,setup}={})=>safely(()=>{
      const old=rows().find(r=>sameCube(r.cube,cube));if(old){if(!auto&&old.auto)store.change(old,{auto:null});return old.key}
      return store.save(nameOf(cube,'2×2'),cube,scramble,{...auto?{auto:true}:{},...setup?{setup}:{}});
    }),
    // Takes one solve away again, by when it was done: {play}, {real} or {mine}.
    take:(id,{play,real,mine})=>safely(()=>{
      const r=row(id),less=(list,at)=>{const left=(list||[]).filter(v=>v.at!==at);return left.length?left:null};
      store.change(r,{...play?{screen:less(r.screen,play)}:{},...real?{real:less(r.real,real)}:{},...mine&&r.mine?.at===mine?{mine:null}:{}});
    }),
    moves:cube=>known.get(cube),
    answer:async cube=>{if(!known.has(cube))known.set(cube,await ask(cube));return known.get(cube)},
    mixFor,
    prepare:id=>{if(!made.has(id))made.set(id,setup(id).catch(()=>null).finally(()=>made.delete(id)));return made.get(id)},
    // Works out the answer to every cube that hasn't had one yet, and to `more` if the page shows some that aren't saved, then says so once.
    work:async(done,more=[])=>{
      if(working)return;
      const left=[...new Set([...rows().map(r=>r.cube),...more])].filter(c=>!known.has(c)&&!failed.has(c));if(!left.length)return;
      working=true;
      for(const cube of left)try{known.set(cube,await ask(cube))}catch{failed.add(cube)}
      working=false;done();
    },
    close:()=>{w?.terminate();w=null}
  };
}
