'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import { SuccessNotice } from '@/components/StateViews';

interface GatewayConfig {
  activeGateway: string;
  configured: boolean;
  supported: string[];
}

export default function CheckoutClient({ initialProductSlug = '' }: { initialProductSlug?: string }) {
  const [productSlug, setProductSlug] = useState(initialProductSlug);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [gatewayConfig, setGatewayConfig] = useState<GatewayConfig | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderSummary, setOrderSummary] = useState<{
    orderNumber: string;
    gateway: string;
    gatewayOrderId: string;
    amount: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/payment/config')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data && typeof data.activeGateway === 'string') {
          setGatewayConfig(data);
        }
      })
      .catch(() => {
        // Non-fatal config preview fetch
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setOrderSummary(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productSlug, buyerName, buyerEmail, buyerPhone }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Unable to initiate checkout order.');
        return;
      }
      setOrderSummary({
        orderNumber: String(data.orderNumber || ''),
        gateway: String(data.gateway || gatewayConfig?.activeGateway || 'razorpay'),
        gatewayOrderId: String(data.gatewayOrderId || ''),
        amount: String(data.amount || ''),
      });
    } catch {
      setError('Network error while contacting payment endpoint.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div>
          <h2 className="text-xl font-bold text-slate-900">Buyer &amp; Order Details</h2>
          <p className="mt-1 text-sm text-slate-600">
            Order totals are strictly resolved server-side from MySQL before generating a Razorpay or Cashfree order ID.
          </p>
        </div>

        {orderSummary && (
          <SuccessNotice
            title={`Order ${orderSummary.orderNumber} initialized`}
            message={`Gateway: ${orderSummary.gateway.toUpperCase()} · Order ID: ${orderSummary.gatewayOrderId} · Amount: ₹${orderSummary.amount}. Ready for server-verified HMAC webhook completion.`}
          />
        )}

        {error && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="chk-slug" className="block text-sm font-medium text-slate-700 mb-1.5">
            Product Slug *
          </label>
          <input
            id="chk-slug"
            type="text"
            required
            value={productSlug}
            onChange={(e) => setProductSlug(e.target.value)}
            placeholder="e.g. bulk-id-card-pro-license"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="chk-name" className="block text-sm font-medium text-slate-700 mb-1.5">
              Full Name *
            </label>
            <input
              id="chk-name"
              type="text"
              required
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>
          <div>
            <label htmlFor="chk-email" className="block text-sm font-medium text-slate-700 mb-1.5">
              Email Address *
            </label>
            <input
              id="chk-email"
              type="email"
              required
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="chk-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
            Mobile Number (for UPI / receipt)
          </label>
          <input
            id="chk-phone"
            type="tel"
            value={buyerPhone}
            onChange={(e) => setBuyerPhone(e.target.value)}
            placeholder="+91 9876543210"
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
              Creating Order...
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              Initialize Payment Order
            </>
          )}
        </button>
      </form>

      <aside className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5 text-slate-900 font-bold mb-3">
            <ShieldCheck className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
            Server-Verified Checkout Flow
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Supports both <strong>Razorpay</strong> and <strong>Cashfree</strong> through the server-side{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono">PAYMENT_GATEWAY</code> env toggle.
          </p>
          <dl className="space-y-2.5 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Active Gateway</dt>
              <dd className="font-mono font-semibold text-slate-900 uppercase">
                {gatewayConfig ? gatewayConfig.activeGateway : 'Loading...'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Credentials Status</dt>
              <dd className="font-medium text-slate-800">
                {gatewayConfig ? (gatewayConfig.configured ? 'Configured' : 'Awaiting Env Keys') : '—'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Signature Verification</dt>
              <dd className="font-medium text-emerald-700">HMAC + SQL Transaction</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
