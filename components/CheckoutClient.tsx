'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import { SuccessNotice } from '@/components/StateViews';

type GatewayChoice = 'razorpay' | 'cashfree';

interface GatewayConfig {
  activeGateway: GatewayChoice;
  mode: 'sandbox' | 'production';
  configured: boolean;
  availableGateways: {
    razorpay: { configured: boolean; mode: 'sandbox' | 'production' };
    cashfree: { configured: boolean; mode: 'sandbox' | 'production' };
  };
}

export default function CheckoutClient({ initialProductSlug = '' }: { initialProductSlug?: string }) {
  const [productSlug, setProductSlug] = useState(initialProductSlug);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [selectedGateway, setSelectedGateway] = useState<GatewayChoice>('razorpay');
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
          setGatewayConfig(data as GatewayConfig);
          if (data.activeGateway === 'cashfree' || data.activeGateway === 'razorpay') {
            setSelectedGateway(data.activeGateway);
          }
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
        body: JSON.stringify({
          productSlug,
          buyerName,
          buyerEmail,
          buyerPhone,
          gateway: selectedGateway,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not start checkout right now. Please try again.');
        return;
      }
      setOrderSummary({
        orderNumber: String(data.orderNumber || ''),
        gateway: String(data.gateway || selectedGateway),
        gatewayOrderId: String(data.gatewayOrderId || ''),
        amount: String(data.amount || ''),
      });
    } catch {
      setError('Could not connect right now. Please check your internet connection.');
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
          <h2 className="text-xl font-bold text-slate-900">Your Order Details</h2>
          <p className="mt-1 text-sm text-slate-600">
            Enter your contact details so we can send your receipt and instant download link.
          </p>
        </div>

        {orderSummary && (
          <SuccessNotice
            title={`Order ${orderSummary.orderNumber} ready`}
            message={`Amount: ₹${orderSummary.amount} via ${orderSummary.gateway === 'razorpay' ? 'Razorpay' : 'Cashfree'}. Reference: ${orderSummary.gatewayOrderId}.`}
          />
        )}

        {error && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">
            {error}
          </div>
        )}

        <div>
          <p className="block text-sm font-medium text-slate-700 mb-2">Choose Payment Option</p>
          <div className="grid grid-cols-2 gap-3">
            {(['razorpay', 'cashfree'] as const).map((gw) => {
              const active = selectedGateway === gw;
              const isTest = gatewayConfig?.availableGateways?.[gw]?.mode !== 'production';
              return (
                <button
                  key={gw}
                  type="button"
                  onClick={() => setSelectedGateway(gw)}
                  className={`rounded-xl border px-4 py-3 text-left transition-all duration-150 ${
                    active
                      ? 'border-[#F97316] bg-orange-50/70 text-[#0C1A33] shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <p className="text-sm font-bold capitalize">{gw}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isTest ? 'Test Mode · UPI / Cards' : 'UPI, Cards & NetBanking'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="chk-product" className="block text-sm font-medium text-slate-700 mb-1.5">
            Product Item Code *
          </label>
          <input
            id="chk-product"
            type="text"
            required
            value={productSlug}
            onChange={(e) => setProductSlug(e.target.value)}
            placeholder="e.g. bulk-id-card-pro-license"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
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
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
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
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="chk-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
            Mobile Number (for WhatsApp &amp; receipt)
          </label>
          <input
            id="chk-phone"
            type="tel"
            value={buyerPhone}
            onChange={(e) => setBuyerPhone(e.target.value)}
            placeholder="+91 9876543210"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#EA580C] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing Payment...
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              Continue to Payment
            </>
          )}
        </button>
      </form>

      <aside className="lg:col-span-5 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 font-bold">
            <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            Protected Checkout
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pay safely with UPI, debit/credit cards, wallets, or NetBanking. Your card and UPI details are never saved on our website.
          </p>
          <ul className="space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
            <li>• Instant confirmation after payment</li>
            <li>• Download link &amp; invoice emailed to you</li>
            <li>• WhatsApp help if you face any issue</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
