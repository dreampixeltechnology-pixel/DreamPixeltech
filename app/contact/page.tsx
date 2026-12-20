import type { Metadata } from 'next';
import { Mail, MessageSquare } from 'lucide-react';
import InquiryForm from '@/components/InquiryForm';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact & Project Inquiry',
  description: 'Start a website, digital marketing, AI automation, or software licensing project with DreamPixel Technology.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <div className="bg-white text-[#0C1A33] min-h-[75vh]">
      <section className="bg-[#F7F8FA] border-b border-slate-200 text-[#0C1A33]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Start a Conversation
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#0C1A33]">
            Book a project consultation
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Tell us about your website, campaign, automation workflow, or bulk software licensing requirements.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <InquiryForm defaultService={resolved.service || 'website_development'} />
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Direct Channels</h2>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-[#F97316] transition-colors"
              >
                <Mail className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Email Desk</p>
                  <p className="text-sm text-slate-600 break-all">{SITE_CONFIG.email}</p>
                </div>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-[#15803D] transition-colors"
              >
                <MessageSquare className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">WhatsApp Support</p>
                  <p className="text-sm text-slate-600">Fast response for active inquiries &amp; license setup</p>
                </div>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
