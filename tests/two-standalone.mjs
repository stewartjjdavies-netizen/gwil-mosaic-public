// node tests/two-standalone.mjs > pocket.html
// node tests/two-standalone.mjs --practice > practice.html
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
let source;
if(practice){
  source='(()=>{\n'+await bundle(['model','board','guide','drills','practice'])+'})();';
}else{
  const worker=await bundle(['model','solver','worker']);
  const page=await bundle(['model','input','board','guide','entry','saves','shelf','trial']);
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
process.stdout.write(html);
