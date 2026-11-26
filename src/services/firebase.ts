import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  firestoreDatabaseId?: string;
}

export type OperationType = 'create' | 'read' | 'update' | 'delete' | 'list';

export interface FirestoreErrorInfo {
  error: Error;
  operationType: OperationType;
  path: string;
  authInfo: {
    uid?: string;
    email?: string;
    role?: string;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string,
  authInfo?: { uid?: string; email?: string; role?: string }
): FirestoreErrorInfo {
  const err = error instanceof Error ? error : new Error(String(error));
  const errorInfo: FirestoreErrorInfo = {
    error: err,
    operationType,
    path,
    authInfo: authInfo || {}
  };

  console.error(`[Firestore Security/Execution Error] [${operationType.toUpperCase()}] on '${path}':`, {
    message: err.message,
    name: err.name,
    authInfo
  });

  return errorInfo;
}

const CONFIG_STORAGE_KEY = 'amir_hamza_firebase_custom_config';

export function getSavedFirebaseConfig(): FirebaseConfig | null {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.projectId && parsed.apiKey) {
        return parsed as FirebaseConfig;
      }
    }
  } catch (e) {
    console.warn('Error reading stored Firebase config', e);
  }

  // Check Vite environment variables
  if (import.meta.env.VITE_FIREBASE_PROJECT_ID && import.meta.env.VITE_FIREBASE_API_KEY) {
    return {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
      firestoreDatabaseId: import.meta.env.VITE_FIREBASE_DATABASE_ID || '(default)'
    };
  }

  return null;
}

export function saveCustomFirebaseConfig(config: FirebaseConfig): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    window.location.reload();
  } catch (e) {
    console.error('Failed to save Firebase config', e);
  }
}

export function clearCustomFirebaseConfig(): void {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
    window.location.reload();
  } catch (e) {
    console.error('Failed to remove Firebase config', e);
  }
}

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let isFirebaseLive = false;

const config = getSavedFirebaseConfig();

if (config) {
  try {
    if (!getApps().length) {
      app = initializeApp(config);
    } else {
      app = getApp();
    }
    db = getFirestore(app, config.firestoreDatabaseId || '(default)');
    auth = getAuth(app);
    isFirebaseLive = true;
  } catch (err) {
    console.warn('Firebase initialization with stored config failed, falling back to local persistent store:', err);
    isFirebaseLive = false;
  }
}

export { app, db, auth, isFirebaseLive };

/**
 * Validates connection to Firestore backend
 */
export async function testFirestoreConnection(): Promise<{ ok: boolean; message: string }> {
  if (!db) {
    return { ok: false, message: 'Firebase not configured with active credentials' };
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return { ok: true, message: 'Connected to Cloud Firestore live server' };
  } catch (error: unknown) {
    const err = error as { code?: string; message?: string };
    if (err?.code === 'permission-denied') {
      // Permission denied still confirms server connectivity!
      return { ok: true, message: 'Connected to Cloud Firestore (enforcing rules)' };
    }
    return { ok: false, message: err?.message || 'Firestore connection check failed' };
  }
}
