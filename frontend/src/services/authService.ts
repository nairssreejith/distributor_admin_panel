import { FirebaseError } from 'firebase/app';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import type { AdminDocument } from '@/types/firestore';
import { auth, db } from './firebase/config';
import { COLLECTIONS } from './firebase/collections';

export type AuthErrorCode = 'invalid_credentials' | 'not_authorized' | 'too_many_requests' | 'network' | 'unknown';

const ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  invalid_credentials: 'Incorrect email or password.',
  not_authorized: 'This account is not authorised to access the admin panel.',
  too_many_requests: 'Too many attempts. Please wait a few minutes and try again.',
  network: 'Unable to reach the server. Check your internet connection.',
  unknown: 'Unable to sign in right now. Please try again.',
};

export class AdminAuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode) {
    super(ERROR_MESSAGES[code]);
    this.name = 'AdminAuthError';
    this.code = code;
  }
}

const FIREBASE_CODE_MAP: Record<string, AuthErrorCode> = {
  'auth/invalid-credential': 'invalid_credentials',
  'auth/invalid-login-credentials': 'invalid_credentials',
  'auth/wrong-password': 'invalid_credentials',
  'auth/user-not-found': 'invalid_credentials',
  'auth/invalid-email': 'invalid_credentials',
  'auth/user-disabled': 'not_authorized',
  'permission-denied': 'not_authorized',
  'auth/too-many-requests': 'too_many_requests',
  'auth/network-request-failed': 'network',
  unavailable: 'network',
};

export const toAdminAuthError = (error: unknown): AdminAuthError => {
  if (error instanceof AdminAuthError) return error;
  const code = error instanceof FirebaseError ? FIREBASE_CODE_MAP[error.code] : undefined;
  return new AdminAuthError(code ?? 'unknown');
};

export interface AdminSession {
  user: User;
  admin: AdminDocument;
}

export const isActiveAdmin = (record: AdminDocument | null): record is AdminDocument =>
  record !== null && record.role === 'admin' && record.isActive === true;

export const authService = {
  async getAdminRecord(uid: string): Promise<AdminDocument | null> {
    const snapshot = await getDoc(doc(db, COLLECTIONS.admins, uid));
    return snapshot.exists() ? (snapshot.data() as AdminDocument) : null;
  },

  // Throws AdminAuthError; accounts without an active admins/{uid} record are signed out.
  async resolveAdminSession(user: User): Promise<AdminSession> {
    try {
      const admin = await authService.getAdminRecord(user.uid);
      if (!isActiveAdmin(admin)) throw new AdminAuthError('not_authorized');
      return { user, admin };
    } catch (error) {
      await signOut(auth);
      throw toAdminAuthError(error);
    }
  },

  async login(email: string, password: string): Promise<AdminSession> {
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      return await authService.resolveAdminSession(credential.user);
    } catch (error) {
      throw toAdminAuthError(error);
    }
  },

  logout(): Promise<void> {
    return signOut(auth);
  },

  onAuthChange(callback: (user: User | null) => void): () => void {
    return onAuthStateChanged(auth, callback);
  },
};
