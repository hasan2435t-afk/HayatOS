export { initializeApp } from 'firebase/app';

export {
  getAuth,
  initializeAuth,
  indexedDBLocalPersistence,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithCredential,
  signOut
} from 'firebase/auth';

export {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';

export { Capacitor } from '@capacitor/core';
export { FirebaseAuthentication } from '@capacitor-firebase/authentication';
