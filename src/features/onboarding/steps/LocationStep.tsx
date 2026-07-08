import React, { useState } from "react";
import { UserLocation } from "@/src/types/user";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { useToast } from "@/src/components/ui/Toast";

export function LocationStep({
  location,
  setLocation,
}: {
  location: UserLocation;
  setLocation: React.Dispatch<React.SetStateAction<UserLocation>>;
}) {
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();

  const requestLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation((l) => ({
            ...l,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }));
          toast("Location acquired successfully", "success");
          setIsLocating(false);
        },
        (error) => {
          console.error(error);
          toast("Location access denied or failed", "error");
          setIsLocating(false);
        }
      );
    } else {
      toast("Geolocation is not supported by your browser", "error");
      setIsLocating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-center space-y-4">
        <h3 className="font-semibold text-emerald-900">Auto-detect Location</h3>
        <p className="text-sm text-emerald-800">
          Allow access to your device's location to automatically assign you to the correct municipal ward.
        </p>
        <Button 
          onClick={requestLocation} 
          isLoading={isLocating}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          Grant Location Access
        </Button>
        {location.latitude && location.longitude && (
          <p className="text-xs font-bold text-emerald-700">Location captured: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</p>
        )}
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-slate-500">Or enter manually</span>
        </div>
      </div>

      <div className="space-y-4">
        <Input
          label="City / Address"
          placeholder="Enter your locality or city"
          value={location.address || ""}
          onChange={(e) => setLocation((l) => ({ ...l, address: e.target.value }))}
        />
        <Input
          label="Ward Number (Optional)"
          placeholder="e.g. Ward 12"
          value={location.ward || ""}
          onChange={(e) => setLocation((l) => ({ ...l, ward: e.target.value }))}
        />
      </div>
    </div>
  );
}
