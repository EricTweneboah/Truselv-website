import Link from 'next/link';
import {ArrowUpRight, ArrowRight} from 'lucide-react';
import {Card, CardContent} from '@/components/ui/card';
import {buttonVariants} from '@/components/ui/button';
import type {Block,PageContent} from '@/lib/pages';

const imageFor:Record<string,string>={bedbord:'/assets/bedbord-screen.webp',tess:'/assets/tess-care-session.webp',about:'/assets/tess-care-team.webp',team:'/assets/tess-care-team.webp',partnerships:'/assets/tess-care-ward.webp',trust:'/assets/tess-care-bedside.webp',pricing:'/assets/tess-care-session.webp',sustainability:'/assets/tess-care_home_lifestyle.webp',integrations:'/assets/tess-dashboard-tablet-medical-cart.png'};
const referencePages=new Set(['privacy','cookies','terms','sales-terms','returns','acceptable-use','legal','accessibility','security','responsible-ai','code-of-conduct','raising-concerns','safety']);
const text = (blocks:Block[],type:string)=>blocks.find(b=>b.type===type)?.text || '';
function Item({block}:{block:Block}){
  if(block.type==='h1')return null;
  if(block.type==='h2')return <h2 className="display-md mb-7 max-w-4xl">{block.text}</h2>;
  if(block.type==='h3')return <h3 className="mt-8 mb-3 text-2xl">{block.text}</h3>;
  if(block.type==='h4')return <h4 className="mt-6 mb-2 text-lg font-semibold">{block.text}</h4>;
  if(block.type==='p')return <p className="mb-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{block.text}</p>;
  if(block.type==='image')return <div className="image-frame my-8 max-w-3xl"><img src={block.src} alt={block.alt||''} loading="lazy"/></div>;
  if(block.type==='list')return block.ordered?<ol className="mb-8 list-decimal space-y-2 pl-6 text-muted-foreground">{block.items?.map((item,i)=><li key={i}>{item}</li>)}</ol>:<ul className="mb-8 list-disc space-y-2 pl-6 text-muted-foreground">{block.items?.map((item,i)=><li key={i}>{item}</li>)}</ul>;
  if(block.type==='table')return <div className="my-8 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] border-collapse text-left text-sm"><tbody>{block.rows?.map((row,i)=><tr key={i} className={i===0?'bg-secondary font-semibold':''}>{row.map((cell,j)=><td key={j} className="border-b border-r border-border p-4 align-top last:border-r-0">{cell}</td>)}</tr>)}</tbody></table></div>;
  if(block.type==='faq')return <details className="group border-b border-border py-5"><summary className="cursor-pointer list-none text-lg font-semibold">{block.question}<span className="float-right text-2xl group-open:rotate-45">+</span></summary><p className="pt-4 text-muted-foreground">{block.answer}</p></details>;
  if(block.type==='link' && block.href && block.text)return <Link href={block.href} className="mb-3 mr-5 inline-flex items-center gap-2 border-b border-[#267e75] pb-1 text-base font-semibold text-[#175b54] hover:text-primary">{block.text}<ArrowUpRight size={16}/></Link>;
  return null;
}
function StorySection({blocks,id,index}:{blocks:Block[];id:string;index:number}){
  const images=blocks.filter(b=>b.type==='image');
  const withoutImages=blocks.filter(b=>b.type!=='image');
  const heading=withoutImages.findIndex(b=>b.type==='h2');
  const top=heading>=0?withoutImages.slice(0,heading):[];
  const headingBlock=heading>=0?withoutImages[heading]:undefined;
  const rest=heading>=0?withoutImages.slice(heading+1):withoutImages;
  const cardHeads=rest.filter(b=>b.type==='h3').length;
  const cardMode=cardHeads>=2&&cardHeads<=6&&rest.length<=22&&!rest.some(b=>['table','faq'].includes(b.type));
  const groups:Block[][]=[];
  if(cardMode){for(const block of rest){if(block.type==='h3')groups.push([]);if(groups.length)groups.at(-1)!.push(block)}}
  return <section id={id||undefined} className={`section-pad ${index%2?'bg-white':'bg-[#f0f5ef]'}`}><div className="container-wide">
    {top.filter(b=>b.type==='p').slice(0,1).map((b,i)=><span className="eyebrow mb-6" key={i}>{b.text}</span>)}
    {headingBlock&&<h2 className="display-md mb-8 max-w-4xl">{headingBlock.text}</h2>}
    {cardMode?<><div className="mb-8 max-w-3xl">{rest.slice(0,rest.findIndex(b=>b.type==='h3')).map((b,i)=><Item block={b} key={i}/>)}</div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{groups.map((group,i)=><Card key={i} className="border border-border bg-background py-7 shadow-none"><CardContent className="px-7">{group.map((b,j)=><Item block={b} key={j}/>)}</CardContent></Card>)}</div></>:<div className={images.length?'grid items-start gap-12 lg:grid-cols-[1.1fr_.9fr]':'editorial-copy max-w-5xl'}><div>{rest.map((b,i)=><Item block={b} key={i}/>)}</div>{images.length>0&&<div className="image-frame sticky top-28"><img src={images[0].src} alt={images[0].alt||''} loading="lazy"/></div>}</div>}
  </div></section>;
}
export function ContentPage({slug,page}:{slug:string;page:PageContent}){
  const hero=page.sections[0]?.blocks||[];
  const title=text(hero,'h1')||page.title;
  const intro=hero.find(b=>b.type==='p'&&b.text&&b.text.length>30)?.text||page.description;
  const image=imageFor[slug]||hero.find(b=>b.type==='image')?.src;
  return <><section className="relative overflow-hidden bg-[#eaf2ea] py-20 lg:py-28"><div className={`container-wide items-center gap-14 ${image?'grid lg:grid-cols-[1.1fr_.9fr]':''}`}><div><span className="eyebrow mb-7">TruSelv / {slug.replaceAll('-',' ')}</span><h1 className="display-lg max-w-4xl">{title}</h1><p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">{intro}</p><div className="mt-9 flex flex-wrap gap-3">{!referencePages.has(slug)&&<Link href="/book-demo" className={buttonVariants({size:'lg',className:'h-12 px-6'})}>Book a demo <ArrowRight size={16}/></Link>}<Link href="/contact" className={buttonVariants({variant:'outline',size:'lg',className:'h-12 px-6'})}>Contact us</Link></div></div>{image&&<div className="image-frame aspect-[4/3] shadow-[0_30px_80px_rgba(20,40,59,.13)]"><img src={image} alt="TruSelv in care settings"/></div>}</div></section>{page.sections.slice(1).map((section,i)=><StorySection key={i} blocks={section.blocks} id={section.id} index={i}/>)}{!referencePages.has(slug)&&<section className="section-pad bg-[#11283a] text-white"><div className="container-wide flex flex-col justify-between gap-10 md:flex-row md:items-end"><div><span className="eyebrow !text-[#91ded0]">A conversation is a good start</span><h2 className="display-md mt-6 max-w-3xl">Let’s make room for more personal care.</h2></div><Link href="/book-demo" className={buttonVariants({variant:'secondary',size:'lg',className:'h-12 px-6'})}>Book a demo <ArrowRight size={16}/></Link></div></section>}</>;
}
