import { TimelineEvent } from "@/src/types/complaint";
import { CheckCircle2, Clock, Truck, ShieldCheck, Activity, MessageCircle, Navigation } from "lucide-react";
import { format } from "date-fns";

interface TimelineProps {
  timeline: TimelineEvent[];
}

export function Timeline({ timeline }: TimelineProps) {
  // Sort timeline newest first
  const sorted = [...timeline].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getEventIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "reported": return <Activity className="w-4 h-4" />;
      case "dispatched": return <Truck className="w-4 h-4" />;
      case "whatsapp delivered": return <MessageCircle className="w-4 h-4" />;
      case "job done clicked": return <Navigation className="w-4 h-4" />;
      case "verified": return <ShieldCheck className="w-4 h-4" />;
      case "resolved": return <CheckCircle2 className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getEventColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "reported": return "bg-blue-100 text-blue-600 border-blue-200";
      case "dispatched": return "bg-orange-100 text-orange-600 border-orange-200";
      case "whatsapp delivered": return "bg-green-100 text-green-600 border-green-200";
      case "job done clicked": return "bg-teal-100 text-teal-600 border-teal-200";
      case "verified": return "bg-indigo-100 text-indigo-600 border-indigo-200";
      case "resolved": return "bg-emerald-100 text-emerald-600 border-emerald-200";
      default: return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  if (!sorted.length) return null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h4 className="font-bold text-slate-900 mb-4">Action Timeline</h4>
      <div className="space-y-4">
        {sorted.map((event, idx) => (
          <div key={idx} className="flex gap-4 relative">
            {idx !== sorted.length - 1 && (
              <div className="absolute left-[15px] top-8 bottom-[-16px] w-0.5 bg-slate-100" />
            )}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border relative z-10 ${getEventColor(event.status)}`}>
              {getEventIcon(event.status)}
            </div>
            <div className="pt-1.5 pb-2">
              <p className="text-sm font-semibold text-slate-900">{event.status}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {format(new Date(event.timestamp), "MMM d, yyyy 'at' h:mm a")}
              </p>
              {event.notes && (
                <p className="text-sm text-slate-600 mt-1 italic">"{event.notes}"</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
