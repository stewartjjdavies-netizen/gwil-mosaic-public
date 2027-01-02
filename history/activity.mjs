// Separate, dormant history. No game or lesson calls this module yet.
// Call ready() before starting a run, keep its UUID with the run, and do not clear
// its finished state until append returns "committed" or durably "pending".
export const databaseName='cubeQuest.activity.v1';
export const pendingPrefix=databaseName+':pending:';
const kinds=['game','practice'],puzzles=['3x3','2x2','pyraminx'];
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const integer=x=>Number.isSafeInteger(x)&&x>=0;
const label=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/.test(x);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const fail=code=>Object.assign(new Error(code),{code});
const insist=(ok,code='invalid-record')=>{if(!ok)throw fail(code)};
const known=(v,keys,optional=[])=>object(v)&&keys.every(k=>own(v,k))&&Object.keys(v).every(k=>keys.includes(k)||optional.includes(k));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const keyOf=(kind,r)=>kind+':'+r.id;
const ordered=(a,b)=>b.at-a.at||(a.id<b.id?1:a.id>b.id?-1:0);
const code=e=>e?.code&&typeof e.code==='string'?e.code:e?.name||'storage-error';

export function validateRecord(kind,v){
 insist(kinds.includes(kind)&&object(v)&&typeof v.id==='string'&&uuid.test(v.id)&&integer(v.at)&&puzzles.includes(v.puzzle)&&integer(v.ms));
 const base={id:v.id,at:v.at};
 if(kind==='game'){
  insist(known(v,['id','at','game','puzzle','level','ms','moves','outcome'],['fewest','assisted']));
  insist(label(v.game)&&(v.level===null||integer(v.level)||label(v.level))&&(v.moves===null||integer(v.moves))&&['won','lost','finished'].includes(v.outcome));
  insist(!own(v,'fewest')||(integer(v.fewest)&&integer(v.moves)&&v.fewest<=v.moves));
  insist(!own(v,'assisted')||typeof v.assisted==='boolean');
  return {...base,game:v.game,puzzle:v.puzzle,level:v.level,ms:v.ms,moves:v.moves,outcome:v.outcome,...own(v,'fewest')?{fewest:v.fewest}:{},...own(v,'assisted')?{assisted:v.assisted}:{}};
 }
 insist(known(v,['id','at','lesson','puzzle','on','kind','ms','mistakes','ok']));
 insist(label(v.lesson)&&['screen','cube'].includes(v.on)&&['guided','own','check'].includes(v.kind)&&(v.mistakes===null||integer(v.mistakes))&&typeof v.ok==='boolean');
 return {...base,lesson:v.lesson,puzzle:v.puzzle,on:v.on,kind:v.kind,ms:v.ms,mistakes:v.mistakes,ok:v.ok};
}
function unique(rows){
 const seen=new Map();for(const [kind,r] of rows){const k=keyOf(kind,r),old=seen.get(k);insist(!old||same(old[1],r),'id-conflict');seen.set(k,[kind,r])}return [...seen.values()]
}
function envelope(rows){
 return {version:1,games:rows.filter(([k])=>k==='game').map(([,r])=>r).sort(ordered),practice:rows.filter(([k])=>k==='practice').map(([,r])=>r).sort(ordered)}
}
function unpack(v){
 insist(known(v,['version','games','practice'])&&v.version===1&&Array.isArray(v.games)&&Array.isArray(v.practice),'invalid-activity-backup');
 return unique([...v.games.map(r=>['game',validateRecord('game',r)]),...v.practice.map(r=>['practice',validateRecord('practice',r)])])
}
export const validateActivity=v=>envelope(unpack(v));

// Two stores in the same database: the merge/reset crosses both atomically.
// Epoch is in the same transaction as every read/write; a reset never renames
// or deletes the database (an open tab cannot block it).
export function createActivity({indexedDB=globalThis.indexedDB,storage=globalThis.localStorage,name=databaseName}={}){
 const prefix=name+':pending:';
 let connection,opening,epoch,initializing;
 const open=()=>connection?Promise.resolve(connection):opening||=(new Promise((resolve,reject)=>{
  let req,abandoned=false;try{req=indexedDB.open(name,1)}catch(e){reject(e);return}
  req.onupgradeneeded=()=>{
   const db=req.result;for(const kind of kinds){const s=db.createObjectStore(kind,{keyPath:'id'});s.createIndex('order',['at','id']);s.createIndex('category',[kind==='game'?'game':'lesson','puzzle','at','id'])}db.createObjectStore('meta')
  };
  req.onerror=()=>reject(req.error||fail('open-error'));
  req.onblocked=()=>{abandoned=true;reject(fail('blocked'))};
  req.onsuccess=()=>{const db=req.result;if(abandoned){db.close();return}connection=db;db.onversionchange=()=>{db.close();if(connection===db)connection=null};db.onclose=()=>{if(connection===db)connection=null};resolve(db)}
 })).finally(()=>{opening=null});
 // Body is called within request callbacks so Safari's transactions stay active.
 const txn=async(mode,body)=>{
  const db=await open();return new Promise((resolve,reject)=>{
   let t,result,problem;try{t=db.transaction([...kinds,'meta'],mode)}catch(e){reject(e);return}
   const stop=e=>{problem=e;try{t.abort()}catch{}};
   const request=(r,f)=>{r.onsuccess=()=>{try{f(r.result)}catch(e){stop(e)}}};
   t.oncomplete=()=>resolve(result);t.onabort=()=>reject(problem||t.error||fail('aborted'));t.onerror=()=>{};
   const meta=t.objectStore('meta');request(meta.get('epoch'),value=>{const found=value===undefined?0:value;insist(integer(found),'invalid-epoch');body({t,meta,found,request,done:v=>{result=v}})})
  })
 };
 const ready=()=>epoch!==undefined?Promise.resolve(epoch):initializing||=(txn('readonly',({found,done})=>done(found)).then(n=>epoch=n).finally(()=>{initializing=null}));
 const assertEpoch=found=>insist(found===epoch,'stale-epoch');
 const remove=(key,raw)=>{try{if(storage.getItem(key)===raw)storage.removeItem(key);return true}catch{return false}};
 // Canonical payload is part of the retry key. Even two simultaneous, conflicting
 // results for the same UUID cannot overwrite each other's staged copy.
 const retry=(kind,r)=>{const raw=JSON.stringify({epoch,kind,record:r});return {key:prefix+epoch+':'+kind+':'+r.id+':'+JSON.stringify(r),raw,kind,record:r,epoch}};
 const snapshot=()=>{
  const keys=new Set();for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k?.startsWith(prefix))keys.add(k)}
  const rows=[];for(const key of keys){const raw=storage.getItem(key);if(raw===null)continue;let v;try{v=JSON.parse(raw)}catch{throw fail('invalid-pending')}insist(known(v,['epoch','kind','record'])&&integer(v.epoch)&&kinds.includes(v.kind),'invalid-pending');const r=validateRecord(v.kind,v.record);
   insist(key===prefix+v.epoch+':'+v.kind+':'+r.id+':'+JSON.stringify(r),'invalid-pending');rows.push({key,raw,kind:v.kind,record:r,epoch:v.epoch})}
  return rows
 };
 const active=rows=>rows.filter(x=>x.epoch===epoch);
 const write=async(rows,checkOnly=false)=>txn(checkOnly?'readonly':'readwrite',({t,found,request,done})=>{
  assertEpoch(found);let added=0,existing=0;
  function next(i){if(i===rows.length){done({added,existing});return}const [k,r]=rows[i],s=t.objectStore(k);request(s.get(r.id),old=>{
   if(old!==undefined){insist(same(validateRecord(k,old),r),'id-conflict');existing++;next(i+1)}
   else if(checkOnly){next(i+1)}else request(s.add(r),()=>{added++;next(i+1)})
  })}next(0)
 });
 const append=async(kind,value)=>{
  let r;try{r=validateRecord(kind,value)}catch(e){return {status:'rejected',code:code(e)}}
  try{await ready()}catch(e){return {status:'unsaved',code:code(e)}}
  const p=retry(kind,r);
  // Never retire a run if this fails: no durable retry record was made.
  try{storage.setItem(p.key,p.raw)}catch(e){return {status:'unsaved',code:code(e)}}
  try{
   const staged=active(snapshot());await write(unique([[kind,r],...staged.map(x=>[x.kind,x.record])]));
   let cleanup=remove(p.key,p.raw);for(const q of staged)if(!remove(q.key,q.raw))cleanup=false;return {status:'committed',id:r.id,cleanup}
  }catch(e){
   const c=code(e);if(c==='stale-epoch'){remove(p.key,p.raw);return {status:'rejected',code:c}}
   // Keep both copies of a collision for diagnosis; never silently overwrite.
   return {status:c==='id-conflict'||c==='invalid-pending'?'rejected':'pending',id:r.id,code:c}
  }
 };
 const flush=async()=>{
  await ready();const rows=snapshot(),now=active(rows);const committed=await write(unique(now.map(x=>[x.kind,x.record])));
  let cleanup=true;for(const p of rows.filter(p=>p.epoch<=epoch))if(!remove(p.key,p.raw))cleanup=false;
  return {...committed,cleanup}
 };
 const readBoth=()=>txn('readonly',({t,found,request,done})=>{
  assertEpoch(found);const rows=[];let remaining=kinds.length;
  for(const k of kinds)request(t.objectStore(k).getAll(),all=>{for(const r of all)rows.push([k,validateRecord(k,r)]);if(!--remaining)done(rows)})
 });
 const backup=async()=>{
  await ready();const rows=active(snapshot());try{await flush()}catch(e){if(code(e)==='stale-epoch'||code(e)==='id-conflict'||code(e)==='invalid-pending')throw e} // captured before the transaction closes: committed and staged are each included once
  return envelope(unique([...(await readBoth()),...rows.map(v=>[v.kind,v.record])]))
 };
 // Validate the full incoming section and all current pending/committed IDs before
 // the caller changes other settings. Merge re-checks in its atomic transaction.
 const check=async(v)=>{const incoming=unpack(v);await ready();const rows=active(snapshot());await write(unique([...incoming,...rows.map(p=>[p.kind,p.record])]),true);return envelope(incoming)};
 const restore=async(v)=>{
  const incoming=unpack(v);await ready();const rows=active(snapshot()),all=unique([...incoming,...rows.map(p=>[p.kind,p.record])]);
  const result=await write(all);for(const p of rows)remove(p.key,p.raw);return result
 };
 const latest=async(kind,{category,puzzle,limit=50,before}={})=>{
  insist(kinds.includes(kind)&&Number.isInteger(limit)&&limit>=1&&limit<=500&&((category===undefined&&puzzle===undefined)||(label(category)&&puzzles.includes(puzzle))),'invalid-query');
  insist(!before||(object(before)&&integer(before.at)&&typeof before.id==='string'&&uuid.test(before.id)),'invalid-cursor');
  await ready();await flush();return txn('readonly',({t,found,request,done})=>{
   assertEpoch(found);const s=t.objectStore(kind),rows=[],index=s.index(category===undefined?'order':'category');
   const a=category===undefined?[]:[category,puzzle],range=category===undefined?(before?IDBKeyRange.upperBound([before.at,before.id],true):null):IDBKeyRange.bound([...a,0,''],before?[...a,before.at,before.id]:[...a,Number.MAX_SAFE_INTEGER,'\uffff'],false,!!before);
   request(index.openCursor(range,'prev'),c=>{if(!c){done(rows);return}rows.push(validateRecord(kind,c.value));if(rows.length===limit)done(rows);else c.continue()})
  })
 };
 const reset=async()=>{
  await ready();const next=await txn('readwrite',({t,meta,found,request,done})=>{
   assertEpoch(found);insist(found<Number.MAX_SAFE_INTEGER,'invalid-epoch');
   for(const k of kinds)t.objectStore(k).clear();meta.put(found+1,'epoch');done(found+1)
  });epoch=next;let cleanup=true;
  // Clean old pending copies only: never erase a new run staged after the reset.
  try{const keys=[];for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k?.startsWith(prefix))keys.push(k)}
   for(const k of keys){const n=k.slice(prefix.length).split(':',1)[0];if(!/^\d+$/.test(n)||!integer(Number(n))){cleanup=false;continue}if(Number(n)<next){const raw=storage.getItem(k);if(raw!==null&&!remove(k,raw))cleanup=false}}
  }catch{cleanup=false}
  return {epoch:next,cleanup}
 };
 return Object.freeze({ready,recordGame:v=>append('game',v),recordPractice:v=>append('practice',v),flush,latest,backup,check,restore,reset,close:()=>{connection?.close();connection=null}})
}
let activity;
// Access only for explicit backup/restore until the approved finish hooks are wired.
export const activityHistory=()=>activity||=createActivity();
