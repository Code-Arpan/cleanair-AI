import { Cloud, Wind, Thermometer, Droplets, AlertTriangle } from "lucide-react";

interface QuickStatsProps {
  stats: {
    aqi: number;
    aqiCategory: string;
    temperature: number;
    windSpeed: number;
    humidity: number;
    activeReports: number;
  };
}

export function QuickStats({ stats }: QuickStatsProps) {
  const metrics = [
    { label: "Nearby AQI", value: stats.aqi.toString(), unit: stats.aqiCategory, icon: Cloud, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "Temperature", value: stats.temperature.toString(), unit: "°C", icon: Thermometer, color: "text-rose-500", bg: "bg-rose-50" },
    { label: "Wind Speed", value: stats.windSpeed.toString(), unit: "km/h", icon: Wind, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Humidity", value: stats.humidity.toString(), unit: "%", icon: Droplets, color: "text-teal-500", bg: "bg-teal-50" },
    { label: "Active Reports", value: stats.activeReports.toString(), unit: "Nearby", icon: AlertTriangle, color: "text-orange-500", bg: "bg-orange-50" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div key={metric.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center text-center hover:border-slate-200 transition-colors">
            <div className={`w-10 h-10 ${metric.bg} ${metric.color} rounded-xl flex items-center justify-center mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-medium text-slate-500 mb-1">{metric.label}</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-slate-900">{metric.value}</span>
            </div>
            <span className="text-[10px] font-semibold text-slate-400 mt-1 uppercase tracking-wider">{metric.unit}</span>
          </div>
        );
      })}
    </div>
  );
}
