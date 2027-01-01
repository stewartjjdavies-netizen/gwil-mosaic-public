import {decode} from './model.mjs';
import {fromMoves,completed} from './input.mjs';
import {replay} from './model.mjs';

// One local key per entry. Another tab saving a different cube cannot
// replace the whole collection. Never read the contents of other keys.
const prefix='cubeQuest.scrambles.2x2.v1.';
function valid(row){
  if(!row||row.version!==1||row.puzzle!=='2x2'||typeof row.name!=='string'||
     !row.name.trim()||row.name.length>48||!Number.isSafeInteger(row.date)||row.date<0||
     row.date>8640000000000000)throw Error('record');
  decode(row.cube);
  if(row.scramble!==undefined&&(typeof row.scramble!=='string'||fromMoves(row.scramble)!==row.cube))throw Error('scramble');
  return row;
}
const turns=v=>Array.isArray(v)&&v.length>0&&v.length<=1000&&v.every(m=>typeof m==='string'&&/^[URFDLB]['2]?$/.test(m));
const known=v=>!!v&&turns(v.turns)&&Number.isSafeInteger(v.at)&&v.at>0&&typeof v.helped==='boolean';
// Times on a real one, oldest first. The fastest is always one of those kept.
export function times(list){
  const good=n=>Number.isSafeInteger(n)&&n>0,all=new Map();
  if(Array.isArray(list))for(const r of list)if(r&&good(r.at)&&good(r.ms))all.set(r.at,{at:r.at,ms:Math.min(r.ms,all.get(r.at)?.ms??Infinity)});
  const out=[...all.values()].sort((a,b)=>a.at-b.at);if(out.length<=100)return out;
  const best=out.reduce((m,r)=>r.ms<m.ms?r:m),late=out.slice(-100);return late.includes(best)?late:[best,...late.slice(1)];
}
// Solves on screen, oldest first: when, how long, how many turns, and whether there was help. The quickest and the shortest are always among those kept.
export function plays(list){
  const good=(n,least=0)=>Number.isSafeInteger(n)&&n>=least,all=new Map();
  if(Array.isArray(list))for(const r of list)if(r&&good(r.at,1)&&good(r.ms)&&good(r.moves,1)&&typeof r.helped==='boolean'&&!all.has(r.at))all.set(r.at,{at:r.at,ms:r.ms,moves:r.moves,helped:r.helped});
  const out=[...all.values()].sort((a,b)=>a.at-b.at);if(out.length<=100)return out;
  const alone=out.filter(r=>!r.helped),least=(l,k)=>l.reduce((m,r)=>!m||r[k]<m[k]?r:m,null),must=[...new Set([least(alone.filter(r=>r.ms>0),'ms'),least(alone,'moves')])].filter(Boolean);
  // Those two have their places first, and the newest of the others fill the rest.
  return [...must,...out.filter(r=>!must.includes(r)).slice(must.length-100)].sort((a,b)=>a.at-b.at);
}
// What's been added to a cube since: a heart, solves on screen, times on a real one, the player's own solution or as much of it as they've done, and the turns worked out to set it
// up. Any of these that isn't right is left out, and the cube is still good. quest.js has the same checks, for backups.
export function extras(row){
  const out={},{fav,mine,part,setup}=row;
  if(fav===true)out.fav=true;
  if(known(mine)&&completed(replay(row.cube,mine.turns)))out.mine={turns:[...mine.turns],at:mine.at,helped:mine.helped};
  if(known(part)&&Number.isSafeInteger(part.ms)&&part.ms>=0&&!completed(replay(row.cube,part.turns)))out.part={turns:[...part.turns],at:part.at,helped:part.helped,ms:part.ms};
  const real=times(row.real);if(real.length)out.real=real;
  const screen=plays(row.screen);if(screen.length)out.screen=screen;
  if(typeof setup==='string'&&setup.length<=400&&turns(setup.split(' '))&&makes(setup.split(' '),row.cube))out.setup=setup;
  return out;
}
// Whether these turns, from a solved cube with white on top and green in front, make this one. It may need turning over to match.
export function makes(list,cube){
  const spins=['','x','x2',"x'",'z',"z'"].flatMap(a=>['','y','y2',"y'"].map(b=>(a+' '+b).trim())),made=fromMoves(list.join(' '));
  return spins.some(s=>replay(made,s)===cube);
}
export function collection(storage){
  function read(){
    const rows=[];let skipped=0;
    for(let i=0;i<storage.length;i++){
      const key=storage.key(i);
      if(!key?.startsWith(prefix))continue;
      const raw=storage.getItem(key);
      try{
        const row=valid(JSON.parse(raw));
        const {version,puzzle,date,cube,name,scramble}=row;
        rows.push({version,puzzle,date,cube,name,scramble,...extras(row),key,raw});
      }catch{skipped++}
    }
    rows.sort((a,b)=>b.date-a.date);
    return {rows,skipped};
  }
  function fresh(row){
    if(!row.key.startsWith(prefix)||storage.getItem(row.key)!==row.raw)throw Error('changed');
    return valid(JSON.parse(row.raw));
  }
  function save(name,cube,scramble,more={}){
    const row=valid({version:1,puzzle:'2x2',date:Date.now(),cube,name:name.trim(),scramble,...more});
    const key=prefix+Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    if(storage.getItem(key)!==null)throw Error('collision');
    storage.setItem(key,JSON.stringify(row));return key;
  }
  // Changes one or more of the extras. `null` takes one away.
  function change(row,more){
    const updated=valid({...fresh(row),...more});
    for(const k of Object.keys(more))if(more[k]===null)delete updated[k];
    storage.setItem(row.key,JSON.stringify(updated));
  }
  function rename(row,name){
    const updated=valid({...fresh(row),name:name.trim()});
    storage.setItem(row.key,JSON.stringify(updated));
  }
  function remove(row){
    fresh(row);storage.removeItem(row.key);
  }
  return {read,save,rename,change,remove,fresh};
}
