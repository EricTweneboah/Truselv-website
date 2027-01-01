import {mkdir,copyFile,readdir,rm} from 'node:fs/promises';
import {join,resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const target=join(root,'public');
if(target!==join(root,'public'))throw new Error('Unexpected public directory');
await rm(target,{recursive:true,force:true});
await mkdir(target,{recursive:true});
for(const directory of ['assets','downloads','documents']){
  await mkdir(join(target,directory),{recursive:true});
  for(const entry of await readdir(join(root,directory),{withFileTypes:true})){
    if(entry.isFile()&&/\.(?:svg|webp|png|jpg|jpeg|ico|woff2|mp4|pdf|txt)$/.test(entry.name))await copyFile(join(root,directory,entry.name),join(target,directory,entry.name));
  }
}
await mkdir(join(target,'js'),{recursive:true});
await copyFile(join(root,'js/site-config.js'),join(target,'js/site-config.js'));
for(const file of ['robots.txt','sitemap.xml','llms.txt','favicon.ico','kasa9f4e2a8c1b7d6e3a5f0c8b2d4e6a.txt'])await copyFile(join(root,file),join(target,file));
console.log('Prepared public Next.js assets.');
