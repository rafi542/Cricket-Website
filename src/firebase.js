import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDH269zhp0Z-_MqdhBuR_leO921vpV51Tk",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "cricket-website-155b2.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "cricket-website-155b2",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "cricket-website-155b2.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "406653990883",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:406653990883:web:c867459428ff48220612d6",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-C0JD7JMNH2",
};

export const isFirebaseConfigured = Object.values(firebaseConfig).every(
  (value) => typeof value === "string" && value.trim()
);

const app = isFirebaseConfigured
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

export const auth = app ? getAuth(app) : null;

export const analytics = isSupported()
  .then((supported) => (supported ? getAnalytics(app) : null))
  .catch((error) => {
    console.error("Firebase Analytics could not be initialized.", error);
    return null;
  });

export const getFirebaseAuthErrorMessage = (error, fallback) => {
  if (!isFirebaseConfigured) {
    return "Firebase is not configured. Add your Firebase settings to the .env file.";
  }

  const messages = {
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/user-not-found": "Email or password is incorrect.",
    "auth/wrong-password": "Email or password is incorrect.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed": "Network error. Check your connection and try again.",
    "auth/email-already-in-use": "An account with this email already exists.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email.",
    "auth/operation-not-allowed": "Enable Email/Password sign-in in your Firebase Authentication settings.",
  };

  return messages[error?.code] || fallback;
};
