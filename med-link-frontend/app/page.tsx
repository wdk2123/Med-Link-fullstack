'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-store';
import Login from '@/components/auth/login';

export default function Home() {
  const { isLoggedIn, role, loadAuth } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadAuth();
  }, []);

  useEffect(() => {
    if (mounted && isLoggedIn && role) {
      if (role === 'user') {
        router.push('/patient');
      } else if (role === 'pharmacist') {
        router.push('/pharmacist');
      } else if (role === 'admin') {
        router.push('/admin');
      }
    }
  }, [isLoggedIn, role, mounted, router]);

  return <Login />;
}
