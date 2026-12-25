import type { Timestamp } from 'firebase/firestore';

export type WithId<T> = T & { id: string };

export interface ActorRef {
  uid: string;
  email: string | null;
}

// admins/{uid} — provisioned only by trusted administrators (console / Admin SDK).
export interface AdminDocument {
  email: string;
  role: 'admin';
  isActive: boolean;
  displayName?: string;
  phone?: string;
}

export interface ShopMasterData {
  outletName: string;
  customerHierarchy: string | null;
  channelName: string | null;
  subChannelName: string | null;
  salesmanName: string | null;
  routeName: string | null;
}

// Reserved for the future staff application.
export interface ShopDetails {
  ownerName: string | null;
  ownerPhoneNumber: string | null;
  shopType: string | null;
  // Firestore path of the photo document (shopPhotos/{outletCode}), or null.
  shopPhotoPath: string | null;
  shopPhotoUpdatedAt: Timestamp | null;
  submittedAt: Timestamp | null;
  submittedBy: string | null;
}

export interface ShopLocation {
  latitude: number | null;
  longitude: number | null;
  address: string | null;
}

export interface ShopVerification {
  isVerified: boolean;
  verifiedBy: string | null;
  verifiedAt: Timestamp | null;
}

// shops/{outletCode}
export interface ShopDocument {
  outletCode: string;
  masterData: ShopMasterData;
  shopDetails: ShopDetails;
  location: ShopLocation;
  verification: ShopVerification;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  lastStaffUpdateAt: Timestamp | null;
}

export type ImportHistoryStatus = 'processing' | 'completed' | 'partial' | 'failed';

// shopPhotos/{outletCode} — one base64-encoded photo per outlet.
export interface ShopPhotoDocument {
  outletCode: string;
  base64: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  width: number;
  height: number;
  sizeBytes: number;
  uploadedBy: ActorRef;
  updatedAt: Timestamp | null;
}

// importHistory/{importId}
export interface ImportHistoryDocument {
  fileName: string;
  totalRecords: number;
  newRecords: number;
  updatedRecords: number;
  skippedRecords: number;
  failedRecords: number;
  importedBy: ActorRef;
  importedAt: Timestamp | null;
  importStatus: ImportHistoryStatus;
}

export type AuditAction =
  | 'shop_created'
  | 'master_data_updated'
  | 'shop_verified'
  | 'shop_unverified'
  | 'shop_photo_updated'
  | 'shop_deleted';

// auditLogs/{logId} — append-only.
export interface AuditLogDocument {
  action: AuditAction;
  outletCode: string;
  outletName: string;
  performedBy: ActorRef;
  timestamp: Timestamp | null;
  details: Record<string, unknown>;
}
