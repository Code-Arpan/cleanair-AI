import { Dispatch } from "@/src/types/dispatch";
import { format } from "date-fns";
import { Truck, MessageCircle, CheckCircle2, Clock } from "lucide-react";

interface DispatchHistoryProps {
  dispatches: Dispatch[];
}

export function DispatchHistory({ dispatches }: DispatchHistoryProps) {
  // Sort latest first
  const sorted = [...dispatches].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  if (sorted.length === 0) {
    return (
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-900 mb-4">Recent Dispatches</h3>
        <p className="text-sm text-slate-500">No active dispatches.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
      <h3 className="font-bold text-slate-900 mb-4">Recent Dispatches</h3>
      <div className="space-y-3">
        {sorted.map(dispatch => (
          <div key={dispatch.id} className="flex items-start justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="flex gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                dispatch.status === 'Completed' || dispatch.status === 'Resolved' ? 'bg-emerald-100 text-emerald-600' :
                dispatch.status === 'Dispatched' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'
              }`}>
                {dispatch.status === 'Completed' || dispatch.status === 'Resolved' ? <CheckCircle2 className="w-4 h-4" /> :
                 dispatch.status === 'Dispatched' ? <Truck className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm truncate max-w-[150px]">{dispatch.department}</p>
                <p className="text-xs text-slate-500">ID: {dispatch.complaintId}</p>
                <div className="flex items-center gap-1 mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <MessageCircle className="w-3 h-3" />
                  {dispatch.timeline.some(t => t.status === "WhatsApp Delivered") ? (
                    <span className="text-emerald-600">Delivered</span>
                  ) : dispatch.status === "Dispatched" ? (
                    <span className="text-blue-500">Sent</span>
                  ) : (
                    <span>Pending</span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${
                dispatch.status === 'Completed' || dispatch.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 
                dispatch.status === 'Dispatched' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-700'
              }`}>
                {dispatch.status}
              </span>
              <p className="text-[10px] text-slate-500 mt-1 font-medium">
                {format(new Date(dispatch.updatedAt), "h:mm a")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
