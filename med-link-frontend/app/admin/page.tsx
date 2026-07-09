'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-store';
import AdminDashboard from '@/components/admin/admin-dashboard';

export default function AdminPage() {
  const { isLoggedIn, role, loadAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    loadAuth();
  }, [loadAuth]);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/');
      return;
    }
    if (role !== 'admin') {
      router.push('/');
    }
  }, [isLoggedIn, role, router]);

  if (!isLoggedIn || role !== 'admin') {
    return null;
  }

  return <AdminDashboard />;
}
