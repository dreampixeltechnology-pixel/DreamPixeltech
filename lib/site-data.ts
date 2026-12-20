export interface AgencyService {
  index: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  timeline: string;
}

export interface ToolShellDef {
  slug: string;
  title: string;
  category: string;
  pricingLabel: string;
  tagline: string;
  description: string;
  workflowSteps: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export interface ProAppDef {
  slug: string;
  name: string;
  subdomain: string;
  statusLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  planNote: string;
  externalUrl: string | null;
  image?: string;
}

export const SITE_CONFIG = {
  name: 'DreamPixel Technology',
  shortName: 'Dream Pixel',
  domain: 'dreampixeltechnology.in',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://dreampixeltechnology.in',
  email: 'dreampixeltechnology@gmail.com',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919999999999').replace(/[^\d]/g, ''),
  whatsappPrefill: 'Hi DreamPixel Technology, I would like to discuss a digital project.',
  tagline: 'We Build Digital Systems That Bring Real Customers',
  subheadline:
    'Web development, performance marketing, AI automation, digital packs, and license-ready business software built for Indian founders, CSC operators, and growing teams.',
};

export function getWhatsAppUrl(message?: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message || SITE_CONFIG.whatsappPrefill
  )}`;
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    index: '01',
    id: 'digital_marketing',
    title: 'Digital Marketing & Local Growth',
    shortTitle: 'Digital Marketing',
    summary:
      'Targeted Meta Ads, Google Search campaigns, Local SEO, and WhatsApp lead funnels structured around real cost-per-lead instead of vanity impressions.',
    deliverables: [
      'Meta & Google Ads setup with conversion tracking',
      'Google Business Profile & regional SEO architecture',
      'Landing page split testing & WhatsApp routing',
      'Weekly plain-English ROI reporting',
    ],
    outcome: 'Predictable inbound enquiries from your service city or pan-India market.',
    timeline: 'Launch in 7–10 days',
  },
  {
    index: '02',
    id: 'website_development',
    title: 'Website & Storefront Development',
    shortTitle: 'Web Development',
    summary:
      'Mobile-first Next.js business websites, high-converting service funnels, and MySQL-backed e-commerce storefronts tuned for Indian 4G/5G speeds.',
    deliverables: [
      'Custom Next.js App Router architecture with technical SEO',
      'Razorpay & Cashfree payment gateway integration',
      'Hostinger MySQL & Cloudflare R2 zero-egress media pipeline',
      'Admin panel, inquiry routing, and Core Web Vitals tuning',
    ],
    outcome: 'Fast, credible web presence engineered to convert mobile traffic into paid leads.',
    timeline: '2–4 weeks delivery',
  },
  {
    index: '03',
    id: 'ai_automation',
    title: 'AI Agents & Workflow Automation',
    shortTitle: 'AI & Automation',
    summary:
      'Automated WhatsApp enquiry responders, invoice generation pipelines, lead-sheet syncs, and custom document processors that save hours every day.',
    deliverables: [
      'WhatsApp Business & CRM lead auto-qualification flows',
      'Automated order fulfillment & license key delivery',
      'Google Sheets, email & webhook operational automations',
      'Custom AI knowledge assistants for customer support',
    ],
    outcome: 'Faster response times and repeatable operations without growing manual headcount.',
    timeline: '1–3 weeks build',
  },
  {
    index: '04',
    id: 'data_entry',
    title: 'Data Entry & Remote Operations',
    shortTitle: 'Data & Remote Ops',
    summary:
      'Reliable back-office cataloging, school/college bulk ID data formatting, Excel automation cleanup, and ongoing website content management.',
    deliverables: [
      'Structured Excel cleaning for bulk ID card & exam batches',
      'E-commerce SKU uploading, metadata tagging & image prep',
      'Bilingual Hindi/English document typing & formatting',
      'Ongoing monthly retainer support for agencies & institutions',
    ],
    outcome: 'Clean, validated operational data ready for print, import, or marketing campaigns.',
    timeline: 'Ongoing or per-batch',
  },
];

export const ECOSYSTEM_STEPS = [
  {
    index: '01',
    title: 'Free & ₹5 Utility Tools',
    description:
      'High-intent Indian job seekers, students, and cyber café operators discover DreamPixel through fast everyday utilities.',
    href: '/tools',
    linkLabel: 'Explore Tools Hub',
  },
  {
    index: '02',
    title: 'Digital Products Shop',
    description:
      'Designers and CSC operators buy verified PSD templates, Photoshop actions, Excel packs, and ready automation kits.',
    href: '/shop',
    linkLabel: 'Browse Digital Shop',
  },
  {
    index: '03',
    title: 'Pro Subdomain Software',
    description:
      'Schools, printers, and studios activate Bulk ID Card Maker and future SaaS tools with one central license key.',
    href: '/apps',
    linkLabel: 'View Pro Software',
  },
  {
    index: '04',
    title: 'Agency Growth Systems',
    description:
      'Businesses scale with custom Next.js storefronts, Meta/Google Ads campaigns, AI workflows, and remote operations.',
    href: '/services',
    linkLabel: 'Partner With Us',
  },
];

export const TOOL_SHELLS: ToolShellDef[] = [
  {
    slug: 'cv-maker',
    title: 'Instant CV & Resume Maker',
    category: 'Career Utility',
    pricingLabel: '₹5 No-DB PDF Flow',
    tagline: 'Clean, ATS-ready Indian job resumes generated directly in your browser without storing personal data.',
    description:
      'Workspace shell prepared for the privacy-first CV Maker engine. Personal details stay strictly inside the visitor session—zero database storage required—with a planned ₹5 instant PDF export unlock via Razorpay/Cashfree.',
    workflowSteps: [
      { title: 'Select Resume Layout', detail: 'Choose from clean single-column fresher, experienced, or Sarkari bio formats.' },
      { title: 'Fill Profile Sections', detail: 'Enter education, skills, work experience, and optional passport photo locally.' },
      { title: '₹5 Instant PDF Export', detail: 'Server-verified payment unlocks high-resolution A4 print PDF download with zero account clutter.' },
    ],
    faqs: [
      {
        question: 'Does DreamPixel store my resume or phone number on the server?',
        answer: 'No. The upcoming CV Maker engine runs using a No-DB client-side PDF architecture so personal information stays on your device.',
      },
      {
        question: 'When will the PDF export engine go live?',
        answer: 'This route is the production-ready workspace shell. The interactive CV editor and payment unlock will mount inside the frame above in the next release.',
      },
      {
        question: 'Will it work smoothly on Android mobile browsers?',
        answer: 'Yes. The layout is designed mobile-first for Indian 4G/5G networks with instant preview and lightweight export.',
      },
    ],
    seoTitle: 'Online CV & Resume Maker (₹5 PDF Download)',
    seoDescription:
      'Create clean, ATS-friendly Indian resumes and CVs directly in your browser with zero database storage.',
  },
  {
    slug: 'unicode-krutidev',
    title: 'Unicode to KrutiDev Converter',
    category: 'Hindi Typing Utility',
    pricingLabel: 'Free Browser Tool',
    tagline: 'Fast, accurate Mangal Unicode to KrutiDev 010 conversion built for DTP operators, CSC centers, and exam typists.',
    description:
      'Workspace shell reserved for the dual-pane Unicode (Mangal) ↔ KrutiDev 010 converter engine with clipboard copy, matra accuracy rules, and Hindi print formatting.',
    workflowSteps: [
      { title: 'Paste Hindi Text', detail: 'Drop Unicode (Mangal) or KrutiDev 010 text into the source pane.' },
      { title: 'Instant Mapping Engine', detail: 'Local glyph conversion engine resolves half-characters and matra reordering automatically.' },
      { title: 'Copy for PageMaker / Corel', detail: 'One-click copy prepared for desktop publishing and printing press workflows.' },
    ],
    faqs: [
      {
        question: 'Will this converter work offline once loaded?',
        answer: 'Yes, the planned conversion logic executes purely in the browser without uploading your Hindi documents.',
      },
      {
        question: 'Which fonts will be supported?',
        answer: 'Phase 1 targets Mangal (Unicode) and KrutiDev 010, with Chanakya and DevLys planned afterward.',
      },
    ],
    seoTitle: 'Unicode to KrutiDev 010 Converter Online',
    seoDescription:
      'Convert Mangal Unicode Hindi text to KrutiDev 010 and back for DTP, printing press, and CSC work.',
  },
  {
    slug: 'image-converter',
    title: 'Image Format & WebP Converter',
    category: 'Media Utility',
    pricingLabel: 'Free Browser Tool',
    tagline: 'Convert JPG, PNG, and WebP assets locally in your browser with target quality controls and zero server uploads.',
    description:
      'Workspace shell designed to host the client-side image compression and format conversion engine for designers, e-commerce sellers, and bloggers.',
    workflowSteps: [
      { title: 'Drop Source Images', detail: 'Select single or batch JPG, PNG, or WebP files securely on-device.' },
      { title: 'Pick Output Format & Quality', detail: 'Target WebP, JPG, or PNG with clear file size reduction feedback.' },
      { title: 'Download Optimized Assets', detail: 'Export clean web-ready images without watermarks or server storage.' },
    ],
    faqs: [
      {
        question: 'Are my photos uploaded to DreamPixel servers?',
        answer: 'No. Browser-side conversion ensures your client photos and banners remain private on your device.',
      },
      {
        question: 'Why convert images to WebP?',
        answer: 'WebP typically reduces file weight by 30–60% over JPEG/PNG, dramatically improving load times on Indian mobile networks.',
      },
    ],
    seoTitle: 'Online JPG, PNG to WebP Image Converter',
    seoDescription:
      'Compress and convert images to WebP, JPG, or PNG right inside your browser with privacy-first speed.',
  },
  {
    slug: 'biodata-maker',
    title: 'Marriage & Personal Biodata Maker',
    category: 'Personal Utility',
    pricingLabel: 'Free Preview · ₹5 HD Export',
    tagline: 'Clean Hindi and English biodata layouts tailored for Indian families, ready to print or share on WhatsApp.',
    description:
      'Workspace shell prepared for the Biodata Maker mounting canvas, supporting structured personal, family, education, and contact sections with print-grade PDF export.',
    workflowSteps: [
      { title: 'Pick Cultural Frame', detail: 'Select minimal classic, bordered print, or modern clean two-column style.' },
      { title: 'Enter Family & Career Details', detail: 'Add optional photo and customize visible fields cleanly.' },
      { title: 'Export Print-Ready PDF', detail: 'Download crisp A4 PDF or WhatsApp-friendly image without registration.' },
    ],
    faqs: [
      {
        question: 'Can I make biodata in Hindi as well as English?',
        answer: 'Yes, the planned builder supports both English and Devanagari Hindi typography cleanly.',
      },
      {
        question: 'Is personal family data saved online?',
        answer: 'No. All biodata fields will remain purely in local browser memory during creation.',
      },
    ],
    seoTitle: 'Marriage Biodata Maker in Hindi & English',
    seoDescription: 'Design clean Indian marriage and personal biodata formats with instant PDF download.',
  },
  {
    slug: 'exam-photo-resizer',
    title: 'Sarkari Exam Photo & Signature Resizer',
    category: 'Sarkari Jobs Utility',
    pricingLabel: 'Free Browser Tool',
    tagline: 'Exact pixel dimensions and KB size targets for SSC, Railway, UPSSSC, Banking, and State PSC application uploads.',
    description:
      'Workspace shell for the Exam Photo & Signature Resizer tailored to Indian government portal specs—optional name/date strip on photo and exact KB compression.',
    workflowSteps: [
      { title: 'Choose Exam Preset', detail: 'Pick SSC, IBPS, Railway, or custom pixel/KB requirement.' },
      { title: 'Crop & Fit Locally', detail: 'Frame face or signature cleanly and optionally stamp photo date.' },
      { title: 'Download Exact KB File', detail: 'Save portal-ready JPEG meeting minimum and maximum KB boundaries.' },
    ],
    faqs: [
      {
        question: 'Why do government form portals reject uploaded photos?',
        answer: 'Most rejections happen due to wrong pixel aspect ratios, file size above 50 KB / 20 KB, or missing date-of-photo stamps.',
      },
      {
        question: 'Is this tool built for cyber café operators?',
        answer: 'Yes, fast preset selection helps CSC and cyber café desks process dozens of student applications quickly.',
      },
    ],
    seoTitle: 'Sarkari Exam Photo & Signature Resizer (Exact KB)',
    seoDescription:
      'Resize passport photos and signatures to exact SSC, Railway, and PSC dimensions and KB limits inside your browser.',
  },
];

export const PRO_APPS: ProAppDef[] = [
  {
    slug: 'idcard-maker',
    name: 'Bulk Hindi & English ID Card Maker',
    subdomain: 'idcard.dreampixeltechnology.in',
    statusLabel: 'Live Subdomain App',
    tagline: 'Generate hundreds of print-ready school, college, and corporate ID cards from Excel with Hindi & English typography.',
    description:
      'Engineered for printing presses, schools, coaching institutes, and CSC centers. Upload an Excel sheet + photo folder, bind your DreamPixel Central License Key, and export crisp A4/CR80 sheets ready for lamination or PVC printing.',
    highlights: [
      'Bilingual Hindi (Unicode/Mangal) & English auto-fit templates',
      'Bulk Excel mapping with photo matching & barcode/QR hooks',
      'CR80 PVC and A4 multi-card print sheet output',
      'Verified in real time via central license API credits',
    ],
    planNote: 'Activated via License Key from DreamPixel Shop',
    externalUrl: 'https://idcard.dreampixeltechnology.in',
    image: '/images/app-idcard-preview.webp',
  },
  {
    slug: 'admit-card-maker',
    name: 'Bulk Admit Card & Hall Ticket Maker',
    subdomain: 'admit.dreampixeltechnology.in',
    statusLabel: 'Planned Release',
    tagline: 'Automated roll-number allocation, exam center mapping, and batch PDF hall tickets for schools and coaching centers.',
    description:
      'Designed to pair with the same DreamPixel central licensing engine so printing partners can manage exam seasons from one client dashboard.',
    highlights: [
      'Batch roll number & seat matrix generator',
      'School logo, principal signature & watermark placement',
      'One-click ZIP or combined duplex PDF output',
    ],
    planNote: 'Uses unified DreamPixel License Keys',
    externalUrl: null,
  },
  {
    slug: 'certificate-maker',
    name: 'Bulk Certificate & Diploma Generator',
    subdomain: 'cert.dreampixeltechnology.in',
    statusLabel: 'Planned Release',
    tagline: 'Professional participation, course completion, and merit certificates exported in bulk with QR verification IDs.',
    description:
      'Ideal for computer training institutes, NGOs, workshops, and academies issuing verified digital and printable certificates at scale.',
    highlights: [
      'Custom typography alignment for Hindi & English names',
      'Unique serial ID stamping per recipient',
      'High-DPI print PNG/PDF batch packaging',
    ],
    planNote: 'Uses unified DreamPixel License Keys',
    externalUrl: null,
  },
];

export const CASE_STUDIES = [
  {
    index: '01',
    client: 'Regional Healthcare Clinic',
    scope: 'Digital Marketing · Funnel Engineering',
    metric: '3.4× Monthly Patient Enquiries',
    detail:
      'Rebuilt mobile landing experience with Google Search + WhatsApp click routing across a 90-day regional growth campaign.',
    image: '/images/case-study-growth.webp',
    imageAlt: 'Digital agency team reviewing growth analytics in a modern glass office',
  },
  {
    index: '02',
    client: 'Print & ID Solutions Studio',
    scope: 'Web Platform · Automation Software',
    metric: '80% Less Manual Design Time',
    detail:
      'Replaced repetitive CorelDRAW card editing with structured Excel-to-ID workflows serving local schools every academic session.',
    image: '/images/case-study-ecommerce.webp',
    imageAlt: 'Minimal desk workspace displaying clean web storefront layout',
  },
];

export const SHOP_PREVIEW_COLLECTIONS = [
  {
    category: 'psd_actions',
    label: 'PSD & Photoshop Actions',
    description: 'Passport photo sheets, studio retouching actions, wedding albums, and print-ready flyers.',
  },
  {
    category: 'excel_sheets',
    label: 'Excel Business Sheets',
    description: 'GST billing trackers, school fee sheets, bulk ID import formats, and inventory ledgers.',
  },
  {
    category: 'ai_agents',
    label: 'AI & Automation Packs',
    description: 'Ready prompt libraries, WhatsApp auto-reply scripts, and workflow templates for small teams.',
  },
  {
    category: 'templates',
    label: 'Web & Brand Templates',
    description: 'Clean landing kits, social media carousels, and pitch decks built for fast client handoff.',
  },
];

export const BLOG_CATEGORY_LABELS: Record<string, string> = {
  all: 'All Articles',
  digital_marketing: 'Digital Growth',
  csc_cyber: 'CSC & Cyber Tricks',
  sarkari_jobs: 'Sarkari Jobs',
  tutorials: 'Tutorials',
};

export const PRODUCT_CATEGORY_LABELS: Record<string, string> = {
  all: 'All Products',
  psd_actions: 'PSD & Actions',
  excel_sheets: 'Excel Sheets',
  ai_agents: 'AI Packs',
  templates: 'Templates',
  software_license: 'Software Licenses',
};

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Audit & Opportunity Map',
    duration: 'Days 1–3',
    description:
      'We inspect your current website speed, ad spend leaks, lead drop-offs, and competitor search visibility to pinpoint high-ROI fixes first.',
  },
  {
    index: '02',
    title: 'Build & Integrate Systems',
    duration: 'Weeks 1–3',
    description:
      'Clean mobile-first engineering, payment gateway wiring, automated WhatsApp follow-ups, and MySQL/R2 infrastructure built without bloat.',
  },
  {
    index: '03',
    title: 'Launch, Measure & Scale',
    duration: 'Ongoing',
    description:
      'Structured campaign testing, SEO article publishing, license tracking, and monthly optimization driven by real revenue and lead numbers.',
  },
];
