import type { Metadata } from 'next';
import CheckoutClient from '@/components/CheckoutClient';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Fast and secure checkout using UPI, cards, wallets, or NetBanking.',
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <div className="bg-white text-[#0C1A33] min-h-[70vh]">
      <section className="bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-2">
            Secure Checkout
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0C1A33]">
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
