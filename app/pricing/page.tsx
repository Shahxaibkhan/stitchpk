import type { Metadata } from 'next';
import Link from 'next/link';
import { PRICING_TIERS } from '@/lib/constants';
import QuoteForm from '@/components/sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pricing — Transparent FOB Karachi Rates',
  description:
    'Full pricing breakdown for private label tee manufacturing. FOB Karachi rates, shipping estimates, sample costs, and payment terms explained.',
};

const SHIPPING_ESTIMATES = [
  { region: 'United States', air: '$3.50–5.00/kg (7–10 days)', sea: '$0.80–1.20/kg (28–35 days)' },
  { region: 'United Kingdom', air: '$3.00–4.50/kg (5–8 days)', sea: '$0.70–1.00/kg (25–30 days)' },
  { region: 'European Union', air: '$3.50–5.00/kg (6–9 days)', sea: '$0.75–1.10/kg (28–35 days)' },
  { region: 'Australia', air: '$4.00–6.00/kg (7–10 days)', sea: '$1.00–1.50/kg (25–35 days)' },
  { region: 'Canada', air: '$4.00–5.50/kg (8–12 days)', sea: '$0.90–1.30/kg (35–45 days)' },
];

const BROWN = '#2C1A0E';
const BROWN_MID = '#3D2314';

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Pricing</p>
          <h1
            className="text-white leading-tight max-w-3xl mb-6"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(3rem, 6vw, 5.5rem)', letterSpacing: '0.02em' }}
          >
            Transparent Pricing.{' '}
            <span style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}>
              No Surprises.
            </span>
          </h1>
          <p className="text-[#8C6E58] text-sm max-w-xl">
            All prices in USD. FOB Karachi — meaning the price covers production, QC, and loading at port. Shipping is quoted separately.
          </p>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {PRICING_TIERS.map((tier, i) => (
              <div
                key={i}
                className="relative flex flex-col p-8"
                style={tier.featured ? { backgroundColor: BROWN } : { backgroundColor: 'white', border: '1px solid #D4CCC0' }}
              >
                {tier.featured && <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#B85C38]" />}
                <h3 className={`text-xs font-medium tracking-widest uppercase mb-2 ${tier.featured ? 'text-[#B85C38]' : 'text-[#6B6560]'}`}>
                  {tier.name}
                </h3>
                <div
                  className={`leading-none mb-1 ${tier.featured ? 'text-white' : 'text-[#2C1A0E]'}`}
                  style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '3.5rem' }}
                >
                  {tier.priceRange}
                </div>
                <p className="text-xs text-[#6B6560] mb-1">{tier.priceUnit}</p>
                <p className={`text-xs mb-8 ${tier.featured ? 'text-[#C4A882]' : 'text-[#B85C38]'}`}>{tier.units}</p>
                <ul className="flex-1 space-y-3 mb-8">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs">
                      <span className="text-[#B85C38] mt-0.5">✓</span>
                      <span className={tier.featured ? 'text-[#D4CCC0]' : 'text-[#6B6560]'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-3 text-sm tracking-wide transition-all ${
                    tier.featured
                      ? 'bg-[#B85C38] text-white hover:bg-[#963f22]'
                      : 'border border-[#2C1A0E] text-[#2C1A0E] hover:bg-[#2C1A0E] hover:text-white'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-[#6B6560] text-xs text-center">
            Custom pricing available for 1000+ unit orders or ongoing production relationships. Email hello@stitch-pk.com.
          </p>
        </div>
      </section>

      {/* FOB explanation */}
      <section className="py-16" style={{ backgroundColor: BROWN }}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-white mb-6" style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '2rem', letterSpacing: '0.05em' }}>
            What does FOB Karachi mean?
          </h2>
          <p className="text-[#8C6E58] text-sm leading-relaxed mb-4">
            <strong className="text-[#C4A882]">FOB (Free On Board) Karachi</strong> means the price we quote covers everything up to loading the goods onto the vessel at Karachi port. This includes manufacturing, QC inspection, export documentation, and local transport to port.
          </p>
          <p className="text-[#8C6E58] text-sm leading-relaxed">
            Once goods are on board, responsibility transfers to you. You (or your freight forwarder) arrange the international shipping and import customs. We can recommend freight forwarders in the US, UK, and EU, or you can arrange your own.
          </p>
        </div>
      </section>

      {/* Shipping estimates */}
      <section className="py-16 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Shipping Estimates</p>
          <h2 className="text-[#2C1A0E] leading-tight mb-8" style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '2rem', letterSpacing: '0.05em' }}>
            Indicative Freight Rates
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#D4CCC0]">
                  <th className="text-left py-3 pr-8 text-[#2C1A0E] font-medium text-xs tracking-widest uppercase">Destination</th>
                  <th className="text-left py-3 pr-8 text-[#2C1A0E] font-medium text-xs tracking-widest uppercase">Air Freight</th>
                  <th className="text-left py-3 text-[#2C1A0E] font-medium text-xs tracking-widest uppercase">Sea Freight</th>
                </tr>
              </thead>
              <tbody>
                {SHIPPING_ESTIMATES.map((row, i) => (
                  <tr key={i} className="border-b border-[#D4CCC0]">
                    <td className="py-4 pr-8 font-medium text-[#2C1A0E]">{row.region}</td>
                    <td className="py-4 pr-8 text-[#6B6560]">{row.air}</td>
                    <td className="py-4 text-[#6B6560]">{row.sea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#6B6560] mt-4">* Rates are estimates. Exact freight quoted based on actual weight and dimensions of your order.</p>
        </div>
      </section>

      {/* Payment terms */}
      <section className="py-16" style={{ backgroundColor: BROWN }}>
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Payment Terms</p>
          <h2 className="text-white mb-8" style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '2rem', letterSpacing: '0.05em' }}>
            How Payments Work
          </h2>
          <div className="space-y-6">
            {[
              { step: '50% Deposit', desc: 'Paid via Wise, PayPal, or SWIFT wire. Secures your production slot and starts the process.' },
              { step: 'Sample Approval', desc: 'We produce and ship your pre-production sample. No bulk production begins without your approval.' },
              { step: '50% Balance', desc: 'Due before goods leave our facility — after QC inspection and your sign-off on the photo report.' },
              { step: 'Shipping Separately', desc: 'Freight is invoiced separately from manufacturing. Paid directly to the freight forwarder.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <span
                  className="text-[#B85C38] flex-shrink-0"
                  style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.25rem', letterSpacing: '0.05em' }}
                >
                  {item.step}
                </span>
                <p className="text-[#8C6E58] text-sm leading-relaxed pt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4" style={{ backgroundColor: BROWN_MID }}>
            <p className="text-[#C4A882] text-xs font-medium mb-2">Sample Pricing</p>
            <p className="text-[#8C6E58] text-sm">
              Pre-production samples: $150–250 depending on complexity. Sample cost is{' '}
              <strong className="text-[#D4CCC0]">fully credited against your bulk order</strong>.
            </p>
          </div>
        </div>
      </section>

      <QuoteForm variant="rust" />
    </>
  );
}
