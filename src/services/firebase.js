import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Firebase configuration using Vite environment variables (VITE_ prefix is required)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

let app;
let db;
let auth;
let storage;

// Fallback configuration check so the local engine doesn't crash without environment credentials
if (firebaseConfig.apiKey) {
  try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    storage = getStorage(app);
    console.log("Firebase initialized successfully.");
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.warn(
    "Firebase API key is missing. Forms and authentication will run in offline demo mode. " +
    "Please create a `.env` file in the root directory with your Firebase configuration parameters: \n\n" +
    "VITE_FIREBASE_API_KEY=YOUR_KEY\n" +
    "VITE_FIREBASE_AUTH_DOMAIN=YOUR_DOMAIN\n" +
    "VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID\n" +
    "VITE_FIREBASE_STORAGE_BUCKET=YOUR_BUCKET\n" +
    "VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID\n" +
    "VITE_FIREBASE_APP_ID=YOUR_APP_ID"
  );
}

export { app, db, auth, storage };
