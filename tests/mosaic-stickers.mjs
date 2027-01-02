// node tests/mosaic-stickers.mjs — real game sessions, deterministic frames and a recording canvas.
import assert from 'node:assert/strict';
let game,page,now=0,serial=0;
const frames=new Map();
Object.assign(globalThis,{
 levels:['Easy','Medium','Hard','Expert','Special'],CubeGames:{add:g=>game=g},tr:s=>s,uiIcon:()=>'',performance:{now:()=>now},
 requestAnimationFrame:f=>{frames.set(++serial,f);return serial},cancelAnimationFrame:id=>frames.delete(id)
});
await import('../games/mosaic-pyraminx.js');
await import('../games/mosaic-two.js');
const P=CubeMosaicPyraminx,M=CubeMosaicTwo,{shapes}=await P.faces();
const tick=ms=>{
 now+=ms;const callbacks=[...frames.values()];frames.clear();
 for(const f of callbacks)f(now)
};
const paint=Object.fromEntries([...'ROWYGB'].map(c=>[c,'art'+c]));
const mosaicPaint=Object.fromEntries([...'ROWYGB'].map(c=>[c,'logo'+c]));
const ctx={
 clearRect(){this.drawn=[]},save(){},restore(){},translate(){},scale(){},
 beginPath(){this.x=[]},closePath(){},moveTo(x){this.x.push(x)},lineTo(x){this.x.push(x)},
 set globalAlpha(a){assert.equal(a,1)},fillRect(){this.record()},roundRect(){this.record()},
 fill(){if(this.x.length)this.record(Math.max(...this.x)-Math.min(...this.x))},
 record(width){if(/^(art|logo)/.test(this.fillStyle))this.drawn.push([this.fillStyle,width])}
};
const canvas={isConnected:true,getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:canvas.width,height:canvas.height})};
const button={setAttribute(){}},gallery={querySelector:()=>({querySelectorAll:()=>[]})};
globalThis.document={querySelector:q=>q.endsWith('canvas')?canvas:q.endsWith('Preview')?button:gallery};
const session=async(id,reduce=false,row)=>{
 const py=!id.includes(':'),model=py?P:M,tiles=shapes[id],n=+id.split(':')[0],count=py?tiles.length:n*n/4;
 const audio=[],saved={version:1,now:id,pics:row?{[id]:row}:{}};
 const running=game.open({
  puzzle:py?'pyraminx':'2x2',paint,mosaicPaint,reducedMotion:reduce,lang:'en',
  load:()=>saved,save:()=>assert.fail('preview or zero-turn tap wrote a solve'),
  mosaicMix:(ms,elapsed)=>audio.push([ms,elapsed]),
  page(p){
   page=p;
   const m=p.html.match(/<canvas width="(\d+)" height="(\d+)" role="img"/);
   if(m){canvas.width=+m[1];canvas.height=+m[2]}
  }
 });
 if(py)await new Promise(r=>setImmediate(r));
 const index=py?Object.keys(P.art).indexOf(id):Object.keys(M.art[n]).indexOf(id.split(':')[1]);
 page.on['pic'+index]();
 assert(page.html.includes(' / '+count));
 return {running,audio,count,model}
};
for(const id of ['6:smile','12:rainbow','pinwheel','fish']){
 const {running,audio,count,model}=await session(id),py=model===P,per=py?9:4;
 assert(page.html.includes('>0 / '+count+'<'));
 const original=ctx.drawn;assert.equal(original.length,count*per);
 tick(419);assert.deepEqual(audio,[]);
 tick(251);assert.equal(audio.length,1);assert.equal(audio[0][1],250);
 if(id==='pinwheel'){
  // In a single tile some stickers have turned, others haven't. Widths differ too.
  const groups=shapes.pinwheel.map((_,i)=>ctx.drawn.slice(i*9,i*9+9));
  assert(groups.some(g=>new Set(g.map(([c])=>c.startsWith('logo'))).size===2&&new Set(g.map(([,w])=>w.toFixed(2))).size>2))
 }
 tick(2200);assert.equal(audio.at(-1)[0],0);
 const hidden=ctx.drawn;assert.equal(hidden.length,count*per);
 for(let i=0;i<hidden.length;i+=per){
  const group=hidden.slice(i,i+per).map(([c])=>c);
  assert(group[0].startsWith('logo'));assert.equal(new Set(group).size,1)
 }
 button.onclick();tick(10);tick(2500);assert.deepEqual(ctx.drawn,original);
 button.onclick();tick(10);tick(2500);assert.deepEqual(ctx.drawn,hidden);
 assert.equal(audio.filter(([ms])=>ms>0).length,3);
 if(id==='6:smile'||id==='fish'){
  const k=py?P.piecesOf(id).findIndex(P.plain):1;
  const [clientX,clientY]=py?P.fitted(shapes[id],canvas.width,canvas.height).to(shapes[id][k].mid):[504,168];
  canvas.onclick({clientX,clientY});tick(10);tick(2500);
  assert(ctx.drawn[k*per][0].startsWith('art'));assert(!page.html.includes('>0 / '+count+'<'))
 }
 button.onclick();tick(16);assert(audio.at(-1)[0]>0);
 running.leave();assert.equal(frames.size,0);assert.equal(audio.at(-1)[0],0);
 const calm=await session(id,true);assert.deepEqual(ctx.drawn,hidden);
 button.onclick();assert.deepEqual(ctx.drawn,original);assert.deepEqual(calm.audio,[]);calm.running.leave();
 console.log('ok',id,'opening, covers, preview, sound, cancellation and reduced motion')
}
for(const id of ['6:smile','fish']){
 const py=id==='fish',list=py?P.piecesOf(id):M.pieces(M.art[6].smile,6),plain=py?P.plain:M.plain;
 const key=list.find(k=>!plain(k)),row={[key]:py?P.least.get(key):M.ways().get(key).length};
 const {running}=await session(id,true,row);
 list.forEach((k,i)=>assert.equal(ctx.drawn[i*(py?9:4)][0].startsWith('art'),plain(k)||k===key));
 running.leave();console.log('ok',id,'saved progress and repeated faces')
}
