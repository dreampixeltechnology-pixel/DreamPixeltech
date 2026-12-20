import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, ExternalLink, KeyRound } from 'lucide-react';
import { PRO_APPS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Pro Subdomain Software & Licensing',
  description:
    'Explore DreamPixel subdomain software including Bulk Hindi & English ID Card Maker powered by the Central License API.',
};

export default function AppsPage() {
  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      <section className="bg-obsidian-grid border-b border-slate-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-3">
            Central Licensing Ecosystem
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Subdomain software built for schools, printers &amp; CSC centers
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            Every pro app verifies license keys, expiry dates, and credit balances against one central endpoint:{' '}
            <code className="font-mono text-xs text-[#F97316]">POST /api/license/verify</code>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        {PRO_APPS.map((app, idx) => (
          <article
            key={app.slug}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
          >
            {app.image && (
              <div className="relative aspect-[4/3] lg:aspect-auto lg:col-span-5 bg-[#060A14]">
                <Image
                  src={app.image}
                  alt={app.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority={idx === 0}
                  className="object-cover"
                />
              </div>
            )}
            <div className={`p-6 sm:p-8 flex flex-col justify-between ${app.image ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className={app.externalUrl ? 'text-emerald-700 font-semibold' : 'text-slate-500'}>
                    {app.statusLabel}
                  </span>
                  <span className="text-slate-500">{app.subdomain}</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900">{app.name}</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{app.description}</p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-2">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 shrink-0 text-[#4F46E5] mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <KeyRound className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                  {app.planNote}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {app.externalUrl ? (
                    <a
                      href={app.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-4 py-2 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
                    >
                      Open Subdomain App
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href="/contact?service=software_licensing"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:border-slate-500 transition-colors"
                    >
                      Request Early Access
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
