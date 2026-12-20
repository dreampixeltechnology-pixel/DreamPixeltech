'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { ImageUp, Loader2, LogOut, Shield, Store, User } from 'lucide-react';
import { ErrorStateCard, SuccessNotice } from '@/components/StateViews';
import { compressImageToWebP } from '@/lib/compressImage';

interface DashboardOverview {
  scope: 'admin' | 'vendor' | 'client';
  user: { name: string; role: string };
  stats: Record<string, number>;
}

const STAT_LABELS: Record<string, string> = {
  products: 'Total Products',
  orders: 'Total Orders',
  activeLicenses: 'Active Licenses',
  blogs: 'Blog Articles',
  newInquiries: 'New Inquiries',
  pendingVendors: 'Pending Vendors',
  listedProducts: 'Listed Products',
  pendingReview: 'Pending Review',
  downloads: 'Paid Downloads',
  serviceInquiries: 'My Inquiries',
};

export default function DashboardShell({ scope }: { scope: 'admin' | 'vendor' | 'client' }) {
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const [uploadFolder, setUploadFolder] = useState<'blog' | 'shop' | 'vendors'>(
    scope === 'vendor' ? 'vendors' : 'shop'
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/dashboard/overview?scope=${scope}`)
      .then(async (res) => {
        const payload = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) {
          setData(null);
          setError(payload.error || 'Unable to load dashboard summary.');
          return;
        }
        setError(null);
        setData(payload);
      })
      .catch(() => {
        if (!cancelled) {
          setData(null);
          setError('Network error while loading dashboard summary.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [scope, retryKey]);

  async function handleR2Upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploadedUrl(null);
    setUploading(true);

    try {
      const compressed = await compressImageToWebP(file);
      const formData = new FormData();
      formData.append('file', compressed.file);
      formData.append('folder', uploadFolder);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setUploadError(result.error || 'Could not upload the image right now. Please try again.');
        return;
      }
      setUploadedUrl(String(result.url || ''));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Image compression or upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  const ScopeIcon = scope === 'admin' ? Shield : scope === 'vendor' ? Store : User;
  const heading =
    scope === 'admin' ? 'Admin Control Center' : scope === 'vendor' ? 'Vendor Workspace' : 'Client Portal';

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 text-[#F97316]">
            <ScopeIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-[#0C1A33]">{heading}</h1>
            <p className="text-sm text-slate-600">
              {data ? `${data.user.name} · ${data.user.role}` : 'Your account overview & recent activity'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/client"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              scope === 'client' ? 'bg-[#0C1A33] text-white' : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400'
            }`}
          >
            Client
          </Link>
          <Link
            href="/dashboard/vendor"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              scope === 'vendor' ? 'bg-[#0C1A33] text-white' : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400'
            }`}
          >
            Vendor
          </Link>
          <Link
            href="/dashboard/admin"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              scope === 'admin' ? 'bg-[#0C1A33] text-white' : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400'
            }`}
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-[#0C1A33]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
          ))}
        </div>
      )}

      {!loading && error && (
        <ErrorStateCard
          title="Unable to load overview"
          message={error}
          tone="light"
          onRetry={() => {
            setLoading(true);
            setError(null);
            setRetryKey((k) => k + 1);
          }}
        />
      )}

      {!loading && !error && data && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(data.stats).map(([key, value]) => (
            <div key={key} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {STAT_LABELS[key] || key}
              </p>
              <p className="mt-2 text-3xl font-bold text-[#0C1A33] tabular-nums">{value}</p>
            </div>
          ))}
        </div>
      )}

      {(scope === 'admin' || scope === 'vendor') && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-start gap-3">
            <ImageUp className="h-5 w-5 text-[#F97316] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-[#0C1A33]">Upload Product or Blog Image</h2>
              <p className="text-sm text-slate-600 mt-1">
                Photos are automatically optimized for fast loading before saving (JPG, PNG, or WebP up to 2 MB).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {scope === 'admin' ? (
              <select
                value={uploadFolder}
                onChange={(e) => setUploadFolder(e.target.value as 'blog' | 'shop' | 'vendors')}
                aria-label="Target image category"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none"
              >
                <option value="blog">Blog Thumbnail</option>
                <option value="shop">Shop Preview</option>
                <option value="vendors">Vendor Asset</option>
              </select>
            ) : (
              <span className="text-xs text-slate-700 border border-slate-200 bg-[#F7F8FA] rounded-lg px-3 py-2">
                Vendor Product Image
              </span>
            )}

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0C1A33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#172A4F] transition-colors">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <ImageUp className="h-4 w-4 text-[#F97316]" aria-hidden="true" />}
              {uploading ? 'Uploading...' : 'Select Image'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleR2Upload}
                disabled={uploading}
                className="sr-only"
              />
            </label>
          </div>

          {uploadError && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">
              {uploadError}
            </div>
          )}

          {uploadedUrl && (
            <SuccessNotice
              tone="light"
              title="Image uploaded successfully"
              message={`Image link: ${uploadedUrl}`}
            />
          )}
        </section>
      )}
    </div>
  );
}
