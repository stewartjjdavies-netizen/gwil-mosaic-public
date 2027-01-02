# Solve history: isolated storage foundation (#149)

Phase 1 isolated draft, including the agreed #149 record fields (2 Jan 2027). No existing game imports this module, no production asset or service worker
changes, no migration, and no changes to any saved puzzle, streak, lesson, record,
catalogue or retention setting. The existing owners remain authoritative. It is not
a user-visible history feature or a release candidate.

## Interface

`history/attempts.mjs` exports `createHistory(options)`, `newAttempt(fields)`,
`validateAttempt(value)`, `validateImport(history)` and `HistoryError`. The
factory takes an app-directory scope (default: directory of the current URL),
optional IndexedDB/key-range/localStorage test adapters, and an outbox limit (default 64).
It does not open a database or access storage until an operation needs it. All state
is local to the origin and app directory.

* `newAttempt(fields)` supplies a version-4 UUID and UTC epoch-millisecond timestamp (or validates an explicitly supplied earlier at).
  In My Times, a manually entered real-cube practice result (source `typed`)
  can omit both position and scramble. Supply positive `ms` unless the result
  is a DNF, in which case the duration can be absent.
  Create it once at the eligible finish, retain that same immutable record for retry,
  and never reuse the UUID for different content. The v1 schema also requires puzzle
  (3x3, 2x2, pyraminx), source, surface (real/screen), mode,
  helped flag, outcome (solved/lost/ended) and by default scramble and positionId.
  A time-only record must omit both; one missing alone or other sources/surfaces are refused.
  Supply positionId from the game's canonical shelved-position representation:
  54 URFDLB symbols (nine each) for 3×3, 24 (four each) for 2×2, 36 YBRG
  (nine each) for Pyraminx. This module checks length and counts only; it does
  not canonicalise, solve or check physical reachability. Optional level (missing
  becomes -1), positive integer raw elapsed milliseconds (ms), moves, round and
  catalogue reference. Untimed attempts omit ms; do not encode zero or null.
  Optional penalty plus2 requires a timed real-cube record; raw ms is unchanged.
  Optional dnf permits both a finished (solved) DNF and unfinished (ended) DNF.
  Optional set (v4 UUID) and place (1–5) must occur together.
  Optional turns is a compact string produced by packTurns. On real cubes
  only typed entries with a scramble and position can include turns.
  Every typed turn must have elapsed time 0. Coach can use move order but
  cannot infer speed or pauses. A separate total time remains valid.
  The caller controls mode and eligibility. Validation returns canonical field order; unknown fields
  and unsupported versions are rejected. No photographs, device IDs or derived results.
* `packTurns(puzzle, [[move,elapsedMs], ...])` / `unpackTurns(puzzle,string)`
  encode/decode a bounded, nonempty sequence of 1–1,000 moves with nondecreasing
  integer milliseconds from the attempt start (maximum seven days). Each
  unsigned base-128 varint packs elapsed delta × 32 + move code, followed by
  unpadded canonical base64url. Cube codes follow U,R,F,D,L,B, each plain,
  prime, half; Pyraminx codes follow U,L,R,B,u,l,r,b, each plain, prime.
  No rotations are encoded. A caller may omit turns; the module does not
  capture moves automatically or infer omitted time.
* `enqueue(record, {eligible:true})` synchronously persists one pending item per
  UUID; `append(record, {eligible:true})` enqueues and attempts the database insert.
  Without an explicit true flag they return `skipped` with no writes. Other
  statuses are `rejected` (with code: caller must retain result for retry),
  `pending` (with optional code: queued but not confirmed committed), or
  `committed` (with optional pending-cleanup indication). A pending status is
  not a promise of permanent storage. A failed enqueue never evicts data.
  If the outbox is full, only `append` tries a direct DB transaction. If that
  fails it returns rejected with the storage error and `outboxCode:'outbox-full'`;
  there is no queued copy, so the caller must keep the result for retry.
* `flush()` retries a snapshot of pending records in a single transaction. It
  excludes malformed waiting entries and, if a conflicting record aborts the
  transaction, retries the valid records individually. It removes only the exact
  unchanged entries whose own transaction completed. Returns added/already present,
  pending cleanup remaining and issue codes; status is `partial` if some were
  committed but there were issues, `pending` if nothing committed and there were
  issues, otherwise `committed`. Bad entries remain for diagnosis, not silently
  discarded. A system-level error may block the batch until storage recovers.
  Call it on next enabled use; no automatic startup handler or gameplay capture.
* `latest({puzzle,source,surface,mode,level}, limit=5, before?)` reads only
  committed attempts, newest first, through a composite index and bounded reverse
  cursor. Pass the last row's `{at,id}` as the exclusive next-page cursor. A missing
  level matches sentinel -1, not all levels. UUID breaks equal-time ties.
* `latestAcross({puzzle,surface,mode}, limit=5, before?)` is the same bounded
  paging contract across all sources and levels; it uses a separate index.
* `latestSurface({puzzle,surface}, limit=5, before?)` pages across modes,
  sources and levels on a separate chronological index. The caller can
  distinguish practice and competition using the returned mode.
* `setCounted(id, boolean)` stores a mutable decision in a separate IndexedDB
  object store, without altering the immutable attempt. Only committed
  practice attempts outside a five are eligible; do not report success for
  a pending attempt (retry once committed). A missing flag means true.
  Any of the three latest queries can add `withCounted:true` to expose the
  effective counted boolean, and/or `countedOnly:true` to skip excluded rows
  before filling the page. Without flags the original record shape is returned.
  The caller still applies ordinary result eligibility (DNF, outcome, etc.).
* `readSet(set)` reads the committed subset of five slots in place order,
  and `averageOfFive(records)` derives the result without writing anything.
  A unique compound index ensures two IDs cannot occupy the same set/place,
  including imports; pending conflicts are also detected. Identical retries
  are safe. After five distinct places of the same puzzle and surface, drop
  best/worst (one DNF is worst; two DNFs mean no average), apply +2 only in
  the calculation, and average the remaining three. Returns a status
  incomplete, ineligible, dnf or complete, with count; complete also returns
  exact averageMs and kept/dropped places. No average is stored.
* `remove(id)` removes a committed attempt and its count decision atomically.
  `replace(id,newRecord)` validates a fresh UUID/record and removes the old
  record, preserves the same set/place (including no set), transfers the
  count decision if valid for the new record, and inserts the new record
  in one transaction. An ID conflict, malformed record or failed write
  rolls back everything. The caller decides which game results may be corrected.
  Pending-only attempts must first commit. Do not reuse UUIDs. A local
  retired-ID store stops stale tab/outbox retries from resurrecting a
  deleted result; these small local guards are not backed up; no automatic
  retention or pruning is imposed. Explicit restore may bring back deleted
  records (occupied places stay local as described below). A waiting retired copy
  is excluded from export and can be cleaned on replay without revival.
* `merge({version:1,count,items,counted?}, {onProgress}?)` validates the complete array and rejects bad
  count, malformed *imported* records and conflicting duplicates; it performs one
  read/write transaction, returning added and existing counts plus local issue
  codes. Retries of identical content cannot overwrite or multiply records.
  Optional onProgress receives {phase,completed,total} beginning at
  writing/0, then every 128 processed records and the final record.
  These are **processed** records in an uncommitted transaction, not saved.
  Only committed (after actual transaction complete) confirms success;
  aborted reports failure and the promise rejects. Callback errors do not
  affect storage. The caller still needs a validating/finishing message;
  progress includes normalized distinct attempt count, not other app stores.
  Malformed local waiting entries do not prevent a valid import; they remain
  locally and are reported. If an incoming result matches a committed record but
  clashes with its waiting twin, the committed version wins and the clash is
  reported. A genuine conflict against committed content or a valid waiting-only
  record, or transaction failure, rolls back the whole imported transaction.
  On explicit restore, a committed set/place with a different ID wins
  over the backup copy of that go. The import counts it as existing,
  keeps its local penalty and any retired-ID guard, and imports unrelated
  records. The puzzle, surface and mode must agree. Different IDs for one
  place within a single backup still invalidate it. A competing waiting-only
  claim still blocks import. Ordinary append and flush cannot replace a slot.
* `exportBatches({batchSize:500})` returns `{version,count,batches,status,issues}`, merging
  a single committed cursor snapshot with pending entries captured before that
  snapshot. Identical copies appear once; a malformed waiting entry or a waiting
  twin clashing with committed content is excluded with an issue code and
  `status:'partial'` (the committed copy is included). If two waiting-only
  records claim the same set/place, neither is exported and both remain pending.
  Otherwise status is
  `complete`. Bad waiting keys remain untouched. Inaccessible storage or corrupt
  committed records still fail rather than silently omit unknown data.
  Optional `counted: [{id,counted}]` contains explicit decisions for committed
  practice records; it is absent when there are none. Import validates each
  decision against the included record, rejects duplicates/unknown IDs and
  competition/five flags, and imports records/decisions atomically. Where
  the phone already has a record, its effective decision wins (including
  default true or explicit re-inclusion); otherwise the imported decision is
  applied. Carry this member along when flattening; never treat it as another
  attempt or modify immutable record content.
  Batches bound individual arrays but the whole export is still in memory; this
  is not a streaming file writer or a snapshot of other game stores.
* `close()` closes the connection. A version change invalidates the connection;
  a blocked or newer-schema open is reported instead of deleting/resetting data.
  This is still the unpublished v1 draft; a database made by the earlier
  synthetic draft without the required indexes/stores now reports schema error and
  is left intact. No production migration or reset is implemented.
  Strict IndexedDB durability is requested where the engine supports it. The
  module cannot guarantee persistence against OS eviction, browser storage clearing,
  power failure, or unavailable/quota-limited storage.

Separate per-ID outbox keys avoid shared-array rewrites. The cap is a soft
back-pressure count (tabs can race), not a history retention policy. IndexedDB
serializes inserts and ID conflicts. LocalStorage has no cross-tab compare-and-swap:
cleanup is guarded by comparison with the exact queued string, but callers must
not deliberately reuse an ID across different records, especially concurrently.
Equal repeats and separate unique IDs are the intended usages. No cross-device
sync beyond explicit backup/restore; no background contact with a server.

## Future backup integration (not implemented here)

The agreed format is one existing `MosaicStudio` v1 file with the optional
`history: {version:1,count,items,counted?}` section, made by flattening the export
batches. The future caller MUST check the returned status/issues before flattening:
`partial` is an incomplete history backup, not a success message. Warn clearly
that some waiting entries were omitted, permit backing up valid history and all
other stores, retain the diagnostic locally and keep any previous complete file.
Older history-free files must remain valid. Existing v109–v112 backup
size limits and behaviour are unchanged by this phase. The first version that
actually writes history will need a separately reviewed size-limit change: 100k
synthetic items alone exceed 22 MB. An old app may ignore a new history section
if the file fits its limit; its later export does not preserve data it doesn't
understand. Keep the original backup.

Future restore must validate the whole file first, atomically merge history,
then apply the existing stores and explicitly report any partial failure.
History transaction atomicity does not extend to localStorage or other stores.
No staging store was added. Measure actual browsers before deciding whether one
file/one transaction is viable at the upper bound. Retention, deletion, practice capture,
UI, eligibility rules, legacy aggregate boundaries, and any
production integration require a separate agreed phase. Never fabricate past
attempts or double-count My Scrambles results.

## Synthetic tests

Node (test-only fake-indexeddb, no app dependency):

```sh
npm install --prefix /tmp/csp-history-test --ignore-scripts --no-save fake-indexeddb@6.2.9
NODE_PATH=/tmp/csp-history-test/node_modules node tests/history-node.mjs
NODE_PATH=/tmp/csp-history-test/node_modules BENCH=1 node tests/history-node.mjs
```

Real Chromium (Playwright available via NODE_PATH; isolated localhost origin;
no real saves; optionally set CHROMIUM to a locally installed browser path):

```sh
node tests/history-browser.mjs
BENCH=1 CPU_RATE=4 node tests/history-browser.mjs
```

The portable suite covers lazy opt-in, schema, indexed ties and paging, repeated
and concurrent clients, pending replay, transactional conflicts/late aborts,
salvage of valid waiting records alongside malformed and clashing entries,
direct commit/rejection when the outbox is full, explicit partial export and
atomic import with local diagnostics, backup round trips, denied/quota/blocked
storage, version changes and unchanged legacy sentinel values. The browser harness also exercises separate tabs sharing
the real origin, closing before replay and concurrent repeated insertion.

Local Node simulation on 2 Jan 2027: all portable assertions passed,
including position counts/fixtures, optional timing, malformed turn encoding,
across-source/level/mode paging, typed dates, mutable counting choices and local-wins atomic import, time-only records, atomic corrections/retirement, restore progress, unique set slots, partial recovery, derived
average, and unchanged legacy values. One transaction at each benchmark size
succeeded, followed by full export/import. Synthetic benchmark includes
20 additional appended items. Rounded measurements, not browser/device claims:

| Starting records | JSON bytes (final) | Bulk write ms | Latest five p95 ms | Append p95 ms | Export ms | Import ms | Process RSS sample MB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 41,075 | 19 | 1.85 | 2.49 | 9 | 17 | 62 |
| 1,000 | 348,876 | 60 | 0.77 | 0.67 | 24 | 74 | 77 |
| 10,000 | 3,426,877 | 713 | 0.47 | 0.26 | 266 | 796 | 218 |
| 100,000 | 34,238,898 | 6,699 | 0.41 | 0.34 | 2,630 | 6,471 | 666 |

A separate 10,000-record history-section-only test used a 100-turn, about
32-second synthetic trace (267 characters encoded; 278 additional JSON bytes
per traced record). Each case was written, exported, imported and read back:

| Traced records | JSON bytes | Write + export ms | Import + read ms |
| ---: | ---: | ---: | ---: |
| 0% | 3,540,037 | 768 | 826 |
| 10% | 3,818,037 | 1,108 | 1,064 |
| 100% | 6,320,037 | 1,293 | 1,507 |

Actual backup size depends on scramble, metadata, trace length/timing and the
other stores. These do not change the existing 22 MB cap or guarantee that a
combined file fits it. RSS includes the whole Node process and fake engine,
sampled after the run rather than peak memory. Real Chromium harness includes
separate-tab set-slot and replacement races, stale replay and atomic rollback; no Chrome executable was
available to the author. Independent real-browser timings/failure behaviour,
actual phone memory and future integration/offline/saved-data/streak checks
remain required before production decisions.
