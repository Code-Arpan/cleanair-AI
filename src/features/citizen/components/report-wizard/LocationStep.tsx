import { useState, useEffect } from "react";
import { MapPin, Navigation, Map as MapIcon, Loader2 } from "lucide-react";
import { LocationData } from "@/src/types/complaint";

interface LocationStepProps {
  location: LocationData | null;
  setLocation: (loc: LocationData) => void;
  onNext: () => void;
  onBack: () => void;
}

export function LocationStep({ location, setLocation, onNext, onBack }: LocationStepProps) {
  const [loading, setLoading] = useState(!location);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location) {
      detectLocation();
    }
  }, []);

  const detectLocation = () => {
    setLoading(true);
    setError(null);
    
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          address: "Fetching precise location..." // Simulated reverse geocoding
        });
        
        // Simulate API call for reverse geocoding
        setTimeout(() => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            address: "Sector 5, Kalyani, West Bengal"
          });
          setLoading(false);
        }, 800);
      },
      (err) => {
        setError("Could not get your location. Please ensure location services are enabled.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Location</h2>
        <p className="text-slate-500">Where is the incident located?</p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 relative overflow-hidden">
        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mb-4" />
            <p className="font-medium text-slate-600">Detecting your location...</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center text-rose-600">
            <MapPin className="w-8 h-8 mx-auto mb-3 opacity-50" />
            <p className="font-medium mb-4">{error}</p>
            <button onClick={detectLocation} className="px-4 py-2 bg-rose-100 rounded-lg text-sm font-semibold hover:bg-rose-200 transition-colors">
              Try Again
            </button>
          </div>
        ) : (
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900 mb-1">{location?.address}</h3>
              <p className="text-sm font-mono text-slate-500 mb-4">
                {location?.latitude.toFixed(6)}, {location?.longitude.toFixed(6)}
              </p>
              <button className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                <MapIcon className="w-4 h-4" />
                Adjust on Map
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4 pt-4">
        <button onClick={onBack} className="flex-1 py-4 font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors">
          Back
        </button>
        <button 
          onClick={onNext} 
          disabled={!location || loading}
          className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-2xl shadow-sm transition-colors"
        >
          Confirm Location
        </button>
      </div>
    </div>
  );
}
