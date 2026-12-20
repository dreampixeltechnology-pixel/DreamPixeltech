import Link from 'next/link';
import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-data';

const FOOTER_COLUMNS = [
  {
    heading: 'Agency & Work',
    links: [
      { label: 'Core Services', href: '/services' },
      { label: 'Pro Subdomain Apps', href: '/apps' },
      { label: 'Digital Goods Shop', href: '/shop' },
      { label: 'Guides & Blog', href: '/blog' },
      { label: 'Contact & Brief', href: '/contact' },
    ],
  },
  {
    heading: 'Tools Hub (Shells)',
    links: [
      { label: 'All Utility Tools', href: '/tools' },
      { label: 'CV & Resume Maker', href: '/tools/cv-maker' },
      { label: 'Unicode to KrutiDev', href: '/tools/unicode-krutidev' },
      { label: 'Image WebP Converter', href: '/tools/image-converter' },
      { label: 'Exam Photo Resizer', href: '/tools/exam-photo-resizer' },
    ],
  },
  {
    heading: 'Account & Legal',
    links: [
      { label: 'Sign In', href: '/login' },
      { label: 'Create Account', href: '/register' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Refund Policy', href: '/refund-policy' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04070F] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo tone="dark" size="md" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Performance websites, digital marketing funnels, AI automation, digital packs, and license-backed software for Indian businesses and printing studios.
            </p>
            <div className="space-y-2 pt-2 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
              <div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  WhatsApp Project Desk
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
                  {col.heading}
                </h2>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 transition-colors hover:text-[#F97316]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.domain}). All rights reserved.</p>
          <p className="font-mono text-slate-500">
            Hostinger MySQL · Cloudflare R2 Media Pipeline · Razorpay &amp; Cashfree Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
