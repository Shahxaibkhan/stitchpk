'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { label: 'Process', href: '/how-it-works' },
  { label: 'Services', href: '/services' },
  { label: 'Why Pakistan', href: '/about#why-pakistan' },
  { label: 'Pricing', href: '/pricing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#2C1A0E] ${
        scrolled ? 'shadow-lg shadow-black/40' : 'border-b border-[#4A2E1A]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18 lg:h-22" style={{ height: '72px' }}>
        {/* Logo — bigger, more presence */}
        <Link href="/" className="flex items-center gap-1">
          <span
            className="text-white font-bold"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(1.6rem, 3vw, 2rem)',
              letterSpacing: '0.12em',
              lineHeight: 1,
            }}
          >
            STITCH&nbsp;
          </span>
          <span
            className="text-[#B85C38] font-bold"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(1.6rem, 3vw, 2rem)',
              letterSpacing: '0.12em',
              lineHeight: 1,
            }}
          >
            PK
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors duration-200 ${
                pathname === link.href
                  ? 'text-[#B85C38]'
                  : 'text-[#C4A882] hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-[#B85C38] text-white px-5 py-2.5 text-sm tracking-wide hover:bg-[#963f22] transition-colors duration-200 min-h-[44px] flex items-center"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#2C1A0E] border-t border-[#4A2E1A]/60 transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#C4A882] hover:text-white py-2 text-sm tracking-wide border-b border-[#4A2E1A]/60"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="bg-[#B85C38] text-white px-5 py-3 text-sm tracking-wide text-center hover:bg-[#963f22] transition-colors mt-2"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
