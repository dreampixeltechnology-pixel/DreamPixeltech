import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Refund and cancellation policy for DreamPixel Technology digital downloads, licenses, and agency services.',
};

export default function RefundPolicyPage() {
  return (
    <article className="bg-[#F8FAFC] text-slate-900 py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Refund &amp; Cancellation Policy</h1>
        <p className="text-sm text-slate-500">Applicable to orders on {SITE_CONFIG.domain}</p>
        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">1. Digital Downloads &amp; License Keys</h2>
          <p>
            Because digital templates, Excel sheets, and software license keys are delivered immediately upon verified payment, completed downloads are generally non-refundable. However, if you experience a duplicate payment or a broken file/license activation defect, we will replace the asset or process a full refund within 5–7 business days.
          </p>
          <h2 className="text-xl font-bold text-slate-900">2. Agency Service Projects</h2>
          <p>
            Milestone deposits cover reserved engineering and discovery time. Cancellations prior to work commencement are eligible for refund minus payment gateway processing charges.
          </p>
          <h2 className="text-xl font-bold text-slate-900">3. Support Desk</h2>
          <p>
            Send your order number to{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#4F46E5] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            for resolution.
          </p>
        </section>
      </div>
    </article>
  );
}
