import { motion } from "framer-motion";

const technologies = [
  { name: "React", desc: "Frontend UI" },
  { name: "TypeScript", desc: "Type Safety" },
  { name: "Tailwind CSS", desc: "Styling Engine" },
  { name: "Firebase", desc: "Auth & Real-time" },
  { name: "Firestore", desc: "NoSQL Database" },
  { name: "Google Maps", desc: "Location Services" },
  { name: "OpenWeather", desc: "Climate Data" },
  { name: "OpenRouter", desc: "AI Orchestration" },
  { name: "WhatsApp API", desc: "Dispatch Alerts" },
];

export function TechnologyGrid() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Powered by Modern Tech</h2>
          <p className="mt-4 text-lg text-slate-600">Built on a robust, scalable architecture.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-6 py-4 bg-white rounded-xl border border-slate-200 shadow-sm text-center flex-grow sm:flex-grow-0"
            >
              <h3 className="font-semibold text-slate-900">{tech.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
