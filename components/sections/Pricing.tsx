'use client';

import Link from 'next/link';
import { PRICING_TIERS } from '@/lib/constants';

export default function Pricing() {
  return (
    <section className="py-24 bg-[#F7F5F0]" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Transparent Pricing</p>
          <h2
            className="text-[#2C1A0E] leading-tight"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '0.02em',
            }}
          >
            No Hidden Costs. No Surprises.
          </h2>
          <p className="text-[#6B6560] text-sm mt-4 max-w-lg mx-auto">
            All prices USD, FOB Karachi. Shipping quoted separately based on destination and freight method.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier, i) => (
            <div
              key={i}
              className="relative flex flex-col p-8 transition-all duration-300"
              style={
                tier.featured
                  ? { backgroundColor: '#2C1A0E', color: 'white' }
                  : { backgroundColor: 'white', border: '1px solid #D4CCC0' }
              }
              onMouseEnter={(e) => {
                if (!tier.featured) (e.currentTarget as HTMLDivElement).style.borderColor = '#B85C38';
              }}
              onMouseLeave={(e) => {
                if (!tier.featured) (e.currentTarget as HTMLDivElement).style.borderColor = '#D4CCC0';
              }}
            >
              {tier.featured && <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#B85C38]" />}
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#B85C38] text-white text-xs px-3 py-1 tracking-widest uppercase">
                  Most Popular
                </span>
              )}

              <div className="mb-8">
                <h3 className={`text-sm font-medium tracking-widest uppercase mb-2 ${tier.featured ? 'text-[#B85C38]' : 'text-[#6B6560]'}`}>
                  {tier.name}
                </h3>
                <div
                  className={`leading-none mb-1 ${tier.featured ? 'text-white' : 'text-[#2C1A0E]'}`}
                  style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '3.5rem' }}
                >
                  {tier.priceRange}
                </div>
                <p className="text-xs text-[#6B6560]">{tier.priceUnit}</p>
                <p className={`text-xs mt-1 ${tier.featured ? 'text-[#C4A882]' : 'text-[#B85C38]'}`}>{tier.units}</p>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs">
                    <span className="text-[#B85C38] mt-0.5 flex-shrink-0">✓</span>
                    <span className={tier.featured ? 'text-[#D4CCC0]' : 'text-[#6B6560]'}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`block text-center py-3 px-6 text-sm tracking-wide transition-all duration-200 ${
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

        <p className="text-center text-[#6B6560] text-xs mt-8">
          Prices are indicative. Final pricing confirmed with your quote based on fabric, labels, and quantity.
        </p>
      </div>
    </section>
  );
}
