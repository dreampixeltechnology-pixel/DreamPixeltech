'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Loader2, UserPlus } from 'lucide-react';
import { SuccessNotice } from '@/components/StateViews';

export default function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState<'client' | 'shopkeeper'>('client');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password, accountType }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not create account.');
        return;
      }
      setDone(true);
    } catch {
      setError('Network error while creating your account.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316] mb-1.5">
          Get Started
        </p>
        <h1 className="text-2xl font-bold tracking-[-0.02em] text-[#0C1A33]">Create your account</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Register as a Client or apply as a Shopkeeper / Digital Vendor.
        </p>
      </div>

      {done && (
        <SuccessNotice
          tone="light"
          title="Account registered"
          message="You can now sign in from the login page with your email and password."
        />
      )}

      {error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 mb-1.5">
          Full Name
        </label>
        <input
          id="reg-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
        />
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1.5">
          Email Address
        </label>
        <input
          id="reg-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
            Phone (optional)
          </label>
          <input
            id="reg-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
          />
        </div>
        <div>
          <label htmlFor="reg-type" className="block text-sm font-medium text-slate-700 mb-1.5">
            Account Type
          </label>
          <select
            id="reg-type"
            value={accountType}
            onChange={(e) => setAccountType(e.target.value === 'shopkeeper' ? 'shopkeeper' : 'client')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
          >
            <option value="client">Client / Buyer</option>
            <option value="shopkeeper">Shopkeeper / Vendor</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium text-slate-700 mb-1.5">
          Password (8+ characters)
        </label>
        <input
          id="reg-password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0C1A33] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172A4F] disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <UserPlus className="h-4 w-4 text-[#F97316]" aria-hidden="true" />}
        Create Account
      </button>

      <p className="text-center text-sm text-slate-600">
        Already registered?{' '}
        <Link href="/login" className="font-semibold text-[#F97316] hover:text-[#EA580C]">
          Sign in
        </Link>
      </p>
    </form>
  );
}
