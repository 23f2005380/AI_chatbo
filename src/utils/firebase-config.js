// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Firebase configuration
// Prefer providing values via environment variables (REACT_APP_FIREBASE_*)
// to avoid committing secrets to the repo. If you don't provide env vars,
// the hardcoded fallback will be used (kept for demo/dev convenience).
// To override, create a `.env.local` with REACT_APP_FIREBASE_API_KEY etc.
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyC4Y9BN25cxZxX3ODVDa5_iczoAicw8vWI",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "netflix-clone-c05df.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "netflix-clone-c05df",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "netflix-clone-c05df.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "317310377165",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:317310377165:web:5567763aea3d6b46c01d84",
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "G-2QJB2HNFHG",
};

// Initialize Firebase app (will bootstrap using env overrides when present)
const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
export const db = getFirestore(app);
