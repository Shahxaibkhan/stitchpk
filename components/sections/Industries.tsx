const INDUSTRIES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: 'Gym & Fitness Wear',
    desc: 'Performance tees, training tops, and athletic basics. Ring-spun and CVC blends built for movement and branded for your gym.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Streetwear & Urban',
    desc: 'Heavyweight drops, oversized silhouettes, and premium woven labels. Built for the streetwear consumer who notices quality.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Sports Teams & Clubs',
    desc: 'Custom kits, team tees, and supporter merch. MOQ of 50 means even smaller clubs can wear their brand with pride.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: 'Uniform Suppliers',
    desc: 'Consistent colour, consistent fit, bulk runs. Woven labels with company branding. Hospitality, retail, healthcare, and more.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.82 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: 'Influencer Merch',
    desc: 'Launch your first merch drop without the 500-unit commitment. Private label tees that feel like a real brand, not a print-on-demand.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: 'Corporate & Workwear',
    desc: 'Branded polos, tees, and workwear with embroidered or printed logos. Consistent bulk production for offices, events, and brand activations.',
  },
];

export default function Industries() {
  return (
    <section className="py-24 bg-[#F7F5F0]" id="industries">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Who We Serve</p>
          <h2
            className="text-[#2C1A0E] leading-tight"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '0.02em',
            }}
          >
            Built for Every Brand
          </h2>
          <p className="text-[#6B6560] text-sm mt-4 max-w-xl mx-auto leading-relaxed">
            From a gym&apos;s first 50 tees to a uniform supplier&apos;s 5,000-piece run — if it needs a label and a quality standard, we can make it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry, i) => (
            <div
              key={i}
              className="group bg-white border border-[#D4CCC0] p-7 transition-all duration-300 hover:border-[#B85C38] hover:shadow-sm"
            >
              <div className="text-[#B85C38] mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                {industry.icon}
              </div>
              <h3
                className="text-[#2C1A0E] font-semibold text-sm mb-3"
                style={{ letterSpacing: '0.02em' }}
              >
                {industry.title}
              </h3>
              <p className="text-[#6B6560] text-sm leading-relaxed">{industry.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
