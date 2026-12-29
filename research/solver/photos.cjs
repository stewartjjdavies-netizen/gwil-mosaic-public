// Could two photos over a corner replace six? What they tell us, whether a misread is caught, and how exact the view must be.
// node photos.cjs <folder with cube-check.js>
const fs=require('fs'),vm=require('vm');for(const f of[process.argv[2]+'/cube-check.js',__dirname+'/../../solver/complete.js'])vm.runInThisContext(fs.readFileSync(f,'utf8'));
const C=CubeCheck,F='URFDLB',{fits}=CubeComplete;let sd=77;const R=n=>(sd=sd*48271%2147483647)%n,mv=[...F].flatMap(f=>['','2',"'"].map(t=>f+t));const cube=()=>C.replay(C.solved,Array.from({length:40},()=>mv[R(18)]));
const hide=(s,faces)=>[...s].map((x,i)=>i%9===4||faces.includes(F[i/9|0])?x:'?').join('');
let T=4000,one=0,most=0,asks=[0,0,0,0,0];for(let i=0;i<T;i++){const c=cube(),s=[...hide(c,'URFBL')];let r=fits(s.join('')),n=0;if(r.count===1)one++;most=Math.max(most,r.count);while(r.count>1){s[r.ask]=c[r.ask];r=fits(s.join(''));n++}asks[n]++}
console.log('top + four sides: certain',(100*one/T).toFixed(1)+'%','most',most,'| bottom stickers needed to be certain',asks.map((n,i)=>i+':'+(100*n/T).toFixed(1)+'%').join(' '));
// One colour misread on a side (the top is seen twice).
for(const [name,k] of [['side',()=>9*[1,2,4,5][R(4)]+[0,1,2,3,5,6,7,8][R(8)]],['top',()=>[0,1,2,3,5,6,7,8][R(8)]]]){let N=6000,none=0,shows=0,left=0;for(let i=0;i<N;i++){const c=cube(),s=[...hide(c,'URFBL')],j=k();let x;do x=F[R(6)];while(x===s[j]);s[j]=x;const r=fits(s.join(''));if(!r.count){none++;continue}left++;if(r.cubes.every(q=>q.slice(27,36)!==c.slice(27,36)))shows++}console.log('one misread on a',name+': caught at once',(100*none/N).toFixed(1)+'%','| the rest that show on the bottom',shows,'of',left)}
// Alignment. Cube on a table, seen over a corner. The guide is drawn for one view. How far off can the real view be?
const view=(p,yaw,pitch,dist)=>{const a=yaw*Math.PI/180,b=pitch*Math.PI/180;let[x,y,z]=p;[x,z]=[x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)];[y,z]=[y*Math.cos(b)-z*Math.sin(b),y*Math.sin(b)+z*Math.cos(b)];return[x/(dist-z),-y/(dist-z)]};
const face=[(u,v)=>[u,1.5,v],(u,v)=>[u,v,1.5],(u,v)=>[1.5,u,v]];// top, front, right
const outline=[];for(const x of[-1.5,1.5])for(const y of[-1.5,1.5])for(const z of[-1.5,1.5])outline.push([x,y,z]);
const fit=(yaw,pitch,dist)=>{const q=outline.map(p=>view(p,yaw,pitch,dist)),X=q.map(p=>p[0]),Y=q.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),k=Math.max(x1-x0,y1-y0);return p=>[(p[0]-(x0+x1)/2)/k,(p[1]-(y0+y1)/2)/k]};
const inside=(p,q)=>q.every((a,i)=>{const b=q[(i+1)%4];return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>0})||q.every((a,i)=>{const b=q[(i+1)%4];return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<0});
// The best single guide view, and how many of the 27 sample spots still land well inside the right sticker (inner 70%).
const G=[-45,35,14],score=(yaw,pitch,dist,scale=1,dx=0)=>{const g=fit(...G),r=fit(yaw,pitch,dist);let ok=0;for(const f of face)for(const u of[-1,0,1])for(const v of[-1,0,1]){const p=g(view(f(u,v),...G)),q=[[-.35,-.35],[.35,-.35],[.35,.35],[-.35,.35]].map(([a,b])=>{const z=r(view(f(u+a,v+b),yaw,pitch,dist));return[z[0]*scale+dx,z[1]*scale]});if(inside(p,q))ok++}return ok};
const line=(n,a,f)=>console.log(n,a.map(x=>x+': '+f(x)).join('  '));
line('turned left or right by (degrees)',[0,3,5,8,10,12,15],x=>score(G[0]+x,G[1],G[2]));line('camera higher or lower by',[-15,-10,-5,0,5,10,15],x=>score(G[0],G[1]+x,G[2]));line('distance, in cube widths',[2,3,4,5,7,10],x=>score(G[0],G[1],3*x));line('cube drawn bigger or smaller',[.85,.9,.95,1,1.05,1.1,1.15],x=>score(...G,x));line('off centre by % of the guide',[0,2,4,6,8],x=>score(...G,1,x/100));
