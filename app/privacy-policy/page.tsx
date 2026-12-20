import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How DreamPixel Technology handles inquiries, accounts, browser tools, and media uploads.',
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-[#F8FAFC] text-slate-900 py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="text-sm text-slate-500">Effective for {SITE_CONFIG.domain}</p>
        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
          <p>
            When you submit a project inquiry, create an account, or purchase a digital product, we collect only the details necessary to fulfill your request (name, email, phone number, and order details) stored securely on our servers.
          </p>
          <h2 className="text-xl font-bold text-slate-900">2. Online Utility Tools</h2>
          <p>
            Our utility tools (including CV Maker, Unicode-to-KrutiDev, Image Converter, Biodata Maker, and Exam Photo Resizer) are built to process your files directly on your device so personal information stays private.
          </p>
          <h2 className="text-xl font-bold text-slate-900">3. Payments &amp; Media Storage</h2>
          <p>
            Card and UPI details are processed securely by our authorized payment partners and never touch our servers. Uploaded product and article images are optimized and stored securely for fast delivery.
          </p>
          <h2 className="text-xl font-bold text-slate-900">4. Contact</h2>
          <p>
            For data deletion or privacy requests, email us at{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#EA580C] underline">
              {SITE_CONFIG.email}
            </a>.
          </p>
        </section>
      </div>
    </article>
  );
}
