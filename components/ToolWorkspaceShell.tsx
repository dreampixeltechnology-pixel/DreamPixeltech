'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import type { ToolShellDef } from '@/lib/site-data';

export default function ToolWorkspaceShell({
  tool,
  children,
}: {
  tool: ToolShellDef;
  children?: ReactNode;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white text-[#0C1A33] min-h-[80vh]">
      <section className="no-print bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0C1A33] transition-colors mb-5"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Tools
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316] mb-2">
            {tool.category} · {tool.pricingLabel}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0C1A33]">
            {tool.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {tool.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-14">
        {children}

        <div className="no-print border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0C1A33] mb-6">How to use</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {tool.workflowSteps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300"
              >
                <p className="text-xs font-semibold text-[#F97316] tabular-nums mb-2">
                  0{idx + 1}.
                </p>
                <h3 className="text-base font-bold text-[#0C1A33]">{step.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="no-print">
          <h2 className="text-2xl font-bold text-slate-900 mb-5">Common questions</h2>
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {tool.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
