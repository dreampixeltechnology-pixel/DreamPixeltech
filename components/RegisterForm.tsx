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
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 sm:p-8 shadow-xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Register as a Client or apply as a Shopkeeper / Digital Vendor.
        </p>
      </div>

      {done && (
        <SuccessNotice
          tone="dark"
          title="Account registered"
          message="You can now sign in from the login page with your email and password."
        />
      )}

      {error && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-200" role="alert">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="reg-name" className="block text-sm font-medium text-slate-200 mb-1.5">
          Full Name
        </label>
        <input
          id="reg-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
        />
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium text-slate-200 mb-1.5">
          Email Address
        </label>
        <input
          id="reg-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-phone" className="block text-sm font-medium text-slate-200 mb-1.5">
            Phone (optional)
          </label>
          <input
            id="reg-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
          />
        </div>
        <div>
          <label htmlFor="reg-type" className="block text-sm font-medium text-slate-200 mb-1.5">
            Account Type
          </label>
          <select
            id="reg-type"
            value={accountType}
            onChange={(e) => setAccountType(e.target.value === 'shopkeeper' ? 'shopkeeper' : 'client')}
            className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
          >
            <option value="client">Client / Buyer</option>
            <option value="shopkeeper">Shopkeeper / Vendor</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium text-slate-200 mb-1.5">
          Password (8+ characters)
        </label>
        <input
          id="reg-password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <UserPlus className="h-4 w-4" aria-hidden="true" />}
        Create Account
      </button>

      <p className="text-center text-sm text-slate-400">
        Already registered?{' '}
        <Link href="/login" className="font-semibold text-[#06B6D4] hover:text-white">
          Sign in
        </Link>
      </p>
    </form>
  );
}
