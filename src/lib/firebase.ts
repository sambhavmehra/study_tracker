import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics } from 'firebase/analytics'

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQ5cy-6W6D0iAjCT3b8FxrFnAu1v1ffOI",
  authDomain: "study-be737.firebaseapp.com",
  projectId: "study-be737",
  storageBucket: "study-be737.firebasestorage.app",
  messagingSenderId: "740500096735",
  appId: "1:740500096735:web:81d9081b125641cd21cb6a",
  measurementId: "G-76X6Y0Q2D7"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase services
export const auth = getAuth(app)
export const db = getFirestore(app)

// Initialize Analytics (only in production)
let analytics;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app)
  } catch (error) {
    console.warn('Analytics initialization failed:', error)
  }
}

export { analytics }
export default app
