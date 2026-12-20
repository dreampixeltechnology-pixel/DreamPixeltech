import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-[#F7F8FA] min-h-[70vh] flex items-center py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-[#F97316] mb-6">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-3">
          Page Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0C1A33] mb-4">
          We couldn&apos;t find that page
        </h1>
        <p className="text-slate-600 text-base leading-relaxed mb-8">
          The page you opened may have moved or the link may have a typo. Return home or explore our Services, Free Tools, and Digital Shop.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0C1A33] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172A4F]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0C1A33] transition-colors hover:border-slate-500"
          >
            Explore Free Tools
          </Link>
        </div>
      </div>
    </section>
  );
}
