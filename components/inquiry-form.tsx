'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {Send} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';

const roles=['Nurse / clinical professional','Care home manager','Activities / wellbeing team','Digital / IT team','Procurement / leadership','Family member / individual','Other'];
const topics=['General enquiry','Product support','TESS app availability','Partnership','Privacy request','Accessibility request','Safety concern','Order / return'];
const email='support@truselv.co.uk';
export function InquiryForm({kind}:{kind:'demo'|'contact'}){
  const [selection,setSelection]=useState('');
  const [pending,setPending]=useState(false);
  const [error,setError]=useState('');
  const [result,setResult]=useState<{status:'sent'|'email';body?:string;subject?:string}|null>(null);
  useEffect(()=>{const query=new URLSearchParams(window.location.search);setSelection(query.get(kind==='demo'?'product':'topic')||'');},[kind]);
  async function submit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setError('');setResult(null);
    const form=event.currentTarget;if(!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form)) as Record<string,string>;
    if(data.website)return;
    const payload={...data,kind,privacy:'on'};
    const subject=kind==='demo'?`TruSelv demo request — ${data.product}`:`TruSelv enquiry — ${data.topic}`;
    const body=Object.entries(data).filter(([key,value])=>value&&key!=='website'&&key!=='privacy').map(([key,value])=>`${key}: ${value}`).join('\n\n');
    setPending(true);
    try{
      const response=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)});
      const json=await response.json().catch(()=>({}));
      if(response.ok&&json.accepted===true){setResult({status:'sent'});form.reset();return}
      if(response.status===503){setResult({status:'email',subject,body});return}
      setError(json.error||'Your enquiry could not be sent. Please try again or email us.');
    }catch{setError('The connection could not be completed. Please try again or email us.')}finally{setPending(false)}
  }
  const field='space-y-2';const input='h-12 bg-white px-4 text-base';
  return <form onSubmit={submit} className="rounded-[1.6rem] border border-border bg-white p-6 shadow-[0_20px_70px_rgba(20,40,59,.07)] md:p-9"><div className="grid gap-6 md:grid-cols-2"><div className={field}><label htmlFor="name" className="font-semibold">Full name</label><Input className={input} id="name" name="name" autoComplete="name" minLength={2} maxLength={100} required/></div><div className={field}><label htmlFor="email" className="font-semibold">Email address</label><Input className={input} id="email" name="email" type="email" autoComplete="email" required/></div>{kind==='demo'?<><div className={field}><label htmlFor="organisation" className="font-semibold">Organisation / care setting {selection==='TESS'&&<span className="font-normal text-muted-foreground">(optional for personal use)</span>}</label><Input className={input} id="organisation" name="organisation" autoComplete="organization" required={selection!=='TESS'}/></div><div className={field}><label htmlFor="postcode" className="font-semibold">Postcode or ODS code <span className="font-normal text-muted-foreground">(optional)</span></label><Input className={input} id="postcode" name="postcode" maxLength={30}/></div><div className={field}><label htmlFor="role" className="font-semibold">Role / job title</label><select id="role" name="role" required className="h-12 w-full rounded-lg border border-input bg-white px-4"><option value="">Select an option</option>{roles.map(role=><option key={role}>{role}</option>)}</select></div><div className={field}><label htmlFor="product" className="font-semibold">Product of interest</label><select id="product" name="product" value={selection} onChange={e=>setSelection(e.target.value)} required className="h-12 w-full rounded-lg border border-input bg-white px-4"><option value="">Select an option</option>{['Bedbord','TESS','Both products'].map(product=><option key={product}>{product}</option>)}</select></div></>:<><div className={field}><label htmlFor="topic" className="font-semibold">Enquiry type</label><select id="topic" name="topic" value={selection} onChange={e=>setSelection(e.target.value)} required className="h-12 w-full rounded-lg border border-input bg-white px-4"><option value="">Select an option</option>{topics.map(topic=><option key={topic}>{topic}</option>)}</select></div><div className={field}><label htmlFor="organisation" className="font-semibold">Organisation <span className="font-normal text-muted-foreground">(optional)</span></label><Input className={input} id="organisation" name="organisation" autoComplete="organization"/></div></>}<div className={`${field} md:col-span-2`}><label htmlFor="message" className="font-semibold">{kind==='demo'?'What would you like to explore?':'Your message'}</label><Textarea id="message" name="message" minLength={10} maxLength={3000} rows={5} required className="min-h-32 bg-white px-4 py-3 text-base" placeholder="Tell us a little about your setting and what you need."/><p className="text-sm text-muted-foreground">Please do not include patient details, medical records or other sensitive information.</p></div></div><div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div><label className="mt-7 flex items-start gap-3 text-sm"><input type="checkbox" name="privacy" required className="mt-1 size-4 accent-[#267e75]"/><span>I have read the <Link href="/privacy" className="underline">privacy notice</Link> and understand how my enquiry will be handled.</span></label><Button type="submit" disabled={pending} className="mt-7 h-12 px-6 text-base">{pending?'Sending…':kind==='demo'?'Request a demo':'Send enquiry'} <Send size={16}/></Button>{error&&<p role="alert" className="mt-5 text-[#a13231]">{error}</p>}{result?.status==='sent'&&<p role="status" className="mt-5 rounded-xl bg-secondary p-5 font-semibold">Your request was sent. We’ll reply by email; a demo time is confirmed separately.</p>}{result?.status==='email'&&<div role="status" className="mt-5 rounded-xl bg-secondary p-5"><h3 className="text-xl font-semibold">Ready to send from your email app</h3><p className="mt-2 text-sm">Nothing has been sent yet. Review your message and send it to {email}.</p><textarea readOnly value={result.body||''} aria-label="Prepared email message" className="mt-4 min-h-36 w-full rounded-lg border border-border bg-white p-3 text-sm"/><a className="mt-4 inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white" href={`mailto:${email}?subject=${encodeURIComponent(result.subject||'TruSelv enquiry')}&body=${encodeURIComponent(result.body||'')}`}>Open email app</a></div>}</form>;
}
