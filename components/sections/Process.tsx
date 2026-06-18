'use client';

import { PROCESS_STEPS } from '@/lib/constants';

const STEP_ICONS = [
  // 01 Brief & Requirements — clipboard
  <svg key="brief" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
    <rect x="9" y="3" width="6" height="4" rx="1" />
    <path d="M9 12h6M9 16h4" />
  </svg>,
  // 02 Fabric & Sampling — scissors
  <svg key="fabric" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <line x1="20" y1="4" x2="8.12" y2="15.88" />
    <line x1="14.47" y1="14.48" x2="20" y2="20" />
    <line x1="8.12" y1="8.12" x2="12" y2="12" />
  </svg>,
  // 03 Labels & Branding — tag
  <svg key="labels" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>,
  // 04 QC Inspection — magnifier with check
  <svg key="qc" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
    <path d="m8 11 2 2 4-4" />
  </svg>,
  // 05 Export & Delivery — box
  <svg key="export" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M21 10V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10" />
    <rect x="1" y="6" width="22" height="4" rx="0" />
    <line x1="12" y1="6" x2="12" y2="22" />
  </svg>,
];

export default function Process() {
  return (
    <section className="py-24 bg-[#F7F5F0]" id="process">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">How It Works</p>
          <h2
            className="text-[#2C1A0E] leading-tight"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '0.02em',
            }}
          >
            From Brief to Your Door
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={i}
              className="group relative bg-white border border-[#D4CCC0] p-6 transition-all duration-300 hover:bg-[#2C1A0E] cursor-default"
            >
              {/* Rust accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#B85C38] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className="text-[#B85C38] group-hover:text-[#C4A882] transition-colors duration-300 mb-3 w-6 h-6">
                {STEP_ICONS[i]}
              </div>

              <span
                className="block text-[#D4CCC0] group-hover:text-[#B85C38] transition-colors duration-300 mb-3"
                style={{
                  fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                  fontSize: '2.5rem',
                  lineHeight: 1,
                }}
              >
                {step.step}
              </span>
              <h3 className="text-[#2C1A0E] group-hover:text-white text-sm font-semibold tracking-wide mb-3 transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-[#6B6560] group-hover:text-[#C4A882] text-xs leading-relaxed transition-colors duration-300">
                {step.description}
              </p>

              {/* Arrow connector (except last) */}
              {i < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-[#D4CCC0] group-hover:text-[#B85C38] text-base">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/how-it-works"
            className="text-[#B85C38] text-sm tracking-wide hover:underline transition-colors"
          >
            See the full process in detail →
          </a>
        </div>
      </div>
    </section>
  );
}
