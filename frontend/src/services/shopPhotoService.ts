import { doc, getDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import type { ShopPhotoDocument } from '@/types/firestore';
import { toDataUrl, type EncodedImage } from '@/utils/imageEncoding';
import { db } from './firebase/config';
import { COLLECTIONS } from './firebase/collections';
import { getCurrentActor } from './firebase/actor';
import { assertValidOutletCode } from './shopService';

const photoRef = (outletCode: string) => doc(db, COLLECTIONS.shopPhotos, assertValidOutletCode(outletCode));
const shopRef = (outletCode: string) => doc(db, COLLECTIONS.shops, assertValidOutletCode(outletCode));

// One photo per outlet, stored as base64 in shopPhotos/{outletCode} (kept out of the shop doc to stay under 1 MB).
export const shopPhotoService = {
  getPhotoPath(outletCode: string): string {
    return `${COLLECTIONS.shopPhotos}/${assertValidOutletCode(outletCode)}`;
  },

  async getPhoto(outletCode: string): Promise<ShopPhotoDocument | null> {
    const snapshot = await getDoc(photoRef(outletCode));
    return snapshot.exists() ? (snapshot.data() as ShopPhotoDocument) : null;
  },

  async getPhotoDataUrl(outletCode: string): Promise<string | null> {
    const photo = await shopPhotoService.getPhoto(outletCode);
    return photo ? toDataUrl(photo.mimeType, photo.base64) : null;
  },

  async savePhoto(outletCode: string, image: EncodedImage): Promise<void> {
    const batch = writeBatch(db);
    batch.set(photoRef(outletCode), {
      outletCode: assertValidOutletCode(outletCode),
      base64: image.base64,
      mimeType: image.mimeType,
      width: image.width,
      height: image.height,
      sizeBytes: image.sizeBytes,
      uploadedBy: getCurrentActor(),
      updatedAt: serverTimestamp(),
    });
    batch.update(shopRef(outletCode), {
      'shopDetails.shopPhotoPath': shopPhotoService.getPhotoPath(outletCode),
      'shopDetails.shopPhotoUpdatedAt': serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  },

  async deletePhoto(outletCode: string): Promise<void> {
    const batch = writeBatch(db);
    batch.delete(photoRef(outletCode));
    batch.update(shopRef(outletCode), {
      'shopDetails.shopPhotoPath': null,
      'shopDetails.shopPhotoUpdatedAt': null,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  },
};
