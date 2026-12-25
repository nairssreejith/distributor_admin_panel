import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } from 'firebase/firestore';
import type { ImportHistoryDocument, WithId } from '@/types/firestore';
import { db } from './firebase/config';
import { COLLECTIONS } from './firebase/collections';
import { getCurrentActor } from './firebase/actor';

const importHistoryCollection = collection(db, COLLECTIONS.importHistory);

export type NewImportHistory = Omit<ImportHistoryDocument, 'importedBy' | 'importedAt'>;

export const importHistoryService = {
  async listRecent(count = 50): Promise<WithId<ImportHistoryDocument>[]> {
    const snapshot = await getDocs(query(importHistoryCollection, orderBy('importedAt', 'desc'), limit(count)));
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as ImportHistoryDocument) }));
  },

  async create(record: NewImportHistory): Promise<string> {
    const ref = await addDoc(importHistoryCollection, {
      ...record,
      importedBy: getCurrentActor(),
      importedAt: serverTimestamp(),
    });
    return ref.id;
  },
};
