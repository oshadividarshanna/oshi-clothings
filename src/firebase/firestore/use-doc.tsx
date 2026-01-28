'use client';
import { useState, useEffect } from 'react';
import {
  onSnapshot,
  doc,
  DocumentReference,
  DocumentData,
} from 'firebase/firestore';
import { useFirestore } from '../provider';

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
        const data = doc.data() as T;
        if (idField) {
          (data as any)[idField] = doc.id;
        }
        if (refField) {
          (data as any)[refField] = doc.ref;
        }
        setData(data);
      } else {
        setData(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [ref, idField, refField]);

  return { data, loading };
}
