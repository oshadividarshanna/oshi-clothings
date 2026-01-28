'use client';

import { useState, useEffect } from 'react';
import {
  onSnapshot,
  collection,
  query,
  where,
  orderBy,
  limit,
  startAt,
  startAfter,
  endAt,
  endBefore,
  doc,
  getDoc,
  getDocs,
  Query,
  DocumentData,
  Firestore,
  CollectionReference,
} from 'firebase/firestore';

import { useFirestore } from '../provider';
import { FirestorePermissionError, type SecurityRuleContext } from '../errors';
import { errorEmitter } from '../error-emitter';


type UseCollectionOptions = {
  idField?: string;
  refField?: string;
};

export function useCollection<T>(
  q: Query | CollectionReference | null,
  options: UseCollectionOptions = {},
) {
  const { idField, refField } = options;
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) {
      setData(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => {
          const data = doc.data();
          if (idField) {
            data[idField] = doc.id;
          }
          if (refField) {
            data[refField] = doc.ref;
          }
          return data as T;
        });

        setData(prevDocs => {
          if (JSON.stringify(prevDocs) !== JSON.stringify(docs)) {
            return docs;
          }
          return prevDocs;
        });
        setLoading(false);
      },
      async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: q.path,
          operation: 'list',
        } satisfies SecurityRuleContext);

        errorEmitter.emit('permission-error', permissionError);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [q, idField, refField]);

  return { data, loading };
}
