import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const s=fs.readFileSync(new URL('../quest.js',import.meta.url),'utf8');
const cards=[];
const ctx=vm.createContext({Path2D:class{constructor(d){this.d=d}},tr:x=>x,fmt:x=>String(x),moveScore:x=>x.length,moveNote:()=> 'Unknown',helpStatus:()=> 'No solution viewed',solveMethod:()=> 'Solved on screen',solutionUse:()=> 'No solution viewed',dateOf:()=> '2026-12-31',today:()=>0,levels:['Easy','Medium'],dailyLabels:['Easy','Medium','Hard','Expert','Master'],total:x=>x.reduce((a,b)=>a+(b||0),0),col:{R:'#f00',W:'#fff',G:'#0f0',B:'#00f',Y:'#ff0',O:'#f80'},pixels:'R'.repeat(900),document:{createElement:()=>{
 const card={text:[],boxes:[],paths:[],width:0,height:0};cards.push(card);
 const c={beginPath(){},fillRect(x,y,w,h){card.boxes.push({x,y,w,h})},roundRect(x,y,w,h){card.boxes.push({x,y,w,h})},rect(){},fill(p){if(p?.d)card.paths.push({d:p.d,fill:this.fillStyle})},save(){},restore(){},translate(){},scale(){},arc(){},moveTo(){},lineTo(){},closePath(){},measureText(t){return {width:String(t).length*20}},fillText(t,x,y){card.text.push({t,x,y})}};
 card.getContext=()=>c;return card
}}});
vm.runInContext(s.slice(s.indexOf('function shareCard('),s.indexOf('// Share a result card'))+'\n'+s.slice(s.indexOf('function pictureCard('),s.indexOf('// A timed build tracks progress'))+'\nglobalThis.test={pictureCard,resultCard}',ctx);
const {pictureCard,resultCard}=ctx.test;
for(const len of [0,1,12,13,1800]){
 const r={kind:'match',pattern:'GGGBBGGGB',ms:33140,date:'2026-12-31',level:1,moves:2,sequence:Array(len).fill('R2'),method:'Solved on screen',training:false};
 const c=resultCard(r);assert.ok(c.text.some(v=>v.t==='One Face'));assert.ok(c.text.some(v=>v.t==='Minimum moves · 2'));
}
pictureCard({count:100,sum:50,moves:42,unknown:false},40);
resultCard({date:'2026-12-31',times:[1,2,3,4,5],details:Array.from({length:5},()=>({method:'Solved on screen',sequence:['R']})),method:'Solved on screen',crown:'Gold'});
for(const c of cards){
 assert.ok(c.text.every(({y})=>y>0&&y<c.height));
 assert.ok(c.boxes.every(({x,y,w,h})=>x>=0&&y>=0&&x+w<=c.width+.001&&y+h<=c.height+.001));
 assert.equal(c.paths.length,36);assert.equal(c.paths.filter(v=>v.fill==='#40B4FD').length,1);assert.equal(c.paths.filter(v=>v.fill==='#77E37A').length,8);assert.equal(c.paths.filter(v=>v.fill==='#FF962F').length,9);
}
console.log(cards.length+' exported-card layout/data scenarios passed');
