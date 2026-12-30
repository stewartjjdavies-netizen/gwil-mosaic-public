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
    // Project a small actual clockwise 3D rotation independently. The
    // board uses the projected derivative; this uses Rodrigues directly.
    const c=avg(s.points),isTip=s.kind==='tip';
    for(const [axis,band] of s.bands.entries()){
      if(band<(isTip?2:1))continue;
      const n=unit(vertices[axis]),a=-1e-6;
      const v=c.map((x,i)=>x*Math.cos(a)+cross(n,c)[i]*Math.sin(a)+n[i]*dot(n,c)*(1-Math.cos(a)));
      const displacement=cam.project(v).map((x,i)=>x-cam.project(c)[i]);
      if(Math.hypot(...displacement)<1e-10)continue;
      const direction=unit(displacement),length=40;
      for(const sign of [1,-1]){
        const result=classifySwipe(s.id,cam,...direction.map(x=>x*sign*length));
        const expected=(isTip?axes[axis].toLowerCase():axes[axis])+(sign<0?"'":'');
        if(result.move){
          // A nearly collapsed projected tangent must not fall through
          // to the other axis of the same edge.
          assert.equal(result.move,expected,JSON.stringify({w,h,yaw,pitch,id:s.id,axis,sign}));
          accepted++;if(isTip)tips++;else layers++;
        }else{assert.equal(result.reason,'ambiguous');rejected++;}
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
console.log({centres,seams,accepted,rejected,ambiguous,tips,layers});
