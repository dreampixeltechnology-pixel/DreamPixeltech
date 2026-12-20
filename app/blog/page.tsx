import type { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';

export const metadata: Metadata = {
  title: 'Guides, Tutorials & Blog',
  description:
    'Practical digital marketing guides, CSC & cyber café workflows, Sarkari form tips, and web automation tutorials.',
};

export default function BlogPage() {
  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-[70vh]">
      <section className="bg-obsidian-grid border-b border-slate-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-3">
            DreamPixel Knowledge Hub
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Guides, CSC Tricks &amp; Digital Growth Notes
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300 leading-relaxed">
            Published articles load directly from Hostinger MySQL with optimized Cloudflare R2 thumbnails.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BlogIndexClient />
      </section>
    </div>
  );
}
