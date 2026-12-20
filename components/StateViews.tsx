'use client';

import { AlertTriangle, CheckCircle2, FolderOpen, RefreshCw } from 'lucide-react';

interface StateToneProps {
  tone?: 'dark' | 'light';
}

export function LoadingSkeletonGrid({ count = 6, tone = 'light' }: { count?: number; tone?: 'dark' | 'light' }) {
  const cardBg = tone === 'dark' ? 'border-slate-800 bg-[#0B1222]' : 'border-slate-200 bg-white';
  const pulse = tone === 'dark' ? 'bg-slate-800' : 'bg-slate-200';

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className={`animate-pulse rounded-xl border p-5 ${cardBg}`}>
          <div className={`h-36 w-full rounded-lg mb-4 ${pulse}`} />
          <div className={`h-4 w-24 rounded mb-3 ${pulse}`} />
          <div className={`h-5 w-3/4 rounded mb-2 ${pulse}`} />
          <div className={`h-4 w-full rounded mb-1.5 ${pulse}`} />
          <div className={`h-4 w-2/3 rounded ${pulse}`} />
        </div>
      ))}
    </div>
  );
}

export function ErrorStateCard({
  title = 'Unable to load records',
  message,
  onRetry,
  tone = 'light',
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
  tone?: 'dark' | 'light';
}) {
  const box =
    tone === 'dark'
      ? 'border-amber-500/30 bg-[#0B1222] text-slate-200'
      : 'border-amber-200 bg-amber-50/70 text-slate-800';
  const sub = tone === 'dark' ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className={`rounded-xl border p-6 sm:p-8 text-center max-w-xl mx-auto ${box}`} role="alert">
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/15 text-[#EA580C]">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className={`text-lg font-bold ${tone === 'dark' ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${sub}`}>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0B1222] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Retry Connection
        </button>
      )}
    </div>
  );
}

export function EmptyStateCard({
  title,
  description,
  tone = 'light',
}: {
  title: string;
  description: string;
} & StateToneProps) {
  const box =
    tone === 'dark'
      ? 'border-slate-800 bg-[#0B1222] text-slate-200'
      : 'border-slate-200 bg-white text-slate-800';
  const sub = tone === 'dark' ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className={`rounded-xl border border-dashed p-10 text-center max-w-lg mx-auto ${box}`}>
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <FolderOpen className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className={`text-base font-bold ${tone === 'dark' ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <p className={`mt-1.5 text-sm leading-relaxed ${sub}`}>{description}</p>
    </div>
  );
}

export function SuccessNotice({
  title,
  message,
  tone = 'light',
}: {
  title: string;
  message: string;
} & StateToneProps) {
  const box =
    tone === 'dark'
      ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-100'
      : 'border-emerald-200 bg-emerald-50 text-emerald-900';

  return (
    <div className={`flex items-start gap-3 rounded-xl border p-4 ${box}`} role="status">
      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-0.5 text-sm opacity-90">{message}</p>
      </div>
    </div>
  );
}
