import type { Metadata } from 'next';
import RegisterForm from '@/components/RegisterForm';

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Register a DreamPixel client or vendor account.',
};

export default function RegisterPage() {
  return (
    <section className="bg-obsidian-grid min-h-[75vh] flex items-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <RegisterForm />
      </div>
    </section>
  );
}
