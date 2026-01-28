'use client';
import React, { createContext, useContext } from 'react';
import type { FirebaseInstances } from './index';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

export const FirebaseContext = createContext<FirebaseInstances | null>(null);

export const FirebaseProvider = ({
  children,
  ...instances
}: React.PropsWithChildren<FirebaseInstances>) => {
  return (
    <FirebaseContext.Provider value={instances}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

export const useFirebaseApp = () => useFirebase().app;
export const useFirestore = () => useFirebase().firestore;
export const useAuth = () => useFirebase().auth;
