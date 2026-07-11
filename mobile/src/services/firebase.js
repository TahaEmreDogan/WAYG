import { initializeApp, getApps } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  updateProfile
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
};

export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean);

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });
  } catch (error) {
    auth = getAuth(app);
  }
  db = getFirestore(app);
}

export async function getFirebaseIdToken() {
  if (!auth) return "";
  return auth.currentUser?.getIdToken() || "";
}

export function subscribeToAuthState(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signInWithEmail(email, password) {
  if (!auth) throw new Error("Firebase config eksik.");
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function createAccountWithEmail(email, password) {
  if (!auth) throw new Error("Firebase config eksik.");
  return createUserWithEmailAndPassword(auth, email.trim(), password);
}

export async function updateCurrentUserProfile(profile) {
  if (!auth?.currentUser) throw new Error("Giris yapmalisin.");
  await updateProfile(auth.currentUser, profile);
}

export async function updateCurrentUserPassword(password) {
  if (!auth?.currentUser) throw new Error("Giris yapmalisin.");
  await updatePassword(auth.currentUser, password);
}

export async function sendPasswordReset(email) {
  if (!auth) throw new Error("Firebase config eksik.");
  await sendPasswordResetEmail(auth, email.trim());
}

export async function signOutCurrentUser() {
  if (!auth) return;
  await signOut(auth);
}

export { app, auth, db };
