// Isolated local history infrastructure. Nothing in the game imports this module.
// Version 1 records are immutable; the caller decides whether an attempt is eligible.
const RECORD_VERSION = 1, DB_VERSION = 1;
const STORE = 'attempts', BY_TIME = 'byTime';
const INDEX = ['puzzle', 'source', 'surface', 'mode', 'level', 'at', 'id'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const SLUG = /^[a-z][a-z0-9-]{0,47}$/;
const REF = /^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/;
const MAX_DATE = 8640000000000000;
const FIELDS = new Set(['version','id','at','puzzle','source','surface','mode','level','ms','helped','scramble','moves','round','catalogue']);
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
    InvalidStateError:'unavailable', NotAllowedError:'unavailable', AbortError:'aborted'})[e?.name] || 'storage';
  return error(code, e);
}
function dimensions(v) {
  if (!object(v) || !['3x3', '2x2', 'pyraminx'].includes(v.puzzle) ||
    !matching(v.source, SLUG) || !['real', 'screen'].includes(v.surface) ||
    !matching(v.mode, SLUG) || !(v.level === undefined || integer(v.level, -1, 10000))) throw error('invalid-filter');
  return {puzzle:v.puzzle, source:v.source, surface:v.surface, mode:v.mode, level:v.level ?? -1};
}
export function validateAttempt(v) {
  if (!object(v) || Object.keys(v).some(k => !FIELDS.has(k)) || v.version !== RECORD_VERSION ||
    !matching(v.id, UUID) || !integer(v.at, 0, MAX_DATE) || !integer(v.ms) || typeof v.helped !== 'boolean' ||
    !matching(v.scramble, /^[A-Za-z0-9' ]{1,4096}$/) || v.scramble.trim() !== v.scramble ||
    (v.moves !== undefined && !integer(v.moves)) || (v.round !== undefined && !matching(v.round, REF)) ||
    (v.catalogue !== undefined && !matching(v.catalogue, REF))) throw error('invalid-record');
  let d;
  try { d = dimensions(v); } catch (e) { throw error('invalid-record', e); }
  // Fixed field order gives a deterministic content comparison regardless of JSON key order.
  return {version:RECORD_VERSION,id:v.id,at:v.at,...d,ms:v.ms,helped:v.helped,scramble:v.scramble,
    ...(v.moves !== undefined ? {moves:v.moves} : {}), ...(v.round !== undefined ? {round:v.round} : {}),
    ...(v.catalogue !== undefined ? {catalogue:v.catalogue} : {})};
}
export function newAttempt(fields, {crypto = globalThis.crypto, now = Date.now} = {}) {
  return validateAttempt({...fields, version:RECORD_VERSION, id:crypto.randomUUID(), at:now()});
}
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function validateImport(history) {
  if (!object(history) || history.version !== RECORD_VERSION || !Array.isArray(history.items) ||
    !integer(history.count) || history.count !== history.items.length ||
    Object.keys(history).some(k => !['version','count','items'].includes(k))) throw error('invalid-history');
  const records = new Map();
  for (const item of history.items) {
    const r = validateAttempt(item), had = records.get(r.id);
    if (had && !equal(had, r)) throw error('conflict');
    if (!had) records.set(r.id, r);
  }
  return {version:RECORD_VERSION,count:records.size,items:[...records.values()]};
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
        } catch (err) { try { request.transaction.abort(); } catch {} fail(mapped(err)); }
      };
      request.onsuccess = () => {
        const conn = request.result;
        if (settled) {conn.close(); return;}
        try {
          const store = conn.transaction(STORE, 'readonly').objectStore(STORE);
          if (store.keyPath !== 'id' || !equal(store.index(BY_TIME).keyPath, INDEX)) throw error('schema');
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
          try {tx=conn.transaction(STORE,mode,{durability:'strict'});}
          catch (e) {if (!(e instanceof TypeError)) throw e; tx=conn.transaction(STORE,mode);}
        } else tx=conn.transaction(STORE,mode);
      } catch (e) {reject(mapped(e)); return;}
      const fail = e => {
        failure ??= mapped(e);
        try {tx.abort();} catch {}
      };
      tx.onerror = e => {failure ??= mapped(e.target.error);}; // default abort remains enabled
      tx.onabort = () => reject(failure || mapped(tx.error || error('aborted')));
      tx.oncomplete = () => failure ? reject(failure) : resolve(result);
      try {run(tx.objectStore(STORE), v => {result = v;}, fail);}
      catch (e) {fail(e);}
    });
  }
  // A single transaction even for a bulk import. Queue a bounded number of requests
  // at a time; keep issuing follow-ups from request events to avoid inactive transactions.
  async function writeAll(records, {pending} = {}) {
    if (!records.length) return {added:0,existing:0,issues:[]};
    return transaction('readwrite', (store, done, fail) => {
      let next = 0, finished = 0, added = 0, existing = 0, halted = false;
      const issues = [];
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
              if (p && !equal(p,r)) issues.push('conflict');
              existing++; complete();
            } else {
              // No committed authority yet: two different valid records with
              // the same UUID really conflict. Reject the *whole* import.
              const p = pending?.get(r.id);
              if (p && !equal(p,r)) {stop(error('conflict')); return;}
              const add = store.add(r);
              add.onsuccess = () => {if (!halted) {added++; complete();}};
            }
          } catch (e) {stop(e);}
        };
      }
      function complete() {
        if (++finished === records.length) done({added,existing,issues});
        else try {advance();} catch (e) {stop(e);}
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
    } catch (e) {return {...queued,code:mapped(e).code};}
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
      if (code==='conflict' || code==='invalid-record') {
        // This batch has already aborted. Isolate individual record faults
        // so one unrepairable UUID cannot starve every subsequent result.
        for (const x of items) {
          try {finished([x],await writeAll([x.record]));}
          catch (failure) {issues.push(mapped(failure).code);}
        }
      } else issues.push(code);
    }
    return {status:issues.length?(committed?'partial':'pending'):'committed',added,existing,cleanupRemaining,issues};
  }
  async function latest(filter, limit = 5, before) {
    const d = dimensions(filter);
    if (!integer(limit,1,1000)) throw error('invalid-limit');
    if (before !== undefined && (!object(before) || !integer(before.at,0,MAX_DATE) || !matching(before.id,UUID))) throw error('invalid-cursor');
    const values = Object.values(d);
    const lower = [...values,0,''], upper = [...values,before?.at ?? MAX_DATE,before?.id ?? '\uffff'];
    let bound;
    try {bound = range().bound(lower,upper,false,before !== undefined);} catch (e) {throw mapped(e);}
    return transaction('readonly',(store,done,fail) => {
      const rows = [], request = store.index(BY_TIME).openCursor(bound,'prev');
      request.onsuccess = () => {
        try {
          const cursor = request.result;
          if (!cursor) {done(rows); return;}
          rows.push(validateAttempt(cursor.value));
          if (rows.length===limit) done(rows); else cursor.continue();
        } catch (e) {fail(e);}
      };
    });
  }
  async function merge(history) {
    const normalized = validateImport(history);
    let snapshot;
    try {snapshot = outbox();} catch (e) {throw mapped(e);}
    const pending = new Map(snapshot.items.map(x=>[x.record.id,x.record]));
    // Malformed *local* waiting entries do not block a validated import.
    // Legitimate same-ID conflicts still abort the imported transaction.
    const result = await writeAll(normalized.items,{pending});
    return {...result,issues:[...snapshot.issues,...result.issues]};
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
    return transaction('readonly',(store,done,fail) => {
      let count = 0, batch = [], batches = [];
      const add = r => {batch.push(r); count++; if (batch.length===batchSize) {batches.push(batch); batch=[];}};
      const request = store.openCursor();
      request.onsuccess = () => {
        try {
          const cursor = request.result;
          if (cursor) {
            const r = validateAttempt(cursor.value), p = pending.get(r.id);
            if (p && !equal(p,r)) issues.push('conflict');
            pending.delete(r.id); add(r); cursor.continue();
          } else {
            for (const r of pending.values()) add(r);
            if (batch.length) batches.push(batch);
            done({version:RECORD_VERSION,count,batches,status:issues.length?'partial':'complete',issues});
          }
        } catch (e) {fail(e);}
      };
    });
  }
  return Object.freeze({enqueue,append,flush,latest,exportBatches,merge,validateImport,close});
}
