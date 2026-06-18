'use client';

import { WHY_PAKISTAN_POINTS, COMPARISON_TABLE } from '@/lib/constants';

export default function WhyPakistan() {
  return (
    <section className="py-24 bg-[#F7F5F0]" id="why-pakistan">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: points */}
          <div>
            <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Why Source From Pakistan</p>
            <h2
              className="text-[#2C1A0E] leading-tight mb-8"
              style={{
                fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                letterSpacing: '0.02em',
              }}
            >
              The Textile Heritage<br />
              <span style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#B85C38' }}>
                Most Brands Overlook
              </span>
            </h2>
            <div className="space-y-8">
              {WHY_PAKISTAN_POINTS.map((point, i) => (
                <div key={i} className="flex gap-6">
                  <span
                    className="text-[#D4CCC0] flex-shrink-0"
                    style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '2rem', lineHeight: 1 }}
                  >
                    {point.number}
                  </span>
                  <div>
                    <h3 className="text-[#2C1A0E] font-semibold text-sm mb-2">{point.title}</h3>
                    <p className="text-[#6B6560] text-sm leading-relaxed">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: comparison table */}
          <div>
            <p className="text-[#6B6560] text-xs tracking-[0.3em] uppercase mb-6">How We Compare</p>
            <div className="overflow-x-auto" style={{ backgroundColor: '#2C1A0E' }}>
              <table className="w-full text-xs">
                <thead>
                  <tr>
                    {COMPARISON_TABLE.headers.map((h, i) => (
                      <th
                        key={i}
                        className={`py-3 px-4 text-left font-medium tracking-wide ${
                          i === 0 ? 'text-[#8C6E58]' : i === 1 ? 'text-[#B85C38]' : 'text-[#8C6E58]'
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_TABLE.rows.map((row, ri) => (
                    <tr key={ri} style={{ borderTop: '1px solid #4A2E1A' }}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`py-3 px-4 ${
                            ci === 0 ? 'text-[#8C6E58]' : ci === 1 ? 'text-white font-medium' : 'text-[#8C6E58]'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[#6B6560] text-xs mt-3">
              * Prices are indicative. Stitch PK prices are FOB Karachi.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
