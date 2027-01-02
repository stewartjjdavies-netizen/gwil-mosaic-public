// Dependency only for local tests. Install outside the project, then set NODE_PATH.
// npm install --prefix /tmp/csp-history-test --ignore-scripts --no-save fake-indexeddb@6.2.9
// NODE_PATH=/tmp/csp-history-test/node_modules node tests/history-node.mjs
import {createRequire} from 'node:module';
import {runHistorySuite,benchmarkHistory,benchmarkTurnBackups} from './history-suite.mjs';
const require=createRequire(import.meta.url);
const {indexedDB,IDBKeyRange,IDBObjectStore}=require('fake-indexeddb');
await runHistorySuite({indexedDB,keyRange:IDBKeyRange,adder:IDBObjectStore.prototype});
if(process.env.BENCH==='1'){
  await benchmarkHistory({indexedDB,keyRange:IDBKeyRange,memory:()=>process.memoryUsage().rss});
  await benchmarkTurnBackups({indexedDB,keyRange:IDBKeyRange});
}
