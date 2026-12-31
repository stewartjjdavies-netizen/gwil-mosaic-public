import assert from 'node:assert/strict';
import {axes,vertices,stickers} from '../pyraminx/model.mjs';
import {camera,projectedStickers,hitTest,candidates,classifySwipe} from '../pyraminx/board.mjs';
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>v.map(x=>x/Math.hypot(...v));
const avg=ps=>ps[0].map((_,i)=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
let centres=0,seams=0,accepted=0,rejected=0,ambiguous=0,tips=0,layers=0;
for(const [w,h] of [[260,220],[320,256],[390,300],[420,180]])for(let yaw=0;yaw<6.28;yaw+=.52)for(const pitch of [-1,-.5,0,.4,1]){
  const cam=camera(w,h,{yaw,pitch}),projected=projectedStickers(cam);
  for(const cell of projected){
    const s=stickers[cell.id],center=cell.centre;
    assert.equal(hitTest(projected,center),s.id);
    centres++;
    // 99% of the way from a centre to an edge midpoint lies in the black
    // seam (drawn sticker is 91% scale) but still inside this triangle.
    for(let i=0;i<3;i++){
      const a=cell.points[i],b=cell.points[(i+1)%3];
      const p=center.map((v,j)=>.01*v+.99*(a[j]+b[j])/2);
      assert.equal(hitTest(projected,p),s.id);seams++;
    }
    // Independently find the edge row from two tetrahedron vertices.
    // Sign it using a small actual rotation (Rodrigues), not the board's
    // cross-product formula. Tips and centres use the full displacement.
    const c=avg(s.points),isTip=s.kind==='tip';
    for(const [axis,band] of s.bands.entries()){
      if(band<(isTip?2:1))continue;
      const n=unit(vertices[axis]),a=-1e-6;
      const v=c.map((x,i)=>x*Math.cos(a)+cross(n,c)[i]*Math.sin(a)+n[i]*dot(n,c)*(1-Math.cos(a)));
      let world=v.map((x,i)=>x-c[i]);
      if(s.kind==='edge'){
        const [i,j]=[0,1,2,3].filter(i=>i!==s.face&&i!==axis);
        const row=vertices[i].map((x,k)=>x-vertices[j][k]);
        world=row.map(x=>x*Math.sign(dot(row,world)));
      }
      const displacement=cam.vector(world);
      if(Math.hypot(...displacement)<1e-10)continue;
      const direction=unit(displacement),length=40;
      for(const sign of [1,-1]){
        const result=classifySwipe(s.id,cam,...direction.map(x=>x*sign*length));
        const expected=(isTip?axes[axis].toLowerCase():axes[axis])+(sign<0?"'":'');
        if(result.move){
          // A nearly collapsed projected row must not fall through
          // to the other axis of the same edge.
          assert.equal(result.move,expected,JSON.stringify({w,h,yaw,pitch,id:s.id,axis,sign}));
          accepted++;if(isTip)tips++;else layers++;
        }else{assert(['ambiguous','direction'].includes(result.reason));rejected++;}
      }
    }
    const dirs=candidates(s.id,cam);
    if(dirs.length===2&&Math.abs(dot(dirs[0].vector,dirs[1].vector))>.98){
      const m=classifySwipe(s.id,cam,...dirs[0].vector.map(x=>x*40));
      assert.equal(m.move,'');ambiguous++;
    }
    assert.equal(classifySwipe(s.id,cam,1,1).reason,'short');
  }
  assert.equal(hitTest(projected,[0,0]),-1);
}
assert(accepted>0&&rejected>0&&ambiguous>0&&tips>0&&layers>0);
// Reserve the label baseline plus 9px glyph/stroke room at every vertex,
// including the short replay and landscape arenas. This uses the actual camera.
for(const [w,h] of [[260,175],[280,220],[320,256],[390,300],[420,180],[540,175]])for(let yaw=0;yaw<6.28;yaw+=.15)for(const pitch of [-1.39,-1,-.5,0,.25,.5,1,1.39]){
  const cam=camera(w,h,{yaw,pitch});
  for(const v of vertices){const p=cam.project(v),d=[p[0]-w/2,p[1]-h/2];if(Math.hypot(...d)<24)continue;
    const q=p.map((x,i)=>x+12*d[i]/Math.hypot(...d));
    assert(q[0]>=9&&q[0]<=w-9&&q[1]>=9&&q[1]<=h-9,JSON.stringify({w,h,yaw,pitch,q}));
  }
}
// On edge stickers, sweep every degree in a selection of camera views.
// A policy that rejects most gestures again must fail this regression.
let edgeAccepted=0,edgeTotal=0;
for(const yaw of [0,.25,.5,.65,Math.PI/3,1.57,2.1,3.14,4.2,5.2,6])for(const pitch of [-1,-.5,0,.25,.5,1]){
  const cam=camera(390,300,{yaw,pitch});
  for(const cell of projectedStickers(cam).filter(c=>stickers[c.id].kind==='edge'))for(let a=0;a<360;a++){
    const angle=a*Math.PI/180;
    const r=classifySwipe(cell.id,cam,40*Math.cos(angle),40*Math.sin(angle));
    edgeTotal++;if(r.move)edgeAccepted++;
  }
}
assert(edgeAccepted/edgeTotal>.65);
console.log({centres,seams,accepted,rejected,ambiguous,tips,layers,edgeAccepted,edgeTotal});
