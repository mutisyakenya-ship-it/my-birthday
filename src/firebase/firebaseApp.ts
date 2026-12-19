import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}
console.log('Firebase configuration check:', {
  apiKeyPresent: Boolean(firebaseConfig.apiKey),
  apiKeyLength: firebaseConfig.apiKey?.length,
  apiKeyStartsCorrectly: firebaseConfig.apiKey?.startsWith('AIza'),
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain,
})
export const app = initializeApp(firebaseConfig)