import { Complaint } from "@/src/types/complaint";
import { Dispatch } from "@/src/types/dispatch";
import { AlertTriangle, Clock, CheckCircle2, Truck, Activity } from "lucide-react";
import { motion } from "motion/react";

interface DashboardCardsProps {
  complaints: Complaint[];
  dispatches: Dispatch[];
}

export function DashboardCards({ complaints, dispatches }: DashboardCardsProps) {
  const pending = complaints.filter(c => c.status === "Reported" || c.status === "Investigating").length;
  const critical = complaints.filter(c => c.priority === "Critical" && c.status !== "Resolved").length;
  
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const completedToday = complaints.filter(c => 
    c.status === "Resolved" && 
    new Date(c.updatedAt) >= today
  ).length;

  const activeDispatches = dispatches.filter(d => 
    d.status !== "Completed" && d.status !== "Verified"
  ).length;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <motion.div variants={item} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
            <Clock className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 leading-none">{pending}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Pending</div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item} className="bg-white p-5 rounded-xl border border-rose-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-rose-50 rounded-bl-full -z-10" />
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-rose-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-rose-700 leading-none">{critical}</div>
            <div className="text-xs font-semibold text-rose-500 uppercase tracking-wider mt-1">Critical</div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 leading-none">{completedToday}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Solved Today</div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item} className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Truck className="w-16 h-16 text-white" />
        </div>
        <div className="flex items-center gap-3 mb-2 relative z-10">
          <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white leading-none">{activeDispatches}</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Active Teams</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
