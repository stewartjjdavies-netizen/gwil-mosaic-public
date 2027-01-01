// Shared synthetic tests, runnable with actual IndexedDB in Chromium or
// fake-indexeddb in Node. No existing game storage is opened.
import {createHistory,validateAttempt,validateImport,newAttempt} from '../history/attempts.mjs';
const ok=(v,label='assertion')=>{if(!v)throw Error(label)};
const same=(a,b,label='values differ')=>ok(JSON.stringify(a)===JSON.stringify(b),label+' '+JSON.stringify([a,b]).slice(0,180));
async function rejects(fn,code) {
  try {await fn();} catch(e){same(e.code,code,'error code');return;}
  throw Error('expected '+code);
}
export const sample = (n,extra={}) => ({
  version:1,id:'a0000000-aaaa-4aaa-8aaa-'+n.toString(16).padStart(12,'0'),
  at:1798840000000+Math.floor(n/2),puzzle:'3x3',source:'full-solve',surface:'screen',
  mode:'competition',level:3,ms:32000+n,helped:false,scramble:"R U F' D2 L B' U2 R' F2 D L2 B U R2 F D' L U B2 R",
  ...extra
});
const envelope=items=>({version:1,count:items.length,items});
const filter={puzzle:'3x3',source:'full-solve',surface:'screen',mode:'competition',level:3};
const flatten=b=>({version:b.version,count:b.count,items:b.batches.flat()});
const dbName=scope=>'cube-solve-play:history:'+encodeURIComponent(scope);
const open=(factory,name,version)=>new Promise((res,rej)=>{
  const request=factory.open(name,version);
  request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error);
});
const drop=(factory,name)=>new Promise((res,rej)=>{
  const request=factory.deleteDatabase(name);
  request.onsuccess=()=>res();request.onerror=()=>rej(request.error);
  request.onblocked=()=>rej(Error('test cleanup blocked'));
});
export function memoryStorage(){
  const d=new Map();return {get length(){return d.size},key:i=>[...d.keys()][i]??null,
    getItem:k=>d.get(k)??null,setItem:(k,v)=>d.set(k,String(v)),removeItem:k=>d.delete(k)};
}
export async function runHistorySuite({indexedDB=globalThis.indexedDB,keyRange=globalThis.IDBKeyRange,
    storage=memoryStorage(),adder=globalThis.IDBObjectStore?.prototype,log=console.log}={}) {
  const scratch='/history-synthetic-'+crypto.randomUUID()+'/',clients=[],scopes=new Set();
  const scope=n=>scratch+n+'/';
  const base={indexedDB,keyRange,storage};
  const make=(n,options={})=>{
    const path=scope(n);scopes.add(path);
    const api=createHistory({...base,scope:path,...options});clients.push(api);return api;
  };
  const cleanup=async()=>{
    for(const c of clients)c.close();
    for(const path of scopes)await drop(indexedDB,dbName(path));
    for(let i=storage.length-1;i>=0;i--){
      const key=storage.key(i);if(typeof key==='string'&&key.includes(encodeURIComponent(scratch)))storage.removeItem(key);
    }
  };
  const pendingKeys=n=>Array.from({length:storage.length},(_,i)=>storage.key(i)).filter(k=>k?.startsWith(dbName(scope(n))+':pending:'));
  // These stand for existing saves and remain untouched, even if history writes fail.
  const legacy=Object.fromEntries(['studio3.single.v1','cubeQuest.scrambles.v1','cubeQuest.game.parFiveSolve.2x2.v1',
    'cubeQuest.streak.v1','cubeQuest.game.pyraminx.v1'].map(k=>[k,'synthetic:'+k]));
  // In the real-browser suite we run on a new localhost test origin. Still don't overwrite pre-existing values.
  const previous=Object.fromEntries(Object.keys(legacy).map(k=>[k,storage.getItem(k)]));
  for(const [k,v] of Object.entries(legacy))storage.setItem(k,v);
  try {
    let opens=0;
    const a=make('a',{indexedDB:{open:(...args)=>{opens++;return indexedDB.open(...args)}},outboxLimit:3});
    const b=make('a',{outboxLimit:3});
    same(opens,0);same(a.enqueue(sample(1)),{status:'skipped'});
    same(await a.append(sample(1),{eligible:false}),{status:'skipped'});
    same(opens,0);same(pendingKeys('a').length,0);
    same(validateAttempt({...sample(1),level:undefined}).level,-1);
    const id=newAttempt({...sample(1),id:undefined,at:undefined},{now:()=>42}).id;
    ok(id!==sample(1).id);same(validateAttempt(sample(1)),sample(1));
    for(const v of [{...sample(1),photo:'no'}, {...sample(1),id:'no'}, {...sample(1),at:NaN},
      {...sample(1),ms:-1}, {...sample(1),puzzle:'4x4'}, {...sample(1),helped:1},
      {...sample(1),scramble:' '},{...sample(1),level:null}])await rejects(()=>validateAttempt(v),'invalid-record');
    await rejects(()=>validateImport({version:1,count:2,items:[sample(1)]}),'invalid-history');
    await rejects(()=>validateImport(envelope([sample(1),sample(1,{ms:1})])),'conflict');
    same(validateImport(envelope([sample(1),sample(1)])).count,1);
    same(a.enqueue(sample(1),{eligible:true}).status,'pending');
    same(a.enqueue(sample(1),{eligible:true}).status,'pending');
    same(a.enqueue(sample(1,{ms:5}),{eligible:true}).code,'conflict');
    same(b.enqueue(sample(2),{eligible:true}).status,'pending');
    same(b.enqueue(sample(3),{eligible:true}).status,'pending');
    same(b.enqueue(sample(4),{eligible:true}).code,'outbox-full');
    same(opens,0);same(pendingKeys('a').length,3);
    const pre=flatten(await a.exportBatches({batchSize:2}));same(pre.count,3);same(pre.items.map(r=>r.id).sort(),[1,2,3].map(n=>sample(n).id));
    a.close(); // simulates a page closing before it opens its own write transaction
    const two=await Promise.all([b.flush(),a.flush()]);ok(two.every(x=>x.status==='committed'));
    same((await a.latest(filter)).map(r=>r.id),[3,2,1].map(n=>sample(n).id));
    same(pendingKeys('a').length,0);
    const tail=await a.latest(filter,1);same((await a.latest(filter,5,tail[0])).map(r=>r.id),[2,1].map(n=>sample(n).id));
    same(await a.latest({...filter,level:2}),[]);
    same(await a.latest({...filter,level:undefined}),[]);
    await rejects(()=>a.latest(filter,0),'invalid-limit');
    await rejects(()=>a.latest(filter,5,{at:0,id:'no'}),'invalid-cursor');
    // IndexedDB serializes competing transactions; identical IDs are idempotent.
    const both=await Promise.all([a.append(sample(4),{eligible:true}),b.append(sample(4),{eligible:true})]);
    ok(both.every(r=>r.status==='committed'));same(pendingKeys('a').length,0);
    const writes=await Promise.all([a.merge(envelope([sample(5)])),b.merge(envelope([sample(5)]))]);
    same(writes.reduce((sum,r)=>sum+r.added,0),1);same(writes.reduce((sum,r)=>sum+r.existing,0),1);
    // A conflict discovered after queuing genuinely new records must abort the *whole* merge.
    await rejects(()=>a.merge(envelope([sample(6),sample(2,{ms:987}),sample(7)])),'conflict');
    same((await a.exportBatches()).count,5);
    same(a.enqueue(sample(6),{eligible:true}).status,'pending');
    await rejects(()=>a.merge(envelope([sample(6,{ms:88})])),'conflict');
    same((await a.exportBatches()).count,6);
    same((await a.flush()).added,1);
    // Commit succeeded but pending-key removal was denied. Retry must not duplicate the result.
    const deniedCleanup={get length(){return storage.length},key:i=>storage.key(i),getItem:k=>storage.getItem(k),
      setItem:(k,v)=>storage.setItem(k,v),removeItem:()=>{throw new DOMException('test','SecurityError')}};
    const cleanupClient=make('a',{storage:deniedCleanup});
    same((await cleanupClient.append(sample(7),{eligible:true})).pendingCleanup,true);
    same(pendingKeys('a').length,1);
    same((await a.exportBatches()).count,7);
    const replay=await a.flush();same([replay.added,replay.existing,replay.cleanupRemaining],[0,1,0]);
    // The fake and real engines both support aborting a transaction after add success.
    // This checks that neither enqueue nor request success is mistaken for a durable commit.
    ok(adder,'object store prototype available');
    const add=adder.add;
    let aborted=false;
    adder.add=function(...args){
      const req=add.apply(this,args);
      if(args[0].id===sample(8).id)req.addEventListener('success',()=>{aborted=true;this.transaction.abort()},{once:true});
      return req;
    };
    try {
      const result=await a.append(sample(8),{eligible:true});
      same(result.status,'pending');same(result.code,'aborted');ok(aborted);
      same(pendingKeys('a').length,1);same((await a.latest(filter,100)).length,7);
    } finally {adder.add=add;}
    same((await b.flush()).added,1);same(pendingKeys('a').length,0);
    // Two independently generated histories merge, then repeat without change.
    const c=make('c');
    const foreign=[sample(50,{puzzle:'2x2',surface:'real',level:-1}),sample(51,{puzzle:'pyraminx',level:1})];
    same((await c.merge(envelope(foreign))).added,2);
    const imported=flatten(await c.exportBatches({batchSize:1}));
    same((await a.merge(imported)).added,2);same((await a.merge(imported)).existing,2);
    same((await a.exportBatches()).count,10);same((await c.exportBatches()).count,2);
    const conflicting=await Promise.allSettled([
      a.merge(envelope([sample(61),sample(62)])),b.merge(envelope([sample(61,{ms:9}),sample(63)]))]);
    same(conflicting.filter(r=>r.status==='fulfilled').length,1);
    same(conflicting.find(r=>r.status==='rejected').reason.code,'conflict');
    const afterConflict=flatten(await a.exportBatches()).items.map(r=>r.id);
    ok(afterConflict.includes(sample(61).id));same([62,63].filter(n=>afterConflict.includes(sample(n).id)).length,1);
    same((await a.latest({...filter,puzzle:'2x2',surface:'real',level:undefined}))[0].id,foreign[0].id);
    // A newer pending value observed at cleanup is kept, not erased by the prior transaction.
    const changedScope='cleanup-race',changedKey=dbName(scope(changedScope))+':pending:'+sample(71).id;
    let readCount=0;
    const changedStorage={get length(){return storage.length},key:i=>storage.key(i),
      getItem:k=>{if(k===changedKey&&++readCount===3)storage.setItem(k,JSON.stringify(sample(71,{ms:99})));return storage.getItem(k)},
      setItem:(k,v)=>storage.setItem(k,v),removeItem:k=>storage.removeItem(k)};
    const changed=make(changedScope,{storage:changedStorage});
    same((await changed.append(sample(71),{eligible:true})).pendingCleanup,true);
    same(JSON.parse(storage.getItem(changedKey)).ms,99);
    const changedRetry=make(changedScope);same((await changedRetry.flush()).issues,['conflict']);
    const changedBackup=await changedRetry.exportBatches();
    same(changedBackup.status,'partial');same(changedBackup.issues,['conflict']);
    same(flatten(changedBackup).items,[sample(71)]);
    same(JSON.parse(storage.getItem(changedKey)).ms,99);
    // One bad item cannot block good items or unrelated backup/restore.
    const salvage=make('salvage',{outboxLimit:8});
    same((await salvage.append(sample(300),{eligible:true})).status,'committed');
    const malformed=dbName(scope('salvage'))+':pending:'+sample(301).id;
    const clash=dbName(scope('salvage'))+':pending:'+sample(300).id;
    storage.setItem(malformed,'not json');
    storage.setItem(clash,JSON.stringify(sample(300,{ms:99})));
    for(let n=302;n<307;n++)same(salvage.enqueue(sample(n),{eligible:true}).status,'pending');
    const part=await salvage.exportBatches({batchSize:2});
    same(part.status,'partial');same(part.issues.sort(),['conflict','invalid-pending']);
    same(part.count,6);same(flatten(part).items.map(r=>r.id).sort(),[300,302,303,304,305,306].map(n=>sample(n).id));
    same(flatten(part).items.find(r=>r.id===sample(300).id),sample(300));
    // All five good records must survive the batch abort + individual retry.
    const drained=await salvage.flush();
    same(drained.status,'partial');same(drained.added,5);same(drained.issues.sort(),['conflict','invalid-pending']);
    same(pendingKeys('salvage').length,2);same((await salvage.latest(filter,100)).length,6);
    const blockedAgain=await salvage.flush();same(blockedAgain.status,'pending');
    same(blockedAgain.added,0);same(blockedAgain.issues.sort(),['conflict','invalid-pending']);
    same(storage.getItem(malformed),'not json');same(JSON.parse(storage.getItem(clash)),sample(300,{ms:99}));
    // A malformed local waiting entry is not a malformed import. The valid
    // incoming copy of an already committed result wins over a bad twin.
    const merged=await salvage.merge(envelope([sample(300),sample(301),sample(307)]));
    same([merged.added,merged.existing],[2,1]);same(merged.issues.sort(),['conflict','invalid-pending']);
    same(storage.getItem(malformed),'not json');same(JSON.parse(storage.getItem(clash)),sample(300,{ms:99}));
    // A *genuine* incoming ID conflict (incl. valid waiting-only record) or
    // corrupt imported envelope still aborts the entire import.
    same(salvage.enqueue(sample(308),{eligible:true}).status,'pending');
    await rejects(()=>salvage.merge(envelope([sample(309),sample(308,{ms:99})])),'conflict');
    await rejects(()=>salvage.merge(envelope([sample(309),sample(300,{ms:99})])),'conflict');
    await rejects(()=>salvage.merge(envelope([sample(309),{...sample(310),id:'bad'}])),'invalid-record');
    ok(!(await salvage.latest(filter,100)).some(r=>r.id===sample(309).id));
    same((await salvage.flush()).added,1);
    // A full waiting list must not turn a recovered database into a permanent
    // rejection. On direct-commit failure the caller must retain the result.
    const cap=make('cap',{outboxLimit:3});
    const capDown=make('cap',{outboxLimit:3,indexedDB:{open(){throw new DOMException('test','SecurityError')}}});
    const badCap=dbName(scope('cap'))+':pending:'+sample(314).id;
    storage.setItem(badCap,'malformed');
    for(let n=311;n<=312;n++)same((await capDown.append(sample(n),{eligible:true})).status,'pending');
    same(pendingKeys('cap').length,3);
    same((await capDown.append(sample(313),{eligible:true})),{status:'rejected',code:'unavailable',outboxCode:'outbox-full'});
    same(pendingKeys('cap').length,3);
    same((await cap.append(sample(313),{eligible:true})).status,'committed');
    same(pendingKeys('cap').length,3);same((await cap.latest(filter,100)),[sample(313)]);
    const cleared=await cap.flush();same(cleared.status,'partial');same(cleared.added,2);same(cleared.issues,['invalid-pending']);
    same(pendingKeys('cap').length,1);same(storage.getItem(badCap),'malformed');
    same((await cap.exportBatches()).count,3);
    storage.removeItem(badCap);
    same((await cap.exportBatches()).status,'complete');
    // No IndexedDB, local quota, and private/denied storage must report distinct failures.
    const offline=make('offline',{indexedDB:{open(){throw new DOMException('test','SecurityError')}}});
    same((await offline.append(sample(9),{eligible:true})).status,'pending');
    same(pendingKeys('offline').length,1);same((await offline.flush()).issues,['unavailable']);
    const recovered=make('offline');same((await recovered.flush()).added,1);same(pendingKeys('offline').length,0);
    for(const [kind,code] of [['QuotaExceededError','quota'],['SecurityError','unavailable']]){
      const failure=make('denied',{storage:{length:0,key:()=>null,getItem:()=>null,setItem(){throw new DOMException('test',kind)}}});
      same((await failure.append(sample(10),{eligible:true})).code,code);
    }
    const unavailable=make('nostore',{storage:{get length(){throw new DOMException('test','SecurityError')}}});
    same((await unavailable.flush()).issues,['unavailable']);await rejects(()=>unavailable.exportBatches(),'unavailable');
    // Simulate a blocked open and later success. It must report failure immediately
    // and close the late connection, without creating a store.
    let lateClosed=false;
    const blocked=make('blocked',{indexedDB:{open(){
      const req={};queueMicrotask(()=>{req.onblocked();req.result={close(){lateClosed=true}};req.onsuccess()});return req;
    }}});
    same((await blocked.append(sample(11),{eligible:true})).code,'blocked');ok(lateClosed);
    same(pendingKeys('blocked').length,1);
    // This is a real IDB versionchange, including with the fake engine. The old client
    // closes rather than blocking the upgrader or deleting the newer database.
    const v=make('version');
    same((await v.append(sample(12),{eligible:true})).status,'committed');
    const higher=await open(indexedDB,dbName(scope('version')),2);higher.close();
    same((await v.append(sample(13),{eligible:true})).code,'newer-schema');
    same(pendingKeys('version').length,1);
    const readback=await open(indexedDB,dbName(scope('version')),2);
    const old=await new Promise((res,rej)=>{const r=readback.transaction('attempts').objectStore('attempts').get(sample(12).id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
    same(old,sample(12));readback.close();
    for(const [k,value] of Object.entries(legacy))same(storage.getItem(k),value);
    log('PASS: lazy opt-in, schema, outbox limits/direct commit, salvaging good entries, partial export/import diagnostics, replay, indexed tie/cursor, concurrent clients, atomic conflict/abort, backups/pending, quota, blocked/denied, newer schema and legacy values');
  } finally {
    for(const [k,value] of Object.entries(previous))value===null?storage.removeItem(k):storage.setItem(k,value);
    await cleanup();
  }
}
export async function benchmarkHistory({indexedDB=globalThis.indexedDB,keyRange=globalThis.IDBKeyRange,
    storage=memoryStorage(),sizes=[100,1000,10000,100000],log=console.log,memory=()=>null}={}) {
  const t=()=>performance.now(),median95=arr=>Math.round([...arr].sort((a,b)=>a-b)[Math.ceil(.95*arr.length)-1]*100)/100;
  const rows=[];
  for(const count of sizes){
    const root='/history-bench-'+crypto.randomUUID()+'/',from=root+'from/',to=root+'to/';
    const begin=t(),api=createHistory({scope:from,indexedDB,keyRange,storage}),creation=t()-begin;
    const copy=createHistory({scope:to,indexedDB,keyRange,storage});
    try{
      let start=t();await api.latest(filter);const firstOpen=t()-start;
      const input=Array.from({length:count},(_,i)=>sample(i));
      start=t();same((await api.merge(envelope(input))).added,count);const bulk=t()-start;
      const qs=[],saves=[];
      for(let i=0;i<40;i++){start=t();same((await api.latest(filter)).length,5);qs.push(t()-start)}
      for(let i=0;i<20;i++){start=t();same((await api.append(sample(count+i),{eligible:true})).status,'committed');saves.push(t()-start)}
      start=t();const exported=flatten(await api.exportBatches()),encoded=JSON.stringify(exported),exportMs=t()-start;
      same(exported.count,count+20);
      start=t();same((await copy.merge(JSON.parse(encoded))).added,count+20);const importMs=t()-start;
      const row={baseline:count,actual:exported.count,bytes:new TextEncoder().encode(encoded).length,lazyFactoryMs:creation,
        firstOpenMs:firstOpen,bulkMs:bulk,latestFiveP95Ms:median95(qs),appendP95Ms:median95(saves),
        exportMs,importMs,memory:memory()};
      rows.push(row);log(JSON.stringify(row));
    }finally {api.close();copy.close();await drop(indexedDB,dbName(from));await drop(indexedDB,dbName(to));}
  }
  return rows;
}
