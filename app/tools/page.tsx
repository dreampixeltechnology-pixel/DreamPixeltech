import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Wrench } from 'lucide-react';
import { PRO_APPS, TOOL_SHELLS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Tools Hub',
  description:
    'Free browser tools including CV Maker, Unicode to KrutiDev, Image WebP Converter, Biodata Maker, and Sarkari Exam Photo Resizer.',
};

export default function ToolsHubPage() {
  const liveApp = PRO_APPS[0];

  return (
    <div className="bg-white text-[#0C1A33]">
      <section className="bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Free Browser Tools
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#0C1A33] max-w-3xl">
            Everyday tools built for speed &amp; privacy
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600 leading-relaxed">
            Helpful online utilities crafted for students, job seekers, designers, and CSC centers—fast, simple, and private.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOOL_SHELLS.map((tool) => (
            <article
              key={tool.slug}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="font-semibold uppercase tracking-wider text-[#F97316]">
                  {tool.category}
                </span>
                <Wrench className="h-4 w-4 text-[#0C1A33]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#0C1A33]">{tool.title}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">{tool.tagline}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">{tool.pricingLabel}</span>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#F97316] hover:text-[#EA580C]"
                >
                  Open Tool
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}

          {liveApp.externalUrl && (
            <article className="flex flex-col rounded-2xl border border-orange-200 bg-orange-50/40 p-6 text-[#0C1A33] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="font-semibold uppercase tracking-wider text-[#EA580C]">
                  {liveApp.statusLabel}
                </span>
                <ExternalLink className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#0C1A33]">{liveApp.name}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">{liveApp.tagline}</p>
              <div className="mt-5 flex items-center justify-between border-t border-orange-200/80 pt-4">
                <span className="text-xs text-slate-500 truncate pr-2">{liveApp.subdomain}</span>
                <a
                  href={liveApp.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#0C1A33] hover:text-[#F97316] shrink-0"
                >
                  Launch
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
