'use client';

import Link from 'next/link';
import {Menu, ChevronDown} from 'lucide-react';
import {buttonVariants} from '@/components/ui/button';
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet';
import {useState} from 'react';

const links = [
  ['Pricing', '/pricing'],
  ['Our purpose', '/about'],
  ['Resources', '/resources'],
  ['Trust centre', '/trust'],
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return <header className="glass-nav sticky top-0 z-50 border-b border-border">
    <div className="container-wide flex h-20 items-center justify-between gap-5">
      <Link href="/" aria-label="TruSelv home" className="shrink-0">
        <img src="/assets/logo.svg" width="154" height="54" alt="TruSelv"/>
      </Link>
      <nav aria-label="Main navigation" className="site-nav-desktop items-center gap-7 text-sm font-semibold">
        <div className="group relative">
          <button type="button" className="flex items-center gap-1 hover:text-[#267e75]" aria-haspopup="true">Our solutions <ChevronDown size={15}/></button>
          <div className="invisible absolute left-0 top-full w-72 pt-5 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
            <div className="rounded-xl border border-border bg-white p-2 shadow-xl">
              <Link href="/bedbord" className="block rounded-lg p-3 hover:bg-secondary"><strong className="block">Bedbord</strong><span className="text-xs text-muted-foreground">A clearer picture at the bedside.</span></Link>
              <a href="https://tess.truselv.co.uk" className="block rounded-lg p-3 hover:bg-secondary"><strong className="block">TESS</strong><span className="text-xs text-muted-foreground">More moments that matter.</span></a>
              <a href="https://kasa.truselv.co.uk" className="block rounded-lg p-3 hover:bg-secondary"><strong className="block">Kasa Scribe</strong><span className="text-xs text-muted-foreground">Be present. Leave clinic with notes done.</span></a>
            </div>
          </div>
        </div>
        {links.map(([label, url]) => <Link key={url} href={url} className="hover:text-[#267e75]">{label}</Link>)}
      </nav>
      <div className="site-nav-cta items-center gap-3">
        <Link className={buttonVariants({size:'lg', className:'h-12 px-5'})} href="/book-demo">Book a demo</Link>
      </div>
      <div className="site-nav-mobile">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className={buttonVariants({variant:'outline', size:'icon', className:'size-11'})} aria-label="Open navigation"><Menu/></SheetTrigger>
          <SheetContent side="right" className="w-[min(90vw,380px)] bg-background">
            <SheetHeader><SheetTitle><img src="/assets/logo.svg" width="136" height="48" alt="TruSelv"/></SheetTitle></SheetHeader>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-5 text-lg font-semibold">
              <Link href="/bedbord" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-secondary">Bedbord</Link>
              <a href="https://tess.truselv.co.uk" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-secondary">TESS</a>
              <a href="https://kasa.truselv.co.uk" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-secondary">Kasa Scribe</a>
              {links.map(([label, url]) => <Link key={url} href={url} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-secondary">{label}</Link>)}
              <Link className={buttonVariants({className:'mt-4 h-12'})} href="/book-demo" onClick={() => setOpen(false)}>Book a demo</Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>;
}
