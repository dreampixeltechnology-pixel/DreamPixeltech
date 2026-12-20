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
        setUploadError(result.error || 'Upload to Cloudflare R2 failed.');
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F46E5]/20 text-[#818CF8]">
            <ScopeIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{heading}</h1>
            <p className="text-sm text-slate-400">
              {data ? `${data.user.name} · Role: ${data.user.role}` : 'Role-protected workspace backed by MySQL sessions'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/client"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              scope === 'client' ? 'bg-slate-700 text-white' : 'border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Client
          </Link>
          <Link
            href="/dashboard/vendor"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              scope === 'vendor' ? 'bg-slate-700 text-white' : 'border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Vendor
          </Link>
          <Link
            href="/dashboard/admin"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              scope === 'admin' ? 'bg-slate-700 text-white' : 'border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1222] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-xl border border-slate-800 bg-[#0B1222]" />
          ))}
        </div>
      )}

      {!loading && error && (
        <ErrorStateCard
          title="Unable to load overview"
          message={error}
          tone="dark"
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
            <div key={key} className="rounded-xl border border-slate-800 bg-[#0B1222] p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {STAT_LABELS[key] || key}
              </p>
              <p className="mt-2 text-3xl font-bold text-white tabular-nums">{value}</p>
            </div>
          ))}
        </div>
      )}

      {(scope === 'admin' || scope === 'vendor') && (
        <section className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 space-y-4">
          <div className="flex items-start gap-3">
            <ImageUp className="h-5 w-5 text-[#06B6D4] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-white">Cloudflare R2 WebP Media Uploader</h2>
              <p className="text-sm text-slate-400 mt-1">
                Compresses images locally to WebP (max 1200px, ~80% quality, ≤ 2 MB) before uploading to R2 via{' '}
                <code className="font-mono text-xs text-slate-200">POST /api/upload</code>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {scope === 'admin' ? (
              <select
                value={uploadFolder}
                onChange={(e) => setUploadFolder(e.target.value as 'blog' | 'shop' | 'vendors')}
                aria-label="Target R2 folder"
                className="rounded-lg border border-slate-700 bg-[#060A14] px-3 py-2 text-sm text-white"
              >
                <option value="blog">blog/</option>
                <option value="shop">shop/</option>
                <option value="vendors">vendors/</option>
              </select>
            ) : (
              <span className="font-mono text-xs text-slate-300 border border-slate-700 rounded-lg px-3 py-2">
                Folder: vendors/
              </span>
            )}

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4338CA] transition-colors">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <ImageUp className="h-4 w-4" aria-hidden="true" />}
              {uploading ? 'Compressing & Uploading...' : 'Select Image to Upload'}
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
            <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-200" role="alert">
              {uploadError}
            </div>
          )}

          {uploadedUrl && (
            <SuccessNotice
              tone="dark"
              title="Uploaded to Cloudflare R2"
              message={`Public URL ready to save in MySQL: ${uploadedUrl}`}
            />
          )}
        </section>
      )}
    </div>
  );
}
