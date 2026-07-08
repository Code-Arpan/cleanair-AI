import { motion } from "framer-motion";
import { TrendingDown, Users, Clock, Building2 } from "lucide-react";

const stats = [
  { label: "Reduction in Response Time", value: "65%", icon: Clock, desc: "Faster incident resolution" },
  { label: "Active Citizen Reporters", value: "12,500+", icon: Users, desc: "Engaged community members" },
  { label: "Environmental Incidents Resolved", value: "8,240", icon: TrendingDown, desc: "Cleaned and verified" },
  { label: "Municipal Departments", value: "14", icon: Building2, desc: "Integrated across the city" },
];

export function StatisticsSection() {
  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Why It Matters</h2>
          <p className="mt-4 text-lg text-slate-600">Transforming how cities manage environmental health.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-4xl font-extrabold text-slate-900 mb-2">{stat.value}</div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">{stat.label}</h3>
              <p className="text-sm text-slate-500">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
