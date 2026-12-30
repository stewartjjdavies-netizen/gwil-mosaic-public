import fs from 'node:fs';import vm from 'node:vm';const ctx=vm.createContext({});new vm.Script(fs.readFileSync(new URL('./vision.js',import.meta.url),'utf8')).runInContext(ctx);new vm.Script(fs.readFileSync(new URL('../two/model.mjs',import.meta.url),'utf8').replace(/^export /gm,'')+'\n;globalThis.T={turn,replay,solved,decode}').runInContext(ctx);
function tests(V,T){
 const eq=(a,b,m)=>{if(a!==b)throw Error(m+': '+a+' != '+b)};
 let seed=24691357;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const rgb={U:[230,232,229],R:[220,25,40],F:[10,172,82],D:[245,215,25],L:[244,115,15],B:[25,90,210]};
 function frame(row,cx=90,cy=90,r=32,tx=0,ty=0,light=1,noise=0){
  const a=new Uint8ClampedArray(180*180*4);for(let y=0;y<180;y++)for(let x=0;x<180;x++){
   const u=(x-90-tx*(y-90)-(cx-90))/r,v=(y-90-ty*(x-90)-(cy-90))/r;let c=[42,53,65];
   if(Math.abs(u)<=2&&Math.abs(v)<=2)c=Math.min(Math.abs(u),Math.abs(v),2-Math.abs(u),2-Math.abs(v))<.075?[10,12,16]:rgb[row[(v<0?0:2)+(u<0?0:1)]];
   const p=4*(180*y+x);for(let k=0;k<3;k++)a[p+k]=c[k]*light+(random()-.5)*noise;a[p+3]=255
  }return a
 }
 let good=0,refused=0,wrong=0;
 for(let i=0;i<192;i++){
  const row=Array.from({length:4},()=>V.faces[Math.floor(random()*6)]).join('');
  const image=frame(row,83+Math.floor(random()*15),83+Math.floor(random()*15),27+Math.floor(random()*11),(random()-.5)*.15,(random()-.5)*.15,.72+random()*.4,10);
  const got=V.read(image);if(!got.grid.ok||got.tiles.some(t=>t.q<.68)){refused++;continue}
  if(got.tiles.map(t=>t.id).join('')!==row){wrong++;continue}good++;
 }
 eq(wrong,0,'confident incorrect synthetic crops');if(good<172)throw Error('Too many refused: '+refused);
 const blank=new Uint8ClampedArray(180*180*4).fill(128);eq(V.read(blank).grid.ok,false,'flat');
 const stripe=new Uint8ClampedArray(180*180*4);for(let y=0;y<180;y++)for(let x=0;x<180;x++){const p=4*(y*180+x);stripe[p]=stripe[p+1]=stripe[p+2]=(x%32<16?180:30);stripe[p+3]=255}eq(V.read(stripe).grid.ok,false,'stripe');
 const g=V.read(frame('URFD')),s=V.stabilizer();eq(s.observe(g,0).ready,false,'first');eq(s.observe(g,100).ready,false,'second');eq(s.observe(g,200).colours.join(''),'URFD','stable');eq(s.observe(g,200).ready,false,'duplicate');
 const changed=V.read(frame('BRFD'));eq(s.observe(changed,300).colours[0],'?','conflict');eq(s.observe({grid:{ok:false}},400).ready,false,'lost grid');eq(s.observe(changed,500).ready,false,'fresh evidence');
 const d=V.read(frame('URFD',90,90,32,0,0,.14)),st=V.stabilizer();st.observe(d,0);st.observe(d,100);eq(st.observe(d,200).ready,false,'dark');
 const holds=new Map([[T.solved,[]]]);for(const [p,ms] of holds)for(const m of 'xyz'){const q=T.turn(p,m);if(!holds.has(q))holds.set(q,[...ms,m])}eq(holds.size,24,'holds');
 let paths=0;for(let i=0;i<160;i++){
  const p=T.replay(T.solved,Array.from({length:16},()=>V.faces[Math.floor(random()*6)]+['',"'",'2'][Math.floor(random()*3)]));
  for(const ms of holds.values()){const start=T.replay(p,ms),c=V.collection(T.decode);for(const f of V.order)c.setFace(f,[...T.replay(start,V.holds[f]).slice(8,12)]);eq(c.status().position,start,'orientation');paths++}
 }
 const odd='UUUUBFRRFRFFDDDDLLLLRBBB',legal=V.collection(T.decode);for(const f of V.order)legal.setFace(f,[...odd.slice(V.faces.indexOf(f)*4,V.faces.indexOf(f)*4+4)]);eq(legal.status().position,odd,'legal odd swap');legal.setFace('F',['U','U','U','U']);eq(legal.status().error,'colours','counts');eq(legal.status().position,null,'invalid');
 let bad=T.solved.split('');[bad[3],bad[4],bad[9]]=[bad[4],bad[9],bad[3]];const invalid=V.collection(T.decode);for(const f of V.order)invalid.setFace(f,bad.slice(V.faces.indexOf(f)*4,V.faces.indexOf(f)*4+4));eq(invalid.status().position,null,'twist');
 return {good,refused,wrong,paths};
}
console.log(tests(ctx.CubeTwoVision,ctx.T)); // synthetic and model tests, not a camera trial
