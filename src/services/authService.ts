import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

const provider = new GoogleAuthProvider();

let isLoggingIn = false;

export const loginWithGoogle = async () => {
  if (isLoggingIn) return;
  isLoggingIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    // Sync user profile
    await setDoc(doc(db, 'users', user.uid), {
      id: user.uid,
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      lastLogin: serverTimestamp()
    }, { merge: true });

    return user;
  } catch (error: any) {
    if (error.code === 'auth/cancelled-popup-request' || error.code === 'auth/popup-closed-by-user') {
      console.warn('Login popup was cancelled or closed.');
      return null;
    }
    console.error('Login error:', error);
    throw error;
  } finally {
    isLoggingIn = false;
  }
};

export const logout = () => signOut(auth);

export const subscribeToAuth = (callback: (user: any) => void) => {
  return onAuthStateChanged(auth, callback);
};
