import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {resolve, join} from 'node:path';
import {load} from 'cheerio';

const root = resolve(import.meta.dirname, '..');
const manifest = JSON.parse(await readFile(join(root, 'scripts/page-manifest.json'), 'utf8'));
const pages = {};
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const textOf = el => { const copy = el.clone(); copy.find('br').replaceWith(' '); return clean(copy.text()); };
const href = value => {
  if (!value) return '';
  if (/^(?:https?:|mailto:|tel:|#|\/)/.test(value)) return value;
  return '/' + value.replace(/\.html(?=\?|#|$)/, '');
};
for (const [file, meta] of Object.entries(manifest)) {
  const $ = load(await readFile(join(root, file), 'utf8'));
  const sections = [];
  $('#main > section').each((_, section) => {
    const blocks = [];
    $(section).find('h1,h2,h3,h4,p,ul,ol,table,details,img,a').each((_, node) => {
      const el = $(node), tag = node.tagName.toLowerCase();
      if (el.parents('ul,ol,table,details').length && tag !== 'a') return;
      if (tag === 'img') {
        const src = el.attr('src');
        if (src) blocks.push({type:'image',src:href(src),alt:clean(el.attr('alt'))});
      } else if (tag === 'ul' || tag === 'ol') {
        const items = el.children('li').map((_, li) => textOf($(li))).get().filter(Boolean);
        if (items.length) blocks.push({type:'list',ordered:tag === 'ol',items});
      } else if (tag === 'table') {
        const rows = el.find('tr').toArray().map(tr => $(tr).children('th,td').toArray().map(cell => textOf($(cell))));
        if (rows.length) blocks.push({type:'table',rows});
      } else if (tag === 'details') {
        blocks.push({type:'faq',question:textOf(el.children('summary')),answer:clean(textOf(el).replace(textOf(el.children('summary')),''))});
      } else if (tag === 'a') {
        blocks.push({type:'link',text:textOf(el),href:href(el.attr('href'))});
      } else {
        const text = textOf(el);
        if (text) blocks.push({type:tag,text});
      }
    });
    if (blocks.length) sections.push({id:$(section).attr('id') || '',blocks});
  });
  pages[file.replace(/\.html$/, '')] = {...meta,sections};
}
await mkdir(join(root,'content'),{recursive:true});
await writeFile(join(root,'content/pages.json'),JSON.stringify(pages,null,2)+'\n');
console.log(`Extracted structured content for ${Object.keys(pages).length} pages.`);
