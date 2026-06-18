import type { Metadata } from 'next';
import QuoteForm from '@/components/sections/QuoteForm';
import FAQ from '@/components/sections/FAQ';

export const metadata: Metadata = {
  title: 'Contact — Get a Quote Within 24 Hours',
  description:
    'Start your private label apparel order. Fill out the quote form or WhatsApp us directly. We respond within 24 hours.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#2C1A0E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Contact</p>
              <h1
                className="text-white leading-tight mb-6"
                style={{
                  fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                  fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                  letterSpacing: '0.02em',
                }}
              >
                Let&apos;s Build Your{' '}
                <span
                  style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}
                >
                  Next Drop.
                </span>
              </h1>
              <p className="text-[#6B6560] text-sm leading-relaxed max-w-md">
                Fill in the form and we&apos;ll come back with a full quote, fabric suggestions, and lead time within 24 hours. No pressure, no commitment.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-5 bg-[#3D2314]">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="text-[#6B6560] text-xs mb-1">Email</p>
                  <a href="mailto:hello@stitch-pk.com" className="text-white text-sm hover:text-[#C4A882] transition-colors">
                    hello@stitch-pk.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-[#3D2314]">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="text-[#6B6560] text-xs mb-1">WhatsApp (fastest response)</p>
                  <a
                    href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923434994409'}?text=${encodeURIComponent("Hi, I'm interested in private label manufacturing for my brand")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm hover:text-[#C4A882] transition-colors"
                  >
                    Message us on WhatsApp →
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-[#3D2314]">
                <span className="text-2xl">⏱</span>
                <div>
                  <p className="text-[#6B6560] text-xs mb-1">Response time</p>
                  <p className="text-white text-sm">Within 24 hours (often same day)</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-[#3D2314]">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="text-[#6B6560] text-xs mb-1">Location</p>
                  <p className="text-white text-sm">Lahore / Faisalabad, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteForm variant="light" />
      <FAQ />
    </>
  );
}
