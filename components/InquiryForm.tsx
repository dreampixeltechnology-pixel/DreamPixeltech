'use client';

import { useState, type FormEvent } from 'react';
import { Loader2, Send } from 'lucide-react';
import { SuccessNotice } from '@/components/StateViews';

const SERVICE_OPTIONS = [
  { value: 'website_development', label: 'Website & Storefront Development' },
  { value: 'digital_marketing', label: 'Digital Marketing & Local Growth' },
  { value: 'ai_automation', label: 'AI Agents & Workflow Automation' },
  { value: 'data_entry', label: 'Data Entry & Remote Operations' },
  { value: 'software_licensing', label: 'Bulk Software Licensing (ID Card / Pro Apps)' },
  { value: 'general', label: 'General Consultation' },
];

export default function InquiryForm({ defaultService = 'website_development' }: { defaultService?: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [serviceType, setServiceType] = useState(defaultService);
  const [budgetBand, setBudgetBand] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          businessName,
          serviceType,
          budgetBand,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not submit your inquiry right now. Please try again.');
        return;
      }
      setSubmittedRef(String(data.inquiryId ?? 'RECEIVED'));
      setName('');
      setEmail('');
      setPhone('');
      setBusinessName('');
      setBudgetBand('');
      setMessage('');
    } catch {
      setError('Network error while submitting your brief. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Share your project brief</h2>
        <p className="mt-1 text-sm text-slate-600">
          Submitted briefs are stored directly in our Hostinger MySQL inbox with server-side validation.
        </p>
      </div>

      {submittedRef && (
        <SuccessNotice
          title="Inquiry recorded"
          message={`Reference #${submittedRef}. Our team will follow up via email or WhatsApp shortly.`}
        />
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="block text-sm font-medium text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            id="inq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Amit Verma"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>
        <div>
          <label htmlFor="inq-email" className="block text-sm font-medium text-slate-700 mb-1.5">
            Email Address *
          </label>
          <input
            id="inq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.in"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="inq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>
        <div>
          <label htmlFor="inq-business" className="block text-sm font-medium text-slate-700 mb-1.5">
            Business / Organization
          </label>
          <input
            id="inq-business"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Optional"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-service" className="block text-sm font-medium text-slate-700 mb-1.5">
            Service Required *
          </label>
          <select
            id="inq-service"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inq-budget" className="block text-sm font-medium text-slate-700 mb-1.5">
            Estimated Budget
          </label>
          <select
            id="inq-budget"
            value={budgetBand}
            onChange={(e) => setBudgetBand(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          >
            <option value="">Select range (optional)</option>
            <option value="under_15k">Under ₹15,000</option>
            <option value="15k_40k">₹15,000 – ₹40,000</option>
            <option value="40k_1l">₹40,000 – ₹1,00,000</option>
            <option value="above_1l">₹1,00,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="inq-message" className="block text-sm font-medium text-slate-700 mb-1.5">
          Project Details *
        </label>
        <textarea
          id="inq-message"
          rows={4}
          required
          minLength={15}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you are building, target launch timeline, and goals..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Project Inquiry
          </>
        )}
      </button>
    </form>
  );
}
