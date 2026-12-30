import {decode,turn,solved} from './model.mjs';
const moves=[...'URF'].flatMap(f=>[f,f+'2',f+"'"]);
const twists=729,size=5040*twists;
function perm(p){
  let r=0;
  for(let i=0;i<6;i++){
    r*=7-i;
    for(let j=i+1;j<7;j++)if(p[i]>p[j])r++;
  }
  return r;
}
function orient(o){
  let r=0;
  for(let i=0;i<6;i++)r=3*r+o[i];
  return r;
}
function unpackP(n){
  const left=[0,1,2,3,4,5,6],p=[];
  for(let i=1;i<=7;i++){p.unshift(n%i);n=Math.floor(n/i)}
  return p.map(k=>left.splice(k,1)[0]);
}
function unpackO(n){
  const o=[];let sum=0;
  for(let i=0;i<6;i++){sum+=n%3;o.unshift(n%3);n=Math.floor(n/3)}
  return [...o,(21-sum)%3];
}
export function index(s){
  const {p,o}=decode(s);
  return perm(p)*twists+orient(o);
}
// Holding DBL fixed allows U,R,F and their inverses and half turns.
// Each opposite face move differs from one of these by a free rotation.
export function build(){
  const actions=moves.map(m=>decode(turn(solved,m)));
  const P=new Uint16Array(5040*9),O=new Uint16Array(twists*9);
  for(let i=0;i<5040;i++){
    const p=unpackP(i);
    actions.forEach((a,j)=>P[i*9+j]=perm(a.p.map(k=>p[k])));
  }
  for(let i=0;i<twists;i++){
    const o=unpackO(i);
    actions.forEach((a,j)=>O[i*9+j]=orient(a.p.map((k,t)=>(o[k]+a.o[t])%3)));
  }
  const distance=new Uint8Array(size).fill(255);
  // Scan each distance in order instead of retaining a 14.7 MB queue.
  // Newly written cells can never qualify at the current depth.
  distance[0]=0;
  let end=1;
  for(let depth=0;end<size;depth++){
    const before=end;
    for(let x=0;x<size;x++){
      if(distance[x]!==depth)continue;
      const p=Math.floor(x/twists)*9,o=x%twists*9;
      for(let j=0;j<9;j++){
        const y=P[p+j]*twists+O[o+j];
        if(distance[y]===255){distance[y]=depth+1;end++}
      }
    }
    if(end===before)throw Error('Incomplete table');
  }
  return distance;
}
export function solve(s,table){
  const answer=[];
  for(let d=table[index(s)];d;d--){
    const m=moves.find(m=>table[index(turn(s,m))]===d-1);
    if(!m)throw Error('Bad distance');
    answer.push(m);s=turn(s,m);
  }
  return answer;
}
