import assert from 'node:assert/strict';
import {collection} from '../two/saves.mjs';
import {turn,solved} from '../two/model.mjs';
const other='cubeQuest.scrambles.v1',rows=new Map([[other,'3×3']]);
const storage={
  key:i=>[...rows.keys()][i],get length(){return rows.size},
  getItem:key=>{assert.notEqual(key,other);return rows.get(key)??null},
  setItem:(k,v)=>rows.set(k,v),removeItem:k=>rows.delete(k)
};
const db=collection(storage);
db.save('Test',turn(solved,'F'),'F');
const old=db.read().rows[0];
assert.equal(old.scramble,'F');
assert.throws(()=>db.save('Test',solved,'F'));
assert.throws(()=>db.save('   ',solved));
assert.throws(()=>db.save('Broken',solved.slice(0,23)));
db.change(old,{fav:true});
assert.throws(()=>db.remove(old),/changed/);
assert.throws(()=>db.change(old,{fav:null}),/changed/);
rows.set(old.key+'bad','{broken');
rows.set(old.key+'mixed',JSON.stringify({...old,cube:solved}));
assert.equal(db.read().skipped,2);
const current=db.read().rows[0];
const before=[...rows];
storage.setItem=()=>{throw Error('full')};
assert.throws(()=>db.save('Any',solved),/full/);
assert.throws(()=>db.change(current,{fav:null}),/full/);
assert.deepEqual([...rows],before);
db.remove(current);
assert.equal(db.read().rows.length,0);
assert.equal(rows.size,3);
assert.equal(rows.get(other),'3×3');
console.log('PASS independent saves, stale writes, quota, corrupt records and 3×3 isolation');
