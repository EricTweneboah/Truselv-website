import {readFile,stat} from 'node:fs/promises';
import {join,resolve,extname} from 'node:path';
import {load} from 'cheerio';
import pages from '../content/pages.json' with {type:'json'};
const root=resolve(import.meta.dirname,'..');
const output=join(root,'out');
const names=['index',...Object.keys(pages).filter(name=>name!=='index'),'shop','order-status','tess-roi-calculator','404'];
const errors=[];
for(const name of names){
  const file=join(output,name+'.html');let html;
  try{html=await readFile(file,'utf8')}catch{errors.push(`Missing page: ${name}`);continue}
  const $=load(html);
  if($('h1').length!==1)errors.push(`${name}: expected one H1`);
  if(!$('title').text().trim()||!$('meta[name="description"]').attr('content'))errors.push(`${name}: missing metadata`);
  if(!$('nav[aria-label="Main navigation"]').length)errors.push(`${name}: missing navigation`);
  for(const node of $('a[href],img[src],script[src],link[href]').toArray()){
    const value=$(node).attr('href')||$(node).attr('src')||'';
    if(!value.startsWith('/')||value.startsWith('//'))continue;
    const pathname=value.split(/[?#]/)[0];if(!pathname)continue;
    let target=pathname==='/'?join(output,'index.html'):join(output,pathname.slice(1));
    if(pathname!=='/'&&!extname(target))target+='.html';
    try{if((await stat(target)).size===0)errors.push(`${name}: empty ${value}`)}catch{errors.push(`${name}: missing ${value}`)}
  }
}
if(errors.length){console.error(errors.slice(0,50).join('\n'));process.exit(1)}
console.log(`PASS: ${names.length} Next.js HTML pages, metadata, navigation and local assets.`);
