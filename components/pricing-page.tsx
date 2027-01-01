import Link from 'next/link';
import {ArrowRight, AudioLines, Check, Monitor, Tablet} from 'lucide-react';
import {buttonVariants} from '@/components/ui/button';

export function PricingPage(){return <>
  <section className="bg-[#eaf2ea] py-16 sm:py-20"><div className="container-wide max-w-5xl">
    <h1 className="max-w-3xl font-display text-[clamp(2.6rem,5vw,4.6rem)] font-semibold leading-[1.08] tracking-[-.055em]">Pricing for clinicians and care organisations.</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Explore Kasa Scribe plans for independent clinicians and clinics, or book a tailored demonstration for TESS and Bedbord.</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <a href="https://kasa.truselv.co.uk/pricing" className={buttonVariants({size:'lg',className:'h-12 px-6'})}>Kasa Scribe plans <ArrowRight size={16}/></a>
      <Link href="/book-demo" className={buttonVariants({variant:'outline',size:'lg',className:'h-12 px-6'})}>Book a demo</Link>
    </div>
  </div></section>

  <section className="bg-white py-16 sm:py-20"><div className="container-wide max-w-5xl">
    <h2 className="mb-8 font-display text-3xl font-semibold sm:text-4xl">Choose what you’d like to explore</h2>
    <div className="grid gap-5 lg:grid-cols-3">
      <article className="flex flex-col rounded-3xl border border-[#c9ded5] bg-[#f4f8f3] p-7 sm:p-8">
        <AudioLines aria-hidden="true" className="size-7 text-[#267e75]"/>
        <h3 className="mt-5 text-2xl font-semibold">Kasa Scribe</h3>
        <p className="mt-2 text-muted-foreground">AI clinical documentation that lets clinicians stay present and leave clinic with notes ready to authorise.</p>
        <p className="mt-7 font-display text-3xl font-semibold">From £0 / mo</p>
        <p className="mt-2 text-sm text-muted-foreground">Free (3 consultations/day, 1 custom template), Clinician (£30/mo or £20/mo annual), Practice Team (£20/seat/mo, min. 2 seats) and Enterprise.</p>
        <ul className="mt-7 flex-1 space-y-3 text-base">
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Unlimited AI notes, custom templates &amp; paperwork builder on Clinician</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Shared locked templates &amp; free admin seats for teams</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Self-serve checkout at kasa.truselv.co.uk</li>
        </ul>
        <a href="https://kasa.truselv.co.uk/pricing" className={buttonVariants({size:'lg',className:'mt-9 h-12 w-full'})}>View Kasa Scribe plans <ArrowRight size={16}/></a>
      </article>
      <article className="flex flex-col rounded-3xl border border-border bg-background p-7 sm:p-8">
        <Tablet aria-hidden="true" className="size-7 text-[#267e75]"/>
        <h3 className="mt-5 text-2xl font-semibold">TESS</h3>
        <p className="mt-2 text-muted-foreground">Communication, activities and meaningful engagement for hospitals, care homes and other care organisations.</p>
        <p className="mt-7 font-display text-3xl font-semibold">Organisational quote</p>
        <p className="mt-2 text-sm text-muted-foreground">Priced for your devices, service needs, support and deployment.</p>
        <ul className="mt-7 flex-1 space-y-3 text-base">
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>For organisations only</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Shared or resident-assigned devices</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Managed service options discussed in your demo</li>
        </ul>
        <Link href="/book-demo?product=TESS" className={buttonVariants({variant:'outline',size:'lg',className:'mt-9 h-12 w-full'})}>Book a TESS demo <ArrowRight size={16}/></Link>
      </article>
      <article className="flex flex-col rounded-3xl border border-border bg-background p-7 sm:p-8">
        <Monitor aria-hidden="true" className="size-7 text-[#267e75]"/>
        <h3 className="mt-5 text-2xl font-semibold">Bedbord</h3>
        <p className="mt-2 text-muted-foreground">Bedside information and connection for hospitals, care homes and other care organisations.</p>
        <p className="mt-7 font-display text-3xl font-semibold">Organisational quote</p>
        <p className="mt-2 text-sm text-muted-foreground">Priced for your rooms, installation, support and any agreed integration.</p>
        <ul className="mt-7 flex-1 space-y-3 text-base">
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>For organisations only</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Deployment tailored to your setting</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Costs explained after a demonstration</li>
        </ul>
        <Link href="/book-demo?product=Bedbord" className={buttonVariants({variant:'outline',size:'lg',className:'mt-9 h-12 w-full'})}>Book a Bedbord demo <ArrowRight size={16}/></Link>
      </article>
    </div>
    <p className="mt-7 max-w-3xl text-sm text-muted-foreground">Your organisation’s demo is free. We’ll confirm hardware, software, VAT, support and any integration costs in your proposal.</p>
  </div></section>

  <section className="bg-[#f0f5ef] py-16 sm:py-20"><div className="container-wide max-w-5xl">
    <h2 className="font-display text-3xl font-semibold sm:text-4xl">Common questions</h2>
    <div className="mt-7 max-w-4xl divide-y divide-border">
      <details className="py-5"><summary className="cursor-pointer font-semibold">How is Kasa Scribe priced?</summary><p className="mt-3 text-muted-foreground">Kasa Scribe offers Free (£0 — 3 consultations &amp; AI notes/day, 1 custom template), Clinician (£30/month or £20/month billed annually — unlimited notes, templates, AI paperwork builder and file/audio/video uploads), Practice Team (£20/active clinician seat/month or £15/seat/month billed annually, minimum 2 seats, with shared locked templates and free non-clinical admin seats), and custom Enterprise agreements. Visit kasa.truselv.co.uk/pricing to subscribe.</p></details>
      <details className="py-5"><summary className="cursor-pointer font-semibold">Who can book a product demo?</summary><p className="mt-3 text-muted-foreground">Kasa Scribe, TESS and Bedbord demos are available for clinicians and care organisations. Tell us about your care setting so we can show you a relevant workflow.</p></details>
      <details className="py-5"><summary className="cursor-pointer font-semibold">How is TESS priced?</summary><p className="mt-3 text-muted-foreground">We’ll quote for your devices, software access, usage, support and rollout needs after discussing your setting.</p></details>
      <details className="py-5"><summary className="cursor-pointer font-semibold">How is Bedbord priced?</summary><p className="mt-3 text-muted-foreground">We’ll discuss the number of displays, installation, support and integrations before preparing a quote.</p></details>
    </div>
  </div></section>
</>}
