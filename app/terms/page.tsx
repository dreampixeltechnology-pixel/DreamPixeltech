import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing use of DreamPixel Technology websites, digital packs, and software licenses.',
};

export default function TermsPage() {
  return (
    <article className="bg-[#F8FAFC] text-slate-900 py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
        <p className="text-sm text-slate-500">Applies to {SITE_CONFIG.domain} and authorized subdomains</p>
        <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">1. Digital Products &amp; Licensing</h2>
          <p>
            Digital downloads (PSD packs, Excel sheets, AI kits, templates) and subdomain software license keys (such as Bulk ID Card Maker) are granted for authorized business or studio use only. Unauthorized redistribution or reselling of source packs or license keys is prohibited.
          </p>
          <h2 className="text-xl font-bold text-slate-900">2. Agency Engagements</h2>
          <p>
            Custom website development, marketing retainers, and automation builds follow written project scopes, milestone schedules, and payment terms agreed upon before kickoff.
          </p>
          <h2 className="text-xl font-bold text-slate-900">3. Vendor Uploads</h2>
          <p>
            Approved shopkeepers/vendors must upload only original or properly licensed assets and comply with file-type and size validation policies.
          </p>
        </section>
      </div>
    </article>
  );
}
