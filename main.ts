// One-Pass Set Dedupe — writes entry.txt: a lean Node main.mjs that
// deduplicates CSV rows in a single pass with a whole-line Set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// main.mjs — one-pass Set dedupe, first occurrence wins
import{readFileSync as read,writeFileSync as write,readdirSync}from'node:fs';
for(const f of readdirSync('/input')){
  if(!f.endsWith('.in'))continue;
  const lines=read('/input/'+f,'utf8').split('\\n');
  if(!lines.at(-1))lines.pop();
  if(!lines.at(-1))lines.pop(); // ignore one trailing empty line
  const seen=new Set(),out=[];
  for(let i=0;i<lines.length;i++){
    const row=lines[i].endsWith('\\r')?lines[i].slice(0,-1):lines[i];
    if(i===0)out.push(row); // header once, unchanged
    else if(!seen.has(row)){seen.add(row);out.push(row);}
  }
  write('/output/'+f.slice(0,-3)+'.out',out.length?out.join('\\n')+'\\n':'');
}
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program);
console.log(`entry.txt written (${program.length} chars) to ${outDir}`);
