'use client';
import { useState, useEffect } from 'react';
import {
  onSnapshot,
  doc,
  DocumentReference,
  DocumentData,
} from 'firebase/firestore';
import { FirestorePermissionError, type SecurityRuleContext } from '../errors';
import { errorEmitter } from '../error-emitter';

type UseDocOptions = {
  idField?: string;
  refField?: string;
};

export function useDoc<T>(
  ref: DocumentReference | null,
  options: UseDocOptions = {},
) {
  const { idField, refField } = options;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ref) {
      setData(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(ref, (doc) => {
      if (doc.exists()) {
        const newData = doc.data() as T;
        if (idField) {
          (newData as any)[idField] = doc.id;
        }
        if (refField) {
          (newData as any)[refField] = doc.ref;
        }
        setData(prevData => {
          if (JSON.stringify(prevData) !== JSON.stringify(newData)) {
            return newData;
          }
          return prevData;
        });
      } else {
        setData(null);
      }
      setLoading(false);
    },
    async (serverError) => {
      const permissionError = new FirestorePermissionError({
        path: ref.path,
        operation: 'get',
      } satisfies SecurityRuleContext);

      errorEmitter.emit('permission-error', permissionError);
      setLoading(false);
    });

    return unsubscribe;
  }, [ref, idField, refField]);

  return { data, loading };
}
