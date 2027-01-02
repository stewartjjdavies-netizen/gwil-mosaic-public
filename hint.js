// The next turn to make on a 3×3, by the same way the lessons teach: white cross, white corners, middle layer, then the yellow side.
// It has no screens in it, so tests can run it on its own. quest.js gives it the cube as it's being held, and draws what it says.
// plan(state) is {stage,turns,states,starts}. `turns` are turns of a side, named for how it's being held, so nobody has to turn the whole cube.
// at(plan,state) is the next one from there: {stage,move,stars,colours}, or null if the cube isn't one the plan goes through.
(root=>{
'use strict';
const spun=['x','y','z'];
function create({points,turn,lessons}){
 const {own}=lessons,index=new Map(points.map((p,n)=>[p.join(),n])),spot=p=>index.get(p.join());
 const centres=points.flatMap((p,n)=>p.filter(v=>!v).length===2?[n]:[]),faces='RLUDFB',ways=[[0,2],[0,-2],[1,2],[1,-2],[2,2],[2,-2]];
 const faceAt=n=>{const k=points[n].findIndex(v=>Math.abs(v)===2);return faces[ways.findIndex(([a,v])=>a===k&&v===points[n][k])]},centreOf=f=>{const [k,v]=ways[faces.indexOf(f)],p=[0,0,0];p[k]=v;return spot(p)};
 const rule=stage=>stage==='daisy'||stage==='cross'?lessons.straight:lessons[stage];
 // Yellow on top is how the lessons hold it. Each turn is then named for the side it's really on, by following the centres.
 function plan(state){
  const up=own.upright(state),first=up?turn(state,up):state.slice(),stage=own.stage(first);if(!stage)return null;
  const until=stage==='daisy'?'cross':stage,advise=rule(stage).advise,turns=[],states=[state.slice()],starts=[];
  let s=first,here=state.slice(),names=up?turn(points.map((_,n)=>n),up):points.map((_,n)=>n),job=-1;const past=[];
  for(let n=0;!own.done(until,s);n++){
   if(n>400)throw Error('No way through '+stage);
   const a=advise(s,first,4,past);if(!a.moves?.length)throw Error(stage+' is stuck: '+a.say);
   // For the cross, the lesson says which piece it's about.
   const colours=until==='cross'&&a.say==='piece'?a.ring.slice(0,2).map(k=>s[k]).sort().join(''):'';
   for(const m of a.moves){
    if(!spun.includes(m[0])){
     const real=faceAt(names[centreOf(m[0])])+m.slice(1);starts.push({job:turns.length,colours});turns.push(real);here=turn(here,real);states.push(here)
    }else names=turn(names,m);
    s=turn(s,m);past.push(m);if(own.done(until,s))break
   }
  }
  return {stage:until,turns,states,starts}
 }
 const same=(a,b)=>a.every((c,n)=>c===b[n]),pieces=(stage,state)=>{const up=own.upright(state);return own.pieces(stage,up?turn(state,up):state)};
 const beside=(p,q)=>p.filter((v,k)=>Math.abs(v-q[k])===1).length===1&&p.every((v,k)=>Math.abs(v-q[k])<2),flat=p=>p.findIndex(v=>Math.abs(v)===2);
 // The piece the next few turns are for, and where in the plan it's home.
 function target({stage,states,starts,turns},k){
  if(stage==='cross'){const {colours}=starts[k];if(!colours)return null;let end=k;while(end<turns.length&&starts[end].colours===colours)end++;return {colours,end}}
  if(stage!=='corner'&&stage!=='middle')return null;
  const had=new Set(states.slice(0,k+1).flatMap(s=>pieces(stage,s)));
  for(let end=k+1;end<states.length;end++){const colours=pieces(stage,states[end]).find(c=>!had.has(c));if(colours)return {colours,end}}
  return null
 }
 // Half a star on the piece and half on what it'll be next to, whole once it's there. It's put where it's right, then taken back turn by turn to now.
 function stars(way,k){
  const job=target(way,k);if(!job)return null;const s=way.states[job.end],mine=own.find(s,job.colours);let pair;
  const meet=n=>points.flatMap((q,m)=>!mine.includes(m)&&s[m]===s[n]&&flat(q)===flat(points[n])&&q[flat(q)]===points[n][flat(q)]&&beside(points[n],q)?[m]:[]);
  const order=way.stage==='middle'?mine:[...mine].sort((a,b)=>(s[b]==='W')-(s[a]==='W'));
  // The cross and the middle layer meet a centre. A corner's white meets the white edge beside it.
  for(const n of order){const to=meet(n).find(m=>way.stage==='corner'||centres.includes(m));if(to!==undefined){pair=[n,to];break}}
  if(!pair)return null;
  const [p,q]=pair.map(n=>points[n]),d=q.map((v,i)=>v-p[i]),side=flat(p),a=[0,1,2].map(i=>i!==side&&!d[i]?1:0);
  let marks=[{n:pair[0],d,a},{n:pair[1],d:d.map(v=>-v||0),a}];
  for(let j=job.end-1;j>=k;j--)marks=marks.map(v=>back(v,way.turns[j]));
  return {stars:marks,colours:job.colours,left:job.end-k}
 }
 // A mark as it was before a turn. Its two directions go round with it, which matters for a centre, as that only spins.
 const axes={R:0,L:0,U:1,D:1,F:2,B:2},signs={R:1,L:-1,U:1,D:-1,F:1,B:-1};
 function back({n,d,a},m){
  const axis=axes[m[0]],sign=signs[m[0]];if(points[n][axis]*sign<1)return {n,d,a};
  const x=(axis+1)%3,y=(axis+2)%3,r=v=>{const o=[...v];o[x]=-sign*v[y]||0;o[y]=sign*v[x]||0;return o};
  let p=points[n];for(let q=m[1]==='2'?2:m[1]?3:1;q;q--){p=r(p);d=r(d);a=r(a)}return {n:spot(p),d,a}
 }
 function at(way,state){
  let k=-1;way?.states.forEach((s,n)=>{if(n<way.turns.length&&same(s,state))k=n});if(k<0)return null;
  const m=way.turns[k],star=stars(way,k);
  // Two quarter turns the same are one half turn, unless the piece is home after the first. `joins` is that this one brings the star together.
  const half=m===way.turns[k+1]&&m[1]!=='2'&&star?.left!==1;
  return {stage:way.stage,move:half?m[0]+'2':m,...star||{},joins:!!star&&star.left===(half?2:1)}
 }
 return Object.freeze({plan,at,same})
}
// What's said, in the strip over the cube: first what it's for, then the turn. Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const languages=['en','cy','es','zh','ja'],words={
 name:'Hint|Awgrym|Pista|提示|ヒント',way:'Hint for layer by layer|Awgrym haen wrth haen|Pista capa por capa|分层法提示|1段ずつのヒント',
 cross:'Join the star with this white edge.|Una’r seren â’r ymyl wen hon.|Une la estrella con esta arista blanca.|用这个白色棱块拼好星星。|この白いエッジで星を完成させよう。',
 line:'Match the white cross to its centres.|Cydwedda’r groes wen â’i chanolau.|Alinea la cruz blanca con sus centros.|让白色十字对准各面中心。|白いクロスを横のセンターに合わせよう。',
 corner:'Join the star with this white corner.|Una’r seren â’r gornel wen hon.|Une la estrella con esta esquina blanca.|用这个白色角块拼好星星。|この白いコーナーで星を完成させよう。',
 middle:'Join the star with this middle edge.|Una’r seren â’r ymyl ganol hon.|Une la estrella con esta arista central.|用这个中层棱块拼好星星。|この中段のエッジで星を完成させよう。',
 yellow:'Next, make the yellow cross.|Nesaf, gwna’r groes felen.|Ahora, haz la cruz amarilla.|下一步：拼黄色十字。|次は黄色いクロスを作ろう。',
 edges:'Next, match the yellow edges to their sides.|Nesaf, cydwedda’r ymylon melyn â’u hochrau.|Ahora, alinea las aristas amarillas.|下一步：让黄色棱块对准侧面。|次は黄色いエッジを横の色に合わせよう。',
 place:'Next, put the yellow corners in their places.|Nesaf, rho’r corneli melyn yn eu lle.|Ahora, lleva las esquinas amarillas a su sitio.|下一步：把黄色角块归位。|次は黄色いコーナーを正しい場所へ。',
 twist:'Last, turn each yellow corner the right way up.|Yn olaf, troella bob cornel felen i’w lle.|Por último, gira bien cada esquina amarilla.|最后：把黄色角块转正。|最後に黄色いコーナーの向きをそろえよう。',
 turn:'Turn {0} like this, {1}. Now you do it.|Tro {0} fel hyn, {1}. Dy dro di.|Gira {0} así, {1}. Ahora tú.|像这样转{0}：{1}。你来试试。|{0}をこう回します：{1}。やってみよう。',
 undo:'That turn went another way. Undo it, or carry on your own way.|Aeth y tro hwnnw ffordd arall. Dad-wna fe, neu dal ati yn dy ffordd dy hun.|Ese giro fue por otro lado. Deshazlo o sigue a tu manera.|这一步走了别的路。可以撤销，或按自己的方法继续。|ちがう方へ進みました。元に戻すか、自分のやり方で続けよう。',
 F:'the front|y blaen|la cara de delante|前面|手前',B:'the back|y cefn|la cara de atrás|后面|奥',U:'the top|y top|la cara de arriba|顶面|上',D:'the bottom|y gwaelod|la cara de abajo|底面|下',R:'the right side|yr ochr dde|la cara derecha|右面|右',L:'the left side|yr ochr chwith|la cara izquierda|左面|左'
};
const say=(key,lang,...a)=>words[key].split('|')[Math.max(0,languages.indexOf(lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
const api=Object.freeze({create,words,languages,say});root.CubeHint=api
})(globalThis);
