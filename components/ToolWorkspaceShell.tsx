'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ChevronDown, Layers } from 'lucide-react';
import type { ToolShellDef } from '@/lib/site-data';

export default function ToolWorkspaceShell({ tool }: { tool: ToolShellDef }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      <section className="bg-obsidian-grid border-b border-slate-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Tools Hub
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-3">
            {tool.category} · {tool.pricingLabel}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {tool.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {tool.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Strict Mount Shell Frame — No internal processing engine in Phase 1 */}
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 text-center shadow-sm">
          <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F46E5]/10 text-[#4F46E5]">
            <Layers className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F97316] mb-2">
            Workspace Shell Ready
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Interactive engine mount zone
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {tool.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1222] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
            >
              Request Custom Version
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/apps"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-500 transition-colors"
            >
              Explore Live Pro Apps
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Planned workflow</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {tool.workflowSteps.map((step, idx) => (
              <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="font-mono text-xs font-semibold text-[#F97316] mb-2">
                  0{idx + 1}.
                </p>
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-5">Frequently asked questions</h2>
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {tool.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
