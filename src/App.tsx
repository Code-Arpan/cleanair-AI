import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "@/src/components/layouts/AppLayout";
import { Navbar } from "@/src/components/layouts/Navbar";
import { Footer } from "@/src/components/layouts/Footer";
import { CitizenLayout } from "@/src/components/layouts/CitizenLayout";
import { OfficerLayout } from "@/src/components/layouts/OfficerLayout";
import { ProtectedRoute } from "@/src/features/auth/ProtectedRoute";
import { LandingPage } from "@/src/features/landing/LandingPage";
import { CitizenLogin } from "@/src/features/auth/CitizenLogin";
import { OfficerLogin } from "@/src/features/auth/OfficerLogin";
import { CitizenDashboard } from "@/src/features/citizen/CitizenDashboard";
import { OfficerDashboard } from "@/src/features/officer/OfficerDashboard";
import { SeedDataPage } from "@/src/pages/SeedDataPage";
import { ReportIssuePage } from "@/src/features/citizen/ReportIssuePage";
import { MyReports } from "@/src/features/reports/MyReports";
import { MapPage } from "@/src/features/maps/MapPage";
import { SettingsPage } from "@/src/features/settings/SettingsPage";
import { AccessibilityPage } from "@/src/features/settings/AccessibilityPage";
import { OnboardingWizard } from "@/src/features/onboarding/OnboardingWizard";
import { NotFound } from "@/src/pages/NotFound";
import { ErrorPage } from "@/src/pages/ErrorPage";

import { OfficerReports } from "@/src/features/officer/OfficerReports";

// Placeholders for unimplemented Officer routes

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div className="min-h-screen flex flex-col font-sans overflow-x-hidden text-slate-900 bg-white">
        <Navbar />
        <main className="flex-1 w-full flex flex-col">
          <LandingPage />
        </main>
        <Footer />
      </div>
    ),
    errorElement: <ErrorPage />,
  },
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "citizen/login", element: <CitizenLogin /> },
      { path: "officer/login", element: <OfficerLogin /> },
      { path: "accessibility", element: <AccessibilityPage /> },
      { path: "seed", element: <SeedDataPage /> },
      { path: "map", element: <MapPage /> },
      { 
        path: "citizen/onboarding", 
        element: (
          <ProtectedRoute allowedRoles={["CITIZEN"]}>
            <OnboardingWizard />
          </ProtectedRoute>
        ) 
      },
    ],
  },
  {
    path: "/citizen",
    element: (
      <ProtectedRoute allowedRoles={["CITIZEN", "ADMIN"]} requireProfileComplete>
        <CitizenLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <CitizenDashboard /> },
      { path: "dashboard", element: <CitizenDashboard /> },
      { path: "report", element: <ReportIssuePage /> },
      { path: "map", element: <MapPage /> },
      { path: "my-reports", element: <MyReports /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  {
    path: "/officer",
    element: (
      <ProtectedRoute allowedRoles={["OFFICER", "ADMIN"]}>
        <OfficerLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <OfficerDashboard /> },
      { path: "reports", element: <OfficerReports /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  {
    path: "/settings",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <SettingsPage /> }
    ]
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

