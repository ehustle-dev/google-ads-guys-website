import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

export type FirebaseClients = {
  app: FirebaseApp;
  auth: Auth;
};

function readConfig() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

export function isFirebaseConfigured(): boolean {
  const c = readConfig();
  return Boolean(c.apiKey && c.projectId && c.appId);
}

/**
 * Returns Firebase clients when env is configured. Otherwise null (callers should use demo/placeholder flows).
 */
export function getFirebaseClients(): FirebaseClients | null {
  const config = readConfig();
  if (!config.apiKey || !config.projectId || !config.appId) {
    return null;
  }

  const app = getApps().length ? getApps()[0]! : initializeApp(config);
  const auth = getAuth(app);
  return { app, auth };
}
