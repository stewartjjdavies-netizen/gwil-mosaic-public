// Offline catalogue of the regular five scrambles of single-group WCA championship finals.
// WCA's published result cells are indexed by attempt number, not by individual scramble ID.
// An extra scramble can replace a scheduled one: display the result values as round/slot comparisons,
// not independently authenticated exact-scramble record claims. No extra scrambles included here.
(root=>{
'use strict';
const attribution='This information is based on competition results owned and maintained by the World Cube Association, published at https://worldcubeassociation.org/results as of January 1, 2027.';
const comparisonNote='Official final-round attempt times. An extra scramble may have replaced a scheduled scramble; individual scramble assignments are not independently confirmed.';
const source='https://www.worldcubeassociation.org';
const competitions={
 WC2025:{event:"Rubik's WCA World Championship 2025",date:'2025-07-03',endDate:'2025-07-06'},
 Euro2026:{event:"Rubik's WCA European Championship 2026",date:'2026-07-16',endDate:'2026-07-19'},
 KewbzUKChampionship2026:{event:'Kewbz UK Championship 2026',date:'2026-08-28',endDate:'2026-08-30'}
};
// Each record: five published Group A regular scrambles in order, then the three
// highest-placed finishers' published five individual attempt values (centiseconds).
// A missing/nonpositive value is not a timed result.
const data={
 WC2025:{
  '3x3':[
   ["L D' L2 D F B2 R B' D F2 U L2 F2 U2 R2 L2 B' U F","F2 R' D2 F2 R F2 L' D R2 F' L' F' L2 R2 F'","R U2 R2 U2 R D2 R B2 L' D' U B F' D2 L' D' R","F D2 L' F2 R2 U' B2 L2 U' B2 L U F L U' B' D2 F2","L F U2 L D L2 F' U R2 D F2 R2 D F2 D' B2 R2 U2 L U2"],
   [['Yiheng Wang (王艺衡)',545,380,431,394,443],['Xuanyi Geng (耿暄一)',494,430,424,395,510],['Tymon Kolasiński',461,489,531,474,580]]],
  '2x2':[
   ["U2 R' F U2 F' R U2 R' F' U2 R","R F U' F R U' R U2 R2 F R","R U2 R' U' R2 U2 R2 F' R U R'","R' U' F U' R F2 U' R U2 R F'","R F' R2 U' R U2 R' F' R U R"],
   [['Sujan Feist',94,142,172,81,116],['Yiheng Wang (王艺衡)',119,156,102,134,104],['Zayn Khanani',126,115,120,136,96]]],
  pyraminx:[
   ["R U B' U' R L R U' L' B' L u l r b","B L' R' L U' B' L' U' L' B' L' u l r' b","B L' B R' B U L' U L U L u' l' r' b","L U L' U B' R L' U B L R' u' r' b","R' L' B L' U L' R B' U' B L' u l' r' b'"],
   [['Ezra Shere',182,392,156,146,174],['Michael Nielsen',219,198,125,185,233],['Jonathan Plug',370,185,138,157,270]]]
 },
 Euro2026:{
  '3x3':[
   ["F' R2 U B2 R2 D' U2 L2 U2 L2 B' U2 R F D B L' D' U L","D2 U2 L2 R D2 F2 R2 D2 B2 L' B R' F' L' D L' B2 R' B' U","U L2 B D' B R' U R' L2 U' D2 F2 U L2 U L2 D2 L' D'","L F2 U' R2 B2 L2 U R' U' B F2 R2 F2 U B2 D F2 U' F'","D' R2 D L2 F2 D2 L2 U2 F2 U F2 R D F2 R B' F' U L2 D'"],
   [['Teodor Zajder',580,482,473,700,575],['Valerio Locatelli',645,624,539,525,559],['Tymon Kolasiński',607,624,540,434,656]]],
  '2x2':[
   ["R' U' F R' F2 R U' R' U' R U","U2 R' U' F2 U' F R2 F' R2 U' F","U R' U' F R U R U' R' U' R","R' F' U2 F U' R U2 R F' U' F'","R U' R2 U F R U2 R' F' U2 R2"],
   [['Teodor Zajder',88,102,110,317,92],['Emanuel Schelin',125,117,99,126,0],['Aitor Ibañez Larrea',116,112,324,151,111]]],
  pyraminx:[
   ["U B U L B U L B R' U' L u l'","L U R' L U R B' U' L' B L' l' r b","U' L' B' R B' R' U' L' U L' U u' l' b'","L B U' R U B' U' R U' L R' u l r","B' L R L R' B' R' L R B' L u l'"],
   [['Milan Vincent Andric',112,131,155,218,134],['Jakub Majchrzak',140,171,264,215,135],['Alexey Tsvetkov',134,158,221,152,414]]]
 },
 KewbzUKChampionship2026:{
  '3x3':[
   ["L' D R2 F L' U' R B R2 L2 F2 U2 L2 D R2 D' F2 D","U' F2 U' R2 D' L2 F2 U' L' B' L B2 F' D2 U L' U B' D'","L F' R2 U2 B' D' F R' D2 R2 U' R' D2 L' U2 L F2 B2 R","U' R B2 D2 F2 D2 L' D2 B' D' R' F2 L2 R2 D2 F2 L F","B2 F L2 R D2 R' B2 L2 F2 D2 F2 R F' U R2 F2 L2 B2 F"],
   [['Nicholas Archer',815,637,636,595,630],['James Alonso',628,902,728,637,722],['Johnny Morello Kerlaff',720,792,723,500,675]]],
  '2x2':[
   ["R U' R2 F' U' F R2 U2 F' U' R","R F' U R U' F' R' U2 R' F R2","R' U' F U2 R2 U' R2 U F' U2 R","U R' U2 F R2 F' U' R' F U' F'","R' U F R2 U' F' U' R' U R U'"],
   [['James Alonso',98,168,157,353,161],['Harry Allen',120,140,176,191,169],['Niklas Aasen Eliasson',112,128,213,160,221]]],
  pyraminx:[
   ["L' R' U R U R' B L' R B' L u l' b","R' U B L R U B L B' R' L u' l","R U' L' B U R B R' U' B' R' l b","U' L B U' R' U R B L' R B' r' b'","B R U' L R' B U B R L U u' l r'"],
   [['Daniel Partridge',164,281,193,155,164],['Niklas Aasen Eliasson',208,318,217,215,171],['Edward Burgess',153,242,259,183,361]]]
 }
};
const lists={'3x3':[],'2x2':[],pyraminx:[]};
const eventId={'3x3':'333','2x2':'222',pyraminx:'pyram'};
for(const [competition,byPuzzle] of Object.entries(data)){
 const event=competitions[competition];
 // The date is the competition's opening date, not necessarily the date of this final.
 for(const [puzzle,[scrambles,rows]] of Object.entries(byPuzzle)){
  scrambles.forEach((scramble,i)=>{
   const number=i+1;
   const results=rows.flatMap(([name,...slots],j)=>slots[i]>0?[Object.freeze({name,place:j+1,ms:slots[i]*10})]:[]);
   lists[puzzle].push(Object.freeze({
    id:'wca-'+competition+'-'+eventId[puzzle]+'-final-A-'+number,puzzle,date:event.date,
    event:event.event,round:'Final',group:'A',number,scramble,results:Object.freeze(results),
    competition,resultsKind:'published-attempt-slot'
   }));
  });
 }
}
for(const value of Object.values(lists))Object.freeze(value);
for(const [id,c] of Object.entries(competitions)){
 c.scrambles=source+'/competitions/'+id+'/scrambles';
 c.results=source+'/competitions/'+id+'/results/all';
 Object.freeze(c);
}
root.WCASpeedCatalogue=Object.freeze({version:1,source,attribution,comparisonNote,competitions:Object.freeze(competitions),lists:Object.freeze(lists)});
})(globalThis);
