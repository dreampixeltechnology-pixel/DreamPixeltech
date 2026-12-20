'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/tools', label: 'Free Tools' },
  { href: '/shop', label: 'Shop' },
  { href: '/apps', label: 'Software' },
  { href: '/blog', label: 'Guides' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeDrawer = () => setMobileOpen(false);
  const isSignedIn = Boolean(session?.user?.id);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeDrawer} className="shrink-0 focus:outline-none">
          <BrandLogo tone="light" size="sm" showTagline />
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3.5 py-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#0C1A33] bg-slate-100 font-semibold'
                    : 'text-slate-600 hover:text-[#0C1A33] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href={isSignedIn ? '/dashboard' : '/login'}
            className="text-[14px] font-semibold text-slate-700 transition-colors hover:text-[#0C1A33] whitespace-nowrap px-2.5 py-2"
          >
            {isSignedIn ? 'Dashboard' : 'Sign In'}
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C1A33] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#172A4F] whitespace-nowrap"
          >
            Book Consultation
            <ArrowUpRight className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0C1A33] hover:bg-slate-50"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    active ? 'bg-slate-100 text-[#0C1A33] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-slate-200 flex flex-col gap-2">
              <Link
                href={isSignedIn ? '/dashboard' : '/login'}
                onClick={closeDrawer}
                className="block rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#0C1A33]"
              >
                {isSignedIn ? 'Open Dashboard' : 'Sign In / Register'}
              </Link>
              <Link
                href="/contact"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F97316] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Book Consultation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
