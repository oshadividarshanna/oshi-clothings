'use client';
import { initializeFirebase, FirebaseProvider } from '@/firebase';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const instances = initializeFirebase();

  return <FirebaseProvider {...instances}>{children}</FirebaseProvider>;
}
