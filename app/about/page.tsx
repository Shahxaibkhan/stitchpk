import type { Metadata } from 'next';
import QuoteForm from '@/components/sections/QuoteForm';

export const metadata: Metadata = {
  title: 'About Stitch PK — Pakistan Textile Heritage',
  description:
    'Learn about Stitch PK — why we exist, how Pakistan became the world\'s textile capital, and what drives our commitment to Western brands.',
};

const VALUES = [
  {
    title: 'Quality',
    description:
      'Every order passes AQL inspection before it leaves our facility. You receive a photo report of your goods before they ship. No surprises at customs.',
  },
  {
    title: 'Transparency',
    description:
      'Fixed pricing. Clear payment terms. Honest lead times. We tell you what we can do — and what we can\'t — from day one.',
  },
  {
    title: 'Reliability',
    description:
      'We\'ve shipped to the US, UK, EU, and Australia without missing a committed delivery date. Our repeat client rate speaks for itself.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#2C1A0E]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Our Story</p>
          <h1
            className="text-white leading-tight max-w-3xl"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              letterSpacing: '0.02em',
            }}
          >
            Built for Brands That{' '}
            <span
              style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}
            >
              Deserve Better.
            </span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#6B6560] text-base leading-relaxed mb-6">
            Stitch PK was built because too many small Western brands were getting shut out of real private label manufacturing. Factories in China demanded 500+ units. Printful charged $22 a tee. Bangladesh factories never replied to email.
          </p>
          <p className="text-[#6B6560] text-base leading-relaxed mb-6">
            Meanwhile, Pakistan — the 4th largest cotton producer on earth, home to Faisalabad&apos;s century-old textile mills — was being completely overlooked. Not because the quality wasn&apos;t there. Because no one had built the bridge.
          </p>
          <p className="text-[#6B6560] text-base leading-relaxed mb-6">
            We built that bridge. Stitch PK exists to connect serious Western brand founders with Pakistan&apos;s best cut-and-sew facilities — at low MOQ, with full custom branding, and with an English-speaking team that actually responds.
          </p>
          <p className="text-[#0A0A0A] text-base font-medium">
            You bring the brand vision. We bring the manufacturing expertise.
          </p>
        </div>
      </section>

      {/* Pakistan textile heritage */}
      <section className="py-20 bg-[#2C1A0E]" id="why-pakistan">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Textile Heritage</p>
              <h2
                className="text-white leading-tight mb-6"
                style={{
                  fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                  fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                  letterSpacing: '0.02em',
                }}
              >
                The Mughal Legacy of<br />
                <span style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}>
                  Pakistani Fabric
                </span>
              </h2>
              <div className="space-y-5 text-[#6B6560] text-sm leading-relaxed">
                <p>
                  Pakistan&apos;s relationship with fine textile goes back to the Mughal era, when the subcontinent produced <em className="text-[#C4A882]">malmal</em> — a cotton so fine it was known as &quot;woven air.&quot; Emperors sent it to European courts. Traders paid fortunes for it.
                </p>
                <p>
                  That heritage lives on in Faisalabad — called the &quot;Manchester of Asia&quot; — which today houses over 10,000 textile units and processes 25% of Pakistan&apos;s total export volume. It is one of the densest concentrations of textile expertise on the planet.
                </p>
                <p>
                  Pakistan exports $15 billion+ in textiles annually. The knowledge base, the machinery, the skilled workforce — it is all here. We leverage it for brands who want premium product without premium China or Turkey pricing.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { stat: '#4', label: 'Cotton producer globally' },
                { stat: '$15B+', label: 'Annual textile exports' },
                { stat: '10,000+', label: 'Textile units in Faisalabad' },
                { stat: 'GSP+', label: 'EU trade status' },
              ].map((item, i) => (
                <div key={i} className="bg-[#3D2314] p-6 border border-[#4A2E1A]">
                  <p
                    className="text-[#B85C38] leading-none mb-2"
                    style={{
                      fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                      fontSize: '2.5rem',
                    }}
                  >
                    {item.stat}
                  </p>
                  <p className="text-[#6B6560] text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4 text-center">What We Stand For</p>
          <h2
            className="text-[#0A0A0A] text-center leading-tight mb-16"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
              letterSpacing: '0.02em',
            }}
          >
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <div key={i} className="border-t-2 border-[#B85C38] pt-6">
                <h3
                  className="text-[#0A0A0A] mb-4"
                  style={{
                    fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                    fontSize: '1.75rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  {v.title}
                </h3>
                <p className="text-[#6B6560] text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team placeholder */}
      <section className="py-20 bg-[#2C1A0E]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">The Team</p>
          <h2
            className="text-white leading-tight mb-6"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
              letterSpacing: '0.02em',
            }}
          >
            Manufacturers Who Speak Your Language
          </h2>
          <p className="text-[#6B6560] text-sm max-w-xl mx-auto leading-relaxed">
            Our team combines deep textile manufacturing expertise from Faisalabad with brand-oriented thinking. We understand what Western founders need — and we communicate in English, on time, every time.
          </p>
        </div>
      </section>

      <QuoteForm variant="rust" />
    </>
  );
}
