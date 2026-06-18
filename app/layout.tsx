import type { Metadata } from 'next';
import { Bebas_Neue, DM_Serif_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/widgets/WhatsAppFloat';
// import ChatWidget from '@/components/widgets/ChatWidget'; // re-enable when Groq API is set up

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stitch-pk.com'),
  title: {
    default: 'Stitch PK — Private Label Apparel Manufacturing from Pakistan',
    template: '%s | Stitch PK',
  },
  description:
    'Pakistan-based private label tee manufacturing for Western Shopify brands, gym wear labels & streetwear startups. Low 50-unit MOQ, custom branding, export-ready.',
  keywords: [
    'private label clothing manufacturer',
    'Pakistan apparel manufacturing',
    'custom tee manufacturer',
    'low MOQ clothing manufacturer',
    'Shopify brand manufacturer',
    'gym wear manufacturer Pakistan',
    'streetwear manufacturer',
    'FOB Karachi apparel',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stitch-pk.com',
    siteName: 'Stitch PK',
    title: 'Stitch PK — Your Brand. Our Fabric.',
    description:
      'Private label apparel manufacturing from Pakistan. 50 unit MOQ, custom labels, export logistics.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Stitch PK' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stitch PK — Private Label Apparel Manufacturing',
    description: 'Pakistan-based tee manufacturing for Western brands. 50 unit MOQ.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSerifDisplay.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        {/* <ChatWidget /> */}
      </body>
    </html>
  );
}
