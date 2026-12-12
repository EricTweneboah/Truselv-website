import Link from 'next/link';
import {ArrowRight, Check, Monitor, Tablet} from 'lucide-react';
import {buttonVariants} from '@/components/ui/button';

export function PricingPage(){return <>
  <section className="bg-[#eaf2ea] py-16 sm:py-20"><div className="container-wide max-w-5xl">
    <h1 className="max-w-3xl font-display text-[clamp(2.6rem,5vw,4.6rem)] font-semibold leading-[1.08] tracking-[-.055em]">Pricing starts with a conversation.</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">See Bedbord or TESS in action. We’ll learn what you need, show you the right product and explain the costs for your setting.</p>
    <Link href="/book-demo" className={buttonVariants({size:'lg',className:'mt-8 h-12 px-6'})}>Book a demo <ArrowRight size={16}/></Link>
  </div></section>

  <section className="bg-white py-16 sm:py-20"><div className="container-wide max-w-5xl">
    <h2 className="mb-8 font-display text-3xl font-semibold sm:text-4xl">Choose what you’d like to explore</h2>
    <div className="grid gap-5 lg:grid-cols-2">
      <article className="flex flex-col rounded-3xl border border-[#c9ded5] bg-[#f4f8f3] p-7 sm:p-9">
        <Tablet aria-hidden="true" className="size-7 text-[#267e75]"/>
        <h3 className="mt-5 text-2xl font-semibold">TESS</h3>
        <p className="mt-2 text-muted-foreground">Communication, activities and meaningful engagement for individuals, families and care teams.</p>
        <p className="mt-7 font-display text-3xl font-semibold">Tablet bundle: £119</p>
        <p className="mt-2 text-sm text-muted-foreground">Excluding VAT · £142.80 including VAT. Software and managed service costs depend on how you use TESS.</p>
        <ul className="mt-7 flex-1 space-y-3 text-base">
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Personal or shared use</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Free standard UK delivery on the tablet bundle</li>
          <li className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#267e75]"/>Service options discussed in your demo</li>
        </ul>
        <Link href="/book-demo?product=TESS" className={buttonVariants({size:'lg',className:'mt-9 h-12 w-full sm:w-fit'})}>Book a TESS demo <ArrowRight size={16}/></Link>
      </article>
      <article className="flex flex-col rounded-3xl border border-border bg-background p-7 sm:p-9">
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
        <Link href="/book-demo?product=Bedbord" className={buttonVariants({variant:'outline',size:'lg',className:'mt-9 h-12 w-full sm:w-fit'})}>Book a Bedbord demo <ArrowRight size={16}/></Link>
      </article>
    </div>
    <p className="mt-7 max-w-3xl text-sm text-muted-foreground">Your demo is free. We’ll confirm product availability, software fees, VAT, support and any integration costs before you decide.</p>
  </div></section>

  <section className="bg-[#f0f5ef] py-16 sm:py-20"><div className="container-wide max-w-5xl">
    <h2 className="font-display text-3xl font-semibold sm:text-4xl">Common questions</h2>
    <div className="mt-7 max-w-4xl divide-y divide-border">
      <details className="py-5"><summary className="cursor-pointer font-semibold">Can an individual book a TESS demo?</summary><p className="mt-3 text-muted-foreground">Yes. TESS is for personal use as well as care teams. You can choose “Family member / individual” on the demo form.</p></details>
      <details className="py-5"><summary className="cursor-pointer font-semibold">Is the tablet bundle the full price of a managed TESS service?</summary><p className="mt-3 text-muted-foreground">No. The £119 price is for the tablet bundle. We’ll explain any software or managed service fees for your needs during the demo.</p></details>
      <details className="py-5"><summary className="cursor-pointer font-semibold">Who can use Bedbord?</summary><p className="mt-3 text-muted-foreground">Bedbord is for care organisations. We’ll discuss the number of displays, installation, support and integrations before preparing a quote.</p></details>
    </div>
  </div></section>
</>}
