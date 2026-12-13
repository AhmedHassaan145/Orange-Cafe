import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/admin/admin-dashboard';
import { authOptions } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.role) {
    redirect('/admin/login');
  }

  return (
    <AdminDashboard role={session.user.role} email={session.user.email ?? ''} />
  );
}
