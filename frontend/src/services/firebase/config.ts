import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { browserLocalPersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const ENV_KEYS = {
  apiKey: 'VITE_FIREBASE_API_KEY',
  authDomain: 'VITE_FIREBASE_AUTH_DOMAIN',
  projectId: 'VITE_FIREBASE_PROJECT_ID',
  storageBucket: 'VITE_FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'VITE_FIREBASE_MESSAGING_SENDER_ID',
  appId: 'VITE_FIREBASE_APP_ID',
} as const;

const readFirebaseConfig = (): FirebaseOptions => {
  const env = import.meta.env as Record<string, string | undefined>;
  const entries = Object.entries(ENV_KEYS).map(([option, envName]) => [option, env[envName]?.trim()] as const);
  const missing = entries.filter(([, value]) => !value).map(([option]) => ENV_KEYS[option as keyof typeof ENV_KEYS]);
  if (missing.length > 0) {
    throw new Error(`Missing Firebase environment variables: ${missing.join(', ')}. See .env.example.`);
  }
  return Object.fromEntries(entries) as FirebaseOptions;
};

export const firebaseApp = initializeApp(readFirebaseConfig());

// Keeps the admin signed in across browser restarts until they log out.
export const auth = initializeAuth(firebaseApp, { persistence: browserLocalPersistence });
export const db = getFirestore(firebaseApp);
export const storage = getStorage(firebaseApp);
export const firebaseProjectId = firebaseApp.options.projectId ?? '';
