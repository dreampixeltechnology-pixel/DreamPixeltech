'use client';

import { useState, useCallback, type MouseEvent } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Database, KeyRound, Layers, ShoppingBag, Wrench } from 'lucide-react';

const ECOSYSTEM_MODULES = [
  {
    icon: Wrench,
    title: 'Tools Hub Shells',
    meta: '5 browser utility routes',
    href: '/tools',
    accent: 'text-[#06B6D4]',
  },
  {
    icon: ShoppingBag,
    title: 'Digital Goods Marketplace',
    meta: 'PSD, Excel, AI & licenses',
    href: '/shop',
    accent: 'text-[#F97316]',
  },
  {
    icon: KeyRound,
    title: 'Central License Engine',
    meta: 'idcard.dreampixeltechnology.in',
    href: '/apps',
    accent: 'text-[#818CF8]',
  },
];

export default function HeroShowcase3D() {
  const [tilt, setTilt] = useState({ rotateX: 3, rotateY: -5 });

  const handlePointerMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 8).toFixed(2)),
      rotateY: Number((px * 9).toFixed(2)),
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTilt({ rotateX: 3, rotateY: -5 });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-hero w-full max-w-lg mx-auto lg:ml-auto lg:mr-0"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <div
        className="preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
      >
        <div className="rounded-2xl border border-slate-700/70 bg-[#0B1222]/90 p-5 sm:p-6 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5]/20 text-[#818CF8]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">DreamPixel Stack</p>
                <p className="font-mono text-[11px] text-slate-400">dreampixeltechnology.in</p>
              </div>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#06B6D4]">
              App Router
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-xl border border-slate-800/90 bg-[#060A14]/70 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                Payment Engine
              </p>
              <p className="text-sm font-semibold text-white">Razorpay &amp; Cashfree</p>
              <p className="mt-1 font-mono text-[11px] text-[#F97316]">Server HMAC Verified</p>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-[#060A14]/70 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                Auth &amp; Roles
              </p>
              <p className="text-sm font-semibold text-white">NextAuth Sessions</p>
              <p className="mt-1 font-mono text-[11px] text-[#06B6D4]">Admin · Vendor · Client</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {ECOSYSTEM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#060A14]/60 px-3.5 py-3 transition-colors hover:border-slate-600 hover:bg-[#0F172A]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className={`h-4 w-4 shrink-0 ${mod.accent}`} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{mod.title}</p>
                      <p className="truncate font-mono text-[11px] text-slate-400">{mod.meta}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Clean non-overlapping floating footer strip below primary glass card */}
        <div className="mt-4 sm:mr-2 flex items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-[#0D1528]/95 px-4 py-3 shadow-xl">
          <div className="flex items-center gap-2.5 min-w-0">
            <Database className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">Hosting &amp; Media Stack</p>
              <p className="truncate font-mono text-[11px] text-slate-400">
                Hostinger MySQL · Cloudflare R2 WebP
              </p>
            </div>
          </div>
          <Link
            href="/services"
            className="shrink-0 text-xs font-semibold text-[#06B6D4] hover:text-white transition-colors"
          >
            Architecture →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
