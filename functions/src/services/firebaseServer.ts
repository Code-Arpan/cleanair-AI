import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import path from "path";
import fs from "fs";

if (!getApps().length) {
  const serviceAccountPath = path.join(process.cwd(), "serviceAccountKey.json");

  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf-8"));
    initializeApp({ credential: cert(serviceAccount) });
    console.log("✅ Firebase Admin: service account file");
  } else if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    initializeApp({ credential: cert(serviceAccount) });
    console.log("✅ Firebase Admin: env service account");
  } else {
    // Fallback: use project ID only (works on GCP, or for testing without writes)
    initializeApp({ projectId: process.env.VITE_FIREBASE_PROJECT_ID });
    console.warn("⚠️  Firebase Admin: no credentials — Firestore writes may fail. Add serviceAccountKey.json");
  }
}

export const db = getFirestore();
db.settings({ ignoreUndefinedProperties: true });
