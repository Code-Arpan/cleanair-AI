import { motion } from "framer-motion";
import { UserPlus, Brain, ShieldAlert, UserCheck, Truck, MessageSquare, CheckSquare, BellRing } from "lucide-react";

const steps = [
  { title: "Citizen Reports", desc: "Upload photo & location", icon: UserPlus },
  { title: "AI Verification", desc: "Auto-tags hazards", icon: Brain },
  { title: "Priority Assignment", desc: "Smart routing", icon: ShieldAlert },
  { title: "Officer Review", desc: "Validates incident", icon: UserCheck },
  { title: "Department Dispatch", desc: "Teams deployed", icon: Truck },
  { title: "WhatsApp Alert", desc: "Status updates", icon: MessageSquare },
  { title: "Team Completes", desc: "Resolves issue", icon: CheckSquare },
  { title: "Citizen Updated", desc: "Resolution verified", icon: BellRing },
];

export function HowItWorksTimeline() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">How CleanAir AI Works</h2>
          <p className="mt-4 text-lg text-slate-600">A seamless workflow from reporting to resolution.</p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-emerald-100 -translate-y-1/2" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 bg-white rounded-full shadow-sm border border-slate-100 flex items-center justify-center text-emerald-600 mb-4 relative z-10">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
