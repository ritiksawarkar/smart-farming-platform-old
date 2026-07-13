import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Load environment variables for Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if Firebase env vars are provided and not placeholders
const hasFirebaseConfig =
  !!(firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    !firebaseConfig.apiKey.includes('YOUR_') &&
    !firebaseConfig.projectId.includes('YOUR_'));

// Safely read localStorage only in a browser context (not during Vite SSR transform)
function isSimulationOverridden() {
  try {
    return typeof window !== 'undefined' &&
      window.localStorage &&
      localStorage.getItem('force_simulation_mode') === 'true';
  } catch {
    return false;
  }
}

let app;
let db = null;
let auth = null;
let googleProvider = null;
let isConfigured = false;

if (hasFirebaseConfig && !isSimulationOverridden()) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    isConfigured = true;
    console.log('🔥 Firebase and Authentication successfully initialized.');
  } catch (error) {
    console.error('⚠️ Error initializing Firebase: ', error);
    isConfigured = false;
  }
} else {
  console.warn(
    '🔌 Firebase environment variables not configured or simulation mode active. Running in SIMULATION/MOCK mode.'
  );
}

export { db, auth, googleProvider, isConfigured, hasFirebaseConfig };
export default db;
