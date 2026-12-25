import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  type WithFieldValue,
} from 'firebase/firestore';
import type { Outlet, VerificationStatus } from '@/types';
import type { ShopDocument, ShopMasterData, WithId } from '@/types/firestore';
import { db } from './firebase/config';
import { COLLECTIONS } from './firebase/collections';

const shopsCollection = collection(db, COLLECTIONS.shops);

export const assertValidOutletCode = (outletCode: string): string => {
  const code = outletCode.trim();
  if (!code || code.includes('/') || code === '.' || code === '..') {
    throw new Error(`Invalid outlet code: "${outletCode}"`);
  }
  return code;
};

export const buildNewShopDocument = (outletCode: string, masterData: ShopMasterData): WithFieldValue<ShopDocument> => ({
  outletCode,
  masterData,
  shopDetails: {
    ownerName: null,
    ownerPhoneNumber: null,
    shopType: null,
    shopPhotoPath: null,
    shopPhotoUpdatedAt: null,
    submittedAt: null,
    submittedBy: null,
  },
  location: { latitude: null, longitude: null, address: null },
  verification: { isVerified: false, verifiedBy: null, verifiedAt: null },
  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp(),
  lastStaffUpdateAt: null,
});

export const getVerificationStatus = (shop: ShopDocument): VerificationStatus => {
  if (shop.verification.isVerified) return 'verified';
  return shop.shopDetails.submittedAt ? 'pending' : 'not_submitted';
};

// Maps a Firestore shop to the UI's Outlet model.
export const toOutlet = (shop: WithId<ShopDocument>): Outlet => ({
  id: shop.id,
  outletCode: shop.outletCode,
  outletName: shop.masterData.outletName,
  customerHierarchy: shop.masterData.customerHierarchy ?? '',
  channelName: shop.masterData.channelName ?? '',
  subChannelName: shop.masterData.subChannelName ?? '',
  salesmanName: shop.masterData.salesmanName ?? '',
  routeName: shop.masterData.routeName ?? '',
  ownerName: shop.shopDetails.ownerName ?? '',
  ownerPhone: shop.shopDetails.ownerPhoneNumber ?? '',
  // Photos live in shopPhotos/{outletCode}; load them on demand with shopPhotoService.
  photoUrl: null,
  status: getVerificationStatus(shop),
  emirate: '',
  lastUpdated: (shop.updatedAt ?? shop.createdAt)?.toDate().toISOString() ?? '',
  submittedAt: shop.shopDetails.submittedAt?.toDate().toISOString() ?? null,
  verifiedAt: shop.verification.verifiedAt?.toDate().toISOString() ?? null,
  verifiedBy: shop.verification.verifiedBy,
});

export const shopService = {
  async listShops(): Promise<WithId<ShopDocument>[]> {
    const snapshot = await getDocs(query(shopsCollection, orderBy('outletCode')));
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as ShopDocument) }));
  },

  async getShop(outletCode: string): Promise<WithId<ShopDocument> | null> {
    const snapshot = await getDoc(doc(shopsCollection, assertValidOutletCode(outletCode)));
    return snapshot.exists() ? { id: snapshot.id, ...(snapshot.data() as ShopDocument) } : null;
  },

  // For the Excel import phase: touches only masterData and metadata.
  async upsertMasterData(outletCode: string, masterData: ShopMasterData): Promise<'created' | 'updated'> {
    const ref = doc(shopsCollection, assertValidOutletCode(outletCode));
    return runTransaction(db, async (transaction) => {
      const existing = await transaction.get(ref);
      if (existing.exists()) {
        transaction.update(ref, { masterData, updatedAt: serverTimestamp() });
        return 'updated';
      }
      transaction.set(ref, buildNewShopDocument(ref.id, masterData));
      return 'created';
    });
  },
};
