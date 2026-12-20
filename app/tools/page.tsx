import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Wrench } from 'lucide-react';
import { PRO_APPS, TOOL_SHELLS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Tools Hub',
  description:
    'Free and ₹5 browser utility shells including CV Maker, Unicode to KrutiDev, Image WebP Converter, Biodata Maker, and Sarkari Exam Photo Resizer.',
};

export default function ToolsHubPage() {
  const liveApp = PRO_APPS[0];

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      <section className="bg-obsidian-grid border-b border-slate-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-3">
            Utility Ecosystem
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Everyday browser tools built for speed &amp; privacy
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
            Each route below is a production-ready SEO workspace shell prepared for zero-database browser engines. Internal tool processing engines are staged for the next phase.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOOL_SHELLS.map((tool) => (
            <article
              key={tool.slug}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="font-mono uppercase tracking-wider text-[#4F46E5]">
                  {tool.category}
                </span>
                <Wrench className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{tool.title}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">{tool.tagline}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">{tool.pricingLabel}</span>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#F97316] hover:text-[#EA580C]"
                >
                  Open Shell
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}

          {liveApp.externalUrl && (
            <article className="flex flex-col rounded-2xl border border-slate-800 bg-[#0B1222] p-6 text-white shadow-sm">
              <div className="flex items-center justify-between text-xs font-mono mb-4">
                <span className="text-[#06B6D4]">{liveApp.statusLabel}</span>
                <ExternalLink className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white">{liveApp.name}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-300 leading-relaxed">{liveApp.tagline}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                <span className="font-mono text-[11px] text-slate-400 truncate pr-2">{liveApp.subdomain}</span>
                <a
                  href={liveApp.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#F97316] hover:text-orange-400 shrink-0"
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
