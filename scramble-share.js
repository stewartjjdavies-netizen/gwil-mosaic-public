// Scramble sharing, with no storage, network, HTML or navigation side effects.
// Input/output turns use the notation the My Scrambles page displays, for every puzzle.
// In particular, the 3x3 library's INTERNAL letters have a different front face:
// pass the displayed/WCA turns here, and pass the read turns through its usual text parser.
(root=>{
'use strict';
const prefix='scramble=',maxInput=12000,maxHash=4000,maxBase=1024;
const puzzles=Object.freeze({
 '3x3':{turn:/^[URFDLB][2']?$/,max:512,label:'3×3'},
 '2x2':{turn:/^[URFDLB][2']?$/,max:1000,label:'2×2',length:2000},
 pyraminx:{turn:/^[ULRBulrb]'?$/,max:80,label:'Pyraminx'}
});
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const friendly={en:'Try this scramble in Cube Solve Play!',cy:'Rhowch gynnig ar y cymysgiad hwn yn Cube Solve Play!',es:'¡Prueba esta mezcla en Cube Solve Play!',zh:'来 Cube Solve Play 试试这个打乱吧！',ja:'Cube Solve Play でこのスクランブルに挑戦しよう！'};
const fail=error=>({error});
const cleanPuzzle=p=>typeof p==='string'&&own(puzzles,p)?p:null;
// Reject controls/line separators, directional overrides and lone surrogates in a base URL.
const unsafe=/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069\uD800-\uDFFF]/u;
function checked(puzzle,turns,{text=false}={}){
 if(!cleanPuzzle(puzzle))return fail('puzzle');
 const rule=puzzles[puzzle];
 if(typeof turns==='string'){
  if(turns.length>6000)return fail('length');
  turns=turns.trim().split(/\s+/);
 }
 if(!Array.isArray(turns)||!turns.length||turns.length>rule.max)return fail('length');
 // Array.from rejects holes as undefined below. Never simplify, reorder, rotate or
 // replace moves. Normalise typographic prime marks only when reading plain text.
 turns=Array.from(turns,m=>text&&typeof m==='string'?m.replace(/[‘’′]/g,"'"):m);
 for(const m of turns)if(typeof m!=='string'||!rule.turn.test(m))return fail('turn');
 if(rule.length&&turns.join(' ').length>rule.length)return fail('length');
 return {puzzle,turns};
}
// A letter followed by an optional 2 or - encodes exactly one turn.
const packed=v=>v.puzzle+'.'+v.turns.join('').replace(/'/g,'-');
function address(base){
 if(typeof base!=='string'||base.length>maxBase||unsafe.test(base))throw new TypeError('base');
 let url;try{url=new URL(base)}catch{throw new TypeError('base')}
 if(!['https:','http:'].includes(url.protocol)||url.username||url.password)throw new TypeError('base');
 // Query parameters and the prior fragment do not belong in a shared scramble.
 url.search='';url.hash='';return url;
}
// Returns a copyable string. All names are worked out on the receiving phone;
// even if a stale caller passes a name property, it is never transmitted.
// Invalid input throws TypeError
// with the same stable reason codes as read(). Nothing is saved by either call.
function message({puzzle,turns,language='en',base}={}){
 const v=checked(puzzle,turns);
 if(v.error)throw new TypeError(v.error);
 const url=address(base),payload=packed(v);
 if(payload.length>maxHash)throw new TypeError('length');
 url.hash=prefix+payload;
 const lang=typeof language==='string'?language.toLowerCase().split('-')[0]:'en';
 return (own(friendly,lang)?friendly[lang]:friendly.en)+'\n'+puzzles[v.puzzle].label+': '+v.turns.join(' ')+'\n'+url.href;
}
function fragment(hash){
 // A full URL is never followed, only its fragment is decoded, exactly once.
 if(!hash.startsWith('#'+prefix))return fail('version');
 const value=hash.slice(1+prefix.length);
 if(!value||value.length>maxHash)return fail('length');
 const m=value.match(/^(3x3|2x2|pyraminx)\.([A-Za-z2-]+)$/);
 if(!m)return fail('format');
 const [_,p,compact]=m;
 const rule=puzzles[p],tokens=compact.match(/[A-Za-z][2-]?/g)||[];
 if(tokens.join('')!==compact)return fail('turn');
 if(tokens.length>rule.max)return fail('length');
 return checked(p,tokens.map(t=>t.replace('-',"'")));
}
function matches(a,b){return a.puzzle===b.puzzle&&a.turns.length===b.turns.length&&a.turns.every((m,i)=>m===b.turns[i])}
const labelToPuzzle=l=>l==='3×3'||l==='3x3'?'3x3':l==='2×2'||l==='2x2'?'2x2':'pyraminx';
// Returns {puzzle,turns} or {error:<stable code>}. Accept a whole message,
// a single URL, location.hash, or a puzzle-labelled plain scramble. The optional
// context permits raw notation pasted in an already chosen puzzle's entry screen.
// Even with a context, an explicit different puzzle must never be reinterpreted.
// The host still checks legality/solved state using its normal parser/replay and
// MUST ask the player before saving or sending the scramble anywhere.
function read(text,{puzzle:context}={}){
 if(typeof text!=='string')return fail('missing');
 if(text.length>maxInput)return fail('length');
 if(!text.trim())return fail('missing');
 if(context!==undefined&&!cleanPuzzle(context))return fail('puzzle');
 text=text.trim();
 let got=null,header=null,caption=null;
 // A legacy human-readable Name caption is just text, never a name source.
 const lines=text.split(/\r\n|\n|\r/).filter(line=>!/^(?:Name|Enw|Nombre|名称|名前)\s*:/i.test(line.trim())),body=lines.join('\n');
 // URL words may be surrounded by angle brackets, quotes or line breaks.
 // A fragment alone also works, for use with location.hash.
 const tokens=Array.from(body.matchAll(/(?:^|[\s(<"'])(https?:\/\/[^\s<>"\u0000-\u001f]+|#scramble[^\s<>"\u0000-\u001f]+)/gi),m=>m[1]);
 for(let token of tokens){
  if(!token.includes('#scramble'))continue;
  let h=token;
  // Payloads end in a move letter/2/-. Sentence/Markdown punctuation
  // is outside the wire grammar.
  token=token.replace(/[).,!?:;\]]+$/,'');
  if(token.startsWith('#'))h=token;
  else{
   let url;try{url=new URL(token)}catch{return fail('format')}
   if(!['https:','http:'].includes(url.protocol)||url.username||url.password)return fail('format');
   h=url.hash;
  }
  if(!h.startsWith('#scramble'))return fail('format');
  const v=fragment(h);if(v.error)return v;
  if(got&&!matches(got,v))return fail('ambiguous');
  got=v;
 }
 // Catch a marker not in a valid URL or standalone fragment rather than
 // silently falling back to different turns from a malformed share.
 if(!got&&body.includes('#scramble'))return fail('format');
 for(let line of lines){
  const m=line.trim().match(/^(3×3|3x3|2×2|2x2|Pyraminx)\s*:\s*(.*)$/i);
  if(!m){
   // Result messages use a translated Scramble caption, but do not always
   // include a puzzle. Resolve it only from explicit share data or context.
   const c=line.trim().match(/^(?:Scramble|Cymysgu|Mezcla|打乱|スクランブル)\s*[:：]\s*(.*)$/i);
   if(c){const turns=c[1].trim().replace(/[‘’′]/g,"'").split(/\s+/);if(caption&&caption.join(' ')!==turns.join(' '))return fail('ambiguous');caption=turns}
   continue
  }
  const v=checked(labelToPuzzle(m[1].toLowerCase()),m[2],{text:true});
  if(v.error)return v;
  if(header&&!matches(header,v))return fail('ambiguous');
  header=v;
 }
 if(got&&header&&!matches(got,header))return fail('ambiguous');
 let v=got||header;
 if(caption){
  const p=v?.puzzle||context;if(!p)return fail('puzzle');
  const other=checked(p,caption);if(other.error)return other;
  if(v&&!matches(v,other))return fail('ambiguous');
  v??=other;
 }
 v??=context?checked(context,body,{text:true}):fail('puzzle');
 if(v.error)return v;
 if(context&&v.puzzle!==context)return fail('puzzleMismatch');
 return v;
}
root.ScrambleShare=Object.freeze({message,read});
})(globalThis);
