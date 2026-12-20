'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Search } from 'lucide-react';
import { EmptyStateCard, ErrorStateCard, LoadingSkeletonGrid } from '@/components/StateViews';
import { BLOG_CATEGORY_LABELS } from '@/lib/site-data';

interface BlogPostItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  thumbnail_url: string | null;
  read_time_minutes: number;
  published_at: string | null;
}

const CATEGORIES = ['all', 'digital_marketing', 'csc_cyber', 'sarkari_jobs', 'tutorials'];

export default function BlogIndexClient() {
  const [category, setCategory] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ category, page: '1', limit: '9' });
    if (appliedSearch.trim()) params.set('search', appliedSearch.trim());

    fetch(`/api/blogs?${params.toString()}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) {
          setPosts([]);
          setError(data.error || 'Articles are temporarily unavailable. Please try again shortly.');
          return;
        }
        setError(null);
        setPosts(Array.isArray(data.items) ? data.items : []);
      })
      .catch(() => {
        if (!cancelled) {
          setPosts([]);
          setError('Could not load articles right now. Please check your internet connection.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, appliedSearch, retryKey]);

  const handleCategory = (next: string) => {
    if (next === category) return;
    setLoading(true);
    setError(null);
    setCategory(next);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-150 ${
                category === cat
                  ? 'bg-[#0C1A33] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {BLOG_CATEGORY_LABELS[cat] || cat}
            </button>
          ))}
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
              placeholder="Search tutorials & guides..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0C1A33] placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#0C1A33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#172A4F]"
          >
            Search
          </button>
        </form>
      </div>

      {loading && <LoadingSkeletonGrid count={6} tone="light" />}

      {!loading && error && (
        <ErrorStateCard
          title="Guides temporarily refreshing"
          message={error}
          onRetry={() => {
            setLoading(true);
            setError(null);
            setRetryKey((k) => k + 1);
          }}
          tone="light"
        />
      )}

      {!loading && !error && posts.length === 0 && (
        <EmptyStateCard
          title="Fresh guides coming soon"
          description="We are preparing practical tutorials on digital growth, CSC workflows, and exam tips. Check back shortly."
          tone="light"
        />
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="h-44 w-full bg-slate-100 flex items-center justify-center overflow-hidden">
                {post.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.thumbnail_url}
                    alt={post.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <BookOpen className="h-9 w-9 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-semibold uppercase tracking-wider text-[#F97316]">
                    {BLOG_CATEGORY_LABELS[post.category] || post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.read_time_minutes} min
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-3">{post.excerpt}</p>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#F97316] hover:text-[#EA580C]"
                  >
                    Read Guide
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
