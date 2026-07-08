import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, UserRole } from "@/src/types/user";
import { auth } from "@/src/services/firebase/auth";
import { userService } from "@/src/services/user/userService";
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  signOut,
  User as FirebaseUser
} from "firebase/auth";
import { useToast } from "@/src/components/ui/Toast";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  role: UserRole | null;
  loginCitizen: () => Promise<void>;
  loginOfficer: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchAndSetUser = async (firebaseUser: FirebaseUser | null) => {
    if (!firebaseUser) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      let dbUser = await userService.getUser(firebaseUser.uid);
      if (!dbUser) {
        dbUser = await userService.createUser(
          firebaseUser.uid,
          firebaseUser.email || "",
          firebaseUser.displayName || "Citizen",
          firebaseUser.photoURL,
          "CITIZEN"
        );
      } else {
        await userService.updateLastLogin(firebaseUser.uid);
      }
      setUser(dbUser);
    } catch (error) {
      console.error("Error fetching user data:", error);
      toast("Error fetching user profile.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      await fetchAndSetUser(firebaseUser);
    });
    return () => unsubscribe();
  }, []);

  const loginCitizen = async () => {
    try {
      setIsLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await fetchAndSetUser(result.user);
    } catch (error: any) {
      setIsLoading(false);
      console.error("Citizen login error:", error);
      toast(error.message || "Login failed", "error");
      throw error;
    }
  };

  const loginOfficer = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      const dbUser = await userService.getUser(result.user.uid);
      if (!dbUser || (dbUser.role !== "OFFICER" && dbUser.role !== "ADMIN")) {
        await signOut(auth);
        setUser(null);
        throw new Error("Unauthorized role. Officer access only.");
      }
      await userService.updateLastLogin(result.user.uid);
      setUser(dbUser);
    } catch (error: any) {
      setIsLoading(false);
      console.error("Officer login error:", error);
      toast(error.message || "Login failed", "error");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await signOut(auth);
      setUser(null);
    } catch (error: any) {
      console.error("Logout error:", error);
      toast("Failed to log out", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUser = async () => {
    if (auth.currentUser) {
      await fetchAndSetUser(auth.currentUser);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      isAuthenticated: !!user,
      role: user?.role || null,
      loginCitizen, 
      loginOfficer, 
      logout,
      refreshUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
