import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getServerAuthSession } from '@/lib/auth';
import DashboardShell from '@/components/DashboardShell';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Vendor Dashboard',
};

export default async function VendorDashboardPage() {
  const session = await getServerAuthSession();
  if (!session) redirect('/login');
  if (session.user.role !== 'shopkeeper' && session.user.role !== 'admin') {
    redirect('/dashboard');
  }

  return (
    <section className="bg-[#F7F8FA] min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <DashboardShell scope="vendor" />
      </div>
    </section>
  );
}
