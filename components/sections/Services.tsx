'use client';

import { SERVICES } from '@/lib/constants';

export default function Services() {
  return (
    <section className="py-24" id="services" style={{ backgroundColor: '#2C1A0E' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">What We Do</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
              className="text-white leading-tight"
              style={{
                fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                letterSpacing: '0.02em',
              }}
            >
              Full-Stack Manufacturing.<br />
              <span style={{ fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)', fontStyle: 'italic', color: '#C4A882' }}>
                Zero Compromise.
              </span>
            </h2>
            <p className="text-[#8C6E58] text-sm max-w-xs leading-relaxed">
              Every service you need to go from idea to shipped product — under one roof in Pakistan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: '#4A2E1A' }}>
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="group p-8 transition-all duration-300 relative"
              style={{ backgroundColor: '#2C1A0E' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.backgroundColor = '#3D2314'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.backgroundColor = '#2C1A0E'; }}
            >
              {/* Left rust border appears on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#B85C38] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="text-2xl mb-4">{service.icon}</div>
              <h3 className="text-white text-base font-semibold mb-3 group-hover:text-[#C4A882] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-[#8C6E58] text-sm leading-relaxed group-hover:text-[#C4A882] transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/services"
            className="inline-block border border-[#C4A882]/30 text-[#C4A882] px-8 py-3 text-sm tracking-wide hover:border-white hover:text-white transition-all duration-200"
          >
            Explore all services →
          </a>
        </div>
      </div>
    </section>
  );
}
