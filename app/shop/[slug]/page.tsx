import type { Metadata } from 'next';
import Link from 'next/link';
import type { RowDataPacket } from 'mysql2/promise';
import { ArrowLeft, ArrowRight, Package, ShieldCheck } from 'lucide-react';
import { DatabaseUnavailableError, dbQuery } from '@/lib/db';
import { isValidSlug } from '@/lib/validation';
import { PRODUCT_CATEGORY_LABELS } from '@/lib/site-data';

interface ProductDetailRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  description: string | null;
  category: string;
  price: string;
  compare_price: string | null;
  image_url: string | null;
  file_format: string | null;
  app_slug: string | null;
  license_credits: number;
  license_duration_days: number;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Product: ${slug}`,
    description: 'View digital product specifications and server-verified checkout details.',
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return (
      <section className="bg-[#F8FAFC] py-20 px-4">
        <div className="max-w-xl mx-auto text-center rounded-2xl border border-slate-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-slate-900">Invalid product URL</h1>
          <Link href="/shop" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Shop
          </Link>
        </div>
      </section>
    );
  }

  let product: ProductDetailRow | null = null;
  let dbError: string | null = null;

  try {
    const rows = await dbQuery<ProductDetailRow[]>(
      `SELECT id, slug, title, short_description, description, category, price, compare_price,
              image_url, file_format, app_slug, license_credits, license_duration_days
       FROM products WHERE slug = ? AND status = 'published' LIMIT 1`,
      [slug]
    );
    product = rows[0] ?? null;
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      dbError = err.message;
    } else {
      dbError = 'Unable to load product record from MySQL right now.';
    }
  }

  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-[70vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Digital Shop
        </Link>

        {dbError && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
            <h1 className="text-xl font-bold text-slate-900">Database connection required</h1>
            <p className="mt-2 text-sm text-slate-700">{dbError}</p>
          </div>
        )}

        {!dbError && !product && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
            <p className="mt-2 text-sm text-slate-600">This item is not currently published in the shop database.</p>
          </div>
        )}

        {product && (
          <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center aspect-[4/3]">
              {product.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.image_url}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Package className="h-12 w-12 text-slate-400" aria-hidden="true" />
              )}
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4F46E5] mb-2">
                {PRODUCT_CATEGORY_LABELS[product.category] || product.category}
                {product.file_format ? ` · ${product.file_format}` : ''}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{product.title}</h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.description || product.short_description}
              </p>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-slate-900 tabular-nums">
                  ₹{Number(product.price).toFixed(0)}
                </span>
                {product.compare_price && Number(product.compare_price) > Number(product.price) && (
                  <span className="text-base text-slate-400 line-through tabular-nums">
                    ₹{Number(product.compare_price).toFixed(0)}
                  </span>
                )}
              </div>

              {product.app_slug && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
                  Includes license key for <strong>{product.app_slug}</strong> ({product.license_credits} credits · {product.license_duration_days} days).
                </div>
              )}

              <div className="mt-auto pt-6 space-y-3">
                <Link
                  href={`/checkout?product=${encodeURIComponent(product.slug)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Server-verified payment via Razorpay or Cashfree
                </p>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
