'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowRight,Pause,Play,Volume2,VolumeX} from 'lucide-react';
import Link from 'next/link';
import {buttonVariants} from '@/components/ui/button';

export function HomeFilm(){
  const video=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  const [muted,setMuted]=useState(true);

  useEffect(()=>{
    const element=video.current;
    if(!element||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    element.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));
    return ()=>element.pause();
  },[]);

  const togglePlay=async()=>{
    const element=video.current;
    if(!element)return;
    if(element.paused){try{await element.play();setPlaying(true);}catch{setPlaying(false);}}
    else{element.pause();setPlaying(false);}
  };
  const toggleSound=()=>{
    const element=video.current;
    if(!element)return;
    element.muted=!element.muted;
    setMuted(element.muted);
  };

  return <section className="bg-[#f6f3eb] px-4 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-9">
    <div className="relative mx-auto min-h-[610px] max-w-[1440px] overflow-hidden rounded-[1.5rem] bg-[#14283b] sm:min-h-[590px] lg:min-h-[620px] lg:rounded-[2rem]">
      <video ref={video} className="absolute inset-0 h-full w-full object-cover" poster="/assets/welcome-poster.webp" muted loop playsInline preload="metadata" aria-label="Illustrative TruSelv product film in a bedside care setting" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}>
        <source src="/assets/welcome.mp4" type="video/mp4"/>
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#102839]/95 via-[#102839]/75 to-[#102839]/15 max-sm:bg-gradient-to-t max-sm:from-[#102839]/95 max-sm:via-[#102839]/70 max-sm:to-[#102839]/25" aria-hidden="true"/>
      <div className="relative z-10 flex min-h-[610px] flex-col justify-center px-7 pb-28 pt-16 text-white sm:min-h-[590px] sm:px-12 lg:min-h-[620px] lg:px-20">
        <div className="max-w-[650px]">
          <span className="eyebrow !text-[#a7ebdd]">Human-centred digital healthcare</span>
          <h1 className="mt-6 max-w-[620px] font-display text-[clamp(3rem,5.2vw,5rem)] font-semibold leading-[1.05] tracking-[-0.055em]">The person beyond the <span className="text-[#91e2d1]">diagnosis.</span></h1>
          <p className="mt-6 max-w-[480px] text-lg leading-relaxed text-[#e2eeee] sm:text-xl">Clearer information. Meaningful connection. Technology that makes room for both.</p>
          <Link href="#solutions" style={{color:'#14283b'}} className={buttonVariants({size:'lg',className:'mt-8 h-12 bg-white px-6 hover:bg-[#e9f3ee]'})}>Meet our products <ArrowRight size={18}/></Link>
        </div>
      </div>
      <span className="absolute right-5 top-5 z-10 rounded-md bg-[#14283b]/85 px-3 py-2 text-xs text-white sm:right-7 sm:top-7">Illustrative product film</span>
      <div className="absolute bottom-5 right-5 z-10 flex gap-2 sm:bottom-7 sm:right-7">
        <button type="button" onClick={togglePlay} aria-label={playing?'Pause film':'Play film'} className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/40 bg-[#14283b]/85 px-4 text-sm font-semibold text-white hover:bg-[#14283b]">{playing?<Pause size={16}/>:<Play size={16}/>}<span>{playing?'Pause film':'Play film'}</span></button>
        <button type="button" onClick={toggleSound} aria-label={muted?'Turn sound on':'Turn sound off'} aria-pressed={!muted} className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/40 bg-[#14283b]/85 px-4 text-sm font-semibold text-white hover:bg-[#14283b]">{muted?<VolumeX size={16}/>:<Volume2 size={16}/>}<span>{muted?'Sound off':'Sound on'}</span></button>
      </div>
    </div>
  </section>;
}
