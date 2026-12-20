'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Package, Search } from 'lucide-react';
import { EmptyStateCard, ErrorStateCard, LoadingSkeletonGrid } from '@/components/StateViews';
import { PRODUCT_CATEGORY_LABELS } from '@/lib/site-data';

interface ProductItem {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  category: string;
  price: string;
  compare_price: string | null;
  currency: string;
  image_url: string | null;
  file_format: string | null;
  featured: number;
}

const CATEGORIES = ['all', 'psd_actions', 'excel_sheets', 'ai_agents', 'templates', 'software_license'];

export default function ShopCatalogClient({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'all'
  );
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  const [items, setItems] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ category, page: '1', limit: '12' });
    if (appliedSearch.trim()) {
      params.set('search', appliedSearch.trim());
    }

    fetch(`/api/products?${params.toString()}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) {
          setItems([]);
          setError(data.error || 'Shop catalog is temporarily unavailable until Hostinger MySQL is connected.');
          return;
        }
        setError(null);
        setItems(Array.isArray(data.items) ? data.items : []);
      })
      .catch(() => {
        if (!cancelled) {
          setItems([]);
          setError('Network error while connecting to the shop catalog.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, appliedSearch, retryKey]);

  const handleCategoryChange = (next: string) => {
    if (next === category) return;
    setLoading(true);
    setError(null);
    setCategory(next);
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryKey((k) => k + 1);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#0B1222] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                {PRODUCT_CATEGORY_LABELS[cat] || cat}
              </button>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setLoading(true);
            setError(null);
            setAppliedSearch(searchInput);
          }}
          className="flex w-full max-w-sm items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search PSDs, sheets, licenses..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4338CA] transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {loading && <LoadingSkeletonGrid count={6} tone="light" />}

      {!loading && error && (
        <ErrorStateCard
          title="Database connection required"
          message={error}
          onRetry={handleRetry}
          tone="light"
        />
      )}

      {!loading && !error && items.length === 0 && (
        <EmptyStateCard
          title="No published products yet"
          description="Once products are published in your Hostinger MySQL database with Cloudflare R2 preview URLs, they will appear here automatically."
          tone="light"
        />
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-44 w-full bg-slate-100 flex items-center justify-center overflow-hidden">
                {product.image_url ? (
                  // Dynamic R2 public URL rendered directly to support any bucket hostname
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image_url}
                    alt={product.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Package className="h-10 w-10 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4F46E5] mb-1.5">
                  {PRODUCT_CATEGORY_LABELS[product.category] || product.category}
                  {product.file_format ? ` · ${product.file_format}` : ''}
                </p>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">{product.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-2">{product.short_description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-slate-900 tabular-nums">
                      ₹{Number(product.price).toFixed(0)}
                    </span>
                    {product.compare_price && Number(product.compare_price) > Number(product.price) && (
                      <span className="text-xs text-slate-400 line-through tabular-nums">
                        ₹{Number(product.compare_price).toFixed(0)}
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/shop/${product.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#F97316] hover:text-[#EA580C]"
                  >
                    Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
