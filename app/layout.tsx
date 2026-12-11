import type {Metadata} from 'next';
import './globals.css';
import {SiteNav} from '@/components/site-nav';
import {SiteFooter} from '@/components/site-footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://truselv.co.uk'),
  title: {default:'TruSelv | The person beyond the diagnosis',template:'%s | TruSelv'},
  description:'Care technology designed around the person. Explore Bedbord and TESS.',
  openGraph:{type:'website',images:['/assets/tess-care-session.webp']},
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en-GB"><body><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a><SiteNav/><main id="main" tabIndex={-1}>{children}</main><SiteFooter/></body></html>;
}
