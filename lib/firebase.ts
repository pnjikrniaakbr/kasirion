/**
 * lib/firebase.ts
 * Inisialisasi Firebase Client SDK menggunakan pola singleton getApps()
 * Aman dari duplikasi inisialisasi pada Next.js (Fast Refresh / SSR)
 * Dilengkapi graceful detection jika environment variable belum dikonfigurasi.
 */

import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/**
 * Memeriksa apakah konfigurasi Firebase di .env.local terdefinisi dengan valid.
 */
export function checkIsFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.apiKey.length > 5 &&
      firebaseConfig.projectId &&
      !firebaseConfig.projectId.includes("placeholder") &&
      !firebaseConfig.projectId.includes("your-project-id")
  );
}

export const isFirebaseConfigured = checkIsFirebaseConfigured();

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

if (typeof window !== "undefined" || isFirebaseConfigured) {
  if (isFirebaseConfigured) {
    try {
      app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      db = getFirestore(app);
    } catch (error) {
      console.warn(
        "[Firebase] Gagal menginisialisasi Firebase SDK, beralih ke in-memory store:",
        error
      );
      app = null;
      db = null;
    }
  }
}

export { app, db };

export function getFirebaseDb(): Firestore | null {
  return db;
}
