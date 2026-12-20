import type { Metadata } from 'next';
import ShopCatalogClient from '@/components/ShopCatalogClient';

export const metadata: Metadata = {
  title: 'Digital Goods Shop',
  description:
    'Browse verified PSD templates, Photoshop actions, Excel business sheets, AI automation kits, and software license keys.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <div className="bg-white text-[#0C1A33] min-h-[70vh]">
      <section className="bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Digital Marketplace
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#0C1A33]">
            Digital Shop &amp; Software Licenses
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 leading-relaxed">
            Ready-to-use PSD packs, Excel trackers, automation kits, and instant software license keys.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ShopCatalogClient initialCategory={resolved.category || 'all'} />
      </section>
    </div>
  );
}
