// Pure operations used by the standalone trial. No images or worker state.
(function(root){
  'use strict';
  const faces='URFDLB';

  // Minimum cost perfect matching. Each column is one of the remaining
  // sticker slots, including multiple slots of the same colour.
  function assign(cost){
    const n=cost.length;
    const zeros=()=>Array(n+1).fill(0);
    const u=zeros(),v=zeros(),match=zeros(),prev=zeros();
    for(let row=1;row<=n;row++){
      match[0]=row;
      const used=zeros(),best=zeros().fill(Infinity);
      let j=0;
      do {
        used[j]=1;
        const i=match[j];
        let step=Infinity,next=0;
        for(let k=1;k<=n;k++)if(!used[k]){
          const d=cost[i-1][k-1]-u[i]-v[k];
          if(d<best[k]){best[k]=d;prev[k]=j}
          if(best[k]<step){step=best[k];next=k}
        }
        if(!next)throw Error('Invalid colour costs');
        for(let k=0;k<=n;k++){
          if(used[k]){u[match[k]]+=step;v[k]-=step}
          else best[k]-=step;
        }
        j=next;
      }while(match[j]);
      while(j){match[j]=match[prev[j]];j=prev[j]}
    }
    const result=[];
    for(let j=1;j<=n;j++)result[match[j]-1]=j-1;
    return result;
  }

  function balance(samples,locked){
    const slots=[];
    for(const f of faces){
      const left=8-locked.filter(v=>v===f).length;
      if(left<0)return null;
      for(let n=0;n<left;n++)slots.push(f);
    }
    if(slots.length!==samples.length)return null;
    const costs=samples.map(row=>slots.map(f=>row[faces.indexOf(f)]));
    return assign(costs).map(j=>slots[j]);
  }
  const rotate=a=>[6,3,0,7,4,1,8,5,2].map(i=>a[i]);
  function turn(a,k){
    while(k-->0)a=rotate(a);
    return a;
  }
  // Symmetric pictures can admit several rotations with the same state.
  // Stop at a second distinct legal state. Never pick one arbitrarily.
  function repair(s){
    if(!/^[URFDLB]{54}$/.test(s)||root.CubeCheck.check(s).ok)return null;
    const choices=Array.from(faces,(_,i)=>{
      const face=s.slice(i*9,i*9+9), unique=new Map();
      for(const k of [0,1,2,3]){
        const value=turn([...face],k).join('');
        if(!unique.has(value))unique.set(value,k);
      }
      return [...unique];
    });
    let answer=null;
    function visit(i,prefix,turns){
      if(i===6){
        if(!root.CubeCheck.check(prefix).ok)return false;
        if(answer)return true;
        answer={cube:prefix,turns};return false;
      }
      return choices[i].some(([side,k])=>visit(i+1,prefix+side,[...turns,k]));
    }
    return visit(0,'',[])?null:answer;
  }
  root.ScanCore=Object.freeze({balance,repair,turn});
})(globalThis);
