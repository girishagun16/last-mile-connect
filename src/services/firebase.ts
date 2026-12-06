import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

export interface FirebaseConfigOptions {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

// Read from Vite environment variables
const envConfig: FirebaseConfigOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || ''
};

// Check if valid Firebase configuration is active
export function isFirebaseConfigured(config: FirebaseConfigOptions = envConfig): boolean {
  return Boolean(
    config.apiKey &&
    config.projectId &&
    !config.apiKey.includes('YourApiKeyHere') &&
    config.apiKey.length > 10
  );
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

export function getFirebaseApp(customConfig?: FirebaseConfigOptions): {
  app: FirebaseApp | null;
  auth: Auth | null;
  db: Firestore | null;
  storage: FirebaseStorage | null;
  isLive: boolean;
} {
  const config = customConfig || envConfig;

  if (isFirebaseConfigured(config)) {
    if (!app && !getApps().length) {
      try {
        app = initializeApp(config);
        auth = getAuth(app);
        db = getFirestore(app);
        storage = getStorage(app);
        console.log('✅ Firebase initialized successfully with project:', config.projectId);
      } catch (err) {
        console.warn('Firebase initialization error:', err);
      }
    }
    return { app, auth, db, storage, isLive: true };
  }

  return { app: null, auth: null, db: null, storage: null, isLive: false };
}
