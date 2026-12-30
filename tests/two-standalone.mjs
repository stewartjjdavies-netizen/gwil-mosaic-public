// node tests/two-standalone.mjs > pocket.html
// node tests/two-standalone.mjs --practice > practice.html
// For the private combined test only, pass the checked-out advice.js from #48:
// node tests/two-standalone.mjs --with-advice ../other-checkout/two/advice.js > coached.html
// This leaves both branches alone. The normal phone file needs neither lesson script.
// Trial-only portable page for opening in an offline browser. No live assets.
// Keep the transform narrow: only local named imports and direct exports.
// If a module outgrows this subset, stop rather than dropping any code.
import {readFile} from 'node:fs/promises';
const read=name=>readFile(new URL('../two/'+name,import.meta.url),'utf8');
async function bundle(names){
  let source="'use strict';\nconst modules={};\n";
  for(const name of names){
    const keys=[];
    const code=(await read(name+'.mjs'))
      .replace(/^import (\{[\w, ]+\}) from '\.\/(\w+)\.mjs';$/gm,'const $1=modules.$2;')
      .replace(/^export (function|const) (.+)$/gm,(_,kind,rest)=>{
        const names=kind==='const'?rest.match(/(?:^|,)\s*(\w+)=/g):[rest.split('(')[0]];
        keys.push(...names.map(n=>n.replace(/[,=]/g,'').trim()));
        return kind+' '+rest;
      });
    if(/^\s*(export|import)\b/m.test(code))throw Error('Unsupported syntax in '+name);
    source+='modules.'+name+'=(()=>{\n'+code+'\nreturn {'+keys.join(',')+'};\n})();\n';
  }
  return source;
}
const practice=process.argv.includes('--practice');
const advice=process.argv.indexOf('--with-advice');
const harness=process.argv.includes('--coach-harness')||advice>=0;
if(harness&&practice)throw Error('Choose one trial mode');
let source;
if(practice){
  source='(()=>{\n'+await bundle(['model','board','guide','drills','practice'])+'})();';
}else{
  const worker=await bundle(['model','solver','worker']);
  const modules=['model','input','board','guide','entry','saves','shelf','trial'];
  if(harness)modules.push('coaching','coach');
  let page=await bundle(modules);
  if(advice>=0){
    const learner=await readFile(new URL('../learn.js',import.meta.url),'utf8');
    const file=process.argv[advice+1];
    if(!file||!/(^|[\\/])advice\.js$/.test(file))throw Error('Pass the local advice.js from #48');
    const engine=await readFile(file,'utf8');
    if(!engine.includes('root.TwoAdvice'))throw Error('Expected the 2×2 adviser');
    page+='\n'+learner+'\n;'+engine+'\n;modules.coach.installCoach(TwoAdvice(CubeLearn).advise);\n';
  }else if(harness)page+='\nglobalThis.installPocketCoach=modules.coach.installCoach;\n';
  const url="new URL('./worker.mjs',import.meta.url)";
  if(!page.includes(url))throw Error('Worker path changed');
  source='(()=>{\nconst workerURL=URL.createObjectURL(new Blob(['+JSON.stringify(worker)+
    '],{type:"text/javascript"}));\n'+page.replace(url,'workerURL').replace("{type:'module'}","{type:'classic'}")+'})();';
}
if(/<\/script/i.test(source)||source.includes('import.meta'))throw Error('Cannot inline safely');
const style=await read('trial.css');
const script=practice?'practice':'trial';
let html=(await read(practice?'practice.html':'index.html'))
  .replace('<link rel="stylesheet" href="./trial.css">',()=>'<style>'+style+'</style>')
  .replace('<script type="module" src="'+script+'.mjs"></script>',()=>'<script>'+source+'</script>');
if(practice){
  const extra=await read('practice.css');
  html=html.replace('<link rel="stylesheet" href="./practice.css">',()=>'<style>'+extra+'</style>');
  if(!html.includes(extra))throw Error('Practice template changed');
}
if(!html.includes(source)||!html.includes(style))throw Error('Page template changed');
const more=harness?await read('coach.css'):'';
if(harness&&!practice)html=html.replace('</style>',()=>more+'</style>');
process.stdout.write(html);
