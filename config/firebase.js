export const firebaseConfig = {
  apiKey: process.env.NUXT_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NUXT_FIREBASE_AUTH_DOMAIN || "YOUR_AUTH_DOMAIN",
  projectId: process.env.NUXT_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: process.env.NUXT_FIREBASE_STORAGE_BUCKET || "YOUR_STORAGE_BUCKET",
  messagingSenderId: process.env.NUXT_FIREBASE_MESSAGING_SENDER_ID || "YOUR_MESSAGING_SENDER_ID",
  appId: process.env.NUXT_FIREBASE_APP_ID || "YOUR_APP_ID"
};

export const vapidKey = process.env.NUXT_FIREBASE_VAPID_KEY || "YOUR_VAPID_KEY"; 