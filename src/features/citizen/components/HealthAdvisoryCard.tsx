import { HeartPulse, Info, Loader2 } from "lucide-react";
import { useHealthAdvice } from "@/src/hooks/useHealthAdvice";

interface HealthAdvisoryCardProps {
  aqi?: number;
  weather?: any;
}

export function HealthAdvisoryCard({ aqi = 85, weather = { temp: 28, condition: "Sunny" } }: HealthAdvisoryCardProps) {
  const { advisory, loading } = useHealthAdvice(aqi, weather);

  return (
    <div className="bg-rose-50 rounded-3xl border border-rose-100 p-5 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <HeartPulse className="w-24 h-24 text-rose-600" />
      </div>
      
      <div className="flex items-center gap-2 mb-3 relative z-10">
        <HeartPulse className="w-5 h-5 text-rose-600" />
        <h3 className="font-bold text-rose-900">Health Advisory</h3>
      </div>
      
      <div className="relative z-10 space-y-3">
        {loading ? (
          <div className="flex items-center gap-2 text-rose-600 text-sm py-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Generating personalized advice...
          </div>
        ) : advisory ? (
          <>
            <p className="text-sm font-medium text-rose-800 leading-relaxed">
              {advisory.advisory}
            </p>
            {advisory.precautions && advisory.precautions.length > 0 && (
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 flex gap-2 border border-rose-100/50">
                <Info className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="text-xs font-medium text-rose-700">
                  <strong>AI Precautions:</strong>
                  <ul className="list-disc pl-4 mt-1 space-y-1">
                    {advisory.precautions.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="text-sm font-medium text-rose-800 leading-relaxed">
            Due to moderate AQI levels ({aqi}), sensitive groups should consider limiting prolonged outdoor exertion.
          </p>
        )}
      </div>
    </div>
  );
}
