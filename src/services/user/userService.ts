import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/src/services/firebase/firestore";
import { User, UserRole, UserAccessibility, UserNotifications, UserLocation } from "@/src/types/user";

const DEFAULT_ACCESSIBILITY: UserAccessibility = {
  largeText: false,
  highContrast: false,
  voiceAssistance: false,
  screenReader: false,
  reduceMotion: false,
};

const DEFAULT_NOTIFICATIONS: UserNotifications = {
  pushNotifications: true,
  environmentalAlerts: true,
  reportUpdates: true,
};

const DEFAULT_LOCATION: UserLocation = {
  latitude: null,
  longitude: null,
  address: null,
  ward: null,
};

export const userService = {
  async getUser(uid: string): Promise<User | null> {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as User;
    }
    return null;
  },

  async createUser(
    uid: string,
    email: string,
    name: string,
    photoURL: string | null,
    role: UserRole = "CITIZEN"
  ): Promise<User> {
    const now = new Date().toISOString();
    const newUser: User = {
      uid,
      email,
      name,
      photoURL,
      role,
      language: "English",
      preferredLanguage: "English",
      isProfileComplete: false,
      accessibility: DEFAULT_ACCESSIBILITY,
      notificationsEnabled: DEFAULT_NOTIFICATIONS,
      currentLocation: DEFAULT_LOCATION,
      createdAt: now,
      lastLogin: now,
    };

    await setDoc(doc(db, "users", uid), newUser);
    return newUser;
  },

  async updateLastLogin(uid: string): Promise<void> {
    const docRef = doc(db, "users", uid);
    await updateDoc(docRef, {
      lastLogin: new Date().toISOString(),
    });
  },

  async updateUserProfile(
    uid: string,
    updates: Partial<Pick<User, "language" | "preferredLanguage" | "accessibility" | "notificationsEnabled" | "currentLocation" | "isProfileComplete">>
  ): Promise<void> {
    const docRef = doc(db, "users", uid);
    await updateDoc(docRef, updates);
  },
};
