import { getDownloadURL, ref, type StorageReference } from 'firebase/storage';
import { storage } from './firebase/config';
import { assertValidOutletCode } from './shopService';

export const SHOP_PHOTO_FILE_NAME = 'shop_photo';
export const MAX_SHOP_PHOTO_BYTES = 5 * 1024 * 1024;

// One photo per outlet: shops/{outletCode}/shop_photo (uploads come in a later phase).
export const storageService = {
  getShopPhotoPath(outletCode: string): string {
    return `shops/${assertValidOutletCode(outletCode)}/${SHOP_PHOTO_FILE_NAME}`;
  },

  getShopPhotoRef(outletCode: string): StorageReference {
    return ref(storage, storageService.getShopPhotoPath(outletCode));
  },

  getDownloadUrl(path: string): Promise<string> {
    return getDownloadURL(ref(storage, path));
  },
};
