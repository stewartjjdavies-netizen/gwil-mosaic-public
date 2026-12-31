// Offline prototype, no network requests. Bundle the small set of local named modules.
import {readFile} from 'node:fs/promises';
const read=name=>readFile(new URL('../pyraminx/'+name,import.meta.url),'utf8');
async function bundle(names){
let source="'use strict';\nconst modules={};\n";
for(const name of names){
  const keys=[];
  const code=(await read(name+'.mjs'))
    .replace(/^import (\{[\w, ]+\}) from '\.\/(\w+)\.mjs';$/gm,'const $1=modules.$2;')
    .replace(/^export (function|const) (\w+)(?=[\s=(])/gm,(_,kind,key)=>{
      keys.push(key);return kind+' '+key;
    });
  if(/^\s*(export|import)\b/m.test(code))throw Error('Unsupported syntax in '+name);
  source+='modules.'+name+'=(()=>{\n'+code+'\nreturn {'+keys.join(',')+'};\n})();\n';
}
return source;
}
const worker=await bundle(['model','solver','worker']);
let source=await bundle(['model','board','solver','input','entry','playback','trial']);
const url="new URL('./worker.mjs',import.meta.url)";
if(!source.includes(url))throw Error('Worker path changed');
source=source.replace(url,'workerURL').replace("{type:'module'}","{type:'classic'}");
const style=await read('trial.css');
const script='(()=>{\nconst workerURL=URL.createObjectURL(new Blob(['+JSON.stringify(worker)+'],{type:"text/javascript"}));\n'+source+'})();';
if(/<\/script/i.test(script)||script.includes('import.meta'))throw Error('Cannot inline safely');
const html=(await read('index.html'))
  .replace('<link rel="stylesheet" href="./trial.css">',()=>'<style>'+style+'</style>')
  .replace('<script type="module" src="./trial.mjs"></script>',()=>'<script>'+script+'</script>');
if(!html.includes(style)||!html.includes(script))throw Error('Template changed');
process.stdout.write(html);
