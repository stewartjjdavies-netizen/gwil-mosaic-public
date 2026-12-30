import {decode} from './model.mjs';
import {fromMoves} from './input.mjs';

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
export function collection(storage){
  function read(){
    const rows=[];let skipped=0;
    for(let i=0;i<storage.length;i++){
      const key=storage.key(i);
      if(!key?.startsWith(prefix))continue;
      const raw=storage.getItem(key);
      try{
        const row=valid(JSON.parse(raw));
        rows.push({...row,key,raw});
      }catch{skipped++}
    }
    rows.sort((a,b)=>b.date-a.date);
    return {rows,skipped};
  }
  function fresh(row){
    if(!row.key.startsWith(prefix)||storage.getItem(row.key)!==row.raw)throw Error('changed');
    return valid(JSON.parse(row.raw));
  }
  function save(name,cube,scramble){
    const row=valid({version:1,puzzle:'2x2',date:Date.now(),cube,name:name.trim(),scramble});
    const key=prefix+Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    if(storage.getItem(key)!==null)throw Error('collision');
    storage.setItem(key,JSON.stringify(row));
  }
  function rename(row,name){
    const updated=valid({...fresh(row),name:name.trim()});
    storage.setItem(row.key,JSON.stringify(updated));
  }
  function remove(row){
    fresh(row);storage.removeItem(row.key);
  }
  return {read,save,rename,remove,fresh};
}
