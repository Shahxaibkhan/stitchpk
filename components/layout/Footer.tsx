import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-[#C4A882]" style={{ backgroundColor: '#2C1A0E' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-1 mb-4">
              <span
                className="text-white font-bold"
                style={{
                  fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                  fontSize: '1.75rem',
                  letterSpacing: '0.12em',
                }}
              >
                STITCH&nbsp;
              </span>
              <span
                className="text-[#B85C38] font-bold"
                style={{
                  fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                  fontSize: '1.75rem',
                  letterSpacing: '0.12em',
                }}
              >
                PK
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#8C6E58] max-w-xs">
              Pakistan&apos;s premium private label apparel manufacturer. Helping Western brands launch custom tee lines with low MOQ, real quality, and export-ready logistics.
            </p>
            <p className="mt-6 text-sm text-[#8C6E58]">
              <a href="mailto:hello@stitch-pk.com" className="hover:text-white transition-colors">
                hello@stitch-pk.com
              </a>
            </p>
            <p className="mt-2 text-sm text-[#8C6E58]">
              <a
                href="https://wa.me/923434994409"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp: +92 343 499 4409
              </a>
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-widest uppercase mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              {['Blank Tee Manufacturing', 'Custom Fabric & Color', 'Private Label Branding', 'Packaging & Fulfilment', 'Quality Control', 'Export Logistics'].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-[#8C6E58] hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Brands */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-widest uppercase mb-4">For Brands</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'How It Works', href: '/how-it-works' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Get a Sample', href: '/contact' },
                { label: 'FAQ', href: '/#faq' },
                { label: 'Start an Order', href: '/contact' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#8C6E58] hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-widest uppercase mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Why Pakistan', href: '/about#why-pakistan' },
                { label: 'Contact', href: '/contact' },
                { label: 'Terms & Conditions', href: '/terms' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#8C6E58] hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#4A2E1A]/60">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8C6E58]">
          <p>© {new Date().getFullYear()} Stitch PK. All rights reserved.</p>
          <p>Manufactured in Pakistan 🇵🇰 Delivered worldwide</p>
        </div>
      </div>
    </footer>
  );
}
