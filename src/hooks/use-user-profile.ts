'use client';
import { useMemo } from 'react';
import { useUser } from '@/firebase';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';
import type { User as FirebaseAuthUser } from 'firebase/auth';

export type CombinedUserProfile = FirebaseAuthUser & Partial<UserProfile>;

export function useUserProfile() {
  const { user: authUser, loading: authLoading, error: authError } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemo(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);

  const { data: userProfile, loading: profileLoading } = useDoc<UserProfile>(userDocRef);

  const loading = authLoading || (!!authUser && profileLoading);

  const user: CombinedUserProfile | null = useMemo(() => {
    if (loading || !authUser) {
      return null;
    }
    // Return auth user info and whatever profile info we have
    return {
      ...authUser,
      ...userProfile,
    } as CombinedUserProfile;
  }, [authUser, userProfile, loading]);

  return { user, loading, error: authError };
}
