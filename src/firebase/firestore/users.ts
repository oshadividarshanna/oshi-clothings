'use client';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  Firestore,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

// This function is called after a user signs in or signs up.
// It checks if a user profile exists in Firestore and creates one if it doesn't.
export const manageUserInFirestore = async (
  db: Firestore,
  user: User
): Promise<void> => {
  const userRef = doc(db, 'users', user.uid);

  try {
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      // User document doesn't exist, so create it.
      const newUserProfile = {
        name: user.displayName || 'Anonymous User',
        email: user.email || '',
        role: 'user', // Default role for new users
        createdAt: serverTimestamp(),
      };
      
      setDoc(userRef, newUserProfile, { merge: true }).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: userRef.path,
            operation: 'create',
            requestResourceData: newUserProfile,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
    }
  } catch (error) {
    console.error('Error managing user in Firestore:', error);
    const permissionError = new FirestorePermissionError({
        path: userRef.path,
        operation: 'get',
    });
    errorEmitter.emit('permission-error', permissionError);
  }
};
