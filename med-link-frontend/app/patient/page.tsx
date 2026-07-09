'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-store';
import PatientDashboard from '@/components/patient/patient-dashboard';

export default function PatientPage() {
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
    if (role !== 'user') {
      router.push('/');
    }
  }, [isLoggedIn, role, router]);

  if (!isLoggedIn || role !== 'user') {
    return null;
  }

  return <PatientDashboard />;
}
