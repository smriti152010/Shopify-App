// Firebase SDKs import karein
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

// Aapka real Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCCmwaEvTRwl456JpwX8991yF0cvZQG3dw",
  authDomain: "shopify-clone15.firebaseapp.com",
  // Aapka database link jo aapne diya tha:
  databaseURL: "https://shopify-clone15-default-rtdb.firebaseio.com", 
  projectId: "shopify-clone15",
  storageBucket: "shopify-clone15.firebasestorage.app",
  messagingSenderId: "946335168028",
  appId: "1:946335168028:web:a89b04fc4621bc663ad1d9",
  measurementId: "G-Z8RJQ5H8K7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (Optional)
const analytics = getAnalytics(app);

// Services ko export karein taaki baaki files (Login, Signup) ise use kar sakein
export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;