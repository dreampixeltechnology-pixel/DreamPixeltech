import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getServerAuthSession } from '@/lib/auth';
import DashboardShell from '@/components/DashboardShell';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Client Dashboard',
};

export default async function ClientDashboardPage() {
  const session = await getServerAuthSession();
  if (!session) redirect('/login');

  return (
    <section className="bg-[#F7F8FA] min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <DashboardShell scope="client" />
      </div>
    </section>
  );
}
