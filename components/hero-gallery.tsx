'use client';
import {useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import {ArrowLeft,ArrowRight} from 'lucide-react';

const slides=[
  {src:'/assets/tess-care-session.webp',alt:'An older person and care worker using TESS together',label:'A shared moment'},
  {src:'/assets/tess-care-bedside.webp',alt:'A patient exploring TESS at the bedside',label:'A familiar connection'},
  {src:'/assets/tess-care-team.webp',alt:'Care team members using TESS communication features',label:'Care that connects'},
];
export function HeroGallery(){
  const [index,setIndex]=useState(0);
  const reduce=useReducedMotion();
  const change=(direction:number)=>setIndex(current=>(current+direction+slides.length)%slides.length);
  return <div className="relative h-[430px] overflow-hidden rounded-[2rem] bg-[#cfe1d8] lg:h-[760px]" aria-label="TESS in care settings">
    <AnimatePresence mode="wait" initial={false}><motion.img key={slides[index].src} src={slides[index].src} alt={slides[index].alt} className="absolute inset-0 h-full w-full object-cover" initial={{opacity:0,transform:reduce?'none':'scale(1.025)'}} animate={{opacity:1,transform:'scale(1)'}} exit={{opacity:0,transform:'scale(1)'}} transition={{duration:reduce?.15:.45,ease:[.23,1,.32,1]}}/></AnimatePresence>
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#102a38]/85 to-transparent px-7 pb-7 pt-24 text-white"><div><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ade9d9]">TESS in care</span><p className="mt-2 font-display text-2xl font-semibold">{slides[index].label}</p></div><div className="flex gap-2"><button type="button" onClick={()=>change(-1)} aria-label="Previous image" className="grid size-11 place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur-sm hover:bg-white/30"><ArrowLeft size={18}/></button><button type="button" onClick={()=>change(1)} aria-label="Next image" className="grid size-11 place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur-sm hover:bg-white/30"><ArrowRight size={18}/></button></div></div>
  </div>;
}
