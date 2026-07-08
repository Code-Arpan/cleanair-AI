export type UserRole = "CITIZEN" | "OFFICER" | "ADMIN";

export interface UserAccessibility {
  largeText: boolean;
  highContrast: boolean;
  voiceAssistance: boolean;
  screenReader: boolean;
  reduceMotion: boolean;
}

export interface UserNotifications {
  pushNotifications: boolean;
  environmentalAlerts: boolean;
  reportUpdates: boolean;
}

export interface UserLocation {
  latitude: number | null;
  longitude: number | null;
  address: string | null;
  ward: string | null;
}

export interface User {
  uid: string;
  email: string;
  name: string;
  photoURL: string | null;
  role: UserRole;
  language: string;
  preferredLanguage: string;
  isProfileComplete: boolean;
  currentLocation: UserLocation;
  accessibility: UserAccessibility;
  notificationsEnabled: UserNotifications;
  createdAt: string;
  lastLogin: string;
}
