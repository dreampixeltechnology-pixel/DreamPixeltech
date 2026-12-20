'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CreditCard,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react';

type PreviewTab = 'agency' | 'tools' | 'shop' | 'software';

interface TabContent {
  id: PreviewTab;
  label: string;
  headline: string;
  caption: string;
  rows: { title: string; subtitle: string; value: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
  icon: typeof Briefcase;
}

const PREVIEW_TABS: TabContent[] = [
  {
    id: 'agency',
    label: 'Growth',
    headline: 'Websites & Lead Systems',
    caption: 'Designed to bring genuine calls and WhatsApp enquiries.',
    icon: Briefcase,
    rows: [
      { title: 'Business Websites', subtitle: 'Clean, fast mobile experience', value: '2–4 wks', href: '/services' },
      { title: 'Google & Meta Ads', subtitle: 'Local & pan-India lead campaigns', value: 'Weekly ROI', href: '/services' },
      { title: 'WhatsApp Automation', subtitle: 'Faster enquiry replies & routing', value: 'Always On', href: '/services' },
    ],
    ctaLabel: 'Discuss Your Project',
    ctaHref: '/contact',
  },
  {
    id: 'tools',
    label: 'Tools',
    headline: 'Free Everyday Tools',
    caption: 'Fast utilities that run directly on your device.',
    icon: Wrench,
    rows: [
      { title: 'CV & Resume Maker', subtitle: 'Modern, classic & compact PDFs', value: 'Open →', href: '/tools/cv-maker' },
      { title: 'Unicode ↔ KrutiDev', subtitle: 'Accurate Hindi font conversion', value: 'Open →', href: '/tools/unicode-krutidev' },
      { title: 'Exam Photo Resizer', subtitle: 'Exact SSC, RRB & IBPS KB sizes', value: 'Open →', href: '/tools/exam-photo-resizer' },
    ],
    ctaLabel: 'View All 5 Free Tools',
    ctaHref: '/tools',
  },
  {
    id: 'shop',
    label: 'Shop',
    headline: 'Ready Digital Packs',
    caption: 'Save editing time with proven studio & office files.',
    icon: ShoppingBag,
    rows: [
      { title: 'PSD & Photo Actions', subtitle: 'Passport sheets & studio retouching', value: 'Templates', href: '/shop?category=psd_actions' },
      { title: 'Business Excel Sheets', subtitle: 'Fee trackers, GST & ID imports', value: 'Ready Files', href: '/shop?category=excel_sheets' },
      { title: 'AI Prompt Kits', subtitle: 'Faster writing & client replies', value: 'Workflows', href: '/shop?category=ai_agents' },
    ],
    ctaLabel: 'Browse Digital Shop',
    ctaHref: '/shop',
  },
  {
    id: 'software',
    label: 'Software',
    headline: 'Bulk ID Card Maker',
    caption: 'Built for schools, coaching institutes & print studios.',
    icon: Sparkles,
    rows: [
      { title: 'Excel to ID Cards', subtitle: 'Hundreds of cards in one batch', value: 'Hindi + Eng', href: '/apps' },
      { title: 'PVC & A4 Print Sheets', subtitle: 'Accurate layout ready to laminate', value: 'Auto-Fit', href: '/apps' },
      { title: 'Simple License Keys', subtitle: 'Manage credits in one dashboard', value: 'Instant', href: '/apps' },
    ],
    ctaLabel: 'Explore Software',
    ctaHref: '/apps',
  },
];

export default function HeroShowcase3D() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('tools');

  const current = PREVIEW_TABS.find((t) => t.id === activeTab) || PREVIEW_TABS[0];
  const Icon = current.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-lg mx-auto lg:ml-auto lg:mr-0"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_12px_40px_-12px_rgba(12,26,51,0.12)]">
        {/* Clean light segmented control */}
        <div
          role="tablist"
          aria-label="Explore DreamPixel services and tools"
          className="grid grid-cols-4 gap-1 rounded-xl bg-[#F1F5F9] p-1 mb-5"
        >
          {PREVIEW_TABS.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                  isSelected ? 'text-[#0C1A33]' : 'text-slate-500 hover:text-[#0C1A33]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-tab-active"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-slate-200/80"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4 mb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F97316] ring-1 ring-orange-100">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0C1A33] leading-tight">{current.headline}</h2>
                <p className="mt-0.5 text-xs text-slate-600">{current.caption}</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 mb-5">
              {current.rows.map((row) => (
                <Link
                  key={row.title}
                  href={row.href}
                  className="group flex items-center justify-between gap-3 py-3 transition-colors hover:bg-slate-50/80 -mx-2 px-2 rounded-lg"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <Check className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0C1A33] group-hover:text-[#F97316] transition-colors">
                        {row.title}
                      </p>
                      <p className="truncate text-xs text-slate-500">{row.subtitle}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#0C1A33] whitespace-nowrap">
                    {row.value}
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href={current.ctaHref}
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#0C1A33] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172A4F]"
            >
              {current.ctaLabel}
              <ArrowUpRight
                className="h-4 w-4 text-[#F97316] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Crisp minimal trust bar beneath */}
      <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <CreditCard className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
          <p className="truncate text-xs font-medium text-slate-700">
            Secure Indian payments via <strong className="text-[#0C1A33]">UPI, Cards &amp; NetBanking</strong>
          </p>
        </div>
        <Link
          href="/shop"
          className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#0C1A33] hover:text-[#F97316] transition-colors"
        >
          Shop
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
