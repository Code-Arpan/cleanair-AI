import { Wind, Activity } from "lucide-react";

export function PollutionSummary() {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900">Pollution Summary</h3>
        <Wind className="w-5 h-5 text-slate-400" />
      </div>
      
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 rounded-full border-4 border-amber-400 flex items-center justify-center relative">
          <span className="text-xl font-bold text-slate-900">85</span>
        </div>
        <div>
          <div className="text-sm font-semibold text-amber-600 uppercase tracking-wide">Moderate</div>
          <div className="text-xs font-medium text-slate-500">Primary pollutant: PM2.5</div>
        </div>
      </div>
      
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500">Forecast (Next 24h)</span>
          <Activity className="w-4 h-4 text-emerald-500" />
        </div>
        <p className="text-sm font-medium text-slate-700">
          Air quality is expected to improve slightly overnight with increasing wind speeds.
        </p>
      </div>
    </div>
  );
}
