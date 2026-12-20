import type { Metadata, Viewport } from 'next';
import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { SITE_CONFIG } from '@/lib/site-data';

export const viewport: Viewport = {
  themeColor: '#060a14',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'DreamPixel Technology — Digital Agency, Tools & Software Systems',
    template: '%s | DreamPixel Technology',
  },
  description: SITE_CONFIG.subheadline,
  keywords: [
    'DreamPixel Technology',
    'digital marketing agency India',
    'Next.js web development',
    'AI automation workflows',
    'PSD templates shop',
    'bulk ID card maker',
    'Unicode to KrutiDev converter',
    'Sarkari exam photo resizer',
  ],
  openGraph: {
    title: 'DreamPixel Technology — We Build Digital Systems That Bring Real Customers',
    description: SITE_CONFIG.subheadline,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/images/case-study-growth.webp',
        width: 1280,
        height: 720,
        alt: 'DreamPixel Technology digital systems showcase',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DreamPixel Technology',
    description: SITE_CONFIG.subheadline,
    images: ['/images/case-study-growth.webp'],
  },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-[#060A14] text-slate-100 antialiased">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </AuthProvider>
      </body>
    </html>
  );
}
