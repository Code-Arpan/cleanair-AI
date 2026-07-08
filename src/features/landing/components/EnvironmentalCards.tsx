import { motion } from "framer-motion";
import { Cloud, Wind, Thermometer, Droplets, AlertTriangle, CheckCircle2 } from "lucide-react";

const metrics = [
  { label: "Current AQI", value: "85", unit: "Moderate", icon: Cloud, color: "text-amber-500", bg: "bg-amber-50" },
  { label: "Temperature", value: "24", unit: "°C", icon: Thermometer, color: "text-rose-500", bg: "bg-rose-50" },
  { label: "Humidity", value: "62", unit: "%", icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Wind Speed", value: "12", unit: "km/h", icon: Wind, color: "text-teal-500", bg: "bg-teal-50" },
  { label: "Active Reports", value: "14", unit: "Pending", icon: AlertTriangle, color: "text-orange-500", bg: "bg-orange-50" },
  { label: "Resolved Today", value: "28", unit: "Cases", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
];

export function EnvironmentalCards() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Live Environmental Overview</h2>
          <p className="mt-4 text-lg text-slate-600">Real-time municipal metrics across the district.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
              >
                <div className={`w-12 h-12 ${metric.bg} ${metric.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-medium text-slate-500 mb-1">{metric.label}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900">{metric.value}</span>
                </div>
                <span className="text-xs font-medium text-slate-400 mt-1">{metric.unit}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
