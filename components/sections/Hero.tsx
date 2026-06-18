'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

const AUDIENCES = [
  'Gym Brands',
  'Streetwear Labels',
  'Uniform Suppliers',
  'Sports Teams',
  'Influencer Merch',
  'Corporate Wear',
];

const STATS = [
  { value: 50, suffix: '', label: 'Min Units', prefix: '' },
  { value: 8, suffix: '', label: 'Per Tee FOB', prefix: '$4–' },
  { value: 21, suffix: '', label: 'Day Lead Time', prefix: '' },
  { value: 100, suffix: '%', label: 'Custom Labels', prefix: '' },
];

function RotatingAudience() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // fade out
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % AUDIENCES.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="text-[#B85C38]"
      style={{
        display: 'inline-block',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-8px)',
        minWidth: '200px',
      }}
    >
      {AUDIENCES[index]}
    </span>
  );
}

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col" ref={ref}>
      <div className="flex-1 grid lg:grid-cols-2 min-h-screen">

        {/* Left — warm brown panel */}
        <div
          className="relative flex flex-col justify-center px-8 md:px-16 py-24 lg:py-0 overflow-hidden"
          style={{ backgroundColor: '#2C1A0E' }}
        >
          {/* PAKISTAN watermark */}
          <div
            className="absolute inset-0 flex items-end justify-start pointer-events-none select-none overflow-hidden"
            aria-hidden="true"
          >
            <span
              className="text-white/[0.04] leading-none translate-y-6 -translate-x-4"
              style={{
                fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                fontSize: 'clamp(7rem, 18vw, 16rem)',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              PAKISTAN
            </span>
          </div>
          <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-[#B85C38]/40 to-transparent" />

          <div
            className="relative z-10 transition-all duration-1000"
            style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)' }}
          >
            <p className="text-[#B85C38] text-sm tracking-[0.3em] uppercase mb-6">
              Pakistan Made · Export Ready
            </p>
            <h1
              className="text-white leading-none mb-4"
              style={{
                fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                fontSize: 'clamp(4rem, 8vw, 7rem)',
                letterSpacing: '0.02em',
              }}
            >
              YOUR BRAND.
            </h1>
            <h1
              className="leading-none mb-8"
              style={{
                fontFamily: 'var(--font-dm-serif, "DM Serif Display", serif)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontStyle: 'italic',
                color: '#C4A882',
              }}
            >
              Our Fabric.
            </h1>

            {/* Rotating audience line */}
            <p className="text-[#8C6E58] text-base md:text-lg max-w-md leading-relaxed mb-2">
              Private label manufacturing for
            </p>
            <p className="text-base md:text-lg max-w-md leading-relaxed mb-2" style={{ minHeight: '2rem' }}>
              <RotatingAudience />
            </p>
            <p className="text-[#8C6E58] text-base md:text-lg max-w-md leading-relaxed mb-10">
              Low MOQ, custom branding, export ready.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-[#B85C38] text-white px-8 py-4 text-sm tracking-wide hover:bg-[#963f22] transition-colors duration-200 font-medium min-h-[52px] flex items-center"
              >
                Start Your Order
              </Link>
              <Link
                href="/how-it-works"
                className="border border-white/30 text-white px-8 py-4 text-sm tracking-wide hover:bg-white hover:text-[#2C1A0E] transition-all duration-200 font-medium min-h-[52px] flex items-center"
              >
                See how it works
              </Link>
            </div>
          </div>
        </div>

        {/* Right — stat grid with fabric texture */}
        <div
          className="relative flex flex-col justify-center px-8 md:px-16 py-20 lg:py-0 overflow-hidden"
          style={{
            backgroundColor: '#EAE4D8',
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 18px, rgba(139,119,95,0.10) 18px, rgba(139,119,95,0.10) 19px),
              repeating-linear-gradient(90deg, transparent, transparent 18px, rgba(139,119,95,0.10) 18px, rgba(139,119,95,0.10) 19px),
              repeating-linear-gradient(45deg, transparent, transparent 9px, rgba(139,119,95,0.04) 9px, rgba(139,119,95,0.04) 10px)
            `,
            opacity: visible ? 1 : 0,
            transition: 'opacity 1s ease 0.4s',
          }}
        >
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#D4C9B8]/30 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#2C1A0E]/5 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <p className="text-[#6B6560] text-xs tracking-[0.3em] uppercase mb-8">By the numbers</p>
            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat, i) => (
                <StatCard key={i} stat={stat} visible={visible} delay={i * 150} />
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-[#C4A882]/40">
              <p className="text-[#6B6560] text-sm leading-relaxed">
                Trusted by gym wear labels, streetwear brands, uniform suppliers, and sports teams across the US, UK, and EU.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function StatCard({ stat, visible, delay }: { stat: (typeof STATS)[0]; visible: boolean; delay: number }) {
  const count = useCountUp(stat.value, 1800, visible);
  return (
    <div
      className="border-l-2 border-[#B85C38] pl-4"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.6s ease ${delay + 600}ms`,
      }}
    >
      <div
        className="text-[#2C1A0E] leading-none mb-2"
        style={{
          fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
          fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
          letterSpacing: '0.02em',
        }}
      >
        {stat.prefix}{count}{stat.suffix}
      </div>
      <p className="text-[#6B6560] text-sm tracking-wide">{stat.label}</p>
    </div>
  );
}
