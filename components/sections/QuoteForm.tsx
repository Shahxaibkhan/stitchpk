'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  brandName: z.string().min(2, 'Brand name is required'),
  social: z.string().min(2, 'Instagram or website is required'),
  productType: z.string().min(1, 'Please select a product type'),
  quantity: z.string().min(1, 'Please select a quantity'),
  shipTo: z.string().min(1, 'Please select a destination'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  'w-full bg-transparent border border-[#D4CCC0]/30 text-white placeholder-[#D4CCC0]/50 px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors min-h-[44px]';

const selectClass =
  'w-full bg-[#B85C38] border border-[#D4CCC0]/30 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors min-h-[44px] appearance-none cursor-pointer';

export default function QuoteForm({ variant = 'rust' }: { variant?: 'rust' | 'light' }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const isRust = variant === 'rust';

  return (
    <section
      className={`py-24 ${isRust ? 'bg-[#B85C38]' : 'bg-[#F7F5F0]'}`}
      id="quote"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p
              className={`text-xs tracking-[0.3em] uppercase mb-4 ${isRust ? 'text-white/70' : 'text-[#B85C38]'}`}
            >
              Get a Quote
            </p>
            <h2
              className={`leading-tight mb-6 ${isRust ? 'text-white' : 'text-[#0A0A0A]'}`}
              style={{
                fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)',
                fontSize: 'clamp(2.5rem, 4vw, 4rem)',
                letterSpacing: '0.02em',
              }}
            >
              Ready to Launch<br />Your Brand?
            </h2>
            <p className={`text-sm leading-relaxed max-w-sm ${isRust ? 'text-white/80' : 'text-[#6B6560]'}`}>
              Tell us about your project. We&apos;ll come back within 24 hours with a full quote, fabric suggestions, and production timeline.
            </p>
            <div className={`mt-8 space-y-3 text-sm ${isRust ? 'text-white/80' : 'text-[#6B6560]'}`}>
              <p>✓ Response within 24 hours</p>
              <p>✓ No commitment required</p>
              <p>✓ Sample available before bulk</p>
            </div>
          </div>

          {/* Form */}
          <div>
            {status === 'success' ? (
              <div className={`text-center p-10 border ${isRust ? 'border-white/30 text-white' : 'border-[#D4CCC0] text-[#0A0A0A]'}`}>
                <p className="text-2xl mb-2">✓</p>
                <p className="font-medium mb-2">Quote request sent!</p>
                <p className={`text-sm ${isRust ? 'text-white/70' : 'text-[#6B6560]'}`}>
                  We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input {...register('name')} placeholder="Your Name" className={inputClass} />
                    {errors.name && <p className="text-white/70 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <input {...register('email')} type="email" placeholder="Email Address" className={inputClass} />
                    {errors.email && <p className="text-white/70 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input {...register('brandName')} placeholder="Brand Name" className={inputClass} />
                    {errors.brandName && <p className="text-white/70 text-xs mt-1">{errors.brandName.message}</p>}
                  </div>
                  <div>
                    <input {...register('social')} placeholder="Instagram or Website" className={inputClass} />
                    {errors.social && <p className="text-white/70 text-xs mt-1">{errors.social.message}</p>}
                  </div>
                </div>
                <div>
                  <select {...register('productType')} className={selectClass}>
                    <option value="">Product Type</option>
                    <option value="Unisex T-Shirts">Unisex T-Shirts</option>
                    <option value="Oversized Tees">Oversized Tees</option>
                    <option value="Gym / Athletic Tees">Gym / Athletic Tees</option>
                    <option value="Hoodies / Sweatshirts">Hoodies / Sweatshirts</option>
                    <option value="Long Sleeves">Long Sleeves</option>
                    <option value="Mixed Styles">Mixed Styles</option>
                  </select>
                  {errors.productType && <p className="text-white/70 text-xs mt-1">{errors.productType.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <select {...register('quantity')} className={selectClass}>
                      <option value="">Quantity Range</option>
                      <option value="50–99">50–99 units</option>
                      <option value="100–249">100–249 units</option>
                      <option value="250–499">250–499 units</option>
                      <option value="500–999">500–999 units</option>
                      <option value="1000+">1000+ units</option>
                    </select>
                    {errors.quantity && <p className="text-white/70 text-xs mt-1">{errors.quantity.message}</p>}
                  </div>
                  <div>
                    <select {...register('shipTo')} className={selectClass}>
                      <option value="">Ship To</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="European Union">European Union</option>
                      <option value="Australia">Australia</option>
                      <option value="Canada">Canada</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.shipTo && <p className="text-white/70 text-xs mt-1">{errors.shipTo.message}</p>}
                  </div>
                </div>
                <textarea
                  {...register('message')}
                  placeholder="Anything else we should know? (optional)"
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
                {status === 'error' && (
                  <p className="text-white/70 text-xs">Something went wrong. Please try again or email us directly.</p>
                )}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full py-4 text-sm font-medium tracking-wide transition-all duration-200 min-h-[52px] ${
                    isRust
                      ? 'bg-white text-[#B85C38] hover:bg-[#F7F5F0] disabled:opacity-60'
                      : 'bg-[#B85C38] text-white hover:bg-[#963f22] disabled:opacity-60'
                  }`}
                >
                  {status === 'loading' ? 'Sending...' : 'Send Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
