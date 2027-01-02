// Shared synthetic tests, runnable with actual IndexedDB in Chromium or
// fake-indexeddb in Node. No existing game storage is opened.
import {createHistory,validateAttempt,validateImport,newAttempt,packTurns,unpackTurns,averageOfFive} from '../history/attempts.mjs';
const ok=(v,label='assertion')=>{if(!v)throw Error(label)};
const same=(a,b,label='values differ')=>ok(JSON.stringify(a)===JSON.stringify(b),label+' '+JSON.stringify([a,b]).slice(0,180));
async function rejects(fn,code) {
  try {await fn();} catch(e){same(e.code,code,'error code');return;}
  throw Error('expected '+code);
}
export const positions={
  '3x3':'UUUUUULLDFBBFRRFRRFFRFFRDDRRRUDDBDDBFFDLLDLLBLLLUBBUBB',
  '2x2':'BBDRULBLLBDDFLFFDFRRURUU',
  pyraminx:'BBBRRRBBRYYRBRBYRBGBGGGYGGYGYYGYRGYR'
};
export const sample = (n,extra={}) => ({
  version:1,id:'a0000000-aaaa-4aaa-8aaa-'+n.toString(16).padStart(12,'0'),
  at:1798840000000+Math.floor(n/2),puzzle:'3x3',source:'full-solve',surface:'screen',
  mode:'competition',level:3,ms:32000+n,helped:false,scramble:"R U F' D2 L B' U2 R' F2 D L2 B U R2 F D' L U B2 R",
  positionId:positions[extra.puzzle||'3x3'],outcome:'solved',...extra
});
const envelope=items=>({version:1,count:items.length,items});
const filter={puzzle:'3x3',source:'full-solve',surface:'screen',mode:'competition',level:3};
const flatten=b=>({version:b.version,count:b.count,items:b.batches.flat(),...(b.counted?{counted:b.counted}:{})});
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
    // The agreed unpublished v1 fields: raw timing (optional), result/penalty,
    // starting-position fixtures, optional compact per-move timestamps.
    const untimed=validateAttempt(sample(400,{ms:undefined,outcome:'solved'}));
    ok(!Object.hasOwn(untimed,'ms'));same(untimed.outcome,'solved');
    for(const puzzle of Object.keys(positions))same(validateAttempt(sample(401,{puzzle})).positionId,positions[puzzle]);
    for(const x of [
      sample(400,{ms:0}),sample(400,{ms:null}),sample(400,{outcome:undefined}),sample(400,{outcome:'won'}),
      sample(400,{positionId:undefined}),sample(400,{positionId:'U'.repeat(54)}),
      sample(400,{puzzle:'2x2',positionId:positions['3x3']}),sample(400,{puzzle:'pyraminx',positionId:positions['2x2']}),
      sample(400,{penalty:'plus2'}),sample(400,{surface:'real',ms:undefined,penalty:'plus2'}),sample(400,{penalty:'bad'}),
      sample(400,{set:sample(999).id}),sample(400,{place:1}),sample(400,{set:sample(999).id,place:0}),
      sample(400,{set:'not-a-uuid',place:1}),sample(400,{set:sample(999).id,place:6})
    ])await rejects(()=>validateAttempt(x),'invalid-record');
    const p2=validateAttempt(sample(400,{surface:'real',penalty:'plus2'}));same(p2.ms,32400);same(p2.penalty,'plus2');
    const dnf=validateAttempt(sample(400,{outcome:'solved',penalty:'dnf'}));same(dnf.outcome,'solved');
    const abandoned=validateAttempt(sample(400,{ms:undefined,outcome:'ended',penalty:'dnf'}));ok(!Object.hasOwn(abandoned,'ms'));
    const lost=validateAttempt(sample(400,{outcome:'lost'}));same(lost.outcome,'lost');
    for(const p of Object.keys(positions)){
      const m=p==='pyraminx'?[...'ULRBulrb'].flatMap(a=>[a,a+"'"]):[...'URFDLB'].flatMap(a=>[a,a+"'",a+'2']);
      const pairs=m.map((a,i)=>[a,i===0?0:i<5?i*127:604800000]);
      const packed=packTurns(p,pairs);same(unpackTurns(p,packed),pairs);
      same(packTurns(p,unpackTurns(p,packed)),packed);
      same(validateAttempt(sample(400,{puzzle:p,turns:packed})).turns,packed);
      await rejects(()=>validateAttempt(sample(400,{puzzle:p,surface:'real',turns:packed})),'invalid-record');
    }
    const encoded=packTurns('3x3',[['U',0],["R'",0],['F2',320],['B',800]]);
    for(const v of [null,'',{},[],encoded+'=',encoded+'*','A','gA','gAA','_w','Hw','AB'])await rejects(()=>validateAttempt(sample(400,{turns:v})),'invalid-record');
    // Invalid move, backwards time, null/gaps, too many entries and over limit.
    for(const v of [[],[['u',0]],[['U',-1]],[['U',2],['R',1]],[['U',604800001]],[['U',1.5]],Array(1001).fill(['U',0]),Array(1)])
      await rejects(()=>packTurns('3x3',v),'invalid-turns');
    await rejects(()=>packTurns('pyraminx',[['F',0]]),'invalid-turns');
    await rejects(()=>unpackTurns('pyraminx',packTurns('3x3',[['B2',0]])),'invalid-turns');
    const max=packTurns('3x3',Array.from({length:1000},(_,i)=>['U',i*100]));
    same(unpackTurns('3x3',max).length,1000);
    same(unpackTurns('3x3',encoded),[['U',0],["R'",0],['F2',320],['B',800]]);
    // Across every source and level, with the same exclusive cursor.
    const wide=make('wide'),cross={puzzle:'3x3',surface:'screen',mode:'competition'};
    const varied=[sample(400,{source:'daily',level:1}),sample(401,{level:2}),sample(402,{source:'saved',level:-1}),
      sample(403,{mode:'practice'}),sample(404,{surface:'real'}),sample(405,{puzzle:'2x2'}),sample(406,{ms:undefined,outcome:'ended'})];
    same((await wide.merge(envelope(varied))).added,varied.length);
    const top=await wide.latestAcross(cross,2);same(top.map(r=>r.id),[406,402].map(n=>sample(n).id));
    same((await wide.latestAcross(cross,200,top.at(-1))).map(r=>r.id),[401,400].map(n=>sample(n).id));
    await rejects(()=>wide.latestAcross({...cross,puzzle:'4x4'}),'invalid-filter');
    await rejects(()=>wide.latestAcross(cross,1001),'invalid-limit');
    await rejects(()=>wide.latestAcross(cross,2,{at:0,id:'no'}),'invalid-cursor');

    // Set-place uniqueness is enforced by the unique DB index, independent
    // of which tab/import writes first. Committed places win on restore only.
    const set=sample(990).id,another=sample(991).id;
    const fives=make('fives'),fiveTab=make('fives');
    const inSet=(n,place,extra={})=>sample(n,{set,place,...extra});
    const one=inSet(410,1),twoSlot=inSet(411,2),three=inSet(412,3),four=inSet(413,4),five=inSet(414,5);
    const conflictSlot=inSet(415,1);
    await rejects(()=>validateImport(envelope([one,conflictSlot])),'conflict');
    same(validateImport(envelope([one,one])).count,1);
    same(fives.enqueue(one,{eligible:true}).status,'pending');
    same(fiveTab.enqueue(conflictSlot,{eligible:true}),{status:'rejected',code:'conflict'});
    await rejects(()=>fiveTab.merge(envelope([sample(416),conflictSlot])),'conflict');
    same((await fiveTab.exportBatches()).count,1);
    same((await fives.flush()).added,1);
    same((await fives.merge(envelope([one]))).existing,1);
    same(await fives.merge(envelope([sample(416),conflictSlot])),{added:1,existing:1,issues:[]});
    same(await fives.readSet(set),[validateAttempt(one)]);
    await rejects(()=>fives.merge(envelope([sample(419),one,conflictSlot])),'conflict');
    await rejects(()=>fives.merge(envelope([sample(419),{...conflictSlot,surface:one.surface==='real'?'screen':'real'}])),'conflict');
    same((await fives.exportBatches()).count,2);
    const raced=await Promise.all([fives.merge(envelope([twoSlot])),fiveTab.merge(envelope([inSet(417,2)]))]);
    same(raced.map(r=>r.added).sort(),[0,1]);
    same(raced.map(r=>r.existing).sort(),[0,1]);
    same((await fives.merge(envelope([three,four,five,sample(418,{set:another,place:1})]))).added,4);
    const read=await fives.readSet(set);same(read.map(r=>r.place),[1,2,3,4,5]);same((await fives.readSet(another)).length,1);
    same((await fives.readSet(sample(992).id)),[]);
    await rejects(()=>fives.readSet('no'),'invalid-set');
    // Simulate a cross-tab race creating two waiting-only claims. Neither
    // bad key disappears, no internally conflicting backup is emitted.
    const wait=make('set-wait'),waitName=dbName(scope('set-wait'))+':pending:';
    storage.setItem(waitName+one.id,JSON.stringify(one));storage.setItem(waitName+conflictSlot.id,JSON.stringify(conflictSlot));
    same(wait.enqueue(twoSlot,{eligible:true}).status,'pending');
    const waitExport=await wait.exportBatches();
    same(waitExport.status,'partial');same(waitExport.count,1);same(flatten(waitExport).items,[twoSlot]);
    const waitFlush=await wait.flush();same(waitFlush.status,'partial');same(waitFlush.added,2);same(waitFlush.issues,['conflict']);
    same(pendingKeys('set-wait').length,1);same((await wait.readSet(set)).map(r=>r.place),[1,2]);
    const waitAfter=await wait.exportBatches();same(waitAfter.status,'partial');same(waitAfter.count,2);
    const committedOne=(await wait.readSet(set))[0];const matchingImport=await wait.merge(envelope([committedOne]));
    same(matchingImport.existing,1);same(matchingImport.issues,['conflict']);
    const backupCopy=make('set-copy');same((await backupCopy.merge(flatten(waitAfter))).added,2);
    same(await backupCopy.readSet(set),await wait.readSet(set));
    // Averages are derived, not stored as another result. A completed DNF
    // remains a completed puzzle; a DNF isn't eligible for a timed average.
    const setTimes=[1000,2000,3000,4000,5000].map((ms,i)=>inSet(430+i,i+1,{surface:'real',ms}));
    same(averageOfFive(setTimes).averageMs,3000);same(averageOfFive(setTimes.slice(0,4)),{status:'incomplete',count:4});
    const penaltyTimes=setTimes.map((r,i)=>i===1?{...r,penalty:'plus2'}:r);
    same(averageOfFive(penaltyTimes).averageMs,11000/3);same(penaltyTimes[1].ms,2000);
    const dnfTimes=setTimes.map((r,i)=>i===1?{...r,penalty:'dnf',outcome:'ended',ms:undefined}:r);
    same(averageOfFive(dnfTimes).averageMs,4000);
    same(averageOfFive(dnfTimes.map((r,i)=>i===2?{...r,penalty:'dnf'}:r)),{status:'dnf',count:5});
    same(averageOfFive(setTimes.map((r,i)=>i===2?{...r,ms:undefined}:r)),{status:'ineligible',count:5});
    await rejects(()=>averageOfFive(setTimes.map((r,i)=>i===4?{...r,set:another}:r)),'invalid-set');
    // A record with timing data round trips exactly, and ordinary practice
    // can omit both clock and turns. No mode-based capture or storage rule.
    const timed=sample(440,{moves:4,turns:encoded}),normal=sample(441,{mode:'practice',ms:undefined});
    const timing=make('timing');same((await timing.merge(envelope([timed,normal]))).added,2);
    const timingExport=flatten(await timing.exportBatches());
    same(timingExport.items,[validateAttempt(timed),validateAttempt(normal)]);
    const timingCopy=make('timing-copy');same((await timingCopy.merge(timingExport)).added,2);
    same((await timingCopy.merge(timingExport)).existing,2);
    same(unpackTurns('3x3',(await timingCopy.latest(filter))[0].turns),unpackTurns('3x3',encoded));
    // Manually entered real-cube times retain their date, and both modes
    // can be read with a single surface cursor. Count decisions stay separate.
    const typed=newAttempt({...sample(450),source:'typed',surface:'real',mode:'practice',at:12345},{now:()=>42});
    same(typed.at,12345);same(typed.source,'typed');
    const stats=make('stats'),stats2=make('stats');
    const pracOne=sample(451,{mode:'practice',at:300}),pracTwo=sample(452,{mode:'practice',at:200});
    const compOne=sample(453,{at:250}),fivePractice=sample(454,{mode:'practice',set:sample(990).id,place:1,at:100});
    same((await stats.merge(envelope([typed,pracOne,pracTwo,compOne,fivePractice]))).added,5);
    const bothModes={puzzle:'3x3',surface:'screen',withCounted:true};
    same((await stats.latestSurface(bothModes)).map(r=>r.id),[pracOne,compOne,pracTwo,fivePractice].map(r=>r.id));
    await rejects(()=>stats.setCounted(compOne.id,false),'invalid-counted');
    await rejects(()=>stats.setCounted(fivePractice.id,false),'invalid-counted');
    await rejects(()=>stats.setCounted(sample(499).id,false),'not-found');
    await stats.setCounted(pracOne.id,false);
    same((await stats2.latestSurface(bothModes)).map(r=>r.counted),[false,true,true,true]);
    const shown=await stats.latestSurface({...bothModes,countedOnly:true},1);
    same(shown[0].id,compOne.id);
    same((await stats.latestSurface({...bothModes,countedOnly:true},5,shown[0])).map(r=>r.id),[pracTwo.id,fivePractice.id]);
    same((await stats.latestAcross({puzzle:'3x3',surface:'screen',mode:'practice',countedOnly:true})).map(r=>r.id),[pracTwo.id,fivePractice.id]);
    same((await stats.latest({...filter,mode:'practice',withCounted:true})).map(r=>r.counted),[false,true,true]);
    same((await stats.latestSurface({puzzle:'3x3',surface:'real'})).map(r=>r.id),[typed.id]);
    const statsBackup=flatten(await stats.exportBatches());
    same(statsBackup.counted,[{id:pracOne.id,counted:false}]);
    same(statsBackup.items.find(r=>r.id===pracOne.id),pracOne);
    const statsLocal=make('stats-local');await statsLocal.merge(envelope([pracOne]));
    await statsLocal.merge(statsBackup);same((await statsLocal.latestSurface(bothModes))[0].counted,true);
    const statsCopy=make('stats-copy');
    await statsCopy.merge(statsBackup);
    same((await statsCopy.latestSurface(bothModes))[0].counted,false);
    await statsCopy.setCounted(pracOne.id,true);
    await statsCopy.merge(statsBackup);
    same((await statsCopy.latestSurface(bothModes))[0].counted,true);
    same(flatten(await statsCopy.exportBatches()).counted,[{id:pracOne.id,counted:true}]);
    // Invalid imported metadata rejects everything, even unrelated new records.
    for(const counted of [[{id:compOne.id,counted:false}],[{id:fivePractice.id,counted:false}],
      [{id:sample(499).id,counted:false}],[{id:pracOne.id,counted:false},{id:pracOne.id,counted:true}],
      [{id:pracOne.id,counted:'false'}]]){
      await rejects(()=>statsCopy.merge({...envelope([pracOne,compOne,fivePractice,sample(490)]),counted}),'invalid-counted');
      same((await statsCopy.exportBatches()).count,5);
    }
    // A conflicting record also rolls back a valid imported flag.
    await rejects(()=>statsCopy.merge({...envelope([pracTwo,{...compOne,ms:1}]),counted:[{id:pracTwo.id,counted:false}]}),'conflict');
    same((await statsCopy.latestSurface(bothModes)).find(r=>r.id===pracTwo.id).counted,true);
    await statsCopy.setCounted(pracTwo.id,false);await statsCopy.setCounted(pracTwo.id,true);
    same((await statsCopy.latestSurface(bothModes)).find(r=>r.id===pracTwo.id).counted,true);
    // Manual results can omit a duration only for DNF when there is no scramble.
    const timeOnly=sample(510,{source:'typed',surface:'real',mode:'practice',scramble:undefined,positionId:undefined});
    const validatedTime=validateAttempt(timeOnly);
    ok(!Object.hasOwn(validatedTime,'scramble')&&!Object.hasOwn(validatedTime,'positionId'));
    for(const extra of [{scramble:'R'},{positionId:positions['3x3']},{surface:'screen'},{source:'full-solve'},{ms:undefined}])
      await rejects(()=>validateAttempt({...timeOnly,...extra}),'invalid-record');
    const typedLog=make('manual'),typedCopy=make('manual-restore');
    const manual=[];
    for(const p of Object.keys(positions)){
      const standalone={...timeOnly,puzzle:p,id:sample(600+manual.length).id};
      const noTime={...standalone,id:sample(601+manual.length).id,ms:undefined,penalty:'dnf',outcome:'ended'};
      const turns=packTurns(p,[['U',0],['R',0]]);
      const written=sample(602+manual.length,{puzzle:p,mode:'practice',source:'typed',surface:'real',turns});
      manual.push(standalone,noTime,written);
      ok(!Object.hasOwn(validateAttempt(noTime),'ms'));
      same(unpackTurns(p,validateAttempt(written).turns),[['U',0],['R',0]]);
      for(const bad of [{...noTime,ms:0},{...noTime,ms:null},{...noTime,penalty:'plus2'},
        {...noTime,source:'full-solve'},{...noTime,surface:'screen'},{...noTime,turns},{...standalone,turns},
        {...written,source:'full-solve'},{...written,turns:packTurns(p,[['U',0],['R',1]])}])
        await rejects(()=>validateAttempt(bad),'invalid-record');
    }
    same((await typedLog.merge(envelope(manual))).added,9);
    const manualBackup=flatten(await typedLog.exportBatches());
    same((await typedCopy.merge(manualBackup)).added,9);
    same(flatten(await typedCopy.exportBatches()),manualBackup);
    log('PASS: manual times, untimed DNF and written solutions on all three puzzles including restore');
    const corrections=make('corrections'),correctionTab=make('corrections');
    const correctSet=sample(995).id,oldFive=sample(511,{set:correctSet,place:2,surface:'real'}),
      oldPractice=sample(512,{mode:'practice'}),other=sample(513);
    await corrections.merge(envelope([timeOnly,oldFive,oldPractice,other]));
    await corrections.setCounted(oldPractice.id,false);
    const replacement=sample(514,{mode:'practice',ms:1234});
    await rejects(()=>corrections.replace(oldPractice.id,{...replacement,id:oldPractice.id}),'conflict');
    await rejects(()=>corrections.replace(oldPractice.id,{...replacement,id:other.id}),'conflict');
    await rejects(()=>corrections.replace(oldFive.id,sample(515,{set:correctSet,place:3,surface:'real'})),'invalid-set');
    // Abort the new record's add *after* success; old record, old flag
    // and five-place occupancy must all roll back.
    const oldAdd=adder.add;
    adder.add=function(...args){
      const req=oldAdd.apply(this,args);
      if(args[0].id===replacement.id)req.addEventListener('success',()=>this.transaction.abort(),{once:true});
      return req;
    };
    try{await rejects(()=>corrections.replace(oldPractice.id,replacement),'aborted')}
    finally{adder.add=oldAdd}
    const allScreen={puzzle:'3x3',surface:'screen',withCounted:true};
    same((await correctionTab.latestSurface(allScreen)).find(r=>r.id===oldPractice.id).counted,false);
    same(await corrections.replace(oldPractice.id,replacement),{id:oldPractice.id,replacementId:replacement.id});
    const afterCorrection=await correctionTab.latestSurface(allScreen);
    ok(!afterCorrection.some(r=>r.id===oldPractice.id));same(afterCorrection.find(r=>r.id===replacement.id).counted,false);
    const newFive=sample(516,{set:correctSet,place:2,surface:'real',penalty:'plus2',ms:1134});
    same(await corrections.replace(oldFive.id,newFive),{id:oldFive.id,replacementId:newFive.id});
    same(await correctionTab.readSet(correctSet),[validateAttempt(newFive)]);
    // A stale tab can queue the old record again, but cannot revive it via
    // replay, append or backup export. A deliberately imported old file
    // can restore a removed ordinary record; the unique five slot stays safe.
    same(correctionTab.enqueue(oldPractice,{eligible:true}).status,'pending');
    same((await corrections.exportBatches()).count,4);
    same((await correctionTab.flush()).issues,['retired']);
    same(pendingKeys('corrections').length,0);
    same((await corrections.append(oldPractice,{eligible:true})).code,'retired');
    const beforePenalty=envelope([oldFive,sample(517)]);
    same(await corrections.merge(beforePenalty),{added:1,existing:1,issues:[]});
    same(await correctionTab.merge(beforePenalty),{added:0,existing:2,issues:[]});
    same(await correctionTab.readSet(correctSet),[validateAttempt(newFive)]);
    same((await corrections.append(oldFive,{eligible:true})).code,'retired');
    same((await corrections.exportBatches()).count,5);
    same(await corrections.remove(replacement.id),{id:replacement.id});
    same(flatten(await corrections.exportBatches()).counted,undefined);
    await rejects(()=>corrections.remove(replacement.id),'not-found');
    same((await corrections.merge(envelope([oldPractice]))).added,1);
    same((await corrections.latestSurface(allScreen)).find(r=>r.id===oldPractice.id).counted,true);
    same((await corrections.latestSurface({puzzle:'3x3',surface:'real'})).find(r=>r.id===validatedTime.id),validatedTime);
    // Restore progress reports processed, not saved, until actual commit.
    const progress=make('progress'),events=[],rows=Array.from({length:260},(_,i)=>sample(600+i));
    await progress.merge(envelope(rows),{onProgress:e=>events.push(e)});
    same(events.map(e=>[e.phase,e.completed,e.total]),[['writing',0,260],['writing',128,260],['writing',256,260],['writing',260,260],['committed',260,260]]);
    const failed=[];await rejects(()=>progress.merge(envelope([sample(900),{...rows[0],ms:1}]),{onProgress:e=>failed.push(e)}),'conflict');
    same(failed.at(-1).phase,'aborted');same((await progress.exportBatches()).count,260);
    await progress.merge(envelope([sample(901)]),{onProgress:()=>{throw Error('display trouble')}});
    same((await progress.exportBatches()).count,261);
    await rejects(()=>progress.merge(envelope([]),{onProgress:true}),'invalid-progress');
    log('PASS: time-only paired fields, atomic correction/retirement and restore progress');
    log('PASS: typed time/date, combined mode/surface paging, count decisions, local-wins restore and atomic metadata rejection');
    log('PASS: new record fields, exact position fixtures, optional timed moves, across-level index, set uniqueness/atomicity/partial recovery and derived average');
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
    // The earlier unpublished v1 draft has no new indexes. Refuse to
    // open it without erasing or silently upgrading its data.
    const oldPath=scope('unpublished-v1');scopes.add(oldPath);
    const oldDb=await new Promise((res,rej)=>{
      const r=indexedDB.open(dbName(oldPath),1);
      r.onupgradeneeded=()=>{const store=r.result.createObjectStore('attempts',{keyPath:'id'});
        store.createIndex('byTime',['puzzle','source','surface','mode','level','at','id']);
        store.add({id:sample(500).id,untouched:'earlier synthetic fixture'});
      };
      r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);
    });
    oldDb.close();const noMigration=make('unpublished-v1');
    await rejects(()=>noMigration.latest(filter),'schema');
    const preserved=await open(indexedDB,dbName(oldPath),1);
    same(await new Promise((res,rej)=>{const r=preserved.transaction('attempts').objectStore('attempts').get(sample(500).id);
      r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}),{id:sample(500).id,untouched:'earlier synthetic fixture'});
    preserved.close();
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

// Representative 100-turn 32-second solve, no real player data. Use the
// actual backup envelope, write/read/merge in separate isolated databases.
export async function benchmarkTurnBackups({indexedDB=globalThis.indexedDB,keyRange=globalThis.IDBKeyRange,
    storage=memoryStorage(),log=console.log,count=10000}={}) {
  const moves=[...'URFDLB'].flatMap(m=>[m,m+"'",m+'2']);
  const turns=packTurns('3x3',Array.from({length:100},(_,i)=>[moves[i%18],(i+1)*320]));
  const out=[];
  for(const density of [0,0.1,1]){
    const root='/history-turn-size-'+crypto.randomUUID()+'/',from=root+'a/',to=root+'b/';
    const a=createHistory({scope:from,indexedDB,keyRange,storage}),b=createHistory({scope:to,indexedDB,keyRange,storage});
    try{
      const input=Array.from({length:count},(_,i)=>sample(i,{ms:32000,moves:100,...(density===1||density===0.1&&i%10===0?{turns}:{})}));
      const start=performance.now();same((await a.merge(envelope(input))).added,count);
      const encoded=JSON.stringify(flatten(await a.exportBatches()));
      const middle=performance.now();same((await b.merge(JSON.parse(encoded))).added,count);
      same((await b.exportBatches()).count,count);
      const row={density,count,bytes:new TextEncoder().encode(encoded).length,turnBytes:turns.length,
        exportAndWriteMs:Math.round(middle-start),importAndReadMs:Math.round(performance.now()-middle)};
      out.push(row);log(JSON.stringify(row));
    }finally{a.close();b.close();await drop(indexedDB,dbName(from));await drop(indexedDB,dbName(to))}
  }
  return out;
}
