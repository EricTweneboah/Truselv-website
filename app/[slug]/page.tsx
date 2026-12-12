import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {pageContent,slugs} from '@/lib/pages';
import {ContentPage} from '@/components/content-page';
import {InquiryPage} from '@/components/inquiry-page';
import {ResourcesPage} from '@/components/resources-page';
import {CalculatorPage} from '@/components/calculator-page';
import {ShopPage} from '@/components/shop-page';
import {OrderStatusPage} from '@/components/order-status-page';
import {TrustPage} from '@/components/trust-page';
import {TeamPage} from '@/components/team-page';
import {PricingPage} from '@/components/pricing-page';

const extras=['tess-roi-calculator','shop','order-status'];
export function generateStaticParams(){return [...slugs,...extras].map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const content=pageContent[slug];return {title:slug==='pricing'?'Pricing for care organisations | TruSelv':content?.title||({'tess-roi-calculator':'TESS engagement calculator','shop':'Shop the TESS tablet','order-status':'Order status'} as Record<string,string>)[slug],description:slug==='pricing'?'Book a free organisational demo of TESS or Bedbord. We will explain deployment costs and prepare a tailored quote for your care setting.':content?.description||(slug==='shop'?'Explore the TESS tablet bundle, price, delivery and ordering steps. Choose your quantity and pay securely online.':'Explore TruSelv care technology.'),alternates:{canonical:`/${slug}`},robots:slug==='order-status'?{index:false,follow:true}:undefined};}
export default async function SlugPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
  if(slug==='book-demo')return <InquiryPage kind="demo"/>;
  if(slug==='contact')return <InquiryPage kind="contact"/>;
  if(slug==='resources')return <ResourcesPage/>;
  if(slug==='roi-calculator'||slug==='tess-roi-calculator')return <CalculatorPage kind={slug==='roi-calculator'?'bedbord':'tess'}/>;
  if(slug==='shop')return <ShopPage/>;
  if(slug==='pricing')return <PricingPage/>;
  if(slug==='order-status')return <OrderStatusPage/>;
  if(slug==='trust')return <TrustPage/>;
  if(slug==='team')return <TeamPage/>;
  const content=pageContent[slug];if(!content)notFound();return <ContentPage slug={slug} page={content}/>;
}
