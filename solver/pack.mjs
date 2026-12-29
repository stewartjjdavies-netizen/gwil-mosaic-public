// Joins the three tables, each starting on a 16-byte boundary, and compresses them. gzip's own checksum catches damaged copies.
import {readFileSync,writeFileSync} from 'node:fs';import {gzipSync} from 'node:zlib';import {createHash} from 'node:crypto';
const parts=['dist','cls','small'].map(n=>readFileSync(new URL('../research/solver/'+n+'.bin',import.meta.url))),pad=b=>Buffer.concat([b,Buffer.alloc((16-b.length%16)%16)]);
const all=Buffer.concat(parts.map(pad)),out=gzipSync(all,{level:9});writeFileSync(new URL('table.bin',import.meta.url),out);
console.log('unpacked',all.length,'packed',out.length,'version',createHash('sha256').update(out).digest('hex').slice(0,12),'parts',parts.map(p=>p.length).join(' '));
