import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp, where } from 'firebase/firestore';
import type { AuditAction, AuditLogDocument, WithId } from '@/types/firestore';
import { db } from './firebase/config';
import { COLLECTIONS } from './firebase/collections';
import { getCurrentActor } from './firebase/actor';

const auditLogsCollection = collection(db, COLLECTIONS.auditLogs);

const mapLogs = (docs: { id: string; data: () => unknown }[]): WithId<AuditLogDocument>[] =>
  docs.map((d) => ({ id: d.id, ...(d.data() as AuditLogDocument) }));

export const auditLogService = {
  async log(action: AuditAction, outletCode: string, outletName: string, details: Record<string, unknown> = {}): Promise<string> {
    const ref = await addDoc(auditLogsCollection, {
      action,
      outletCode,
      outletName,
      performedBy: getCurrentActor(),
      timestamp: serverTimestamp(),
      details,
    });
    return ref.id;
  },

  async listRecent(count = 20): Promise<WithId<AuditLogDocument>[]> {
    const snapshot = await getDocs(query(auditLogsCollection, orderBy('timestamp', 'desc'), limit(count)));
    return mapLogs(snapshot.docs);
  },

  async listForOutlet(outletCode: string, count = 20): Promise<WithId<AuditLogDocument>[]> {
    const snapshot = await getDocs(
      query(auditLogsCollection, where('outletCode', '==', outletCode), orderBy('timestamp', 'desc'), limit(count)),
    );
    return mapLogs(snapshot.docs);
  },
};
