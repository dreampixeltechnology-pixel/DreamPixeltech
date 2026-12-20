import type { Metadata } from 'next';
import CheckoutClient from '@/components/CheckoutClient';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Server-verified digital product checkout supporting Razorpay and Cashfree.',
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-[70vh]">
      <section className="bg-obsidian-grid border-b border-slate-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-2">
            Secure Checkout
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Complete your digital order
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <CheckoutClient initialProductSlug={resolved.product || ''} />
      </section>
    </div>
  );
}
