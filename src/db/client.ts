import { getApps, initializeApp, cert, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let firestoreInstance: Firestore | null = null;

function initFirebase(): Firestore | null {
  if (firestoreInstance) return firestoreInstance;

  try {
    let app: App;

    if (getApps().length > 0) {
      app = getApps()[0];
    } else {
      const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
      const projectId = process.env.FIREBASE_PROJECT_ID;
      const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
      const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

      if (rawServiceAccount) {
        const parsed = JSON.parse(rawServiceAccount);
        app = initializeApp({
          credential: cert(parsed),
        });
      } else if (projectId && clientEmail && privateKey) {
        app = initializeApp({
          credential: cert({
            projectId,
            clientEmail,
            privateKey,
          }),
        });
      } else if (projectId) {
        // Fallback for environments with ADC (Application Default Credentials)
        app = initializeApp({ projectId });
      } else {
        // Firebase is not configured — run in zero-config static mode
        return null;
      }
    }

    firestoreInstance = getFirestore(app);
    return firestoreInstance;
  } catch (error) {
    console.error("Failed to initialize Firebase Firestore:", error);
    return null;
  }
}

/**
 * Firebase Firestore instance.
 * Without Firebase credentials set, `db` is null and callers fall back to the
 * static menu in src/lib/menu-data.ts — the site stays fully functional as a
 * static showcase with no database.
 */
export const db: Firestore | null = initFirebase();
