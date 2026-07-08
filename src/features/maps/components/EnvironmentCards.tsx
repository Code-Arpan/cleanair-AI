import { Wind, Droplets, Thermometer, CloudFog, Zap, Eye, Gauge } from "lucide-react";
import { useAQI } from "../hooks/useAQI";
import { useWeather } from "../hooks/useWeather";
import { useEnvironmentalInsights } from "../hooks/useEnvironmentalInsights";
import { useAllComplaints } from "../hooks/useAllComplaints";

interface EnvironmentCardsProps {
  lat: number;
  lon: number;
}

function AQIBadge({ aqi }: { aqi: number }) {
  const color =
    aqi <= 50  ? 'bg-emerald-500' :
    aqi <= 100 ? 'bg-green-500' :
    aqi <= 200 ? 'bg-yellow-500' :
    aqi <= 300 ? 'bg-orange-500' :
    aqi <= 400 ? 'bg-rose-500' :
                 'bg-purple-700';
  const pct = Math.min(100, (aqi / 500) * 100);

  return (
    <div className="mt-2 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-700 ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

const POLLUTANT_LABELS: Record<string, string> = {
  pm25: 'PM2.5', pm10: 'PM10', no2: 'NO₂', so2: 'SO₂', co: 'CO', o3: 'O₃',
};

export function EnvironmentCards({ lat, lon }: EnvironmentCardsProps) {
  const roundedLat = Number(lat.toFixed(2));
  const roundedLon = Number(lon.toFixed(2));

  const { aqi, govData, forecast, loading: aqiLoading } = useAQI(roundedLat, roundedLon);
  const { data: weather, isLoading: weatherLoading } = useWeather(roundedLat, roundedLon);
  const { complaints } = useAllComplaints();

  const activeComplaints = complaints.filter(c => c.status !== 'Resolved').slice(0, 10);

  const { data: insights, isLoading: insightsLoading } = useEnvironmentalInsights(
    aqi?.aqi,
    weather,
    activeComplaints,
  );

  if (aqiLoading || weatherLoading) {
    return (
      <div className="animate-pulse flex flex-col gap-3">
        <div className="flex gap-2">
          <div className="h-28 bg-slate-200 rounded-3xl flex-1" />
          <div className="h-28 bg-slate-200 rounded-3xl flex-1" />
        </div>
        <div className="h-20 bg-slate-200 rounded-3xl w-full" />
      </div>
    );
  }

  const aqiBgClass =
    aqi?.category === 'Good'        ? 'bg-emerald-50 border-emerald-100 text-emerald-900' :
    aqi?.category === 'Satisfactory'? 'bg-green-50   border-green-100   text-green-900'   :
    aqi?.category === 'Moderate'    ? 'bg-yellow-50  border-yellow-100  text-yellow-900'  :
    aqi?.category === 'Poor'        ? 'bg-orange-50  border-orange-100  text-orange-900'  :
    aqi?.category === 'Very Poor'   ? 'bg-rose-50    border-rose-100    text-rose-900'     :
                                      'bg-purple-50  border-purple-100  text-purple-900';

  return (
    <div className="space-y-4 pointer-events-auto">

      {/* Top Row: AQI & Weather */}
      <div className="grid grid-cols-2 gap-3">

        {/* AQI Card */}
        <div className={`p-4 rounded-3xl border shadow-sm ${aqiBgClass}`}>
          <div className="flex items-center gap-1.5 opacity-80 mb-1">
            <CloudFog className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Air Quality</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black tracking-tighter">{aqi?.aqi ?? '—'}</span>
            <span className="text-sm font-semibold opacity-80">AQI</span>
          </div>
          <p className="text-sm font-semibold mt-0.5">{aqi?.category ?? 'Loading…'}</p>
          <AQIBadge aqi={aqi?.aqi ?? 0} />
        </div>

        {/* Weather Card */}
        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <Thermometer className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Weather</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black tracking-tighter text-slate-900">
              {weather?.temperature ?? '—'}°
            </span>
            {weather?.icon && (
              <img
                src={`https://openweathermap.org/img/wn/${weather.icon}.png`}
                alt={weather.description}
                className="w-8 h-8 -mt-1"
              />
            )}
          </div>
          {weather?.description && (
            <p className="text-xs text-slate-500 font-medium capitalize mb-1">{weather.description}</p>
          )}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
              <Droplets className="w-3 h-3" /> {weather?.humidity ?? 0}%
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
              <Wind className="w-3 h-3" /> {weather?.windSpeed ?? 0} km/h
            </div>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
              <Gauge className="w-3 h-3" /> {weather?.pressure ?? 0} hPa
            </div>
            <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
              <Eye className="w-3 h-3" /> {weather?.visibility ?? 0} km
            </div>
          </div>
        </div>
      </div>

      {/* Pollutant Breakdown */}
      {aqi && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Pollutant Levels</h3>
          <div className="grid grid-cols-3 gap-2">
            {(['pm25', 'pm10', 'no2', 'so2', 'co', 'o3'] as const).map(key => (
              <div key={key} className="bg-slate-50 rounded-xl p-2 text-center">
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">{POLLUTANT_LABELS[key]}</div>
                <div className="text-base font-black text-slate-800">{(aqi as any)[key]}</div>
                <div className="text-[9px] text-slate-400">µg/m³</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Insights Card */}
      {insightsLoading ? (
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center animate-pulse">
              <Zap className="w-3 h-3 text-blue-600" />
            </div>
            <div className="h-4 bg-slate-200 rounded w-24 animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-slate-200 rounded w-full animate-pulse" />
            <div className="h-3 bg-slate-200 rounded w-5/6 animate-pulse" />
          </div>
        </div>
      ) : insights ? (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Zap className="w-24 h-24" />
          </div>
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shadow-sm">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <h3 className="font-bold text-blue-950">AI Environmental Insight</h3>
          </div>
          <div className="space-y-3 relative z-10">
            <p className="text-sm text-blue-900 font-medium leading-relaxed">{insights.summary}</p>
            <div className="bg-white/60 rounded-xl p-3">
              <span className="text-xs font-bold text-blue-800/70 block mb-1 uppercase tracking-wider">Health Risk</span>
              <span className="font-semibold text-blue-950">{insights.healthRisk}</span>
            </div>
          </div>
        </div>
      ) : null}

      {/* AQI Forecast Timeline */}
      {forecast && (
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">24h Outlook</h3>
          <div className="flex justify-between items-end relative">
            <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-slate-200 -z-10" />
            {[
              { label: 'Now',  val: forecast.current },
              { label: '+6h',  val: forecast.plus6 },
              { label: '+12h', val: forecast.plus12 },
              { label: '+24h', val: forecast.plus24 },
            ].map((pt, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="text-xs font-bold text-slate-700">{pt.val}</div>
                <div
                  className={`w-3 rounded-t-sm ${
                    pt.val > 150 ? 'bg-rose-400' :
                    pt.val > 100 ? 'bg-orange-400' :
                    pt.val > 50  ? 'bg-yellow-400' : 'bg-emerald-400'
                  }`}
                  style={{ height: `${Math.max(10, pt.val / 3)}px` }}
                />
                <div className="text-[10px] font-semibold text-slate-400 uppercase">{pt.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gov Data Attribution */}
      {govData && (
        <div className="text-xs text-center text-slate-400 font-medium px-2">
          📡 CPCB Official AQI @ {govData.nearestStation}: <span className="font-bold text-slate-600">{govData.govAqi}</span>
        </div>
      )}
    </div>
  );
}
