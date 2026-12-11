'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,Check,ClipboardCheck,FileCheck2,FileText,HeartPulse,LockKeyhole,ShieldCheck} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Dialog,DialogContent,DialogTitle} from '@/components/ui/dialog';

const frameworks=[
  {name:'Cyber Essentials',detail:'Organisation cyber security certification',icon:ShieldCheck,certified:true},
  {name:'UK GDPR',detail:'Data protection and privacy responsibilities',icon:LockKeyhole},
  {name:'NHS Data Security and Protection Toolkit',detail:'NHS data security assessment',icon:ClipboardCheck},
  {name:'ISO/IEC 27001',detail:'Information security management',icon:FileCheck2},
  {name:'Digital Technology Assessment Criteria',detail:'NHS digital health assessment',icon:FileText},
  {name:'DCB0129 and DCB0160',detail:'Clinical risk management standards',icon:HeartPulse},
] as const;
const personalDomains=new Set(['gmail.com','googlemail.com','outlook.com','hotmail.com','live.com','msn.com','yahoo.com','yahoo.co.uk','ymail.com','icloud.com','me.com','aol.com','proton.me','protonmail.com','gmx.com','gmx.co.uk','mail.com','zoho.com']);

export function TrustPage(){
  const [selected,setSelected]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [sent,setSent]=useState(false);
  const [fallback,setFallback]=useState(false);
  const [workEmail,setWorkEmail]=useState('');
  const close=()=>{setSelected('');setError('');setSent(false);setFallback(false);setWorkEmail('')};
  async function submit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    if(!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form));
    if(personalDomains.has(String(data.email).trim().toLowerCase().split('@').pop()||'')){setError('Enter your work email address. Personal email services cannot be used.');return}
    setBusy(true);setError('');setFallback(false);
    try{
      const response=await fetch('/api/trust-request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({framework:selected,email:data.email,privacy:data.privacy,website:data.website}),signal:AbortSignal.timeout(15000)});
      const result=await response.json().catch(()=>({}));
      if(response.ok&&result.accepted===true){setSent(true);return}
      if(response.status===503){setFallback(true);return}
      setError(result.error||'The request could not be sent. Please try again.');
    }catch{setError('The connection could not be completed. Please try again.')}finally{setBusy(false)}
  }
  const request=(name:string)=>{setSelected(name);setError('');setSent(false);setFallback(false);setWorkEmail('')};
  return <>
    <section className="border-b border-[#d9e4e5] bg-[#edf3f1] py-12 sm:py-14">
      <div className="container-wide flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="eyebrow">TruSelv trust centre</span>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,3.6vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.05em]">Trust, made clearer.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#536474]">Find our public policies and ask for the assurance information relevant to Bedbord or TESS.</p>
        </div>
        <Button onClick={()=>request('General trust information')} className="h-11 self-start px-5 md:mb-1">Request information <ArrowRight size={16}/></Button>
      </div>
    </section>
    <section className="bg-[#f8faf8] py-12 sm:py-16">
      <div className="container-wide grid gap-6 lg:grid-cols-[1.45fr_.9fr]">
        <div className="rounded-2xl border border-[#dae3e4] bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#e3eaeb] pb-5"><div><h2 className="font-display text-2xl font-semibold">Frameworks and standards</h2><p className="mt-1 text-sm text-[#536474]">Request current information for your assessment.</p></div><ShieldCheck className="hidden text-[#267e75] sm:block" size={25}/></div>
          <ul className="divide-y divide-[#e3eaeb]">{frameworks.map(({name,detail,icon:Icon,...rest})=><li key={name} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 first:pt-1 last:pb-1"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#edf5f1] text-[#267e75]"><Icon size={18}/></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="text-base font-semibold text-[#14283b]">{name}</h3>{'certified' in rest&&rest.certified&&<span className="inline-flex items-center gap-1 rounded-full bg-[#e8f6ed] px-2 py-0.5 text-xs font-semibold text-[#176346]"><Check size={12}/> Certified</span>}</div><p className="mt-0.5 text-sm text-[#637584]">{detail}</p></div><button type="button" onClick={()=>request(name)} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[#175b54] hover:bg-[#edf5f1] hover:underline">Request <ArrowRight size={15}/></button></li>)}</ul>
          <p className="mt-6 rounded-lg bg-[#f3f7f5] px-4 py-3 text-sm leading-relaxed text-[#536474]">Requirements and available documents vary by product, release and care setting. A listed framework does not indicate certification or completed assessment unless stated.</p>
        </div>
        <div className="h-fit rounded-2xl border border-[#dae3e4] bg-white p-5 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Public information</h2>
          <p className="mt-1 text-sm text-[#536474]">Read our published approach.</p>
          <nav aria-label="Trust centre resources" className="mt-6 divide-y divide-[#e3eaeb]">{[['Privacy notice','/privacy'],['Security','/security'],['Product safety','/safety'],['Accessibility','/accessibility'],['Responsible AI','/responsible-ai']].map(([label,href])=><Link key={href} href={href} className="flex items-center justify-between gap-3 py-4 text-sm font-semibold text-[#14283b] hover:text-[#175b54] hover:underline"><span>{label}</span><ArrowUpRight size={16}/></Link>)}</nav>
          <div className="mt-5 rounded-xl bg-[#eaf2ea] p-5"><h3 className="font-semibold">Cyber Essentials</h3><p className="mt-2 text-sm leading-relaxed text-[#536474]">TruSelv Ltd holds Cyber Essentials certification. Check current certification in the official register.</p><a href="https://iasme.co.uk/cyber-essentials/ncsc-certificate-search/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#175b54] underline">Check certificate <ArrowUpRight size={15}/></a></div>
        </div>
      </div>
    </section>
    <Dialog open={Boolean(selected)} onOpenChange={open=>{if(!open)close()}}><DialogContent className="w-[min(95vw,480px)] max-w-[480px] bg-white p-6 sm:p-8"><div><span className="eyebrow">Trust information</span><DialogTitle className="mt-3 font-display text-2xl font-semibold">Request {selected.toLowerCase()}</DialogTitle></div>{sent?<div role="status" className="mt-6 rounded-xl bg-[#e8f6ed] p-5 text-[#176346]"><Check size={20}/><p className="mt-2 font-semibold">Request sent.</p><p className="mt-1 text-sm">We’ll reply to your work email with what is available and relevant.</p></div>:<><p className="mt-4 text-sm leading-relaxed text-[#536474]">Enter your work email. We’ll confirm the scope and availability of relevant information before sharing it.</p><form onSubmit={submit} className="mt-5"><label htmlFor="trust-email" className="text-sm font-semibold">Work email</label><Input id="trust-email" name="email" type="email" autoComplete="email" required value={workEmail} onChange={event=>setWorkEmail(event.target.value)} placeholder="you@organisation.org.uk" className="mt-2 h-11"/><label className="mt-5 flex items-start gap-2 text-sm text-[#536474]"><input type="checkbox" name="privacy" required className="mt-1 size-4 accent-[#267e75]"/><span>I have read the <Link href="/privacy" className="font-semibold text-[#175b54] underline">privacy notice</Link>.</span></label><div className="sr-only"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>{error&&<p role="alert" className="mt-4 text-sm text-[#a13231]">{error}</p>}{fallback&&<div role="status" className="mt-4 rounded-lg bg-[#f3f7f5] p-4 text-sm">Online requests are unavailable. <a className="font-semibold text-[#175b54] underline" href={`mailto:support@truselv.co.uk?subject=${encodeURIComponent(`Trust information: ${selected}`)}&body=${encodeURIComponent(`Please contact me about ${selected}. My work email is ${workEmail}.`)}`}>Open your email app</a> to send the request.</div>}<Button disabled={busy} type="submit" className="mt-6 h-11 w-full">{busy?'Sending…':'Send request'} <ArrowRight size={16}/></Button></form></>}</DialogContent></Dialog>
  </>;
}
