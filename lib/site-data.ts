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
    'Websites, performance marketing, smart automation, ready digital packs, and business software built for Indian founders, print studios, and growing teams.',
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
      'Targeted Meta Ads, Google Search campaigns, Local SEO, and WhatsApp lead funnels focused on real enquiries instead of vanity impressions.',
    deliverables: [
      'Meta & Google Ads setup with conversion tracking',
      'Google Business Profile & local search optimization',
      'High-converting landing pages & WhatsApp routing',
      'Weekly plain-English ROI & lead reports',
    ],
    outcome: 'Steady inbound enquiries from your service city or pan-India market.',
    timeline: 'Launch in 7–10 days',
  },
  {
    index: '02',
    id: 'website_development',
    title: 'Website & Storefront Development',
    shortTitle: 'Web Development',
    summary:
      'Mobile-first business websites, high-converting service pages, and online stores built to load fast on Indian 4G and 5G networks.',
    deliverables: [
      'Custom responsive design tailored to your brand',
      'Smooth UPI, card & NetBanking checkout flows',
      'Search-friendly structure to rank on Google',
      'Easy dashboard to manage products, blogs & enquiries',
    ],
    outcome: 'A fast, trustworthy website that turns mobile visitors into paying customers.',
    timeline: '2–4 weeks delivery',
  },
  {
    index: '03',
    id: 'ai_automation',
    title: 'AI Agents & Workflow Automation',
    shortTitle: 'AI & Automation',
    summary:
      'Automated WhatsApp enquiry responders, invoice generation, lead-sheet syncing, and smart customer helpers that save hours every day.',
    deliverables: [
      'WhatsApp auto-reply & lead qualification flows',
      'Instant order confirmation & license delivery',
      'Automatic Google Sheets & email notifications',
      'Custom smart assistants trained on your business FAQ',
    ],
    outcome: 'Faster customer replies and smoother daily operations without extra hiring.',
    timeline: '1–3 weeks build',
  },
  {
    index: '04',
    id: 'data_entry',
    title: 'Data Entry & Remote Operations',
    shortTitle: 'Data & Remote Ops',
    summary:
      'Reliable back-office cataloging, school and college bulk ID data formatting, Excel cleanup, and ongoing content updates.',
    deliverables: [
      'Clean Excel formatting for bulk ID card & exam batches',
      'Product catalog uploading, tagging & image preparation',
      'Hindi & English document typing and formatting',
      'Ongoing monthly support for agencies & institutes',
    ],
    outcome: 'Accurate, ready-to-use data prepared cleanly for print, import, or campaigns.',
    timeline: 'Ongoing or per-batch',
  },
];

export const ECOSYSTEM_STEPS = [
  {
    index: '01',
    title: 'Quick Utility Tools',
    description:
      'Fast, everyday online tools built for students, job seekers, designers, and cyber café desks.',
    href: '/tools',
    linkLabel: 'Explore Tools',
  },
  {
    index: '02',
    title: 'Digital Shop',
    description:
      'Ready-to-use PSD templates, Photoshop actions, Excel trackers, and practical workflow kits.',
    href: '/shop',
    linkLabel: 'Browse Shop',
  },
  {
    index: '03',
    title: 'Pro Business Software',
    description:
      'Time-saving software for schools, printers, and coaching institutes—starting with Bulk ID Card Maker.',
    href: '/apps',
    linkLabel: 'View Software',
  },
  {
    index: '04',
    title: 'Agency Growth Partner',
    description:
      'Custom websites, ad campaigns, automation, and remote operations to grow your business steadily.',
    href: '/services',
    linkLabel: 'See Services',
  },
];

export const TOOL_SHELLS: ToolShellDef[] = [
  {
    slug: 'cv-maker',
    title: 'Instant CV & Resume Maker',
    category: 'Career Tool',
    pricingLabel: 'Live · Free PDF',
    tagline: 'Clean, job-ready Indian resumes crafted right on your phone or laptop while keeping your details private.',
    description:
      'Build crisp A4 resumes in minutes with modern, classic, or compact layouts—no account required and zero data uploaded.',
    workflowSteps: [
      { title: 'Pick a Clean Layout', detail: 'Choose from modern, classic, or compact single-page formats.' },
      { title: 'Add Your Details', detail: 'Fill in education, skills, work history, and an optional passport photo.' },
      { title: 'Save / Print PDF', detail: 'Export a sharp, print-ready A4 PDF in one click right from your browser.' },
    ],
    faqs: [
      {
        question: 'Is my personal resume data saved online?',
        answer: 'No. Your details stay strictly on your own device so your phone number and address remain private.',
      },
      {
        question: 'Will it work smoothly on Android phones?',
        answer: 'Yes. Use the Edit and Preview toggle on mobile to review your resume and save it as a clean PDF.',
      },
      {
        question: 'How do I download the resume as a PDF?',
        answer: 'Click "Save / Print PDF" and select "Save as PDF" as the destination in your browser print dialog.',
      },
    ],
    seoTitle: 'Online CV & Resume Maker (Free PDF Download)',
    seoDescription:
      'Create clean, ATS-friendly Indian resumes and CVs directly in your browser with full privacy.',
  },
  {
    slug: 'unicode-krutidev',
    title: 'Unicode to KrutiDev Converter',
    category: 'Hindi Typing Tool',
    pricingLabel: 'Free Tool',
    tagline: 'Quick, accurate Mangal Unicode to KrutiDev 010 conversion built for DTP operators, printers, and CSC desks.',
    description:
      'Bilingual Hindi font converter with clean half-character mapping, accurate matra handling, and one-click copy for PageMaker and CorelDRAW.',
    workflowSteps: [
      { title: 'Paste Hindi Text', detail: 'Paste Mangal Unicode or KrutiDev 010 text into the input box.' },
      { title: 'Accurate Conversion', detail: 'Matras and half-letters convert cleanly in a single click.' },
      { title: 'Copy for Print Work', detail: 'Take your converted text straight into PageMaker, CorelDRAW, or Word.' },
    ],
    faqs: [
      {
        question: 'Are my typed documents uploaded anywhere?',
        answer: 'No. Conversions happen directly on your device so your client letters and documents remain private.',
      },
      {
        question: 'Which Hindi fonts will be supported?',
        answer: 'We are starting with Mangal (Unicode) and KrutiDev 010, followed by Chanakya and DevLys.',
      },
    ],
    seoTitle: 'Unicode to KrutiDev 010 Converter Online',
    seoDescription:
      'Convert Mangal Unicode Hindi text to KrutiDev 010 and back for DTP, printing press, and CSC work.',
  },
  {
    slug: 'image-converter',
    title: 'Image Format & WebP Converter',
    category: 'Photo Tool',
    pricingLabel: 'Free Tool',
    tagline: 'Shrink and convert JPG, PNG, and WebP photos quickly without losing crispness or adding watermarks.',
    description:
      'Built for bloggers, e-commerce sellers, and designers who want lighter website images instantly without waiting for slow uploads.',
    workflowSteps: [
      { title: 'Choose Your Images', detail: 'Pick one or multiple JPG, PNG, or WebP photos from your device.' },
      { title: 'Select Format & Quality', detail: 'Pick your output format and see the exact size saved immediately.' },
      { title: 'Save Instantly', detail: 'Download clean, watermark-free images ready for websites or portals.' },
    ],
    faqs: [
      {
        question: 'Are my client photos kept private?',
        answer: 'Yes. Photos stay on your phone or computer during conversion—nothing is stored online.',
      },
      {
        question: 'Why switch images to WebP?',
        answer: 'WebP keeps photos looking sharp while making them 30–60% smaller so your website opens much faster.',
      },
    ],
    seoTitle: 'Online JPG, PNG to WebP Image Converter',
    seoDescription:
      'Compress and convert images to WebP, JPG, or PNG right inside your browser with speed and privacy.',
  },
  {
    slug: 'biodata-maker',
    title: 'Marriage & Personal Biodata Maker',
    category: 'Personal Tool',
    pricingLabel: 'Live · Free PDF',
    tagline: 'Elegant Hindi and English biodata layouts tailored for Indian families, ready to print or share on WhatsApp.',
    description:
      'Create a classic bordered or modern minimal family biodata in English or Hindi directly inside your browser.',
    workflowSteps: [
      { title: 'Select a Design', detail: 'Choose classic traditional, bordered print, or clean modern layout.' },
      { title: 'Add Family Details', detail: 'Fill in personal, education, career, and family details with an optional photo.' },
      { title: 'Download & Share', detail: 'Save a crisp A4 PDF or image ready for WhatsApp sharing and printing.' },
    ],
    faqs: [
      {
        question: 'Will Hindi and English both be supported?',
        answer: 'Yes, you can prepare clean biodata layouts in both Devanagari Hindi and English.',
      },
      {
        question: 'Is my family information stored?',
        answer: 'No. Your biodata details stay private on your own device during creation.',
      },
    ],
    seoTitle: 'Marriage Biodata Maker in Hindi & English',
    seoDescription: 'Design clean Indian marriage and personal biodata formats with instant PDF download.',
  },
  {
    slug: 'exam-photo-resizer',
    title: 'Sarkari Exam Photo & Signature Resizer',
    category: 'Exam Utility',
    pricingLabel: 'Free Tool',
    tagline: 'Exact pixel dimensions and KB limits for SSC, Railway, UPSSSC, Banking, and State PSC application uploads.',
    description:
      'Built to help students and cyber café operators stop fighting form upload rejections—with quick presets and optional name/date photo stamps.',
    workflowSteps: [
      { title: 'Pick Exam Preset', detail: 'Select SSC, Railway, IBPS, or enter a custom KB and pixel limit.' },
      { title: 'Crop & Fit Photo', detail: 'Align face or signature cleanly and optionally add photo date.' },
      { title: 'Download Ready File', detail: 'Save a portal-ready image that passes size rules on the first try.' },
    ],
    faqs: [
      {
        question: 'Why do exam portals reject uploaded photos?',
        answer: 'Usually because of wrong dimensions, file size over 20–50 KB, or a missing date-of-photo label.',
      },
      {
        question: 'Is it helpful for cyber café desks?',
        answer: 'Yes—one-tap presets make resizing dozens of student applications much faster.',
      },
    ],
    seoTitle: 'Sarkari Exam Photo & Signature Resizer (Exact KB)',
    seoDescription:
      'Resize passport photos and signatures to exact SSC, Railway, and PSC dimensions and KB limits easily.',
  },
];

export const PRO_APPS: ProAppDef[] = [
  {
    slug: 'idcard-maker',
    name: 'Bulk Hindi & English ID Card Maker',
    subdomain: 'idcard.dreampixeltechnology.in',
    statusLabel: 'Live Software',
    tagline: 'Generate hundreds of print-ready school, college, and office ID cards from Excel with crisp Hindi & English fonts.',
    description:
      'Built for printing presses, schools, coaching institutes, and CSC centers. Upload your Excel sheet and student photos, activate with your DreamPixel license key, and export print-ready A4 or PVC sheets in minutes.',
    highlights: [
      'Clean Hindi (Mangal) & English auto-fit typography',
      'Bulk Excel import with photo matching & QR/barcode support',
      'CR80 PVC and A4 multi-card print sheet export',
      'Simple credit tracking & instant key activation',
    ],
    planNote: 'Activated via DreamPixel License Key',
    externalUrl: 'https://idcard.dreampixeltechnology.in',
    image: '/images/app-idcard-preview.webp',
  },
  {
    slug: 'admit-card-maker',
    name: 'Bulk Admit Card & Hall Ticket Maker',
    subdomain: 'admit.dreampixeltechnology.in',
    statusLabel: 'Coming Soon',
    tagline: 'Automatic roll numbers, exam center mapping, and batch PDF hall tickets for schools and coaching centers.',
    description:
      'Pairs with your existing DreamPixel account so printing partners can sail through busy exam seasons effortlessly.',
    highlights: [
      'Batch roll number & seating matrix generator',
      'School logo, signature & watermark placement',
      'One-click combined duplex PDF output',
    ],
    planNote: 'Works with your DreamPixel License Key',
    externalUrl: null,
  },
  {
    slug: 'certificate-maker',
    name: 'Bulk Certificate & Diploma Generator',
    subdomain: 'cert.dreampixeltechnology.in',
    statusLabel: 'Coming Soon',
    tagline: 'Professional participation, course completion, and merit certificates generated in bulk with serial IDs.',
    description:
      'Made for computer training institutes, workshops, NGOs, and academies issuing crisp digital and printable certificates at scale.',
    highlights: [
      'Balanced alignment for Hindi & English names',
      'Unique serial ID printed per recipient',
      'High-resolution print-ready PDF batch export',
    ],
    planNote: 'Works with your DreamPixel License Key',
    externalUrl: null,
  },
];

export const CASE_STUDIES = [
  {
    index: '01',
    client: 'Regional Healthcare Clinic',
    scope: 'Digital Marketing · Lead Funnel',
    metric: '3.4× Monthly Patient Enquiries',
    detail:
      'Redesigned the mobile booking flow with focused Search Ads and direct WhatsApp enquiries over a 90-day campaign.',
    image: '/images/case-study-growth.webp',
    imageAlt: 'Digital agency team reviewing growth analytics in a modern glass office',
  },
  {
    index: '02',
    client: 'Print & ID Solutions Studio',
    scope: 'Automation · Bulk ID Software',
    metric: '80% Less Manual Design Time',
    detail:
      'Replaced hours of repetitive card editing with structured Excel-to-ID workflows serving local schools every academic season.',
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
    description: 'Clean landing kits, social media carousels, and pitch decks built for fast handoff.',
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
    title: 'Understand & Plan',
    duration: 'Days 1–3',
    description:
      'We review your current website, leads, and competitors to pinpoint the quickest wins that actually bring customers.',
  },
  {
    index: '02',
    title: 'Design & Build',
    duration: 'Weeks 1–3',
    description:
      'Clean mobile-friendly design, smooth payments, WhatsApp enquiry routing, and fast pages built around your goals.',
  },
  {
    index: '03',
    title: 'Launch & Grow',
    duration: 'Ongoing',
    description:
      'Regular campaign optimization, helpful guides, and clear monthly progress updates focused on real business results.',
  },
];
