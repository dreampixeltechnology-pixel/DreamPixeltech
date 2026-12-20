import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { AGENCY_SERVICES, PROCESS_STEPS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Agency Services',
  description:
    'Digital marketing, custom website development, workflow automation, and remote data operations for Indian businesses.',
};

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#0C1A33]">
      <section className="bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            DreamPixel Agency
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#0C1A33] max-w-3xl">
            Digital systems built to convert visitors into paying customers
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Every project combines mobile-friendly design, fast loading speed, and clear growth goals built around your business.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        {AGENCY_SERVICES.map((service) => (
          <article
            key={service.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-[#F97316] tabular-nums">
                {service.index}. · {service.timeline}
              </p>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0C1A33]">{service.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{service.summary}</p>
              <p className="pt-2 text-sm font-semibold text-[#0C1A33]">{service.outcome}</p>
              <div className="pt-3">
                <Link
                  href={`/contact?service=${service.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C1A33] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#172A4F] transition-colors"
                >
                  Book This Service
                  <ArrowUpRight className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 border-t border-slate-100 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-4">
                Key Deliverables
              </h3>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <Check className="h-4 w-4 shrink-0 text-[#F97316] mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div className="pt-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Delivery process</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div key={step.index} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="font-mono text-xs text-[#F97316] mb-2">
                  {step.index}. · {step.duration}
                </p>
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
