import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK safely
if (!admin.apps.length) {
  admin.initializeApp();
}

export const db = admin.firestore();
export const auth = admin.auth();
export const storage = admin.storage();

// Helper for Firestore Timestamps
export const nowTimestamp = () => admin.firestore.FieldValue.serverTimestamp();
