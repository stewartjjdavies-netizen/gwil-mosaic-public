// The secret solve: turn the puzzle on Home until it's solved and it spins, with confetti. The first two say how many are left, and the
// third brings a crown. What's been found is kept in the order it was found, and the badge beside the streak is made from it.
export const secretKey='csp.home.v1.secret';
export const secretClean=(v,puzzles=['3x3','2x2','pyraminx'])=>({version:1,found:[...new Set(Array.isArray(v?.found)?v.found:[])].filter(p=>puzzles.includes(p))});
// Read afresh every time, as another tab or a restored backup may have added to it since.
export function secrets(store){
 // Any that couldn't be kept still count until the page is closed.
 const unkept=[],now=()=>{let v=null;try{v=JSON.parse(store?.getItem(secretKey)??'null')}catch{}return secretClean({found:[...secretClean(v).found,...unkept]}).found};
 return {
  get found(){return now()},
  // Whether this one is new.
  add(puzzle){const found=now();if(found.includes(puzzle))return false;found.push(puzzle);try{if(!store)throw 0;store.setItem(secretKey,JSON.stringify({version:1,found}));unkept.length=0}catch{unkept.push(puzzle)}return true}
 };
}
export const crown='<svg viewBox="0 0 100 66" aria-hidden="true"><path d="M10 60 4 17l25 17L50 5l21 29 25-17-6 43Z" fill="#ffc93c" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/><g stroke="#fff" stroke-width="2"><rect x="20" y="43" width="12" height="12" rx="2.5" fill="#fe7364"/><rect x="44" y="43" width="12" height="12" rx="2.5" fill="#40b4fd"/><rect x="68" y="43" width="12" height="12" rx="2.5" fill="#77e37a"/></g><g fill="#ffc93c" stroke="#fff" stroke-width="2.5"><circle cx="4" cy="15" r="5"/><circle cx="50" cy="6" r="5.5"/><circle cx="96" cy="15" r="5"/></g></svg>';
const colours=['#fe7364','#77e37a','#ffe062','#40b4fd','#ff962f','#fff'],gold=['#ffc93c','#ffe062',...colours];
// Stickers thrown from behind the puzzle, and a few fireworks. Returns a way to stop it.
export function confetti(canvas,level,from){
 const ctx=canvas.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight,pick=level===3?gold:colours,rand=(a,b)=>a+Math.random()*(b-a);
 canvas.width=w*dpr;canvas.height=h*dpr;
 const bits=Array.from({length:[0,90,150,250][level]},(_,i)=>{const a=rand(0,2*Math.PI),v=rand(120,level===3?760:620);return {x:from[0],y:from[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-rand(120,360),size:rand(7,level===3?17:14),turn:rand(0,6),spin:rand(-7,7),tilt:rand(0,6),colour:pick[i%pick.length],wait:level===3&&i%3===0?.9:0}});
 const bursts=Array.from({length:[0,2,4,7][level]},(_,i)=>({x:rand(.1,.9)*w,y:rand(.08,.72)*h,at:.15+i*.34,colour:pick[i%5]}));
 let frame,last,t=0;const long=3.4+(level===3?1.2:0);
 function draw(now){
  const dt=Math.min(.04,(now-(last??now))/1000);last=now;t+=dt;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.globalAlpha=Math.min(1,Math.max(0,(long-t)/.7));
  for(const b of bursts){const p=(t-b.at)/.75;if(p<0||p>1)continue;const far=12+44*(1-(1-p)**3),near=far*(.35+.6*p);ctx.lineCap='round';
   for(const [colour,width] of [['#fff',6.5*(1-p)+1],[b.colour,3.6*(1-p)+.4]]){ctx.strokeStyle=colour;ctx.lineWidth=width;ctx.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7;ctx.moveTo(b.x+Math.cos(a)*near,b.y+Math.sin(a)*near);ctx.lineTo(b.x+Math.cos(a)*far,b.y+Math.sin(a)*far)}ctx.stroke()}}
  for(const b of bits){if(t<b.wait)continue;const drag=Math.exp(-1.7*dt);b.vx*=drag;b.vy=b.vy*drag+620*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.turn+=b.spin*dt;b.tilt+=5*dt;
   ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.turn);ctx.scale(1,.35+.65*Math.abs(Math.cos(b.tilt)));ctx.beginPath();ctx.roundRect(-b.size/2,-b.size/2,b.size,b.size,b.size*.18);ctx.fillStyle=b.colour;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();ctx.restore()}
  if(t<long)frame=requestAnimationFrame(draw);else ctx.clearRect(0,0,w,h)
 }
 frame=requestAnimationFrame(draw);return ()=>cancelAnimationFrame(frame)
}
