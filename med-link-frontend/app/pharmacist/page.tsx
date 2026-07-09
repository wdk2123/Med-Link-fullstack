'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-store';
import PharmacistDashboard from '@/components/pharmacist/pharmacist-dashboard';

export default function PharmacistPage() {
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
    if (role !== 'pharmacist') {
      router.push('/');
    }
  }, [isLoggedIn, role, router]);

  if (!isLoggedIn || role !== 'pharmacist') {
    return null;
  }

  return <PharmacistDashboard />;
}
