'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { Loader2, LogIn } from 'lucide-react';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        if (result.error === 'DATABASE_UNAVAILABLE') {
          setError('Hostinger MySQL is not connected yet. Configure DATABASE_URL to sign in.');
        } else {
          setError('Invalid email or password.');
        }
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Unable to reach authentication service.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-[#0B1222] p-6 sm:p-8 shadow-xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">Sign in to DreamPixel</h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Access your orders, license keys, vendor products, or admin panel.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-200" role="alert">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="login-email" className="block text-sm font-medium text-slate-200 mb-1.5">
          Email Address
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
        />
      </div>

      <div>
        <label htmlFor="login-password" className="block text-sm font-medium text-slate-200 mb-1.5">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <LogIn className="h-4 w-4" aria-hidden="true" />}
        Sign In
      </button>

      <p className="text-center text-sm text-slate-400">
        New to DreamPixel?{' '}
        <Link href="/register" className="font-semibold text-[#06B6D4] hover:text-white">
          Create an account
        </Link>
      </p>
    </form>
  );
}
