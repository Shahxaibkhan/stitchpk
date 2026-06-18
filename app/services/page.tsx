import type { Metadata } from 'next';
import QuoteForm from '@/components/sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Services — Full-Stack Apparel Manufacturing',
  description:
    'From blank tee manufacturing to export logistics — every service you need to launch your private label brand from Pakistan.',
};

const GSM_GUIDE = [
  { gsm: '160 GSM', name: 'Lightweight', desc: 'Airy, draping tee. Great for summer basics and layering.', use: 'Summer collections' },
  { gsm: '180 GSM', name: 'Standard', desc: 'The classic tee weight. Balanced between drape and structure.', use: 'Everyday tees, starter orders' },
  { gsm: '200 GSM', name: 'Mid-Weight', desc: 'Slightly heavier. Better structure. Premium feel at an accessible price.', use: 'Brand staples, gym wear' },
  { gsm: '220 GSM', name: 'Premium', desc: 'Rich, substantial hand feel. Sits and drapes well. Luxury positioning.', use: 'Premium streetwear, higher price point' },
  { gsm: '240 GSM', name: 'Heavyweight', desc: 'Thick and structured. Makes a statement. Excellent print surface.', use: 'Oversized fits, streetwear drops' },
  { gsm: '260+ GSM', name: 'Ultra Heavyweight', desc: 'Maximum body and presence. Minimal shrinkage. Built to last.', use: 'Collector pieces, limited drops' },
];

const FABRIC_TYPES = [
  { name: 'Ring-Spun Cotton', desc: 'The standard for premium tees. Softer and stronger than regular cotton. Available in 180–220 GSM.' },
  { name: 'Pima Cotton', desc: 'Extra-long staple cotton. Exceptional softness, minimal pilling. Premium tier fabric.' },
  { name: 'CVC Blend', desc: 'Cotton-rich blend (60/40 or 70/30). Slight stretch, reduced shrinkage. Good for athletic cuts.' },
  { name: 'French Terry', desc: 'Looped interior for softness. Great for sweatshirts, hoodies, and relaxed tees.' },
  { name: 'Slub Cotton', desc: 'Irregular texture gives a natural, vintage look. Popular in streetwear and heritage styles.' },
];

const PACKAGING = [
  { name: 'Poly Bag', desc: 'Individual clear or frosted poly bags with size stickers. Standard for DTC and 3PL shipments.' },
  { name: 'Hang Tag', desc: 'Custom designed hang tags with your brand. Die-cut, kraft, coated — your call.' },
  { name: 'Tissue + Box', desc: 'Premium tissue paper fold inside a branded box. Perfect for gift-ready product.' },
  { name: 'Custom Labels', desc: 'Woven neck labels, printed neck labels, inside-neck prints. Full brand identity.' },
];

const BROWN = '#2C1A0E';
const BROWN_MID = '#3D2314';

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h1
            className="text-white leading-tight max-w-3xl"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(3rem, 6vw, 5.5rem)', letterSpacing: '0.02em' }}
          >
            Everything Your Brand Needs.{' '}
            <span style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}>
              One Partner.
            </span>
          </h1>
        </div>
      </section>

      {/* GSM Guide */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Fabric Weight Guide</p>
          <h2
            className="text-[#2C1A0E] leading-tight mb-12"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.02em' }}
          >
            Choose Your GSM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GSM_GUIDE.map((g, i) => (
              <div key={i} className="bg-white border border-[#D4CCC0] p-6 hover:border-[#B85C38] transition-colors">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-[#B85C38]" style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.75rem' }}>
                    {g.gsm}
                  </span>
                  <span className="text-[#2C1A0E] text-sm font-medium">{g.name}</span>
                </div>
                <p className="text-[#6B6560] text-sm leading-relaxed mb-3">{g.desc}</p>
                <p className="text-xs text-[#B85C38] tracking-wide">Best for: {g.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabric Types */}
      <section className="py-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Fabric Options</p>
          <h2
            className="text-white leading-tight mb-12"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.02em' }}
          >
            Fabric Types We Work With
          </h2>
          <div className="space-y-px">
            {FABRIC_TYPES.map((f, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 px-6 py-5 border-l-0 hover:border-l-2 hover:border-l-[#B85C38] transition-all"
                style={{ backgroundColor: BROWN_MID }}
              >
                <span className="text-[#C4A882] text-sm font-medium min-w-40">{f.name}</span>
                <span className="text-[#8C6E58] text-sm leading-relaxed">{f.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Packaging Options</p>
          <h2
            className="text-[#2C1A0E] leading-tight mb-12"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.02em' }}
          >
            Packed. Branded. Ready to Ship.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PACKAGING.map((p, i) => (
              <div key={i} className="bg-white border border-[#D4CCC0] p-6">
                <h3 className="text-[#2C1A0E] font-semibold text-sm mb-3">{p.name}</h3>
                <p className="text-[#6B6560] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Timeline */}
      <section className="py-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Export Process</p>
          <h2
            className="text-white leading-tight mb-12"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.02em' }}
          >
            Karachi to Your Door
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Export Documentation', items: ['Commercial invoice', 'Packing list', 'Certificate of origin', 'Bill of lading'] },
              { title: 'Freight Options', items: ['Air freight: 5–10 days', 'Sea freight: 25–45 days', 'DHL / FedEx express', 'Your freight forwarder welcome'] },
              { title: 'Customs & Duties', items: ['GSP+ status for EU imports', 'HS code guidance provided', 'Import duty estimates by region', 'Broker referrals available'] },
            ].map((col, i) => (
              <div key={i} className="p-6" style={{ backgroundColor: BROWN_MID }}>
                <h3 className="text-[#C4A882] text-sm font-medium mb-4">{col.title}</h3>
                <ul className="space-y-2">
                  {col.items.map((item, j) => (
                    <li key={j} className="text-[#8C6E58] text-sm flex items-start gap-2">
                      <span className="text-[#B85C38] mt-0.5">–</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm variant="rust" />
    </>
  );
}
