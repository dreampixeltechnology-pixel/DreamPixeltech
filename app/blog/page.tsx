import type { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';

export const metadata: Metadata = {
  title: 'Guides, Tutorials & Blog',
  description:
    'Practical digital marketing guides, CSC & cyber café workflows, Sarkari form tips, and web automation tutorials.',
};

export default function BlogPage() {
  return (
    <div className="bg-white text-[#0C1A33] min-h-[70vh]">
      <section className="bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            DreamPixel Knowledge Hub
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#0C1A33]">
            Guides, CSC Tricks &amp; Digital Growth Notes
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 leading-relaxed">
            Practical guides for business owners, designers, students, and cyber café operators.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BlogIndexClient />
      </section>
    </div>
  );
}
