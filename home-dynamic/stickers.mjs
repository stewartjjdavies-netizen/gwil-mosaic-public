// Use the same stickers and projection as the interactive cube.
import {ink,cubePaint} from './cubes.mjs';
import {cubeTwist,paint as paintTwist} from './spin.mjs';
export function makeStickers(model,view,initial) {
const cubeCache=new Map(),artCache=new Map();
function surface(w,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h;c.setAttribute('aria-hidden','true');return c
}
function measureInk(img){
 const w=img.width,h=img.height,p=img.getContext('2d').getImageData(0,0,w,h).data;
 let l=w,t=h,r=-1,b=-1,area=0;
 for(let j=0,i=3;i<p.length;j++,i+=4)if(p[i]>48){
  const x=j%w,y=(j/w)|0;area++;
  if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y
 }
 if(!area)throw Error('Empty icon');
 return {l,t,w:r+1-l,h:b+1-t,area}
}
function mini(state){
 if(!cubeCache.has(state)){
  const img=view.snapshot(surface(670,670),state),box=measureInk(img);
  const crop=surface(box.w,box.h);crop.getContext('2d').drawImage(img,-box.l,-box.t);
  cubeCache.set(state,crop)
 }
 return cubeCache.get(state)
}
// All artwork is centred in the same 88 × 100 visible area. White offsets are
// added after measuring the actual silhouette, so internal padding can't change scale.
function drawIcon(key){
 const lightBackground=key==='raceLight';
 if(lightBackground)key='race';
 const paint={r:ink.red,y:ink.yellow,m:ink.green,b:ink.blue,o:ink.orange,w:ink.white,...cubePaint};
 const s=surface(552,552),c=s.getContext('2d');c.scale(4,4);c.translate(24,18);
 c.lineCap=c.lineJoin='round';c.imageSmoothingQuality='high';
 function path(d,colour,line=0){
  const p=new Path2D(d);if(line){c.lineWidth=line;c.strokeStyle=paint[colour];c.stroke(p)}
  else{c.fillStyle=paint[colour];c.fill(p)}
 }
 function rect(x,y,w,h,col,r=0){c.fillStyle=paint[col];c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function dot(x,y,r,col){c.fillStyle=paint[col];c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
 function cube(x,y,h,state=initial){
  const img=mini(state),w=h*img.width/img.height;
  c.drawImage(img,x-w/2,y-h/2,w,h)
 }
 function grid(rows,x,y,w,h,pad=1,r=1.4){
  const dx=w/rows[0].length,dy=h/rows.length;
  rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.')rect(x+i*dx+pad/2,y+j*dy+pad/2,dx-pad,dy-pad,v,r)}))
 }
 function numeral(symbol,x,y,sz,col){
  const glyph={'5':'M0 0H24V7H7V13Q10 11 14 11C31 11 29 36 13 36Q2 36 0 26L8 25Q9 30 14 29C20 29 20 17 13 18Q9 18 8 21L0 20Z','?':'M0 11C0 -4 26 -4 26 10C26 20 16 18 16 25H9C8 16 18 16 18 10C18 5 8 5 8 11ZM9 29H16V36H9Z','i':'M9 0H17V8H9ZM9 13H17V36H9Z'};
  c.save();c.translate(x,y);c.scale(sz/36,sz/36);c.translate(-13,-18);path(glyph[symbol],col);c.restore()
 }
 switch(key){
 case 'brand':cube(44,50,100,initial);break;
 case 'rate':{
  // A puzzle under a crown of stars, in the same six sticker colours.
  function star(x,y,r){
   const pts=Array.from({length:10},(_,i)=>{
    const a=i*Math.PI/5-Math.PI/2,rad=i%2?r*.52:r;
    return [x+Math.cos(a)*rad,y+Math.sin(a)*rad]
   });
   const d=pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('')+'Z';
   path(d,'w',4);path(d,'y',1.2);path(d,'y')
  }
  cube(44,65,71,initial);
  star(13,23,10.5);star(44,10,13.2);star(75,23,10.5);
  break
 }
 case 'race':{
  // Use two snapshots of the chosen solved cube.
  const solved=model.solved;
  cube(65,40,64,solved);
  const x=22,y=61,h=64,w=mini(solved).width/mini(solved).height*h;
  c.save();c.translate(x,y);c.scale(w/2,h/2);
  path('M0 -1L1 -.5V.5L0 1L-1 .5V-.5Z','w');
  path('M0 -1L1 -.5V.5L0 1L-1 .5V-.5Z','w',.133);c.restore();
  cube(x,y,h,solved);
  break
 }
 case 'learn':{
  // Looking down at U, with the front at the bottom and the back at the top.
  const count=model.n,step=69/count,side=count===2?31.5:21;
  rect(10,0,68,88,'w',4);rect(0,10,88,68,'w',4);
  for(let j=0;j<count;j++){
   const p=(count===2?11:10.5)+j*step;
   rect(p,0,side,8,'B',1.8);rect(p,80,side,8,'F',1.8);
   rect(0,p,8,side,'L',1.8);rect(80,p,8,side,'R',1.8);
   for(let i=0;i<count;i++)rect((count===2?11:10.5)+i*step,p,side,side,'U',count===2?3:2.4);
  }
  break
 }
 case 'scramble':case 'solve':case 'fiveMix':case 'fiveSolve':{
  const mix=key==='scramble'||key==='fiveMix',five=key.startsWith('five');
  const mixed=model.replay(model.solved,"R U F2 L B U' R2 F D L'");
  if(!five){cube(44,50,100,mix?mixed:model.solved);break}
  cube(34,69,77,mix?mixed:model.solved);
  path('M34 49V-2','w',7);
  path('M34 32V-2C51 -11 65 5 90 -4L90 31C68 41 55 22 34 32Z','w',5);
  path('M34 32V-2C51 -11 65 5 90 -4L90 31C68 41 55 22 34 32Z','r');
  numeral('5',61,15,25,'w');break
 }
 case 'solveACube':{
  // A full mixed cube and a completed check badge: a challenge, not the black Solve action.
  const mixed=model.replay(model.solved,"R U F2 L B U' R2 F D L'");
  cube(44,43,84,mixed);
  dot(70,77,23,'w');dot(70,77,19,'m');
  path('M60 77L67 84L80 70','w',5.5);
   break
  }
 case 'blindfolded':cube(44,50,100,'?'.repeat(model.solved.length));break;
 case 'blind':{
  // A coloured face with clearly neutral, unmarked blanks, plus a small eye.
  paint['?']='#9ca3af';
  rect(0,0,88,88,'w',7);grid(model.n===2?['m?','?o']:['m?b','ryo','?m?'],0,0,88,88,3.5,4);
  path('M19 72Q44 50 69 72Q44 94 19 72Z','w',7);
  path('M19 72Q44 50 69 72Q44 94 19 72Z','b');dot(44,72,7,'w');
  break
 }
 case 'unfolded':{
  // Exact legal R U F 2x2 net (Home colour orientation).
  for(const [x,y,stickers] of [[1,0,'UULD'],[0,1,'FDLB'],[1,1,'FRDR'],[2,1,'FBFR'],[3,1,'LLUB'],[1,2,'RUDB']]){
   const left=x*22,top=17+y*22;
   rect(left,top,21,21,'w',2.3);
   [...stickers].forEach((colour,i)=>rect(left+1+(i%2)*10,top+1+Math.floor(i/2)*10,9,9,colour,1.1));
  }
  break
 }
 case 'plotTwist':
  c.save();c.translate(-6,0);paintTwist(c,cubeTwist(model.n,cubePaint));c.restore();break
 case 'draw':{
  // A big crayon on a coloured drawing, recognisable without words.
  rect(0,11,65,84,'w',7);
  if(model.n===2){
   // A 6×6 flower on a sheet of nine complete 2×2 cube faces.
   const rows=['wwrrww','wryyrw','wryyrw','wwrrww','wmmmbw','wwmwww'];
   paint.gutter='#b1bbc8';
   for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const x=7+i*17,y=27+j*17;
    rect(x,y,16,16,'gutter',1.2);
    grid([rows[j*2].slice(i*2,i*2+2),rows[j*2+1].slice(i*2,i*2+2)],x+.5,y+.5,15,15,.85,1);
   }
  }else grid(['..yy.','.yyyy','yymy.','.mmm.','..mb.'],7,20,51,65,1.6,2);
  c.save();c.translate(62,44);c.rotate(.46);
  rect(-13,-43,26,65,'o',4);rect(-13,-43,26,12,'r',3);
  rect(-13,-30,26,5,'y',1);rect(-13,11,26,11,'r',2);
  path('M-13 22H13L0 43Z','y');path('M-5 35H5L0 43Z','r');
  c.restore();break
 }
 case 'chameleon':{
  // Rounded green animal with a curled tail, lime markings and large eye.
  path('M35 64C16 79 -5 69 0 49C5 31 28 34 29 47C30 56 17 61 14 51','m',10);
  path('M21 58C22 35 45 22 64 31L72 17L85 28L88 47L76 56L67 65L53 73L36 73Z','m');
  path('M41 69L33 84L21 84M63 68L69 83L81 83','m',7);
  path('M30 50Q47 35 66 43','y',5);
  dot(74,37,11,'w');dot(77,36,5,'b');
  break
 }
 case 'mosaic':
  grid(['....rrrrr....','...rrrwwrr...','..rrrwwbwryy.','..rrrwwwwyy..','..rrrrrrr....','..oryyyrr....','..oymmmmr....','..mmmmmbb....','..bbbbbbr....','..bbbrro.....','.bbb..oo.....','.bb..........','..b..........'],0,0,88,100,.88,1);break;
 // The portrait the game has always opened with, 18 stickers across, cut out like the parrot.
 case 'gwil':
  grid(['.....bbbbb.......','...bbbbbbbbbb....','.bbbbbbbbbbbbb...','.bbbbbbbbbbbbbb..','bbbyybbbybbybbb..','.byyyybyyyyyobbb.','.byyyybbbbbyobbb.','bbbbbbwwwwbbbobb.','bwwbwbwbwwbyybb..','bwwwwbwwwwbyyoo..','.bbbbybbbbyyyoy..','..yyooyyyyyyyo...','..yyyyyyyryyoo...','..yyrrrrryyyo....','...yyyyyyyyoo....','..wwoyyyyooooww..','.wwbbboooooobbww.','wwbbbbbwwwwbbbbww'],-3.2,0,94.4,100,.5,.9);break;
 case 'flower':
  grid(['...rr.rr...','..rrrrrrr..','..rryyyrr..','.rrryyyrrr.','..rryyyrr..','..rrrrrrr..','...rrmrr...','.....m.....','.mmm.m.mmm.','..mmmmmmm..','....mmm....','.....m.....'],0,0,88,100,.95,1);break;
 case 'art':
  grid(['..rr..rr..','.rrrrrrrr.','rryyrrryyr','ryyyyrroor','royyooooro','.oooooyyo.','..byyyyb..','...mbbm...','....bb....'],0,6,90,81,1.35,1.3);break;
 case 'stats':
  [36,61,79,100].forEach((h,i)=>rect(22.6*i,100-h,20,h,['r','y','m','b'][i],4));break;
 // A stopwatch, with its two buttons.
 case 'times':
  rect(36,0,16,13,'r',4);path('M74 12L86 23L79 31L67 19Z','y');dot(44,57,43,'b');dot(44,57,34,'w');path('M39 31H49V53L63 66L56 73L39 58Z','r');break;
 case 'saved':
  path('M0 8Q0 0 9 0H32L43 12H80Q88 12 88 20V91Q88 100 79 100H9Q0 100 0 91Z','o');
  rect(5,18,78,68,'w',6);rect(0,29,88,71,'b',8);
  rect(9,39,31,9,'w',3);break;
 case 'slider':
  // Corner-target sliding board: one spare row/column and one empty gap.
  // Deliberately not a central target or competitive two-board image.
  rect(0,6,88,88,'w',7);
  grid(['yrmo','mryo','wmyo','bbb.'],0,6,88,88,3.5,3);
  path('M1 7H65V71H1Z','w',2.5);
  rect(69,75,15,15,'w',3);
  break;
 case 'memory':{
  // The real cube below a small thought bubble of colour stickers.
  // This is deliberately different from the movement arrow on Plot Twist.
  cube(44,68,70,model.replay(model.solved,"R U"));
  path('M13 29C1 14 10 3 26 3H62C76 3 85 15 77 27C70 38 51 39 32 35H24L14 39Z','w');
  rect(23,12,12,12,'r',2.5);rect(38,12,12,12,'y',2.5);rect(53,12,12,12,'b',2.5);
  dot(17,46,4.5,'w');dot(10,55,2.8,'w');
  break
 }
 case 'faceTwo':rect(0,6,88,88,'w',7);grid(['yb','yy'],0,6,88,88,4,3);break;
 case 'face':rect(0,0,88,100,'w',7);grid(['yby','yyy','yyy'],0,0,88,100,3.5,3);break;
 case 'moves':path('M39 0H83L59 36H88L18 100L34 59H0Z','y');break;
 case 'help':case 'info':dot(44,50,43,key==='help'?'b':'o');numeral(key==='help'?'?':'i',44,50,55,'w');break;
 case 'motion':path('M36 1H83L59 36H88L18 99L34 59H0Z','o');break;
 default:return null
 }
 const bounds=measureInk(s),out=surface(424),pen=out.getContext('2d');
 const wide=['chameleon','mosaic','gwil','rate','art','fiveMix','fiveSolve'].includes(key);
 const round=['help','info','colours'].includes(key);
 const w=key==='chameleon'?364:key==='race'?400:key==='learn'?376:352,h=key==='race'?352:key==='learn'?376:round?352:400;
 const shape=surface(424),ctx=shape.getContext('2d');ctx.imageSmoothingQuality='high';
 const factor=Math.min(w/bounds.w,h/bounds.h);
 const bw=wide?factor*bounds.w:w,bh=wide?factor*bounds.h:h;
 ctx.drawImage(s,bounds.l,bounds.t,bounds.w,bounds.h,(424-bw)/2,(424-bh)/2,bw,bh);
 for(let n=0;n<32;n++)pen.drawImage(shape,12*Math.cos(n*Math.PI/16),12*Math.sin(n*Math.PI/16));
 pen.globalCompositeOperation='source-in';pen.fillStyle='white';pen.fillRect(0,0,424,424);pen.globalCompositeOperation='source-over';if(key==='race'){
  // Rounded speed marks are drawn behind the two cube silhouettes.
  pen.fillStyle='#fff';
  pen.lineWidth=12;pen.lineCap='round';pen.strokeStyle=lightBackground?paint.r:paint.w;
  for(const [x,y,length] of [[201,60,72],[243,36,44],[47,127,39],[87,104,79],[129,81,41]]){
   pen.beginPath();pen.moveTo(x-length,y-length*.545);pen.lineTo(x,y);pen.stroke()
  }
 }
 pen.drawImage(shape,0,0);
 return out
}


 return key=>{
   if(!artCache.has(key))artCache.set(key,drawIcon(key));
   const icon=artCache.get(key);
   if(!icon)return null;
   const copy=surface(212);
   copy.getContext('2d').drawImage(icon,0,0,212,212);
   return copy;
 };
}

