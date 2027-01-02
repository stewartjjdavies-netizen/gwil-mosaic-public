// A name for a mixed-up puzzle: a number, what they're like, what they're doing and what they are, worked out from how the puzzle looks, so the same scramble has the same name on every phone.
// Once it's out, the order of these lists can't change, or the names would.
(root=>{
'use strict';
const first='Sleepy Grumpy Cheerful Sneaky Brave Dizzy Giddy Jolly Fluffy Wobbly Bouncy Fuzzy Zippy Snoozy Curious Clumsy Fearless Gigantic Tiny Mighty Gentle Noisy Quiet Polite Hungry Peckish Lucky Plucky Glittery Sparkly Shiny Rusty Dusty Muddy Frosty Breezy Misty Sunny Stormy Chilly Cosy Scruffy Speckled Stripy Spotty Wiggly Squiggly Jumpy Nimble Speedy Swift Dreamy Drowsy Feisty Nifty Fancy Famous Secret Mysterious Puzzled Baffled Surprised Amazed Excited Happy Merry Chirpy Perky Peppy Bubbly Fizzy Crunchy Crispy Toasty Zesty Tangled Twisty Bushy Dapper Snazzy Jazzy Groovy Funky Clever Brainy Wise Patient Busy Restless Springy Squeaky Floaty Slippery Zoomy Whizzy Spinny Tumbly Glowy Twinkly Heroic'.split(' ');
const second='Singing Dancing Juggling Surfing Skating Skiing Sledging Snorkelling Cartwheeling Somersaulting Moonwalking Breakdancing Waltzing Pirouetting Yodelling Whistling Humming Strumming Trumpeting Rapping Conducting Baking Cooking Whisking Painting Doodling Scribbling Knitting Sewing Gardening Digging Building Hammering Tinkering Inventing Exploring Camping Hiking Climbing Abseiling Parachuting Hovering Flying Gliding Racing Sprinting Jogging Galloping Trotting Skipping Hopping Leaping Rolling Twirling Waddling Tiptoeing Sneaking Hiding Daydreaming Snoring Yawning Sneezing Hiccuping Burping Giggling Chuckling Cackling Chattering Gossiping Whispering Shouting Arguing Negotiating Reading Studying Counting Cubing Investigating Spying Swimming Paddling Splashing Sailing Rowing Fishing Bowling Fencing Golfing Cycling Rollerblading Marching Queuing Photographing Hoovering Ironing Commuting Levitating Teleporting Meditating Haggling'.split(' ');
const third='Otter Penguin Panda Hedgehog Squirrel Hamster Rabbit Fox Wolf Bear Moose Giraffe Zebra Elephant Tiger Lion Leopard Lynx Koala Puffin Parrot Owl Duckling Octopus Turtle Jellyfish Ladybird Bumblebee Butterfly Snail Dragon Unicorn Yeti Wizard Teapot Umbrella Lighthouse Submarine Windmill Tractor Comet Hovercraft Pumpkin Dinosaur Clownfish Whale Frog Crab Shark Peacock Monkey Puppy Cow Chick Piglet Sheep Bat Seal Toad Ram Hyena Mammoth Mouse Pufferfish Kitten Teddy Goblin Gnome Mermaid Fairy Pegasus Phoenix Robot Ghost Snowman Pineapple Strawberry Watermelon Carrot Lemon Doughnut Pizza Sandwich Snowflake Sunflower Cactus Volcano Rocket Helicopter Motorbike Scooter Skateboard Telescope Kite Trophy Igloo Acorn Iceberg Drum Bicycle'.split(' ');
// 000 and 001 are 1,000 and 1,001, so there's always more than one of them. A few that get sniggered at move up one.
const count=d=>[69,420,666].includes(d)?d+1:d<2?d+1000:d;
const lists=[first,second,third],odd={Wolf:'Wolves',Moose:'Moose',Sheep:'Sheep',Mouse:'Mice',Snowman:'Snowmen',Jellyfish:'Jellyfish',Clownfish:'Clownfish',Pufferfish:'Pufferfish',Hovercraft:'Hovercraft',Volcano:'Volcanoes'};
const many=w=>odd[w]||(/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':/(s|x|ch|sh)$/.test(w)?w+'es':w+'s');
// The mosaic for each, as the gallery's 36-cube pictures call it. The rest have the same name there.
const pictures={'Panda':'Happy panda','Squirrel':'Red squirrel','Hamster':'Honey hamster','Wolf':'Midnight wolf','Bear':'Polar bear','Moose':'Baby moose','Leopard':'Jungle leopard','Lynx':'Snow lynx','Dragon':'Dawn dragon','Yeti':'Snow yeti','Piglet':'Barn pig','Sheep':'Meadow sheep','Bat':'Bauer the bat','Seal':'Baby seal','Toad':'Royal toad','Ram':'Golden ram','Hyena':'Laughing hyena','Mammoth':'Baby mammoth','Mouse':'Cheese mouse','Pufferfish':'Puffer fish','Kitten':'Ginger cat','Teddy':'Teddy bear','Goblin':'Green goblin','Phoenix':'Flame bird','Robot':'Little robot','Ghost':'Shocked ghost','Snowman':'Snow friend','Doughnut':'Glazed doughnut','Pizza':'Pizza slice','Cactus':'Cactus kid','Rocket':'Rocket launch'};
// A 53-bit mix of the text, the same everywhere.
function mix(text){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
 a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return 4294967296*(2097151&b)+(a>>>0)}
// The same puzzle whichever way it's held. A 3×3 goes by its middles. The others have none, so it's the first in the alphabet of all the ways to hold one.
const abc='0123456789abcdefghijklmnopqrstuvwxyz',spins=list=>{
 const gens=list.map(s=>[...s].map(c=>abc.indexOf(c))),all=[gens[0].map((_,i)=>i)];
 for(const p of all)for(const g of gens){const q=g.map(i=>p[i]);if(!all.some(r=>r.join()===q.join()))all.push(q)}return all};
const ways={'2x2':spins(['89ab6475cdefnmlkhjgi3210','2031klmn4567dfce89abghij']),pyraminx:spins(['245130786rstuvwxyzba9dcegfhkjimlnpoq','ruwsvtxzybdeac9ghf245130786nmkljiqpo'])};
const usual=(puzzle,cube)=>ways[puzzle]?ways[puzzle].map(p=>p.map(i=>cube[i]).join('')).sort()[0]:cube;
// My Scrambles has a 3×3 with red in front. This is the same one with green in front.
const turned={U:'U',D:'D',L:'F',F:'R',R:'B',B:'L'},green=cube=>{
 const side=f=>cube.substr(9*'URFDLB'.indexOf(f),9),by=(s,order)=>[...order].map(i=>s[i]).join('');
 return [...by(side('U'),'258147036')+side('F')+side('L')+by(side('D'),'630741852')+side('B')+side('R')].map(c=>turned[c]).join('')};
// The last six digits pick the words, two at a time from the right, and the three before them are the number.
// `puzzle` is '3x3', '2x2' or 'pyraminx' and `state` its colours. A 3×3's are as the games have them, with white on top and green in front.
function parts(puzzle,state){let n=mix(puzzle+':'+usual(puzzle,state));const words=lists.map(l=>{const w=l[n%100];n=Math.floor(n/100);return w});return {words,number:count(n%1000)}}
function name(puzzle,state){const {words:[a,b,c],number}=parts(puzzle,state);return [number.toLocaleString('en-GB'),a,b,many(c)].join(' ')}
const picture=(puzzle,state)=>{const w=parts(puzzle,state).words[2];return pictures[w]||w};
// The same for one as My Scrambles keeps it.
const kept=(puzzle,cube)=>puzzle==='3x3'?green(cube):cube,saved=(puzzle,cube)=>name(puzzle,kept(puzzle,cube)),savedPicture=(puzzle,cube)=>picture(puzzle,kept(puzzle,cube));
// What tells one puzzle from another, however each is held, and whether two are the same. Both take one as My Scrambles keeps it, and `shelved` makes that of a game's.
const id=(puzzle,cube)=>cube?usual(puzzle,cube):'',same=(puzzle,a,b)=>a===b||id(puzzle,a)===id(puzzle,b),shelved=(puzzle,state)=>puzzle==='3x3'?green(green(green(state))):state;
root.ScrambleNames=Object.freeze({name,picture,saved,savedPicture,same,id,shelved,parts,lists,pictures,mix,many});
})(typeof window==='undefined'?globalThis:window);
