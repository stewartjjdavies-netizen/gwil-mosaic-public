// Isolated local history infrastructure. Nothing in the game imports this module.
// Version 1 records are immutable; the caller decides whether an attempt is eligible.
const RECORD_VERSION = 1, DB_VERSION = 1;
const STORE = 'attempts', BY_TIME = 'byTime', BY_PUZZLE_TIME = 'byPuzzleTime', BY_SET = 'bySet', BY_SURFACE_TIME='bySurfaceTime', COUNTED='counted', RETIRED='retired';
const INDEX = ['puzzle', 'source', 'surface', 'mode', 'level', 'at', 'id'];
const PUZZLE_INDEX = ['puzzle','surface','mode','at','id'], SET_INDEX = ['set','place'], SURFACE_INDEX=['puzzle','surface','at','id'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const SLUG = /^[a-z][a-z0-9-]{0,47}$/;
const REF = /^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/;
const MAX_DATE = 8640000000000000;
const FIELDS = new Set(['version','id','at','puzzle','source','surface','mode','level','ms','helped','scramble','moves','round','catalogue','outcome','positionId','penalty','set','place','turns']);
const PUZZLES = ['3x3','2x2','pyraminx'];
const OUTCOMES = ['solved','lost','ended'];
const MAX_TURNS = 1000, MAX_ELAPSED = 7*86400000;
const MOVE_CODES = Object.freeze(Object.fromEntries(PUZZLES.map(p=>[p, Object.freeze(p==='pyraminx'?[...'ULRBulrb'].flatMap(m=>[m,m+"'"]):[...'URFDLB'].flatMap(m=>[m,m+"'",m+'2']))])));
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const integer = (v, min = 0, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= min && v <= max;
const matching = (v, re) => typeof v === 'string' && v === v.trim() && re.test(v);
export class HistoryError extends Error {
  constructor(code, cause) {
    super(code, cause ? {cause} : undefined);
    this.name = 'HistoryError';
    this.code = code;
  }
}
const error = (code, cause) => new HistoryError(code, cause);
function mapped(e) {
  if (e instanceof HistoryError) return e;
  const code = ({QuotaExceededError:'quota', VersionError:'newer-schema', SecurityError:'unavailable',
    InvalidStateError:'unavailable', NotAllowedError:'unavailable', AbortError:'aborted', ConstraintError:'conflict'})[e?.name] || 'storage';
  return error(code, e);
}
function surfaceDimensions(v){
  if(!object(v)||!PUZZLES.includes(v.puzzle)||!['real','screen'].includes(v.surface))throw error('invalid-filter');
  return {puzzle:v.puzzle,surface:v.surface};
}
function puzzleDimensions(v) {
  const d=surfaceDimensions(v);if(!matching(v.mode,SLUG))throw error('invalid-filter');
  return {...d,mode:v.mode};
}
function dimensions(v) {
  const d=puzzleDimensions(v);
  if (!matching(v.source, SLUG) || !(v.level === undefined || integer(v.level, -1, 10000))) throw error('invalid-filter');
  return {puzzle:d.puzzle, source:v.source, surface:d.surface, mode:d.mode, level:v.level ?? -1};
}
function validPosition(puzzle,id) {
  const letters=puzzle==='pyraminx'?'YBRG':'URFDLB',n=puzzle==='2x2'?4:9;
  return typeof id==='string'&&id.length===letters.length*n&&[...letters].every(c=>id.split(c).length===n+1);
}
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const movesOf=puzzle=>Object.hasOwn(MOVE_CODES,puzzle)?MOVE_CODES[puzzle]:null;
// Each unsigned varint stores (elapsed delta in ms * 32 + move code).
// Codes are puzzle specific, 0..17 for square cubes, 0..15 for Pyraminx.
// The exact byte alphabet and canonical spelling make record comparisons
// deterministic. No raw lesson data is inferred or captured by this module.
export function packTurns(puzzle,pairs) {
  const moves=movesOf(puzzle);
  if (!moves||!Array.isArray(pairs)||!integer(pairs.length,1,MAX_TURNS)) throw error('invalid-turns');
  let last=0; const bytes=[];
  for (const pair of pairs) {
    if (!Array.isArray(pair)||pair.length!==2||!integer(pair[1],last,MAX_ELAPSED)) throw error('invalid-turns');
    const code=moves.indexOf(pair[0]);if(code<0)throw error('invalid-turns');
    let n=(pair[1]-last)*32+code;last=pair[1];
    while(n>=128){bytes.push(n%128+128);n=Math.floor(n/128)}
    bytes.push(n);
  }
  return b64url(bytes);
}
function readTurns(puzzle,value,collect,untimed=false) {
  const moves=movesOf(puzzle);
  // A seven-day delta occupies at most five base-128 bytes.
  if (!moves||typeof value!=='string'||!value.length||value.length>Math.ceil(MAX_TURNS*5*4/3)||
    !/^[A-Za-z0-9_-]+$/.test(value)||value.length%4===1)throw error('invalid-turns');
  let bytes;
  try{bytes=Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-value.length%4)%4)),c=>c.charCodeAt(0))}
  catch(e){throw error('invalid-turns',e)}
  if(b64url(bytes)!==value)throw error('invalid-turns');
  const out=[];let elapsed=0,n=0,mul=1,count=0;
  for(const byte of bytes){
    n+=(byte%128)*mul;
    if(n>MAX_ELAPSED*32+31)throw error('invalid-turns');
    if(byte>=128){mul*=128;if(mul>128**4)throw error('invalid-turns');continue}
    if(mul>1&&byte===0)throw error('invalid-turns'); // no redundant continuation
    const code=n%32;elapsed+=Math.floor(n/32);
    if(untimed&&elapsed!==0)throw error('invalid-turns');
    if(code>=moves.length||elapsed>MAX_ELAPSED||++count>MAX_TURNS)throw error('invalid-turns');
    if(collect)out.push([moves[code],elapsed]);
    n=0;mul=1;
  }
  if(mul!==1||!count)throw error('invalid-turns');
  return out;
}
export function unpackTurns(puzzle,value){return readTurns(puzzle,value,true)}
const slotOf=r=>r.set===undefined?null:r.set+':'+r.place;
const canExclude=r=>r.mode==='practice'&&r.set===undefined;
function validateCounted(v){
  if(!object(v)||Object.keys(v).length!==2||!matching(v.id,UUID)||typeof v.counted!=='boolean')throw error('invalid-counted');
  return {id:v.id,counted:v.counted};
}
export function validateAttempt(v) {
  const typedReal=v?.surface==='real'&&v.source==='typed';
  if (!object(v) || Object.keys(v).some(k => !FIELDS.has(k)) || v.version !== RECORD_VERSION ||
    !matching(v.id, UUID) || !integer(v.at, 0, MAX_DATE) ||
    (v.ms !== undefined&&!integer(v.ms,1)) || typeof v.helped !== 'boolean' ||
    (v.scramble===undefined)!==(v.positionId===undefined) ||
    (v.scramble===undefined?(!typedReal||(v.ms===undefined&&v.penalty!=='dnf')):!matching(v.scramble,/^[A-Za-z0-9' ]{1,4096}$/)) ||
    !OUTCOMES.includes(v.outcome) ||
    (v.penalty!==undefined&&!['plus2','dnf'].includes(v.penalty)) ||
    (v.penalty==='plus2'&&(v.surface!=='real'||!integer(v.ms,1,Number.MAX_SAFE_INTEGER-2000))) ||
    (v.set===undefined)!==(v.place===undefined) ||
    (v.set!==undefined&&(!matching(v.set,UUID)||!integer(v.place,1,5))) ||
    (v.turns!==undefined&&v.surface!=='screen'&&(!typedReal||v.scramble===undefined)) ||
    (v.moves !== undefined && !integer(v.moves)) || (v.round !== undefined && !matching(v.round, REF)) ||
    (v.catalogue !== undefined && !matching(v.catalogue, REF))) throw error('invalid-record');
  let d;
  try {d=dimensions(v);if(v.positionId!==undefined&&!validPosition(d.puzzle,v.positionId))throw error('invalid-position');
    if(v.turns!==undefined)readTurns(d.puzzle,v.turns,false,typedReal);
  } catch (e) {throw error('invalid-record',e)}
  // Fixed field order gives a deterministic content comparison regardless of JSON key order.
  return {version:RECORD_VERSION,id:v.id,at:v.at,...d,...(v.ms!==undefined?{ms:v.ms}:{}),
    helped:v.helped,...(v.scramble!==undefined?{scramble:v.scramble,positionId:v.positionId}:{}),outcome:v.outcome,
    ...(v.moves !== undefined ? {moves:v.moves} : {}), ...(v.penalty!==undefined?{penalty:v.penalty}:{}),
    ...(v.set!==undefined?{set:v.set,place:v.place}:{}), ...(v.turns!==undefined?{turns:v.turns}:{}),
    ...(v.round !== undefined ? {round:v.round} : {}), ...(v.catalogue !== undefined ? {catalogue:v.catalogue} : {})};
}
// A dedicated five result is derived from committed records. Keep raw ms
// unchanged; +2 affects only the calculation. DNF is worst, two DNF means
// no average. An untimed/unfinished non-DNF record cannot produce a result.
export function averageOfFive(records){
  if(!Array.isArray(records)||records.length>5)throw error('invalid-set');
  const {items}=validateImport({version:RECORD_VERSION,count:records.length,items:records});
  if(items.some(r=>!r.set||r.set!==items[0].set||r.puzzle!==items[0].puzzle||r.surface!==items[0].surface))
    throw error('invalid-set');
  if(items.length<5)return {status:'incomplete',count:items.length};
  if(items.filter(r=>r.penalty==='dnf').length>1)return {status:'dnf',count:5};
  if(items.some(r=>r.penalty!=='dnf'&&(r.outcome!=='solved'||r.ms===undefined)))return {status:'ineligible',count:5};
  const time=r=>r.penalty==='dnf'?Infinity:r.ms+(r.penalty==='plus2'?2000:0);
  const ranked=[...items].sort((a,b)=>time(a)-time(b)||a.place-b.place);
  const kept=ranked.slice(1,4),sum=kept.reduce((n,r)=>n+BigInt(time(r)),0n);
  return {status:'complete',count:5,averageMs:Number(sum/3n)+Number(sum%3n)/3,
    dropped:[ranked[0].place,ranked[4].place],kept:kept.map(r=>r.place)};
}
export function newAttempt(fields, {crypto = globalThis.crypto, now = Date.now} = {}) {
  return validateAttempt({...fields, version:RECORD_VERSION, id:crypto.randomUUID(), at:fields.at===undefined?now():fields.at});
}
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function validateImport(history) {
  if (!object(history) || history.version !== RECORD_VERSION || !Array.isArray(history.items) ||
    !integer(history.count) || history.count !== history.items.length ||
    Object.keys(history).some(k => !['version','count','items','counted'].includes(k))) throw error('invalid-history');
  const records = new Map(), slots=new Map();
  for (const item of history.items) {
    const r = validateAttempt(item), had = records.get(r.id);
    if (had && !equal(had, r)) throw error('conflict');
    if (!had) {
      const slot=slotOf(r);if(slot&&slots.has(slot)&&slots.get(slot)!==r.id)throw error('conflict');
      if(slot)slots.set(slot,r.id);records.set(r.id,r);
    }
  }
  const flags=new Map();
  if(history.counted!==undefined){
    if(!Array.isArray(history.counted)||history.counted.length>records.size)throw error('invalid-counted');
    for(const raw of history.counted){
      const f=validateCounted(raw),r=records.get(f.id);
      if(!r||!canExclude(r)||flags.has(f.id))throw error('invalid-counted');
      flags.set(f.id,f);
    }
  }
  return {version:RECORD_VERSION,count:records.size,items:[...records.values()],...(flags.size?{counted:[...flags.values()]}:{})};
}
// A history-free v1 backup is deliberately handled by the old app owner, not this module.
// Scope is the app's directory (e.g. /gwil-mosaic-public/), never a user's identity.
export function createHistory(options = {}) {
  const scope = options.scope ?? (globalThis.location ? new URL('.', globalThis.location.href).pathname : undefined);
  if (typeof scope !== 'string' || !scope.startsWith('/') || !scope.endsWith('/') ||
    new URL(scope, 'https://scope.invalid').pathname !== scope) throw error('invalid-scope');
  const scopeKey = encodeURIComponent(scope);
  const name = 'cube-solve-play:history:' + scopeKey;
  const prefix = name + ':pending:';
  const outboxLimit = options.outboxLimit ?? 64;
  if (!integer(outboxLimit, 1, 1024)) throw error('invalid-limit');
  const storage = () => {const s = options.storage ?? globalThis.localStorage; if (!s) throw error('unavailable'); return s;};
  const factory = () => options.indexedDB ?? globalThis.indexedDB;
  const range = () => options.keyRange ?? globalThis.IDBKeyRange;
  let db = null, opening = null, cancelOpen = null;

  function open() {
    if (db) return Promise.resolve(db);
    if (opening) return opening;
    let request;
    try { request = factory().open(name, DB_VERSION); }
    catch (e) { return Promise.reject(error('unavailable', e)); }
    if (!request) return Promise.reject(error('unavailable'));
    let settled = false;
    const p = new Promise((resolve, reject) => {
      const fail = e => { if (!settled) {settled = true; reject(e);} };
      cancelOpen = () => fail(error('closed'));
      request.onblocked = () => fail(error('blocked'));
      request.onerror = () => fail(mapped(request.error));
      request.onupgradeneeded = e => {
        // A blocked or cancelled request may eventually resume. Don't upgrade after returning failure.
        if (settled || e.oldVersion !== 0) {
          try { request.transaction.abort(); } catch {}
          fail(error('schema'));
          return;
        }
        try {
          const store = request.result.createObjectStore(STORE, {keyPath:'id'});
          store.createIndex(BY_TIME, INDEX);
          store.createIndex(BY_PUZZLE_TIME, PUZZLE_INDEX);
          store.createIndex(BY_SET, SET_INDEX,{unique:true});
          store.createIndex(BY_SURFACE_TIME,SURFACE_INDEX);
          request.result.createObjectStore(COUNTED,{keyPath:'id'});
          request.result.createObjectStore(RETIRED,{keyPath:'id'});
        } catch (err) { try { request.transaction.abort(); } catch {} fail(mapped(err)); }
      };
      request.onsuccess = () => {
        const conn = request.result;
        if (settled) {conn.close(); return;}
        try {
          const tx=conn.transaction([STORE,COUNTED,RETIRED], 'readonly'),store=tx.objectStore(STORE);
          if (store.keyPath !== 'id' || !equal(store.index(BY_TIME).keyPath, INDEX)||
            !equal(store.index(BY_PUZZLE_TIME).keyPath,PUZZLE_INDEX)||
            !equal(store.index(BY_SET).keyPath,SET_INDEX)||!store.index(BY_SET).unique||
            !equal(store.index(BY_SURFACE_TIME).keyPath,SURFACE_INDEX)||tx.objectStore(COUNTED).keyPath!=='id'||tx.objectStore(RETIRED).keyPath!=='id') throw error('schema');
        } catch (e) {conn.close(); fail(error('schema', e)); return;}
        settled = true; db = conn;
        const invalidate = () => {conn.close(); if (db === conn) db = null;};
        conn.onversionchange = invalidate;
        conn.onclose = invalidate;
        resolve(conn);
      };
    });
    opening = p;
    const finish = () => {if (opening === p) {opening = null; cancelOpen = null;}};
    p.then(finish, finish);
    return p;
  }
  function close() {
    cancelOpen?.(); opening = null; cancelOpen = null;
    const conn = db; db = null; conn?.close();
  }
  // Promise resolves only on transaction complete, never on an individual request's success.
  async function transaction(mode, run) {
    const conn = await open();
    return new Promise((resolve,reject) => {
      let tx, failure, result;
      try {
        // Ask for strict durability where supported. Older engines may only support the two-argument API.
        if (mode==='readwrite') {
          try {tx=conn.transaction([STORE,COUNTED,RETIRED],mode,{durability:'strict'});}
          catch (e) {if (!(e instanceof TypeError)) throw e; tx=conn.transaction([STORE,COUNTED,RETIRED],mode);}
        } else tx=conn.transaction([STORE,COUNTED,RETIRED],mode);
      } catch (e) {reject(mapped(e)); return;}
      const fail = e => {
        failure ??= mapped(e);
        try {tx.abort();} catch {}
      };
      tx.onerror = e => {failure ??= mapped(e.target.error);}; // default abort remains enabled
      tx.onabort = () => reject(failure || mapped(tx.error || error('aborted')));
      tx.oncomplete = () => failure ? reject(failure) : resolve(result);
      try {run(tx.objectStore(STORE), v => {result = v;}, fail,tx.objectStore(COUNTED),tx.objectStore(RETIRED));}
      catch (e) {fail(e);}
    });
  }
  // A single transaction even for a bulk import. Queue a bounded number of requests
  // at a time; keep issuing follow-ups from request events to avoid inactive transactions.
  async function writeAll(records, {pending,flags=[],restore=false,progress=()=>{}} = {}) {
    if (!records.length) return {added:0,existing:0,issues:[]};
    const pendingSlots=new Map();
    for(const p of pending?.values()||[]){const slot=slotOf(p);if(slot){const ids=pendingSlots.get(slot)||new Set();ids.add(p.id);pendingSlots.set(slot,ids)}}
    const slotClash=r=>{const ids=pendingSlots.get(slotOf(r));return ids&&[...ids].some(id=>id!==r.id)};
    return transaction('readwrite', (store, done, fail, counted, retired) => {
      let next = 0, finished = 0, added = 0, existing = 0, halted = false;
      const issues = [], flaggedIds=new Set(flags.map(f=>f.id)), localIds=new Set();
      const stop = e => {halted = true; fail(e);};
      function advance() {
        if (halted || next >= records.length) return;
        const r = records[next++], request = store.get(r.id);
        request.onsuccess = () => {
          if (halted) return;
          try {
            if (request.result !== undefined) {
              if (!equal(validateAttempt(request.result), r)) {stop(error('conflict')); return;}
              // An incoming copy of the same committed record is harmless even
              // when its waiting twin clashes. Preserve and report the twin.
              const p = pending?.get(r.id);
              if ((p && !equal(p,r))||slotClash(r)) issues.push('conflict');
              if(flaggedIds.has(r.id))localIds.add(r.id);
              existing++; complete();
            } else {
              // No committed authority yet: two different valid records with
              // the same UUID really conflict. Reject the *whole* import.
              const p = pending?.get(r.id);
              if ((p && !equal(p,r))||slotClash(r)) {stop(error('conflict')); return;}
              // A corrected five has a fresh UUID. Its committed set/place
              // owns this position even when restoring an older backup.
              // Check before removing any retired-ID guard. Ordinary appends
              // still use the unique index to reject a competing claim.
              if(restore && r.set!==undefined){
                const occupied=store.index(BY_SET).get([r.set,r.place]);
                occupied.onsuccess=()=>{
                  if(halted)return;
                  try{
                    if(occupied.result===undefined){insert();return}
                    const local=validateAttempt(occupied.result);
                    if(local.puzzle!==r.puzzle || local.surface!==r.surface || local.mode!==r.mode)
                      throw error('conflict');
                    existing++;complete();
                  }catch(e){stop(e)}
                };
              }else insert();
              function insert(){
                const check=retired.get(r.id);
                check.onsuccess=()=>{
                  try{
                    if(halted)return;
                    if(check.result!==undefined){
                      if(!restore){stop(error('retired'));return}
                      retired.delete(r.id); // explicit restore may bring back a removed result
                    }
                    const add=store.add(r);
                    add.onsuccess=()=>{if(!halted){added++;complete()}};
                  }catch(e){stop(e)}
                };
              }
            }
          } catch (e) {stop(e);}
        };
      }
      function complete() {
        ++finished;
        if(finished%128===0||finished===records.length)progress(finished);
        if (finished === records.length) mergeFlags(0);
        else try {advance();} catch (e) {stop(e);}
      }
      // The attempt inserts and imported decisions share one transaction.
      // Local records keep their effective decision, including default true.
      function mergeFlags(i){
        if(halted)return;
        while(i<flags.length&&localIds.has(flags[i].id))i++;
        if(i===flags.length){done({added,existing,issues});return}
        const f=flags[i];
        const req=counted.get(f.id);
        req.onsuccess=()=>{
          try{
            if(req.result!==undefined){validateCounted(req.result);mergeFlags(i+1)}
            else {const put=counted.add(f);put.onsuccess=()=>mergeFlags(i+1)}
          }catch(e){stop(e)}
        }
      }
      for (let i = 0; i < Math.min(128, records.length); i++) advance();
    });
  }

  const keyOf = id => prefix + id;
  function keys(s) {
    const found = new Set();
    for (let i=0;i<s.length;i++) {
      const k = s.key(i);
      if (typeof k === 'string' && k.startsWith(prefix)) found.add(k);
    }
    return [...found];
  }
  function outbox() {
    const s = storage(), items = [], issues = [];
    for (const key of keys(s)) {
      const raw = s.getItem(key);
      if (raw === null) continue; // another tab may have committed it
      try {
        const record = validateAttempt(JSON.parse(raw));
        if (key !== keyOf(record.id)) throw error('invalid-record');
        items.push({key,raw,record});
      } catch {issues.push('invalid-pending');} // retain malformed data for diagnosis; never discard it
    }
    return {items,issues};
  }
  function removeIfUnchanged(key, raw) {
    try {
      const s = storage(), had = s.getItem(key);
      if (had === null) return true;
      if (had !== raw) return false;
      s.removeItem(key); return true;
    } catch {return false;}
  }
  // Callers must opt in for each attempt. Nothing is written when they decline.
  function enqueue(value, {eligible = false} = {}) {
    if (eligible !== true) return {status:'skipped'};
    try {
      const r = validateAttempt(value), s = storage(), key = keyOf(r.id), raw = JSON.stringify(r);
      const had = s.getItem(key);
      if (had !== null) {
        let prior;
        try { prior=validateAttempt(JSON.parse(had)); } catch {return {status:'rejected',code:'invalid-pending'};}
        if (!equal(prior, r)) return {status:'rejected',code:'conflict'};
        return {status:'pending',id:r.id};
      }
      // This cap is a back-pressure check, not a history retention limit. Across tabs
      // the count may race; localStorage itself supplies the hard quota. Never evict.
      // A different waiting result cannot claim the same set place. Tabs
      // can race this synchronous check; the unique DB index is authoritative.
      if(r.set&&outbox().items.some(x=>slotOf(x.record)===slotOf(r)&&x.record.id!==r.id))return {status:'rejected',code:'conflict'};
      if (keys(s).length >= outboxLimit) return {status:'rejected',code:'outbox-full'};
      s.setItem(key, raw);
      return {status:'pending',id:r.id};
    } catch (e) {return {status:'rejected',code:mapped(e).code};}
  }
  async function append(value, flags) {
    const queued = enqueue(value, flags);
    // Full is back-pressure on the synchronous waiting list, not on the DB.
    // Try a direct transaction; no pending durable copy exists on failure.
    if (queued.status === 'rejected' && queued.code === 'outbox-full') {
      try {
        const record = validateAttempt(value);
        await writeAll([record]);
        return {status:'committed',id:record.id,pendingCleanup:false};
      } catch (e) {
        return {status:'rejected',code:mapped(e).code,outboxCode:'outbox-full'};
      }
    }
    if (queued.status !== 'pending') return queued;
    try {
      const record = validateAttempt(value), key = keyOf(record.id);
      // The exact stored string is the cleanup token, including equivalent legacy key order.
      const raw = storage().getItem(key);
      if (raw !== null && !equal(validateAttempt(JSON.parse(raw)), record)) throw error('conflict');
      await writeAll([record]);
      return {status:'committed',id:record.id,pendingCleanup:raw !== null && !removeIfUnchanged(key,raw)};
    } catch (e) {
      const code=mapped(e).code;
      if(code==='retired'){
        // Do not resurrect an explicitly removed record from a stale tab.
        try{const key=keyOf(value.id),raw=storage().getItem(key);
          if(raw!==null&&equal(validateAttempt(JSON.parse(raw)),validateAttempt(value)))removeIfUnchanged(key,raw);
        }catch{}
        return {status:'rejected',code};
      }
      return {...queued,code};
    }
  }
  async function flush() {
    let snapshot;
    try {
      snapshot = outbox();
    } catch (e) {return {status:'pending',issues:[mapped(e).code]};}
    const {items,issues} = snapshot;
    let added=0,existing=0,cleanupRemaining=0,committed=0;
    const finished = (xs,result) => {
      added+=result.added;existing+=result.existing;committed+=xs.length;
      for (const x of xs) if (!removeIfUnchanged(x.key,x.raw)) cleanupRemaining++;
    };
    try {
      // First keep the efficient all-valid transaction. A malformed waiting
      // entry has already been excluded, but not removed, by outbox().
      finished(items,await writeAll(items.map(x=>x.record)));
    } catch (e) {
      const code=mapped(e).code;
      if (code==='conflict' || code==='invalid-record'||code==='retired') {
        // This batch has already aborted. Isolate individual record faults
        // so one unrepairable UUID cannot starve every subsequent result.
        for (const x of items) {
          try {finished([x],await writeAll([x.record]));}
          catch (failure) {const code=mapped(failure).code;issues.push(code);if(code==='retired'&&!removeIfUnchanged(x.key,x.raw))cleanupRemaining++;}
        }
      } else issues.push(code);
    }
    return {status:issues.length?(committed?'partial':'pending'):'committed',added,existing,cleanupRemaining,issues};
  }
  async function indexedLatest(index,values,limit,before,filter) {
    if((filter.countedOnly!==undefined&&typeof filter.countedOnly!=='boolean')||(filter.withCounted!==undefined&&typeof filter.withCounted!=='boolean'))throw error('invalid-filter');
    if (!integer(limit,1,1000)) throw error('invalid-limit');
    if (before !== undefined && (!object(before) || !integer(before.at,0,MAX_DATE) || !matching(before.id,UUID))) throw error('invalid-cursor');
    const lower=[...values,0,''],upper=[...values,before?.at??MAX_DATE,before?.id??'\uffff'];
    let bound;try{bound=range().bound(lower,upper,false,before!==undefined)}catch(e){throw mapped(e)}
    return transaction('readonly',(store,done,fail,counted)=>{
      const rows=[],request=store.index(index).openCursor(bound,'prev');
      request.onsuccess=()=>{
        try{
          const cursor=request.result;if(!cursor){done(rows);return}
          const r=validateAttempt(cursor.value);
          const add=flag=>{
            if(!filter.countedOnly||flag)rows.push(filter.withCounted?{...r,counted:flag}:r);
            if(rows.length===limit)done(rows);else cursor.continue();
          };
          if(canExclude(r)&&(filter.countedOnly||filter.withCounted)){
            const decision=counted.get(r.id);
            decision.onsuccess=()=>{try{add(decision.result===undefined||validateCounted(decision.result).counted)}catch(e){fail(e)}};
          }else add(true);
        }catch(e){fail(e)}
      };
    });
  }
  async function latest(filter,limit=5,before){return indexedLatest(BY_TIME,Object.values(dimensions(filter)),limit,before,filter)}
  async function latestAcross(filter,limit=5,before){return indexedLatest(BY_PUZZLE_TIME,Object.values(puzzleDimensions(filter)),limit,before,filter)}
  async function latestSurface(filter,limit=5,before){return indexedLatest(BY_SURFACE_TIME,Object.values(surfaceDimensions(filter)),limit,before,filter)}
  async function setCounted(id,value){
    if(!matching(id,UUID)||typeof value!=='boolean')throw error('invalid-counted');
    return transaction('readwrite',(store,done,fail,counted)=>{
      const get=store.get(id);
      get.onsuccess=()=>{
        try{
          if(!get.result)throw error('not-found');
          const r=validateAttempt(get.result);if(!canExclude(r))throw error('invalid-counted');
          const put=counted.put({id,counted:value});put.onsuccess=()=>done({id,counted:value});
        }catch(e){fail(e)}
      };
    });
  }
  async function readSet(set){
    if(!matching(set,UUID))throw error('invalid-set');
    let bound;try{bound=range().bound([set,1],[set,5])}catch(e){throw mapped(e)}
    return transaction('readonly',(store,done,fail)=>{
      const rows=[],request=store.index(BY_SET).openCursor(bound);
      request.onsuccess=()=>{
        try{const cursor=request.result;if(!cursor){done(rows);return}
          rows.push(validateAttempt(cursor.value));cursor.continue()
        }catch(e){fail(e)}
      };
    });
  }
  // Correction accepts only committed attempts. The locally retired ID
  // prevents a stale pending replay after a delete or replacement. A manual
  // backup merge may restore a retired ID (subject to normal conflicts).
  async function correct(id,replacement){
    if(!matching(id,UUID))throw error('invalid-record');
    const next=replacement===undefined?null:validateAttempt(replacement);
    if(next&&next.id===id)throw error('conflict');
    let snapshot;try{snapshot=outbox()}catch(e){throw mapped(e)}
    if(next&&snapshot.items.some(x=>x.record.id===next.id))throw error('conflict');
    const result=await transaction('readwrite',(store,done,fail,counted,retired)=>{
      const get=store.get(id);
      get.onsuccess=()=>{
        try{
          if(get.result===undefined)throw error('not-found');
          const old=validateAttempt(get.result);
          if(next&&slotOf(next)!==slotOf(old))throw error('invalid-set');
          const decision=counted.get(id);
          decision.onsuccess=()=>{
            try{
              const flag=decision.result===undefined?null:validateCounted(decision.result);
              if(next&&flag&&!canExclude(next))throw error('invalid-counted');
              const apply=()=>{
                // Requests execute in order in the same transaction:
                // vacate the old slot, retire old UUID, insert fresh record.
                store.delete(id);counted.delete(id);retired.put({id});
                if(next){store.add(next);if(flag)counted.add({id:next.id,counted:flag.counted})}
                done({id,...(next?{replacementId:next.id}:{})});
              };
              if(!next){apply();return}
              const seen=store.get(next.id);
              seen.onsuccess=()=>{
                try{
                  if(seen.result!==undefined)throw error('conflict');
                  const check=retired.get(next.id);
                  check.onsuccess=()=>{try{if(check.result!==undefined)throw error('conflict');apply()}catch(e){fail(e)}};
                }catch(e){fail(e)}
              };
            }catch(e){fail(e)}
          };
        }catch(e){fail(e)}
      };
    });
    // Only remove an exact captured pending copy of the retired UUID after
    // commit. Any later retry is rejected by the retired-ID store.
    for(const x of snapshot.items)if(x.record.id===id)removeIfUnchanged(x.key,x.raw);
    return result;
  }
  async function remove(id){return correct(id)}
  async function replace(id,record){if(record===undefined)throw error('invalid-record');return correct(id,record)}
  async function merge(history,{onProgress}={}) {
    if(onProgress!==undefined&&typeof onProgress!=='function')throw error('invalid-progress');
    const normalized = validateImport(history);
    let snapshot;
    try {snapshot = outbox();} catch (e) {throw mapped(e);}
    const pending = new Map(snapshot.items.map(x=>[x.record.id,x.record]));
    // Malformed *local* waiting entries do not block a validated import.
    // Legitimate same-ID conflicts still abort the imported transaction.
    const total=normalized.count,notify=(phase,completed)=>{try{onProgress?.({phase,completed,total})}catch{}};
    let processed=0;notify('writing',0);
    try{
      const result=await writeAll(normalized.items,{pending,flags:normalized.counted??[],restore:true,
        progress:n=>{processed=n;notify('writing',n)}});
      notify('committed',total);
      return {...result,issues:[...snapshot.issues,...result.issues]};
    }catch(e){notify('aborted',processed);throw e}
  }
  // One committed-store read snapshot + pending entries captured before it. Pending and
  // committed copies with the same content appear once. A bad waiting entry
  // is kept locally; export good records with explicit partial status/issues.
  // The committed version wins over a clashing, uncommitted waiting copy.
  async function exportBatches({batchSize = 500} = {}) {
    if (!integer(batchSize,1,1000)) throw error('invalid-limit');
    let snapshot;
    try {snapshot = outbox();} catch (e) {throw mapped(e);}
    const {items,issues} = snapshot;
    const pending = new Map(items.map(x=>[x.record.id,x.record]));
    return transaction('readonly',(store,done,fail,counted,retired) => {
      let count = 0, batch = [], batches = [];const committedSlots=new Set(),eligibleFlags=new Set();
      const add = r => {batch.push(r); count++; if (batch.length===batchSize) {batches.push(batch); batch=[];}};
      const request = store.openCursor();
      request.onsuccess = () => {
        try {
          const cursor = request.result;
          if (cursor) {
            const r = validateAttempt(cursor.value), p = pending.get(r.id);
            if (p && !equal(p,r)) issues.push('conflict');
            pending.delete(r.id);if(canExclude(r))eligibleFlags.add(r.id);const slot=slotOf(r);if(slot)committedSlots.add(slot);add(r);cursor.continue();
          } else {
            // A committed slot wins. Two distinct waiting-only records
            // claiming the same slot have no committed authority: omit
            // both from this partial export and retain both keys locally.
            const pendingSlots=new Map(),active=[];
            // Retired IDs are local replay guards, not backup data. Exclude
            // stale waiting copies even if a tab queued one after removal.
            const waiting=[...pending.values()];
            function addWaiting(i){
              if(i===waiting.length){
                for(const r of active){const slot=slotOf(r);if(slot)pendingSlots.set(slot,(pendingSlots.get(slot)||0)+1)}
                for(const r of active){const slot=slotOf(r);
                  if(slot&&(committedSlots.has(slot)||pendingSlots.get(slot)>1))issues.push('conflict');
                  else add(r);
                }
                finish();return
              }
              const r=waiting[i],check=retired.get(r.id);
              check.onsuccess=()=>{
                try{
                  if(check.result===undefined)active.push(r);
                  addWaiting(i+1);
                }catch(e){fail(e)}
              };
            }
            function finish(){
            if (batch.length) batches.push(batch);
            const flags=[],get=counted.openCursor();
            get.onsuccess=()=>{
              try{
                const c=get.result;
                if(c){const f=validateCounted(c.value);if(!eligibleFlags.has(f.id))throw error('invalid-counted');flags.push(f);c.continue()}
                else done({version:RECORD_VERSION,count,batches,status:issues.length?'partial':'complete',issues,...(flags.length?{counted:flags}:{})});
              }catch(e){fail(e)}
            };
            }
            addWaiting(0);
          }
        } catch (e) {fail(e);}
      };
    });
  }
  return Object.freeze({enqueue,append,flush,latest,latestAcross,latestSurface,setCounted,remove,replace,readSet,exportBatches,merge,validateImport,close});
}
