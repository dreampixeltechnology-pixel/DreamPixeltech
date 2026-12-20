'use client';

import { AlertTriangle, CheckCircle2, FolderOpen, RefreshCw } from 'lucide-react';

interface StateToneProps {
  tone?: 'dark' | 'light';
}

export function LoadingSkeletonGrid({ count = 6, tone = 'light' }: { count?: number; tone?: 'dark' | 'light' }) {
  void tone;
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="animate-pulse rounded-xl border border-slate-200 bg-white p-5">
          <div className="h-36 w-full rounded-lg mb-4 bg-slate-200" />
          <div className="h-4 w-24 rounded mb-3 bg-slate-200" />
          <div className="h-5 w-3/4 rounded mb-2 bg-slate-200" />
          <div className="h-4 w-full rounded mb-1.5 bg-slate-200" />
          <div className="h-4 w-2/3 rounded bg-slate-200" />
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
  void tone;
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/70 text-[#0C1A33] p-6 sm:p-8 text-center max-w-xl mx-auto" role="alert">
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-[#EA580C]">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-[#0C1A33]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0C1A33] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172A4F]"
        >
          <RefreshCw className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
          Try Again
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
  void tone;
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white text-[#0C1A33] p-10 text-center max-w-lg mx-auto">
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F8FA] text-slate-500">
        <FolderOpen className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-bold text-[#0C1A33]">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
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
  void tone;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-900 p-4" role="status">
      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-0.5 text-sm opacity-90">{message}</p>
      </div>
    </div>
  );
}
