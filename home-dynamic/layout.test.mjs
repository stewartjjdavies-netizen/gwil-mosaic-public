// What's on Home comes from layout.mjs. Run: node home-dynamic/layout.test.mjs
import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
import {layout,arrange,logoOf} from './layout.mjs';import {projectCatalogue} from './catalog.mjs';import {localise} from './words.mjs';import {secrets,secretClean,secretKey} from './secret.mjs';
import {solved,apply} from '../pyraminx/model.mjs';
const data=JSON.parse(readFileSync(new URL('./design/tiles.json',import.meta.url))),all=data.rows.flatMap(r=>r.tiles),host={can:()=>true,puzzles:()=>data.puzzles},view=p=>projectCatalogue(data,p,host);
const ids=(plan,p='3x3')=>Object.fromEntries(arrange(view(p),p,plan).doors.map(d=>[d.id,d.groups.map(g=>g.tiles.map(t=>t.id))]));
const edit=f=>{const plan=structuredClone(layout);f(plan);return plan};
// The list as it stands: real tiles, each once, and every door has its words in five languages.
const placed=layout.doors.flatMap(d=>d.groups.flatMap(g=>g.tiles));assert.equal(new Set(placed).size,placed.length);for(const id of [...placed,...layout.hidden])assert(all.some(t=>t.id===id),id);
assert(layout.doors.some(d=>d.id===layout.rest));assert(layout.doors.some(d=>d.id===layout.today.opens));
for(const lang of ['en','cy','es','zh-Hans','ja']){const t=localise({},lang);for(const d of layout.doors)for(const k of ['door.'+d.id,'door.'+d.id+'.line',...d.groups.filter(g=>g.name).map(g=>g.name)])assert.notEqual(t(k),k,lang+' '+k)}
// Every tile a puzzle has is somewhere, once, whichever puzzle it is.
for(const p of data.puzzles){const got=Object.values(ids(layout,p)).flat(2);assert.deepEqual([...got].sort(),all.filter(t=>t.puzzles.includes(p)).map(t=>t.id).sort(),p)}
// The changes somebody is likely to want, each made only in the list.
const move=ids(edit(p=>{p.doors[2].groups[2].tiles=p.doors[2].groups[2].tiles.filter(x=>x!=='unfolded');p.doors[1].groups[0].tiles.push('unfolded')}));assert(move.solve[0].includes('unfolded'));assert(!move.play.flat().includes('unfolded'));
assert.deepEqual(ids(edit(p=>p.doors.reverse())).play.length,3);assert.deepEqual(arrange(view('3x3'),'3x3',edit(p=>p.doors.reverse())).doors.map(d=>d.id),['play','solve','cube']);
assert(!Object.values(ids(edit(p=>p.hidden.push('chameleon')))).flat(2).includes('chameleon'));
const lost=ids(edit(p=>{for(const g of p.doors[2].groups)g.tiles=g.tiles.filter(x=>x!=='draw')}));assert(lost.play.at(-1).includes('draw'),'one that’s only been deleted turns up at the end');
assert.equal(ids(edit(p=>p.doors[2].groups[2].tiles.push('draw'))).play.flat().filter(x=>x==='draw').length,1,'listed twice, shown once');
const unready={...host,can:id=>id!=='mosaics'&&id!=='draw'&&id!=='oneFace'&&id!=='myArt'};assert.equal(arrange(projectCatalogue(data,'3x3',unready),'3x3').doors[2].groups.length,2,'a group with nothing in it is left out');
const tile=view('3x3').menu.find(t=>t.id==='plotTwist');assert.equal(logoOf(tile,'3x3'),'plotTwist');assert.equal(logoOf(tile,'3x3',edit(p=>p.logos.plotTwist='chameleon')),'chameleon');
const mixed=edit(p=>p.logos.plotTwist={pyraminx:'brand/x.svg',any:'solve'});assert.deepEqual([logoOf(tile,'pyraminx',mixed),logoOf(tile,'2x2',mixed)],['brand/x.svg','solve']);
for(const v of Object.values(layout.logos).flatMap(v=>typeof v==='string'?[v]:Object.values(v)))if(v.includes('.'))assert(existsSync(new URL('./'+v,import.meta.url)),v);
// Secret solves: kept in order, once each, and nonsense is ignored.
const kept={},store={getItem:k=>kept[k]??null,setItem:(k,v)=>{kept[k]=v}};let s=secrets(store);assert(s.add('pyraminx'));assert(!s.add('pyraminx'));assert(s.add('3x3'));assert.deepEqual(secrets(store).found,['pyraminx','3x3']);
for(const bad of ['{','null','{"found":"3x3"}','{"found":["4x4",3,null]}']){kept[secretKey]=bad;assert.deepEqual(secrets(store).found,[])}assert.deepEqual(secretClean({found:['2x2','2x2','x']}).found,['2x2']);
// The Pyraminx on Home is one twist of a tip from solved, and the only blue that shows is on the green side.
const start=apply(solved,["b'"]),changed=[...start].map((c,i)=>c===solved[i]?null:[solved[i],c]).filter(Boolean);assert.equal(changed.length,3);assert(changed.some(([side,c])=>side==='R'&&c==='Y'));assert(!changed.some(([side])=>side==='G'));
// Two tabs, and a backup restored while Home is open: nothing found anywhere is lost.
{delete kept[secretKey];const a=secrets(store),b=secrets(store),now=()=>JSON.parse(kept[secretKey]).found;assert(a.add('3x3'));assert.deepEqual(b.found,['3x3']);assert(b.add('2x2'));assert.deepEqual(now(),['3x3','2x2']);assert(!a.add('2x2'),'found in the other tab');
 kept[secretKey]='{"version":1,"found":["2x2"]}';const c=secrets(store);assert.deepEqual(c.found,['2x2']);kept[secretKey]='{"version":1,"found":["2x2","pyraminx"]}';assert(c.add('3x3'));assert.deepEqual(now(),['2x2','pyraminx','3x3']);
 delete kept[secretKey];assert.deepEqual(c.found,[],'cleared is cleared');
 // With nowhere to keep them they still count, and are kept with the next one if that can be.
 let full=true;const d=secrets({getItem:store.getItem,setItem(k,v){if(full)throw Error('full');kept[k]=v}});assert(d.add('pyraminx'));assert(!d.add('pyraminx'));assert.deepEqual(d.found,['pyraminx']);assert.equal(kept[secretKey],undefined);full=false;assert(d.add('3x3'));assert.deepEqual(now().sort(),['3x3','pyraminx']);delete kept[secretKey];assert.deepEqual(d.found,[],'kept in the end, so clearing clears it');
 const none=secrets();assert(none.add('2x2'));assert.deepEqual(none.found,['2x2'])}
console.log('ok Home’s list, logos and secret solves');
