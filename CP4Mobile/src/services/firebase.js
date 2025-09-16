// src/services/firebase.js
import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  GoogleAuthProvider,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔑 Config do Firebase (substituir pelos seus dados)
const firebaseConfig = {
  apiKey: "AIzaSyDXzniK4mnDNbeuAOsrFfdvJ1LMDLW_9C8",
  authDomain: "cp4mobile-70a87.firebaseapp.com",
  projectId: "cp4mobile-70a87",
  storageBucket: "cp4mobile-70a87.firebasestorage.app",
  messagingSenderId: "853535349341",
  appId: "1:853535349341:web:903d07acde240cc4220bb4"
};

// Inicializa app
const app = initializeApp(firebaseConfig);

// Inicializa Auth com persistência usando AsyncStorage
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore
const db = getFirestore(app);

// Provider Google
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider };
export default app;
