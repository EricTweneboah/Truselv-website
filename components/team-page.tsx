import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {buttonVariants} from '@/components/ui/button';

const team=[
  {
    name:'Eric Tweneboah',
    role:'Founder & Chief Executive Officer',
    image:'/assets/eric.webp',
    position:'center 22%',
    scale:1.65,
    bio:'Eric’s experience on hospital wards shaped TruSelv’s focus on the small communication gaps that affect patients and staff. He brings the company’s purpose into product direction: helping every person feel seen, informed and cared for.',
  },
  {
    name:'Osam-Frimpong Schandorf',
    role:'Co-founder & Chief Technology Officer',
    image:'/assets/osam.webp',
    position:'center 28%',
    scale:1,
    bio:'A medical doctor and technologist, Osam-Frimpong brings medicine and programming together in TruSelv’s product architecture and clinical integration approach, with a focus on useful and understandable technology.',
  },
];

export function TeamPage(){
  return <>
    <section className="border-b border-[#dce6e1] bg-[#eaf2ea] py-14 sm:py-18"><div className="container-wide"><span className="eyebrow">Our team</span><h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,4.3vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.05em]">Different experience. The same human purpose.</h1><p className="mt-5 max-w-2xl text-lg text-[#536474]">Meet the founding team behind Bedbord and TESS.</p></div></section>
    <section className="bg-[#f8faf8] py-14 sm:py-20"><div className="container-wide"><div className="grid gap-6 md:grid-cols-2">{team.map(person=><article key={person.name} className="rounded-2xl border border-[#dce6e1] bg-white p-7 shadow-[0_10px_30px_rgba(20,40,59,.04)] sm:p-9"><div className="size-36 overflow-hidden rounded-full border-4 border-white bg-[#d8e7e2] shadow-[0_0_0_1px_#dce6e1,0_12px_28px_rgba(20,40,59,.12)] sm:size-40"><img src={person.image} alt={person.name} width="160" height="160" style={{objectPosition:person.position,transform:`scale(${person.scale})`,transformOrigin:'center 22%'}} className="h-full w-full object-cover"/></div><p className="mt-7 text-xs font-bold uppercase tracking-[.14em] text-[#267e75]">{person.role}</p><h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{person.name}</h2><p className="mt-5 max-w-prose leading-relaxed text-[#536474]">{person.bio}</p></article>)}</div></div></section>
    <section className="bg-[#11283a] py-14 text-white sm:py-18"><div className="container-wide flex flex-col justify-between gap-7 md:flex-row md:items-center"><div><span className="eyebrow !text-[#91ded0]">Get in touch</span><h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">Let’s build a more personal care experience.</h2><p className="mt-3 text-[#c5d5dc]">Talk to us about your care setting, a pilot or a partnership.</p></div><Link href="/book-demo" className={buttonVariants({variant:'secondary',size:'lg',className:'h-12 shrink-0 px-6'})}>Book a demo <ArrowRight size={17}/></Link></div></section>
  </>;
}
