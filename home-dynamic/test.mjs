import vm from 'node:vm'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8'),src=html.match(/<script>([\s\S]+)<\/script>/)[1]; new vm.Script(src);
const script=src.slice(0,src.indexOf('const $=')); const ctx=vm.createContext({}); new vm.Script(script+';globalThis.models={M,B}').runInContext(ctx);
const {M}=ctx.models; const mixed=M.replay(M.solved,'R'); assert.notEqual(mixed,M.solved);assert.equal(M.turn(mixed,"R'"),M.solved);
for(const move of M.faces+'xyz'){assert.equal(M.replay(mixed,[move,move,move,move]),mixed)}
console.log('Syntax and actual sticker-model one-turn challenge, inverse and four-turn cycles passed');
