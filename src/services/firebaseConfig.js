import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, serverTimestamp, connectFirestoreEmulator } from 'firebase/firestore';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: "AIzaSyASPl-5mUtbW9LPDYHKkltD6-2R139gC2s",
  authDomain: "pontoapp-1d10f.firebaseapp.com",
  projectId: "pontoapp-1d10f",
  storageBucket: "pontoapp-1d10f.firebasestorage.app",
  messagingSenderId: "697720057627",
  appId: "1:697720057627:web:25c98181a4a70367afedbe",
  measurementId: "G-8HH0P21Y4J"
};

// Initialize Firebase only if it hasn't been initialized
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  console.log('Firebase initialized successfully');
} else {
  app = getApps()[0];
  console.log('Using existing Firebase app instance');
}

// Initialize services
export const db = getFirestore(app);
export const firestore = getFirestore(app);
export const auth = getAuth(app);

// Configure auth for web (persistence)
if (Platform.OS === 'web') {
  // Enable persistence for web
  import('firebase/auth').then(({ setPersistence, browserLocalPersistence }) => {
    setPersistence(auth, browserLocalPersistence).catch((error) => {
      console.warn('Could not set auth persistence:', error);
    });
  }).catch((error) => {
    console.warn('Could not import auth persistence:', error);
  });
}

// ServerTimestamp helper function
export const ServerTimestamp = () => serverTimestamp();

// Export app for potential future use
export default app;