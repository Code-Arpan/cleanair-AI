import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/src/features/auth/AuthContext";
import { userService } from "@/src/services/user/userService";
import { Card, CardContent } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { LanguageStep } from "./steps/LanguageStep";
import { LocationStep } from "./steps/LocationStep";
import { AccessibilityStep } from "./steps/AccessibilityStep";
import { NotificationStep } from "./steps/NotificationStep";
import { UserAccessibility, UserNotifications, UserLocation } from "@/src/types/user";

export function OnboardingWizard() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [language, setLanguage] = useState(user?.language || "English");

  const [accessibility, setAccessibility] = useState<UserAccessibility>(user?.accessibility || {
    largeText: false,
    highContrast: false,
    voiceAssistance: false,
    screenReader: false,
    reduceMotion: false,
  });

  const [notificationsEnabled, setNotificationsEnabled] = useState<UserNotifications>(user?.notificationsEnabled || {
    pushNotifications: true,
    environmentalAlerts: true,
    reportUpdates: true,
  });

  const [location, setLocation] = useState<UserLocation>(user?.currentLocation || {
    latitude: null,
    longitude: null,
    address: null,
    ward: null,
  });

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleFinish = async () => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      await userService.updateUserProfile(user.uid, {
        language,
        preferredLanguage: language,
        accessibility,
        notificationsEnabled,
        currentLocation: location,
        isProfileComplete: true,
      });
      await refreshUser();
      navigate("/citizen");
    } catch (error) {
      console.error("Failed to complete profile:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardContent className="p-8">
          <div className="mb-8 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-900">
              {step === 1 && "Choose Your Language"}
              {step === 2 && "Set Your Location"}
              {step === 3 && "Accessibility Settings"}
              {step === 4 && "Notification Preferences"}
            </h2>
            <div className="text-sm font-medium text-slate-500">Step {step} of 4</div>
          </div>

          <div className="min-h-[300px]">
            {step === 1 && <LanguageStep language={language} setLanguage={setLanguage} />}
            {step === 2 && <LocationStep location={location} setLocation={setLocation} />}
            {step === 3 && <AccessibilityStep accessibility={accessibility} setAccessibility={setAccessibility} />}
            {step === 4 && <NotificationStep notificationsEnabled={notificationsEnabled} setNotificationsEnabled={setNotificationsEnabled} />}
          </div>

          <div className="mt-8 flex justify-between items-center pt-6 border-t border-slate-100">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1 || isSubmitting}
              className="text-slate-600"
            >
              Back
            </Button>
            {step < 4 ? (
              <Button onClick={handleNext} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Continue
              </Button>
            ) : (
              <Button 
                onClick={handleFinish} 
                isLoading={isSubmitting} 
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Complete Setup
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
