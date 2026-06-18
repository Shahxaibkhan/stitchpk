import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Ticker from '@/components/sections/Ticker';
import Process from '@/components/sections/Process';
import Industries from '@/components/sections/Industries';
import Services from '@/components/sections/Services';
import WhyPakistan from '@/components/sections/WhyPakistan';
import Pricing from '@/components/sections/Pricing';
import FAQ from '@/components/sections/FAQ';
import QuoteForm from '@/components/sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Stitch PK — Private Label Apparel Manufacturing from Pakistan',
  description:
    'Launch your custom apparel line with low 50-unit MOQ. Pakistan-based private label manufacturing for gym brands, streetwear labels, uniform suppliers, sports teams, and influencer merch.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Process />
      <Industries />
      <Services />
      <WhyPakistan />
      <Pricing />
      <FAQ />
      <QuoteForm variant="rust" />
    </>
  );
}
