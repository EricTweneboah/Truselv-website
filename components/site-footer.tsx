import Link from 'next/link';
import siteConfig from '@/site.config.json';

const columns = [
  {
    title: 'Our solutions',
    links: [
      ['Bedbord', '/bedbord'],
      ['TESS', 'https://tess.truselv.co.uk'],
      ['Kasa Scribe', 'https://kasa.truselv.co.uk'],
      ['Kasa portal', 'https://kasa.truselv.co.uk/login'],
      ['Pricing', '/pricing'],
      ['Integrations', '/integrations'],
      ['Time & ROI calculator', '/roi-calculator'],
    ],
  },
  {
    title: 'Explore',
    links: [
      ['Our purpose', '/about'],
      ['Our team', '/team'],
      ['Sustainability', '/sustainability'],
      ['Partnerships', '/partnerships'],
      ['Resources', '/resources'],
      ['Contact us', '/contact'],
    ],
  },
  {
    title: 'Trust & safety',
    links: [
      ['Trust centre', '/trust'],
      ['Security', '/security'],
      ['Responsible AI', '/responsible-ai'],
      ['Product safety', '/safety'],
      ['Accessibility', '/accessibility'],
      ['Book a demo', '/book-demo'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Privacy notice', '/privacy'],
      ['Cookie policy', '/cookies'],
      ['Website terms', '/terms'],
      ['Sales terms', '/sales-terms'],
      ['Delivery & returns', '/returns'],
      ['Company information', '/legal'],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#66bdad] bg-[#11283a] text-white">
      <div className="container-wide py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.7fr_3fr] lg:gap-16">
          <div>
            <Link href="/" aria-label="TruSelv home" className="inline-block">
              <img src="/assets/logo.svg" alt="TruSelv" width="186" height="67" className="brightness-0 invert" />
            </Link>
            <p className="mt-11 max-w-sm font-display text-3xl font-semibold leading-tight tracking-tight lg:text-[2.45rem]">
              The person beyond<br />the diagnosis.
            </p>
            <Link href="/trust" aria-label="Cyber Essentials certification and trust centre" className="mt-7 inline-block rounded-xl bg-white p-2.5 transition-transform hover:-translate-y-0.5">
              <img src="/assets/cyber-essentials-certified.png" alt="Cyber Essentials Certified" width="84" height="101" className="h-auto w-[84px]" loading="lazy" />
            </Link>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-11 sm:grid-cols-4 lg:gap-x-10">
            {columns.map(({title, links}) => (
              <div key={title}>
                <h2 className="mb-6 font-display text-lg font-semibold lg:text-xl">{title}</h2>
                <ul className="space-y-4">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-base text-[#c5d5dc] transition-colors hover:text-white hover:underline">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 grid gap-10 border-t border-white/20 pt-12 text-[#c5d5dc] md:grid-cols-3 lg:mt-24 lg:gap-16">
          <div>
            <h2 className="mb-5 font-display text-lg font-semibold text-white lg:text-xl">{siteConfig.legalName}</h2>
            <p>Registered in {siteConfig.registeredIn}.</p>
            <p>Company number: {siteConfig.companyNumber}</p>
            <p>VAT registration number: {siteConfig.vatNumber}</p>
          </div>
          <div>
            <h2 className="mb-5 font-display text-lg font-semibold text-white lg:text-xl">Registered office</h2>
            <address className="max-w-xs not-italic">{siteConfig.registeredOffice}</address>
          </div>
          <div>
            <h2 className="mb-5 font-display text-lg font-semibold text-white lg:text-xl">Talk to TruSelv</h2>
            <a className="block hover:text-white hover:underline" href={`tel:${siteConfig.phone.replaceAll(' ', '')}`}>{siteConfig.phone}</a>
            <a className="mt-2 block hover:text-white hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
