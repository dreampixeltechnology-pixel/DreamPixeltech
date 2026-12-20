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
          setError(data.error || 'Our shop catalog is temporarily refreshing. Please try again in a moment.');
          return;
        }
        setError(null);
        setItems(Array.isArray(data.items) ? data.items : []);
      })
      .catch(() => {
        if (!cancelled) {
          setItems([]);
          setError('Could not load products right now. Please check your internet connection.');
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
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-150 ${
                  active
                    ? 'bg-[#0C1A33] text-white shadow-sm'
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
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0C1A33] placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#0C1A33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#172A4F] transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {loading && <LoadingSkeletonGrid count={6} tone="light" />}

      {!loading && error && (
        <ErrorStateCard
          title="Store temporarily refreshing"
          message={error}
          onRetry={handleRetry}
          tone="light"
        />
      )}

      {!loading && !error && items.length === 0 && (
        <EmptyStateCard
          title="New packs arriving soon"
          description="We are updating our latest templates, Excel sheets, and software licenses. Check back shortly or contact us on WhatsApp."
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
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F97316] mb-1.5">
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
