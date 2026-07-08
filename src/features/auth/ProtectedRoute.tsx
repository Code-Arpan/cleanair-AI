import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { PageLoader } from "@/src/components/ui/Loader";
import { UserRole } from "@/src/types/user";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  requireProfileComplete?: boolean;
}

export function ProtectedRoute({ children, allowedRoles, requireProfileComplete = false }: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <PageLoader />;
  }

  if (!isAuthenticated || !user) {
    const loginPath = location.pathname.includes("officer") ? "/officer/login" : "/citizen/login";
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  if (requireProfileComplete && !user.isProfileComplete && user.role === "CITIZEN") {
    if (!location.pathname.includes("onboarding")) {
      return <Navigate to="/citizen/onboarding" replace />;
    }
  }

  return <>{children}</>;
}
