import type { Metadata } from 'next';
import Link from 'next/link';
import type { RowDataPacket } from 'mysql2/promise';
import { ArrowLeft, Clock } from 'lucide-react';
import { DatabaseUnavailableError, dbQuery } from '@/lib/db';
import { isValidSlug } from '@/lib/validation';
import { BLOG_CATEGORY_LABELS } from '@/lib/site-data';

interface BlogDetailRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  thumbnail_url: string | null;
  meta_title: string;
  meta_description: string;
  read_time_minutes: number;
  published_at: Date | null;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug.replace(/-/g, ' '),
    description: 'Read practical tutorials and guides from DreamPixel Technology.',
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return (
      <section className="bg-[#F8FAFC] py-20 px-4">
        <div className="max-w-xl mx-auto text-center rounded-2xl border border-slate-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-slate-900">Invalid article URL</h1>
          <Link href="/blog" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Blog
          </Link>
        </div>
      </section>
    );
  }

  let post: BlogDetailRow | null = null;
  let dbError: string | null = null;

  try {
    const rows = await dbQuery<BlogDetailRow[]>(
      `SELECT id, slug, title, excerpt, content, category, thumbnail_url, meta_title,
              meta_description, read_time_minutes, published_at
       FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1`,
      [slug]
    );
    post = rows[0] ?? null;
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      dbError = err.message;
    } else {
      dbError = 'Unable to load this article right now. Please try again in a moment.';
    }
  }

  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-[70vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Blog
        </Link>

        {dbError && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
            <h1 className="text-xl font-bold text-slate-900">Guides temporarily refreshing</h1>
            <p className="mt-2 text-sm text-slate-700">{dbError}</p>
          </div>
        )}

        {!dbError && !post && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h1 className="text-2xl font-bold text-slate-900">Article not found</h1>
            <p className="mt-2 text-sm text-slate-600">This guide is not currently available.</p>
          </div>
        )}

        {post && (
          <article className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            {post.thumbnail_url && (
              <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.thumbnail_url}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="p-6 sm:p-10 space-y-5">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="font-semibold uppercase tracking-wider text-[#F97316]">
                  {BLOG_CATEGORY_LABELS[post.category] || post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.read_time_minutes} min read
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">{post.title}</h1>
              <p className="text-base text-slate-600 leading-relaxed">{post.excerpt}</p>
              <div className="border-t border-slate-200 pt-6 text-slate-800 whitespace-pre-line leading-relaxed text-[15px]">
                {post.content}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
