import type { Metadata } from 'next';
import { PROCESS_STEPS, FAQS } from '@/lib/constants';
import QuoteForm from '@/components/sections/QuoteForm';

export const metadata: Metadata = {
  title: 'How It Works — From Brief to Delivered',
  description:
    'The full 5-step process: Brief → Sample → Labels → QC → Export. Learn exactly what happens at each stage and what to expect.',
};

const WHAT_YOU_PROVIDE = [
  'Your brand logo files (AI, EPS or high-res PNG)',
  'Label design or brief (we can design for a fee)',
  'Size specifications or reference garment',
  'Target price range and quantity',
  'Destination country and preferred freight method',
];

const WHAT_WE_HANDLE = [
  'Fabric sourcing and color matching',
  'Pattern making and sample production',
  'Label and hang tag manufacturing',
  'Bulk cut-and-sew production',
  'AQL quality control inspection',
  'Export documentation and customs',
  'Freight coordination to your door',
];

const TIMELINE = [
  { phase: 'Brief & Quote', days: '1–3 days', desc: 'We review your brief, confirm pricing, and issue a proforma invoice. 50% deposit secures your production slot.' },
  { phase: 'Sample Production', days: '7–10 days', desc: 'Pre-production sample produced. Shipped to you for approval. You review and approve before bulk starts.' },
  { phase: 'Label Production', days: 'Parallel with sampling', desc: 'Your woven labels, hang tags, and packaging are produced concurrently. No waiting.' },
  { phase: 'Bulk Production', days: '18–25 days', desc: "Full production run begins after sample approval. You'll receive weekly updates." },
  { phase: 'QC Inspection', days: '2–3 days', desc: 'AQL-based inspection of the full batch. Photo report sent. Remaining 50% payment requested.' },
  { phase: 'Export & Shipping', days: '5–45 days', desc: 'Goods cleared from Karachi. Air freight (5–10 days) or sea freight (25–45 days) to your destination.' },
];

const BROWN = '#2C1A0E';
const BROWN_MID = '#3D2314';
const BROWN_BORDER = '#4A2E1A';

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">The Process</p>
          <h1
            className="text-white leading-tight max-w-3xl"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(3rem, 6vw, 5.5rem)', letterSpacing: '0.02em' }}
          >
            Five Steps From Brief{' '}
            <span style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}>
              to Delivered.
            </span>
          </h1>
        </div>
      </section>

      {/* 5 Steps detail */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          {PROCESS_STEPS.map((step, i) => (
            <div key={i} className="grid md:grid-cols-[80px_1fr] gap-6">
              <span
                className="text-[#D4CCC0]"
                style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '4rem', lineHeight: 1 }}
              >
                {step.step}
              </span>
              <div className="border-t border-[#D4CCC0] pt-6">
                <h2
                  className="text-[#2C1A0E] mb-3"
                  style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.75rem', letterSpacing: '0.05em' }}
                >
                  {step.title}
                </h2>
                <p className="text-[#6B6560] text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QC callout */}
      <section className="py-12 bg-[#F7F5F0]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="border-l-4 border-[#B85C38] bg-white p-6 flex flex-col md:flex-row md:items-center gap-6">
            <div className="text-[#B85C38] flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /><path d="m8 11 2 2 4-4" />
              </svg>
            </div>
            <div>
              <p className="text-[#2C1A0E] font-semibold text-sm mb-1">You see your goods before you pay the balance.</p>
              <p className="text-[#6B6560] text-sm leading-relaxed">
                Before every shipment we conduct a full AQL inspection and share a detailed photo and video report with you for approval. You review fit, measurements, stitching, labels, and packaging. Only once you approve the QC report do we request final payment — your goods never ship without your sign-off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What you provide vs what we handle */}
      <section className="py-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-12 text-center">Division of Responsibility</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8" style={{ backgroundColor: BROWN_MID }}>
              <h3
                className="text-[#C4A882] mb-6"
                style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.5rem', letterSpacing: '0.05em' }}
              >
                What You Provide
              </h3>
              <ul className="space-y-3">
                {WHAT_YOU_PROVIDE.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#8C6E58]">
                    <span className="text-[#B85C38] mt-0.5 flex-shrink-0">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#B85C38]/10 border border-[#B85C38]/30 p-8">
              <h3
                className="text-[#B85C38] mb-6"
                style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.5rem', letterSpacing: '0.05em' }}
              >
                What We Handle
              </h3>
              <ul className="space-y-3">
                {WHAT_WE_HANDLE.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#D4CCC0]">
                    <span className="text-[#B85C38] mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Timeline Expectations</p>
          <h2
            className="text-[#2C1A0E] leading-tight mb-12"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.02em' }}
          >
            From Quote to Delivery
          </h2>
          <div className="space-y-4">
            {TIMELINE.map((t, i) => (
              <div key={i} className="grid md:grid-cols-[180px_140px_1fr] gap-4 md:gap-6 p-5 bg-white border border-[#D4CCC0] items-start">
                <span className="text-[#2C1A0E] text-sm font-medium">{t.phase}</span>
                <span className="text-[#B85C38] text-sm">{t.days}</span>
                <span className="text-[#6B6560] text-sm leading-relaxed">{t.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process FAQ */}
      <section className="py-20" style={{ backgroundColor: BROWN }}>
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Process FAQ</p>
          <h2
            className="text-white leading-tight mb-12"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.02em' }}
          >
            Process Questions
          </h2>
          <div className="space-y-6">
            {FAQS.slice(0, 4).map((faq, i) => (
              <div key={i} className="pb-6" style={{ borderBottom: `1px solid ${BROWN_BORDER}` }}>
                <p className="text-[#C4A882] text-sm font-medium mb-3">{faq.question}</p>
                <p className="text-[#8C6E58] text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm variant="rust" />
    </>
  );
}
