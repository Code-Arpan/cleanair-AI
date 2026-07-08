import { initializeApp } from "firebase/app";

// Firebase configuration using environment variables
// Note: This is an architectural placeholder for Milestone 1.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyANQbm9xGyOWZAcdm8l-FVZTHIOFEp5lPc",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "clean-air-district.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "clean-air-district",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "clean-air-district.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "768592434109",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:768592434109:web:1c75291c20fc8f3784f8d4",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-NHH4YRJL3J"
};

export const app = initializeApp(firebaseConfig);
