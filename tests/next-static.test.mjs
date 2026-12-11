import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {resolve,join} from 'node:path';
const root=resolve(import.meta.dirname,'..');
test('Cloudflare publishes the Next.js static export and preserves protected API routing',async()=>{
  for(const name of ['index.html','bedbord.html','pricing.html','resources.html','404.html']){
    const html=await readFile(join(root,'.cloudflare-public',name),'utf8');
    assert.match(html,/<main id="main"/);
    assert.match(html,/<h1/);
    assert.match(html,/href="\/_next\/static\/chunks\//);
    assert.doesNotMatch(html,/site-build\/assets|css\/site\.css/);
  }
  assert.ok((await stat(join(root,'.cloudflare-public','_next','static'))).isDirectory());
  const redirects=await readFile(join(root,'.cloudflare-public','_redirects'),'utf8');
  assert.match(redirects,/\/tess https:\/\/tess\.truselv\.co\.uk 301/);
});
