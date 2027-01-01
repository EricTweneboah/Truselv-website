import type {Metadata} from 'next';
import './globals.css';
import {SiteNav} from '@/components/site-nav';
import {SiteFooter} from '@/components/site-footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://truselv.co.uk'),
  title: {default:'TruSelv | The person beyond the diagnosis',template:'%s | TruSelv'},
  description:'Care technology designed around the person. Explore Kasa Scribe, Bedbord, and TESS by TruSelv.',
  icons: {
    icon: [
      {url: '/favicon.ico', sizes: 'any'},
      {url: '/assets/favicon-48x48.png', type: 'image/png', sizes: '48x48'},
      {url: '/assets/favicon-96x96.png', type: 'image/png', sizes: '96x96'},
      {url: '/assets/favicon-192x192.png', type: 'image/png', sizes: '192x192'},
    ],
    shortcut: '/favicon.ico',
    apple: [{url: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png'}],
  },
  openGraph:{
    type:'website',
    siteName:'TruSelv',
    images:['/assets/tess-care-session.webp'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://truselv.co.uk/#organization',
      name: 'TruSelv',
      legalName: 'TruSelv Ltd',
      url: 'https://truselv.co.uk',
      logo: {
        '@type': 'ImageObject',
        url: 'https://truselv.co.uk/assets/favicon-192x192.png',
        width: 192,
        height: 192,
      },
      description: 'UK healthcare technology company building Kasa Scribe, Bedbord, and TESS.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://kasa.truselv.co.uk/#software',
      name: 'Kasa Scribe',
      alternateName: 'Kasa Scribe by TruSelv',
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web, iOS, Android',
      url: 'https://kasa.truselv.co.uk',
      description: 'UK-hosted AI clinical scribe by TruSelv for hospital consultations, clinics, and independent clinicians.',
      publisher: {'@id': 'https://truselv.co.uk/#organization'},
    },
  ],
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en-GB">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
