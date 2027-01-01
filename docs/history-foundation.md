# Solve history: isolated storage foundation (#149)

Phase 1 only. No existing game imports this module, no production asset or service worker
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

* `newAttempt(fields)` supplies a version-4 UUID and UTC epoch-millisecond timestamp.
  Create it once at the eligible finish, retain that same immutable record for retry,
  and never reuse the UUID for different content. The v1 schema also requires puzzle
  (3x3, 2x2, pyraminx), source, surface (real/screen), mode, elapsed milliseconds,
  helped flag and scramble; optional level (missing becomes -1), moves, round and
  catalogue reference. Validation returns canonical field order; unknown fields
  and unsupported versions are rejected. No photographs, device IDs or derived results.
* `enqueue(record, {eligible:true})` synchronously persists one pending item per
  UUID; `append(record, {eligible:true})` enqueues and attempts the database insert.
  Without an explicit true flag they return `skipped` with no writes. Other
  statuses are `rejected` (with code: caller must retain result for retry),
  `pending` (with optional code: queued but not confirmed committed), or
  `committed` (with optional pending-cleanup indication). A pending status is
  not a promise of permanent storage. A failed enqueue never evicts data.
* `flush()` retries a snapshot of pending records in a single transaction. It
  removes only the exact unchanged pending entries after transaction completion.
  It returns the number added/already present and cleanup remaining; if unsuccessful
  it returns pending with issue codes. Malformed pending entries are retained and
  reported, not silently discarded. Call it on next enabled use; there is no
  automatic startup handler or gameplay capture in this phase.
* `latest({puzzle,source,surface,mode,level}, limit=5, before?)` reads only
  committed attempts, newest first, through a composite index and bounded reverse
  cursor. Pass the last row's `{at,id}` as the exclusive next-page cursor. A missing
  level matches sentinel -1, not all levels. UUID breaks equal-time ties.
* `merge({version:1,count,items})` validates the complete array and rejects bad
  count, malformed records, conflicting duplicates and conflicting pending
  entries; it performs one read/write transaction, returning added and existing
  counts. Retries of identical content cannot overwrite or multiply records.
  A conflict or transaction failure rolls back the whole committed history import.
* `exportBatches({batchSize:500})` returns `{version,count,batches}`, merging
  a single committed cursor snapshot with pending entries captured before that
  snapshot. Identical copies appear once; corruption/conflict fails the export.
  Batches bound individual arrays but the whole export is still in memory; this
  is not a streaming file writer or a cross-store snapshot.
* `close()` closes the connection. A version change invalidates the connection;
  a blocked or newer-schema open is reported instead of deleting/resetting data.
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
`history: {version:1,count,items}` section, made by flattening the export
batches. Older history-free files must remain valid. Existing v109–v112 backup
size limits and behaviour are unchanged by this phase. The first version that
actually writes history will need a separately reviewed size-limit change: 100k
synthetic items alone exceed 22 MB. An old app may ignore a new history section
if the file fits its limit; its later export does not preserve data it doesn't
understand. Keep the original backup.

Future restore must validate the whole file first, atomically merge history,
then apply the existing stores and explicitly report any partial failure.
History transaction atomicity does not extend to localStorage or other stores.
No staging store was added. Measure actual browsers before deciding whether one
file/one transaction is viable at the upper bound. Retention, deletion, practice,
DNF, averages, UI, eligibility rules, legacy aggregate boundaries, and any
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
backup round trips, denied/quota/blocked storage, version changes and unchanged
legacy sentinel values. The browser harness also exercises separate tabs sharing
the real origin, closing before replay and concurrent repeated insertion.

Local Node simulation on 1 Jan 2027: all assertions passed; one transaction at each
size succeeded. Synthetic benchmark includes 20 additional appended items.
Rounded measurements, not browser/device performance claims:

| Starting records | JSON bytes (final) | Bulk write ms | Latest five p95 ms | Append p95 ms | Export ms | Import ms | Process RSS sample MB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 30,395 | 9 | 1.52 | 0.40 | 6 | 4 | 55 |
| 1,000 | 258,096 | 49 | 0.51 | 0.31 | 52 | 38 | 67 |
| 10,000 | 2,535,097 | 504 | 0.34 | 0.15 | 146 | 358 | 167 |
| 100,000 | 25,337,118 | 3,136 | 0.47 | 0.20 | 1,759 | 3,225 | 510 |

RSS includes the entire Node process and fake engine, is sampled after the run,
not peak memory or an estimate of mobile memory. The real Chrome run was not
possible in the authoring environment: executable missing, Playwright browser
download returned HTTP 403. Independent real-browser timings and failure
behaviour remain required before production design decisions.
