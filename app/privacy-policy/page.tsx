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
            When you submit an agency inquiry, create an account, or purchase a digital product, we collect only the details necessary to fulfill your request (name, email, phone number, and order metadata) stored inside our Hostinger MySQL database.
          </p>
          <h2 className="text-xl font-bold text-slate-900">2. Browser-Based Utility Tools</h2>
          <p>
            Planned utility tools (including CV Maker, Unicode-to-KrutiDev, Image Converter, Biodata Maker, and Exam Photo Resizer) are engineered to process user documents locally inside your browser with zero permanent database storage of personal files.
          </p>
          <h2 className="text-xl font-bold text-slate-900">3. Payments &amp; Media Storage</h2>
          <p>
            Card and UPI credentials are handled directly by Razorpay or Cashfree and never touch our servers. Dynamic product and blog images are compressed and stored in Cloudflare R2 object storage.
          </p>
          <h2 className="text-xl font-bold text-slate-900">4. Contact</h2>
          <p>
            For data deletion or privacy requests, email us at{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#4F46E5] underline">
              {SITE_CONFIG.email}
            </a>.
          </p>
        </section>
      </div>
    </article>
  );
}
