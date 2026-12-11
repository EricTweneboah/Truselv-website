// Publish only the Next.js static export, never repository source or local secrets.
import {mkdir,readdir,copyFile,writeFile,rm,lstat} from 'node:fs/promises';
import {join,resolve,dirname,relative} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const output=join(root,'.cloudflare-public');
const source=join(root,'out');
if(dirname(output)!==root)throw new Error('Unexpected output directory');
try{if((await lstat(output)).isSymbolicLink())throw new Error('Output cannot be a symlink')}catch(e){if(e.code!=='ENOENT')throw e}
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
let count=0;
async function copyTree(dir){
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const path=join(dir,entry.name),dest=join(output,relative(source,path));
    if(entry.isDirectory()){await mkdir(dest,{recursive:true});await copyTree(path)}
    else if(entry.isFile()&&/\.(?:html|js|css|json|svg|webp|png|jpg|jpeg|ico|woff2|mp4|pdf|txt|xml|webmanifest)$/.test(entry.name)){
      const stat=await lstat(path);if(stat.isSymbolicLink()||stat.size>25*1024*1024)throw new Error('Invalid public asset: '+path);
      await mkdir(dirname(dest),{recursive:true});await copyFile(path,dest);count++;
    }
  }
}
await copyTree(source);
await copyFile(join(root,'_redirects'),join(output,'_redirects'));
// Next's static export includes inline hydration data. Keep scripts limited to self and Stripe.
const csp="default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com; frame-src https://js.stripe.com https://hooks.stripe.com https://checkout.stripe.com; connect-src 'self' https://api.stripe.com https://*.stripe.com; img-src 'self' data: https://*.stripe.com; style-src 'self' 'unsafe-inline'; font-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";
await writeFile(join(output,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: ${csp}\n  Cache-Control: no-cache\n`);
console.log(`Packaged ${count} Next.js public files for Cloudflare.`);
