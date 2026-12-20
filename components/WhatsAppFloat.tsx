'use client';

import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/site-data';

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl('Hi DreamPixel Technology, I need help with a website, tool, or license.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DreamPixel Technology on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-white/20 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#166534] focus:outline-none focus:ring-2 focus:ring-[#F97316]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
