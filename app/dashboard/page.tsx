import { redirect } from 'next/navigation';
import { getServerAuthSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function DashboardIndexPage() {
  const session = await getServerAuthSession();
  if (!session) {
    redirect('/login');
  }
  if (session.user.role === 'admin') {
    redirect('/dashboard/admin');
  }
  if (session.user.role === 'shopkeeper') {
    redirect('/dashboard/vendor');
  }
  redirect('/dashboard/client');
}
