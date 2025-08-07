import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBBXoL8FvtnIfgDQwfqoIXAAlA1z8ZenCY",
  authDomain: "farmhouse-51f95.firebaseapp.com",
  databaseURL:
    "https://farmhouse-51f95-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "farmhouse-51f95",
  storageBucket: "farmhouse-51f95.firebasestorage.app",
  messagingSenderId: "211879483676",
  appId: "1:211879483676:web:a115e8141caa351ede02d9",
  measurementId: "G-XRVYYH3RXH",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const database = getDatabase(app);
