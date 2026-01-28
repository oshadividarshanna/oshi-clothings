'use client';
import { useUserProfile } from './use-user-profile';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function useRequireAdmin() {
  const { user, loading } = useUserProfile();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/login');
      return;
    }

    if (user.role !== 'admin') {
      router.replace('/profile');
      return;
    }
  }, [user, loading, router]);

  return { user, loading };
}
