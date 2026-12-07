import { initializeApp, applicationDefault, cert, getApps } from "firebase-admin/app"
import { getStorage } from "firebase-admin/storage"

// On Vercel the service account JSON is passed via FIREBASE_SERVICE_ACCOUNT.
// Locally it falls back to GOOGLE_APPLICATION_CREDENTIALS (path to the JSON file).
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT

if (!getApps().length) {
  initializeApp({
    credential: serviceAccount
      ? cert(JSON.parse(serviceAccount))
      : applicationDefault(),
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  })
}

const adminStorage = getStorage()
export { adminStorage }
