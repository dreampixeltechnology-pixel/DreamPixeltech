import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-obsidian-grid min-h-[70vh] flex items-center py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0B1222] text-[#F97316] mb-6">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06B6D4] mb-3">
          HTTP 404 · Page Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
          This route does not exist yet
        </h1>
        <p className="text-slate-400 text-base leading-relaxed mb-8">
          The page you opened may have moved or the URL may contain a typo. Return to the main site or explore our Services, Tools Hub, and Digital Shop.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1222] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Explore Tools Hub
          </Link>
        </div>
      </div>
    </section>
  );
}
