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
import { FadeUp, StaggerGrid, StaggerItem } from '@/components/MotionPrimitives';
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
  title: 'DreamPixel Technology — Digital Agency, Free Tools & Software',
  description: SITE_CONFIG.subheadline,
};

const SERVICE_ICONS = [Megaphone, Code2, Bot, Database];

export default function HomePage() {
  const featuredApp = PRO_APPS[0];

  return (
    <>
      {/* 01. Clean Editorial Light Hero */}
      <section className="relative bg-white border-b border-slate-200 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
                DreamPixel Technology · India
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#0C1A33] leading-[1.08]">
                {SITE_CONFIG.tagline}
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                {SITE_CONFIG.subheadline}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0C1A33] transition-colors hover:border-[#0C1A33] hover:bg-slate-50"
                >
                  Use Free Tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6 border-t border-slate-200 pt-6 max-w-lg">
                <div>
                  <p className="text-2xl font-extrabold text-[#0C1A33] tabular-nums">4</p>
                  <p className="text-xs text-slate-500 mt-0.5">Core Services</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#0C1A33] tabular-nums">5</p>
                  <p className="text-xs text-slate-500 mt-0.5">Free Online Tools</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#0C1A33] tabular-nums">24h</p>
                  <p className="text-xs text-slate-500 mt-0.5">Support Reply</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroShowcase3D />
            </div>
          </div>
        </div>
      </section>

      {/* 02. Core Services */}
      <section className="bg-[#F7F8FA] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <FadeUp className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316] mb-2">
                01. Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1A33]">
                Websites, marketing &amp; automation focused on real results
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C1A33] hover:text-[#F97316] transition-colors shrink-0"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {AGENCY_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Code2;
              return (
                <StaggerItem key={service.id}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 transition-shadow duration-200 hover:shadow-[0_12px_32px_-16px_rgba(12,26,51,0.14)] flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F97316] ring-1 ring-orange-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {service.index}.
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0C1A33]">{service.title}</h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 flex-1">
                      {service.summary}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
                      <span className="text-xs font-medium text-slate-500">{service.timeline}</span>
                      <Link
                        href={`/contact?service=${service.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#F97316] hover:text-[#EA580C]"
                      >
                        Get Quote
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 03. What We Offer — Clean 4-column editorial strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <FadeUp className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316] mb-2">
              02. One Ecosystem
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1A33]">
              Everything you need to work faster and grow online
            </h2>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_STEPS.map((step) => (
              <StaggerItem key={step.index}>
                <div className="h-full border-t-2 border-slate-200 pt-6 flex flex-col transition-colors hover:border-[#F97316]">
                  <span className="font-mono text-xs font-bold text-[#F97316] mb-3">
                    {step.index}.
                  </span>
                  <h3 className="text-lg font-bold text-[#0C1A33]">{step.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                  <Link
                    href={step.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C1A33] hover:text-[#F97316] transition-colors"
                  >
                    {step.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 04. Free Online Tools + Live Pro Software */}
      <section className="bg-[#F7F8FA] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <FadeUp className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316] mb-2">
                  03. Free Tools
                </p>
                <h2 className="text-3xl font-extrabold text-[#0C1A33]">
                  Simple tools built for everyday Indian tasks
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600">
                  Open and use instantly—no login required and all files stay private on your own device.
                </p>
              </div>

              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
                {TOOL_SHELLS.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#FFF7ED]/50"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <Wrench className="h-4 w-4 text-[#F97316] mt-1 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-[#0C1A33] group-hover:text-[#F97316] transition-colors truncate">
                          {tool.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {tool.category} · {tool.pricingLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#F97316]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6">
              <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_32px_-16px_rgba(12,26,51,0.12)]">
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <Image
                    src="/images/app-idcard-preview.webp"
                    alt="Bulk Hindi and English ID Card Maker software preview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-[0.16em] text-[#F97316]">
                      {featuredApp.statusLabel}
                    </span>
                    <span className="font-mono text-slate-500">{featuredApp.subdomain}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0C1A33]">{featuredApp.name}</h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{featuredApp.tagline}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {featuredApp.externalUrl && (
                      <a
                        href={featuredApp.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0C1A33] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172A4F] transition-colors"
                      >
                        Launch App
                        <ExternalLink className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      href="/apps"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0C1A33] hover:border-[#0C1A33] transition-colors"
                    >
                      All Software
                    </Link>
                  </div>
                </div>
              </article>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 05. Digital Shop */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <FadeUp className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <Image
                  src="/images/shop-psd-pack.webp"
                  alt="Digital design templates and workflow sheets showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.08} className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316] mb-2">
                  04. Digital Shop
                </p>
                <h2 className="text-3xl font-extrabold text-[#0C1A33]">
                  Ready-made templates &amp; packs that save hours
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                  Verified PSD designs, Excel trackers, AI prompt kits, and software licenses with quick checkout.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SHOP_PREVIEW_COLLECTIONS.map((col) => (
                  <Link
                    key={col.category}
                    href={`/shop?category=${col.category}`}
                    className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-4 transition-colors hover:border-[#F97316] hover:bg-white"
                  >
                    <h3 className="text-sm font-bold text-[#0C1A33]">{col.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{col.description}</p>
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0C1A33] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172A4F] transition-colors"
                >
                  Browse Shop
                  <ArrowRight className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Protected UPI, Cards &amp; NetBanking
                </span>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 06. Client Results & Process */}
      <section className="bg-[#F7F8FA] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-20">
          <div>
            <FadeUp>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316] mb-2">
                05. Client Results
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1A33] mb-10">
                Built for practical business growth
              </h2>
            </FadeUp>

            <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {CASE_STUDIES.map((cs) => (
                <StaggerItem key={cs.index}>
                  <article className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={cs.image}
                        alt={cs.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        loading="lazy"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="font-mono text-xs text-slate-500 mb-1.5">
                        {cs.index}. · {cs.scope}
                      </p>
                      <h3 className="text-xl font-extrabold text-[#0C1A33]">{cs.metric}</h3>
                      <p className="mt-1 text-sm font-semibold text-[#F97316]">{cs.client}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{cs.detail}</p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <div className="border-t border-slate-200 pt-14">
            <FadeUp>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A33] mb-8">How we work with you</h2>
            </FadeUp>
            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <StaggerItem key={step.index}>
                  <div className="h-full rounded-xl border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between text-xs font-mono mb-3">
                      <span className="font-bold text-[#F97316]">{step.index}.</span>
                      <span className="text-slate-500">{step.duration}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0C1A33]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 07. Crisp Bottom CTA Band */}
      <section className="bg-white">
        <FadeUp className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Ready to grow?
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1A33]">
            Let&apos;s build a website, campaign, or tool that brings customers
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
            Tell us what you have in mind and get a straightforward timeline and honest quote.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C]"
            >
              Send Project Inquiry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0C1A33] transition-colors hover:border-[#0C1A33]"
            >
              Chat on WhatsApp
            </a>
          </div>
        </FadeUp>
      </section>
    </>
  );
}
