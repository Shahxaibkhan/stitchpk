'use client';

import { useState } from 'react';
import { FAQS } from '@/lib/constants';

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#D4CCC0]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 min-h-[44px]"
      >
        <span className="text-[#2C1A0E] text-sm font-medium">{question}</span>
        <span className={`text-[#B85C38] text-xl flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-48 pb-5' : 'max-h-0'}`}>
        <p className="text-[#6B6560] text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-24 bg-[#F7F5F0]" id="faq">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Common Questions</p>
          <h2
            className="text-[#2C1A0E] leading-tight"
            style={{
              fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '0.02em',
            }}
          >
            Everything You Need to Know
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          <div>{FAQS.slice(0, 4).map((faq, i) => <FAQItem key={i} {...faq} />)}</div>
          <div>{FAQS.slice(4).map((faq, i) => <FAQItem key={i} {...faq} />)}</div>
        </div>
      </div>
    </section>
  );
}
