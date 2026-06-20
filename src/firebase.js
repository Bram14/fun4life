import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  signInWithCustomToken,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
} from "firebase/firestore";

const firebaseConfig =
  typeof window.__firebase_config !== "undefined" && window.__firebase_config
    ? (typeof window.__firebase_config === "string" ? JSON.parse(window.__firebase_config) : window.__firebase_config)
    : {
        apiKey: "AIzaSyDm7EPUYAmnob8G2m1r_Vx1Qju1KPzqH7g",
        authDomain: "fun4life-web.firebaseapp.com",
        projectId: "fun4life-web",
        storageBucket: "fun4life-web.firebasestorage.app",
        messagingSenderId: "349803874548",
        appId: "1:349803874548:web:278748343118d2b16df6a1",
        measurementId: "G-R0H6JR8G3B",
      };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const appId =
  typeof window.__app_id !== "undefined" && window.__app_id
    ? window.__app_id
    : "fun4life-web";

// Expose window.Firebase for absolute backward compatibility
window.Firebase = {
  auth,
  db,
  appId,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
  collection,
  addDoc,
  onSnapshot,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
};

const initAuth = async () => {
  try {
    if (
      typeof window.__initial_auth_token !== "undefined" &&
      window.__initial_auth_token
    ) {
      await signInWithCustomToken(auth, window.__initial_auth_token);
    } else {
      await signInAnonymously(auth);
    }
  } catch (error) {
    try {
      await signInAnonymously(auth);
    } catch (err) {}
  }
};
initAuth();
