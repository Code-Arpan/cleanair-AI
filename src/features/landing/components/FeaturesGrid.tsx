import { motion } from "framer-motion";
import { Zap, Brain, Map, Activity, Accessibility, LayoutDashboard, MessageCircle, HeartPulse, Languages } from "lucide-react";

const features = [
  { title: "30 Second Reporting", desc: "Report issues instantly with location and photo.", icon: Zap },
  { title: "AI Verification", desc: "Automated categorization and hazard detection.", icon: Brain },
  { title: "Live Pollution Map", desc: "Real-time visualization of district air quality.", icon: Map },
  { title: "Real-Time Tracking", desc: "Track municipal response teams live.", icon: Activity },
  { title: "Accessibility Support", desc: "Voice reporting and high-contrast modes.", icon: Accessibility },
  { title: "Indian Languages", desc: "Full support for local language interfaces.", icon: Languages },
  { title: "Municipality Dashboard", desc: "Command center for response officers.", icon: LayoutDashboard },
  { title: "WhatsApp Dispatch", desc: "Automated alerts sent directly to WhatsApp.", icon: MessageCircle },
  { title: "Health Advisory", desc: "AI-generated recommendations based on AQI.", icon: HeartPulse },
];

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Key Features</h2>
          <p className="mt-4 text-lg text-slate-600">Built for speed, accuracy, and municipal efficiency.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-100 hover:bg-emerald-50/30 transition-colors group"
            >
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
