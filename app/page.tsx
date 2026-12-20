import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Database,
  ExternalLink,
  Megaphone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import HeroShowcase3D from '@/components/HeroShowcase3D';
import TiltCard from '@/components/TiltCard';
import {
  AGENCY_SERVICES,
  CASE_STUDIES,
  ECOSYSTEM_STEPS,
  PROCESS_STEPS,
  PRO_APPS,
  SHOP_PREVIEW_COLLECTIONS,
  SITE_CONFIG,
  TOOL_SHELLS,
  getWhatsAppUrl,
} from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'DreamPixel Technology — Digital Agency, Tools & Software Systems',
  description: SITE_CONFIG.subheadline,
};

const SERVICE_ICONS = [Megaphone, Code2, Bot, Database];

export default function HomePage() {
  const featuredApp = PRO_APPS[0];

  return (
    <>
      {/* 01. Authority Hero */}
      <section className="bg-obsidian-grid relative border-b border-slate-800/80 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06B6D4]">
                Digital Systems Studio · India
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08]">
                {SITE_CONFIG.tagline}
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                {SITE_CONFIG.subheadline}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#EA580C]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1222] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:text-white"
                >
                  Explore Tools Hub
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-slate-800/90 pt-6 max-w-xl">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white tabular-nums">4</p>
                  <p className="text-xs text-slate-400">Core Agency Disciplines</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white tabular-nums">5</p>
                  <p className="text-xs text-slate-400">Utility Tool Shells</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white tabular-nums">2</p>
                  <p className="text-xs text-slate-400">Indian Payment Gateways</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroShowcase3D />
            </div>
          </div>
        </div>
      </section>

      {/* 02. Core Services Preview */}
      <section className="bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316] mb-2">
                01. Core Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Engineering &amp; growth built for measurable revenue
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] shrink-0"
            >
              View full service matrix
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {AGENCY_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Code2;
              return (
                <TiltCard key={service.id} maxTilt={3.5}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1222] text-[#F97316]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {service.index}.
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 flex-1">
                      {service.summary}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs sm:text-sm">
                      <span className="font-mono text-slate-500">{service.timeline}</span>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 font-semibold text-[#F97316] hover:text-[#EA580C]"
                      >
                        Discuss Scope
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03. Ecosystem Flow Visual */}
      <section className="bg-[#060A14] text-white border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-2">
              02. Connected Ecosystem
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              One platform connecting utility traffic, digital goods, SaaS &amp; agency growth
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-xl border border-slate-800 bg-[#0B1222] p-6 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-[#F97316] mb-3">
                  {step.index}.
                </span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
                <Link
                  href={step.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4] hover:text-white transition-colors"
                >
                  {step.linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Tools Hub Preview + Live Subdomain App Spotlight */}
      <section className="bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F46E5] mb-2">
                  03. Utility Tools Hub
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  High-intent browser utility shells built for Indian workflows
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600">
                  Clean SEO-structured workspace routes ready to mount client-side engines with zero database bloat.
                </p>
              </div>

              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
                {TOOL_SHELLS.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <Wrench className="h-4 w-4 text-[#F97316] mt-1 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                          {tool.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {tool.category} · {tool.pricingLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <TiltCard maxTilt={3}>
                <article className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1222] text-white shadow-lg">
                  <div className="relative aspect-[4/3] w-full bg-[#060A14]">
                    <Image
                      src="/images/app-idcard-preview.webp"
                      alt="Bulk Hindi and English ID Card Maker software preview"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono uppercase tracking-wider text-[#06B6D4]">
                        {featuredApp.statusLabel}
                      </span>
                      <span className="font-mono text-slate-400">{featuredApp.subdomain}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{featuredApp.name}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{featuredApp.tagline}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {featuredApp.externalUrl && (
                        <a
                          href={featuredApp.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
                        >
                          Launch App
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      <Link
                        href="/apps"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                      >
                        See All Pro Apps
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Digital Shop Preview */}
      <section className="bg-white text-slate-900 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <Image
                  src="/images/shop-psd-pack.webp"
                  alt="Digital design templates and workflow sheets showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316] mb-2">
                  04. Digital Shop
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  Ready-to-deploy digital assets backed by server-verified checkout
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                  Live products load strictly from Hostinger MySQL with preview images hosted on Cloudflare R2 zero-egress storage.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SHOP_PREVIEW_COLLECTIONS.map((col) => (
                  <Link
                    key={col.category}
                    href={`/shop?category=${col.category}`}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#4F46E5] hover:bg-white"
                  >
                    <h3 className="text-sm font-bold text-slate-900">{col.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{col.description}</p>
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1222] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
                >
                  Open Live Shop Catalog
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Razorpay &amp; Cashfree HMAC verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Selected Impact Case Studies & Process */}
      <section className="bg-[#060A14] text-white border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4] mb-2">
              05. Selected Outcomes
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-10">
              Built for practical business growth
            </h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {CASE_STUDIES.map((cs) => (
                <article
                  key={cs.index}
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1222]"
                >
                  <div className="relative aspect-[16/9] w-full bg-slate-900">
                    <Image
                      src={cs.image}
                      alt={cs.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-xs text-slate-400 mb-1.5">
                      {cs.index}. · {cs.scope}
                    </p>
                    <h3 className="text-xl font-bold text-white">{cs.metric}</h3>
                    <p className="mt-1 text-sm font-medium text-[#F97316]">{cs.client}</p>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">{cs.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">How we execute</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div key={step.index} className="rounded-xl border border-slate-800 bg-[#0B1222] p-6">
                  <div className="flex items-center justify-between text-xs font-mono mb-3">
                    <span className="text-[#F97316]">{step.index}.</span>
                    <span className="text-slate-400">{step.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. Bottom Agency CTA */}
      <section className="bg-[#F8FAFC] text-slate-900">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316] mb-3">
            Ready to launch?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Let&apos;s architect your website, funnel, or software system
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Share your project goals for a clear engineering scope, timeline, and transparent quote.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
            >
              Send Project Inquiry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-slate-500 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
