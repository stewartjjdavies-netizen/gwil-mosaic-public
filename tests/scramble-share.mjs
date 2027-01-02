// Run from the repository: node tests/scramble-share.mjs.
// Tests the actual library parser and model interfaces without writing to storage.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import '../scramble-share.js';
import '../cube-check.js';
import '../library.js';
import * as two from '../two/model.mjs';
import {fromMoves} from '../two/input.mjs';
import * as pyramid from '../pyraminx/model.mjs';
import '../pyraminx/saved.js';

const S=globalThis.ScrambleShare,C=globalThis.CubeCheck,L=globalThis.CubeLibrary,P=globalThis.PyraminxSaved;
const base='https://example.test/gwil-mosaic-public/index.html?private=not-shared#old';
const examples={'3x3':["R","U'","F2","L","B'","D2"],'2x2':["L","R2","B","F'","U2","D'"],pyraminx:["U","l'","r","B","u'","R'","b","L"]};
const names={'3x3':'Ciwb 🧊 / 日本語 <b> " & #','2x2':'Cubo pequeño 🧊','pyraminx':'ピラミンクス & <test>'};
const expect=(puzzle,turns)=>({puzzle,turns});
const msg=(puzzle,turns,name=null,language='en')=>S.message({puzzle,turns,name,language,base});
const url=m=>m.split('\n').at(-1),head=m=>new URL(url(m)).hash;
const forged=(p,n,t)=>'#scramble='+p+'.'+(typeof t==='string'?t.replace(/ /g,'').replace(/'/g,'-'):'['+t+']')+(n===null?'':'&name='+encodeURIComponent(typeof n==='string'?n:JSON.stringify(n)));
const replay=(p,t)=>p==='3x3'?L.read(t.join(' ')).cube:p==='2x2'?fromMoves(t.join(' ')):P.replay(P.solved,t);
const languages=['en','cy','es','zh-Hans','ja'];
let checks=0;
for(const [p,t] of Object.entries(examples)){
 const original=Object.freeze(t.slice());
 for(const language of languages){
  const m=msg(p,original,names[p],language),link=url(m),f=head(m),wanted=expect(p,t);
  assert.equal(m,msg(p,t,null,language));assert(!m.includes(names[p]));
  assert.deepEqual(S.read(m),wanted);assert.deepEqual(S.read(link),wanted);assert.deepEqual(S.read(f),wanted);
  assert.deepEqual(S.read('Hi friend!\n'+m.replace(/\n/g,'\r\n')+'\nHave a go!'),wanted);
  assert.deepEqual(S.read('Here: <'+link+'>.'),wanted);
  assert.deepEqual(S.read('('+link+').'),wanted);
  assert.deepEqual(S.read(m+'\n'+link),wanted);
  assert.deepEqual(S.read(m,{puzzle:p}),wanted);
  assert.deepEqual(S.read(m.split('\n').slice(0,-1).join('\n')),wanted);
  assert.deepEqual(S.read(t.join(' '),{puzzle:p}),expect(p,t));
  assert.equal(replay(p,S.read(m).turns),replay(p,t));
  assert(!link.includes('private=')&&!link.includes('#old')&&!link.includes('<?'));
  assert.equal(new URL(link).search,'');assert.equal(new URL(link).pathname,'/gwil-mosaic-public/index.html');
  assert.deepEqual([...original],t);checks+=15;
 }
 assert.deepEqual(S.read(msg(p,t)),expect(p,t));
 for(const [q] of Object.entries(examples))if(p!==q)assert.equal(S.read(msg(p,t),{puzzle:q}).error,'puzzleMismatch');
}
assert.equal(new Set(languages.map(language=>msg('3x3',['R'],null,language).split('\n')[0])).size,5);
assert.deepEqual(S.read('3x3: R U’ R′ F‘'),expect('3x3',['R',"U'","R'","F'"]));
assert.deepEqual(S.read('Pyraminx: u U l’ R'),expect('pyraminx',['u','U',"l'",'R']));
assert.deepEqual(S.read('2×2: R2 R R\n'),expect('2x2',['R2','R','R']));
for(const caption of ['Scramble','Cymysgu','Mezcla','打乱','スクランブル']){
 const result='933 Zooming Zigzag Hedgehogs\nFull Solve · Medium\n1:31.79 · Moves 20\n'+caption+': F2 B2 U2 F D2 R D’ B2 L2 U2 B2 L U2 D2 F2 L’ F2 L2 U2 F B’ L2\nhttps://example.test/';
 const want=expect('3x3',"F2 B2 U2 F D2 R D' B2 L2 U2 B2 L U2 D2 F2 L' F2 L2 U2 F B' L2".split(' '));
 assert.deepEqual(S.read(result,{puzzle:'3x3'}),want);assert.deepEqual(S.read(result),{error:'puzzle'});
 const link=url(msg('3x3',want.turns,'933 Zooming Zigzag Hedgehogs'));
 assert.deepEqual(S.read(result+'\n'+link),want);
 assert.equal(S.read(result+'\n'+url(msg('3x3',['R']))).error,'ambiguous');
 assert.equal(S.read(result+'\n'+caption+': R',{puzzle:'3x3'}).error,'ambiguous');
}
assert.deepEqual(S.read(msg('3x3',['R'],'https://x/#scramble-v2=evil')),expect('3x3',['R'],'https://x/#scramble-v2=evil'));
assert.deepEqual(S.read('Name: B\n'+msg('3x3',['R'],'A')),expect('3x3',['R']));
assert.deepEqual(S.read('R U'),{error:'puzzle'});  // ambiguous without user-selected puzzle
assert.deepEqual(S.read('3x3: R U\n3x3: R F'),{error:'ambiguous'});
assert.deepEqual(S.read('2x2: R U\n3x3: R U'),{error:'ambiguous'});
assert.deepEqual(S.read(msg('3x3',['R'])+'\n'+url(msg('3x3',['U']))),{error:'ambiguous'});
assert.deepEqual(S.read(msg('3x3',['R'],'A')+'\n'+url(msg('3x3',['R'],'B'))),expect('3x3',['R']));
assert.deepEqual(S.read(msg('3x3',['R']).replace('3×3: R','3×3: F')),{error:'ambiguous'});
assert.deepEqual(S.read(msg('3x3',['R']).replace('3×3: R','2×2: R')),{error:'ambiguous'});
assert.deepEqual(S.read(msg('3x3',['R']).replace('3×3: R','3×3: x')),{error:'turn'});
assert.deepEqual(S.read('3×3: R\nhttps://example.test/#scramble-v2=blah'),{error:'version'});
for(const t of ['x','r','Rw','S','U2\'','U3','U′2','R!','<R>','U\n','R\u0000','R R']){
 assert.throws(()=>msg('3x3',[t]),/turn/);assert.throws(()=>msg('2x2',[t]),/turn/);
}
for(const t of ['F','B2','Lw','x','u2','R3'])assert.throws(()=>msg('pyraminx',[t]),/turn/);
for(const p of ['toString','constructor','__proto__','3×3',null,undefined])assert.throws(()=>msg(p,['R']),/puzzle/);
for(const t of [[],[null],[1],new Array(1),[''],[{}]])assert.throws(()=>msg('3x3',t),/length|turn/);
// A stale caller's name is never emitted, validated, saved or returned.
for(const n of ['\u0000foo','a\nb','a\u202eb','a\u2066b','a\u2028b','\uD800','\uDC00','x'.repeat(61),{},'<img src=x onerror=alert(1)>']){
 assert.equal(msg('3x3',['R'],n),msg('3x3',['R']));
 assert.deepEqual(S.read(msg('3x3',['R'],n)),expect('3x3',['R']));
}
assert.deepEqual(S.read('Name: https://x/#scramble-evil\n3x3: R'),expect('3x3',['R']));
assert.deepEqual(S.read('Name: old title\nR',{puzzle:'3x3'}),expect('3x3',['R']));
for(const b of ['javascript:alert(1)','data:text/html,x','file:///tmp/a','//example.test','https://user:pass@example.test/','https://example.test/\nsecret',null]){
 assert.throws(()=>S.message({puzzle:'3x3',turns:['R'],base:b}),/base/);
}
assert.equal(S.read('https://a:b@example.test/'+head(msg('3x3',['R']))).error,'format');
assert.equal(S.read('javascript:'+head(msg('3x3',['R']))).error,'format');
assert.equal(S.read('ftp://example.test/'+head(msg('3x3',['R']))).error,'format');
for(const f of ['#scramble=','#scramble=%','#scramble=%FF','#scramble=123','#scramble=%7B%7D','#scramble='+encodeURIComponent(encodeURIComponent('["3x3",null,"R"]')),'#scramble='+'a'.repeat(4001)]){
 assert(S.read(f).error,f.slice(0,60));
}
for(const [p,n,t] of [['3x3',null,['R']],['3x3',null,'R x'],['pyraminx',null,'R2'],['3x3','a\nb','R'],['__proto__',null,'R']])assert(S.read(forged(p,n,t)).error);
assert.equal(S.read('x'.repeat(12001)).error,'length');
for(const [p,n] of [['3x3',512],['2x2',1000],['pyraminx',80]]){
 const t=Array(n).fill('R');assert.deepEqual(S.read(msg(p,t)),expect(p,t));assert.throws(()=>msg(p,[...t,'R']),/length/);
}
assert.throws(()=>msg('2x2',Array(1000).fill('R2')),/length/);
assert.deepEqual(S.read(msg('3x3',Array(512).fill("R'"))).turns,Array(512).fill("R'"));
assert.deepEqual(S.read(msg('pyraminx',Array(80).fill("r'"))).turns,Array(80).fill("r'"));

// Generated cases replay identically using the repository's real parsers/models.
let seed=20270102;const rand=n=>(seed=(seed*16807)%2147483647)%n;
let replays=0;
for(const p of Object.keys(examples)){
 const alphabet=p==='pyraminx'?pyramid.moves:[...'URFDLB'].flatMap(f=>[f,f+"'",f+'2']);
 for(let i=0;i<400;i++){
  const t=Array.from({length:1+rand(p==='pyraminx'?80:100)},()=>alphabet[rand(alphabet.length)]),m=msg(p,t,i%3?null:'Puzzle '+i,languages[i%5]),v=S.read(m);
  assert.deepEqual(v.turns,t);assert.equal(v.puzzle,p);assert(!Object.hasOwn(v,'name'));
  assert.equal(replay(p,v.turns),replay(p,t));
  if(p==='2x2')assert.equal(two.replay(two.solved,v.turns),two.replay(two.solved,t));
  if(p==='pyraminx')assert.equal(pyramid.apply(pyramid.solved,v.turns),pyramid.apply(pyramid.solved,t));
  if(p==='3x3'){const map={F:'L',R:'F',B:'R',L:'B'};const parsed=C.replay(C.solved,t.map(m=>(map[m[0]]||m[0])+m.slice(1)));if(parsed!==C.solved)assert.equal(replay(p,v.turns),parsed)}
  replays++;
 }
}
// Fuzz malformed fragments and text, exercise parser with a hostile environment.
// The module deliberately has no dependency on localStorage, fetch, DOM or location.
const ctx=vm.createContext({URL});
for(const key of ['localStorage','sessionStorage','document','navigator','location','fetch','XMLHttpRequest'])Object.defineProperty(ctx,key,{get(){throw Error('Unexpected '+key)}});
vm.runInContext(fs.readFileSync(new URL('../scramble-share.js',import.meta.url),'utf8'),ctx);
const G=ctx.ScrambleShare;
for(let i=0;i<3000;i++){
 const t=Array.from({length:rand(90)},()=>String.fromCharCode(rand(65536))).join('');
 assert.doesNotThrow(()=>G.read('#scramble='+t));
 assert.doesNotThrow(()=>G.read(t));
}
assert.equal(G.read(G.message({puzzle:'3x3',turns:['R'],base:'https://example.test/'})).turns[0],'R');
const turns="F2 B2 U2 F D2 R D' B2 L2 U2 B2 L U2 D2 F2 L' F2 L2 U2 F B' L2".split(' ');
const compact=S.message({puzzle:'3x3',turns,base:'https://stewartjjdavies-netizen.github.io/gwil-mosaic-public/'});
assert.equal(head(compact),'#scramble=3x3.F2B2U2FD2RD-B2L2U2B2LU2D2F2L-F2L2U2FB-L2');
assert(url(compact).length<120);assert(!url(compact).includes('&name='));
for(const n of ['End.','End)!','a&name=b','a+b','a%20b','[!] (x) _-~','æ🧊']) {
 const m=msg('3x3',['R'],n);assert.equal(m,msg('3x3',['R']));assert.deepEqual(S.read(url(m)+'.'),expect('3x3',['R']));
}
for(const h of ['#scramble=3x3.R&name=A','#scramble=3x3.R&name=A&name=B','#scramble=3x3.R&other=A','#scramble=3x3.R&name=%FF','#scramble=3x3.R&name=R%','#scramble=3x3.R%20U','#scramble=3x3.R22','#scramble=3x3.2R','#scramble=2x2.R--','#scramble=pyraminx.r2','#scramble=3x3.r-'])assert(S.read(h).error,h);
console.log('22-turn no-name link length:',url(compact).length);
console.log('PASS',checks,'language/link/round-trip assertions,',replays,'generated exact replay cases, 6000 hostile-input reads, bounds, conflicts, and zero host accesses');
