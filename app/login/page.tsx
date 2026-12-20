import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your DreamPixel Technology client, vendor, or admin account.',
};

export default function LoginPage() {
  return (
    <section className="bg-obsidian-grid min-h-[75vh] flex items-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <LoginForm />
      </div>
    </section>
  );
}
