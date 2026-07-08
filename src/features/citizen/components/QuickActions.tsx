import { PlusCircle, Map, FileText, HeartPulse, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function QuickActions() {
  const actions = [
    { label: "Report Issue", icon: PlusCircle, path: "/citizen/report", color: "text-emerald-600", bg: "bg-emerald-100", border: "border-emerald-200" },
    { label: "Pollution Map", icon: Map, path: "/citizen/map", color: "text-blue-600", bg: "bg-blue-100", border: "border-blue-200" },
    { label: "My Reports", icon: FileText, path: "/citizen/my-reports", color: "text-amber-600", bg: "bg-amber-100", border: "border-amber-200" },
    { label: "Health Advice", icon: HeartPulse, path: "/citizen", color: "text-rose-600", bg: "bg-rose-100", border: "border-rose-200" },
    { label: "Emergency", icon: Phone, path: "tel:112", color: "text-slate-600", bg: "bg-slate-100", border: "border-slate-200" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
      <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-5 gap-3">
        {actions.map((action) => (
          <motion.div key={action.label} variants={item}>
            <Link to={action.path} className="flex flex-col items-center gap-2 group">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${action.bg} ${action.color} border ${action.border} transition-transform group-hover:scale-105 shadow-sm`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold text-slate-600 text-center leading-tight">
                {action.label}
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
