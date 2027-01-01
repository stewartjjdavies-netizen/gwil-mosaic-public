// Plot Twist's logo: the top of the puzzle has come off and is spinning, with a small dash or two each side to show it.
// It comes off where the real puzzle turns. On a Pyraminx that's its two top rows together.
// Everything is worked out on a square of 100, and returned as shapes to fill or draw: {d,fill} or {d,line,width}.
const T=Math.PI,dark='#16181d',white='#fff';
const view=(yaw,pitch)=>([x,y,z])=>{const a=x*Math.cos(yaw)+z*Math.sin(yaw),c=z*Math.cos(yaw)-x*Math.sin(yaw);return [a,c*Math.sin(pitch)-y*Math.cos(pitch),y*Math.sin(pitch)+c*Math.cos(pitch)]};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const line=p=>'M'+p.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L');
// A flat shape with its corners rounded, seen from where we are.
function outline(points,map,round){
 const n=points.length,out=[];
 for(let i=0;i<n;i++){const b=points[i],p=mix(b,points[(i+n-1)%n],round),q=mix(b,points[(i+1)%n],round);for(let t=0;t<=6;t++)out.push(mix(mix(p,b,t/6),mix(b,q,t/6),t/6))}
 return out.map(map)
}
const area=p=>p.reduce((s,[x,y],i)=>{const [a,b]=p[(i+1)%p.length];return s+x*b-a*y},0);
function solid(faces,map,edge=0){
 const seen=faces.map(f=>{const body=outline(f.at,map,0),middle=f.at.reduce((a,b)=>a.map((v,i)=>v+b[i])).map(v=>v/f.at.length);return {f,body,middle,z:map(middle)[2]}}).filter(s=>area(s.body)>0).sort((a,b)=>a.z-b.z);
 const rim=edge?seen.map(({body})=>({d:line(body)+'Z',fill:white,line:white,width:edge})):[];
 return [...rim,...seen.flatMap(({f,body,middle})=>[{d:line(body)+'Z',fill:white,line:white,width:1.6},{d:line(outline(f.at.map(p=>mix(p,middle,f.gap??.09)),map,f.at.length===3?.2:.15))+'Z',fill:f.colour}])]
}
const scaled=(map,k,x,y)=>p=>{const [a,b,z]=map(p);return [x+k*a,y+k*b,z]};
// The loose piece: turned, lifted, then leaned over about its own middle.
function loose(map,yaw,lift,middle,lean){
 const o=map([0,middle+lift,0]),c=Math.cos(lean),s=Math.sin(lean);
 return ([x,y,z])=>{const q=map([x*Math.cos(yaw)+z*Math.sin(yaw),y+lift,z*Math.cos(yaw)-x*Math.sin(yaw)]),a=q[0]-o[0],b=q[1]-o[1];return [o[0]+a*c-b*s,o[1]+a*s+b*c,q[2]]}
}
function dashes(map,y,far,turn,list,colour){
 const arc=(r,a,b)=>line(Array.from({length:15},(_,i)=>{const t=(a+(b-a)*i/14)*T/180+turn;return map([Math.sin(t)*r,y,Math.cos(t)*r])}));
 const d=list.map(([out,a,b])=>arc(far+out,a,b)+arc(far+out,a+180,b+180)).join('');
 return [{d,line:white,width:4.6},{d,line:colour,width:2}]
}
function layer(n,from,to,colours,top){
 const f=[],s=2/n,add=(colour,...at)=>f.push({at,colour});
 for(let r=from;r<to;r++)for(let i=0;i<n;i++){const y=-1+r*s,Y=y+s,x=-1+i*s,X=x+s;
  add(colours.F,[x,Y,1],[X,Y,1],[X,y,1],[x,y,1]);add(colours.R,[1,Y,-x],[1,Y,-X],[1,y,-X],[1,y,-x]);
  add(colours.B,[X,Y,-1],[x,Y,-1],[x,y,-1],[X,y,-1]);add(colours.L,[-1,Y,-X],[-1,Y,-x],[-1,y,-x],[-1,y,-X])}
 const Y=-1+to*s;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=-1+i*s,z=-1+j*s;add(top,[x,Y,z],[x+s,Y,z],[x+s,Y,z+s],[x,Y,z+s])}
 const low=-1+from*s;if(from)f.push({at:[[-1,low,1],[1,low,1],[1,low,-1],[-1,low,-1]],colour:dark,gap:.04});
 return f
}
export function cubeTwist(n,colours){
 const k=21,g=1.62,s=2/n,y=1-s/2,map=scaled(view(-T/4,.6155),k,50,50+.408*g*k),top=loose(map,.42,g,y,-.22);
 return [...solid(layer(n,0,n-1,colours,dark),map),...solid(layer(n,n-1,n,colours,colours.U),top),...dashes(loose(map,0,g,y,-.22),y,1.6,T/4,[[0,42,80],[.25,54,77]],colours.B)]
}
const level=r=>1.18-1.9*r/3,corners=[0,-2.0944,2.0944];
const cut=(r,up)=>{const k=1.32*r/3,[a,b,c]=corners.map(i=>[Math.sin(i)*k,level(r),Math.cos(i)*k]);return {at:up?[a,b,c]:[a,c,b],colour:dark,gap:.13}};
function rows(from,to,colours){
 const top=[0,1.18,0],[F,L,R]=corners.map(i=>[Math.sin(i)*1.32,-.72,Math.cos(i)*1.32]),f=[];
 for(const [side,A,B,C] of [['left',top,F,L],['right',top,R,F],['back',top,L,R]]){
  const p=(i,j)=>A.map((v,k)=>v+(B[k]-v)*i/3+(C[k]-v)*j/3);
  for(let r=from;r<to;r++)for(let j=0;j<=r;j++){f.push({at:[p(r-j,j),p(r+1-j,j),p(r-j,j+1)],colour:colours[side],gap:.13});if(j<r)f.push({at:[p(r-j,j),p(r-j,j+1),p(r-j-1,j+1)],colour:colours[side],gap:.13})}
 }
 return f
}
export function pyraminxTwist(colours){
 const map=scaled(view(0,.27),38,50,66),lift=.62,lean=.24;
 return [...solid([...rows(2,3,colours),cut(2,true)],map,5),...solid([...rows(0,2,colours),cut(2,false)],loose(map,2.42,lift,.4,lean),5),...dashes(loose(map,0,lift,.4,lean),.1,1.08,0,[[0,38,72],[.27,52,76]],colours.dash)]
}
export function paint(ctx,shapes){
 ctx.save();ctx.lineJoin=ctx.lineCap='round';
 for(const s of shapes){const p=new Path2D(s.d);if(s.line){ctx.strokeStyle=s.line;ctx.lineWidth=s.width;ctx.stroke(p)}if(s.fill){ctx.fillStyle=s.fill;ctx.fill(p)}}
 ctx.restore()
}
