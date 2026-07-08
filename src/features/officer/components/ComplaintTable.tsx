import { Complaint } from "@/src/types/complaint";
import { formatDistanceToNow } from "date-fns";
import { Tag, MapPin, AlertCircle, Eye, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface ComplaintTableProps {
  complaints: Complaint[];
  onSelect: (complaint: Complaint) => void;
}

export function ComplaintTable({ complaints, onSelect }: ComplaintTableProps) {
  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "Critical": return "bg-rose-100 text-rose-700 border-rose-200";
      case "High": return "bg-orange-100 text-orange-700 border-orange-200";
      case "Medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Low": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Reported": return "text-amber-600 bg-amber-50";
      case "Investigating": return "text-blue-600 bg-blue-50";
      case "Resolved": return "text-emerald-600 bg-emerald-50";
      default: return "text-slate-600 bg-slate-50";
    }
  };

  if (complaints.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="flex flex-col items-center justify-center py-12 text-slate-500 bg-white rounded-xl border border-slate-100"
      >
        <AlertCircle className="w-12 h-12 mb-4 text-slate-300" />
        <p className="font-medium text-lg">No complaints found</p>
        <p className="text-sm">Try adjusting your filters</p>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider text-xs">
            <tr>
              <th className="px-4 py-4">Complaint</th>
              <th className="px-4 py-4">Status & Priority</th>
              <th className="px-4 py-4">Time</th>
              <th className="px-4 py-4">Upvotes</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <motion.tbody 
            initial="hidden" 
            animate="show" 
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.05 } }
            }}
            className="divide-y divide-slate-100"
          >
            {complaints.map(c => (
              <motion.tr 
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                key={c.id} 
                className="hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => onSelect(c)}
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    {c.imageUrl ? (
                      <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                        <img src={c.imageUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 text-slate-400">
                        <Eye className="w-5 h-5" />
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-slate-900 line-clamp-1 max-w-[200px]">{c.title || c.category}</h4>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1">
                        <Tag className="w-3 h-3" />
                        <span>{c.category}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-2 items-start">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusColor(c.status)}`}>
                      {c.status}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getPriorityColor(c.priority)}`}>
                      {c.priority || "Unrated"}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-500 whitespace-nowrap">
                  {formatDistanceToNow(new Date(c.createdAt), { addSuffix: true })}
                </td>
                <td className="px-4 py-4 font-semibold text-slate-700">
                  {c.upvotes || 0}
                </td>
                <td className="px-4 py-4">
                  <button 
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
}
