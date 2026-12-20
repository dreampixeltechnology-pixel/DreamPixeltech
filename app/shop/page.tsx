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
    <div className="bg-[#F8FAFC] text-slate-900 min-h-[70vh]">
      <section className="bg-obsidian-grid border-b border-slate-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316] mb-3">
            Digital Marketplace
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Digital Shop &amp; Software Licenses
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300 leading-relaxed">
            Strict database-backed catalog reading live products from Hostinger MySQL with Cloudflare R2 preview images.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ShopCatalogClient initialCategory={resolved.category || 'all'} />
      </section>
    </div>
  );
}
