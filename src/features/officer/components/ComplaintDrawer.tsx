import { Complaint } from "@/src/types/complaint";
import { X, MapPin, Calendar, ThumbsUp, AlertTriangle, ShieldCheck, Tag, Info } from "lucide-react";
import { DispatchPanel } from "./DispatchPanel";
import { Timeline } from "./Timeline";

interface ComplaintDrawerProps {
  complaint: Complaint;
  onClose: () => void;
}

export function ComplaintDrawer({ complaint, onClose }: ComplaintDrawerProps) {
  
  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full md:w-[500px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 border-l border-slate-200">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50 shrink-0">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Incident Details</h2>
          <p className="text-xs text-slate-500">ID: {complaint.id}</p>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Image & Basic Info */}
        <div className="space-y-4">
          {complaint.imageUrl && (
            <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden shadow-inner">
              <img src={complaint.imageUrl} alt="" className="w-full h-full object-cover" />
            </div>
          )}
          
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{complaint.title || complaint.category}</h3>
            <p className="text-slate-600 leading-relaxed text-sm">{complaint.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                <Tag className="w-3.5 h-3.5" /> Category
              </div>
              <p className="font-semibold text-slate-900 text-sm">{complaint.category}</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5" /> Reported
              </div>
              <p className="font-semibold text-slate-900 text-sm">
                {new Date(complaint.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* AI Analysis Section */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10 pointer-events-none">
            <ShieldCheck className="w-16 h-16 text-indigo-900" />
          </div>
          
          <h4 className="text-indigo-900 font-bold mb-3 flex items-center gap-2 relative z-10">
            <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            AI Assessment
          </h4>
          
          <div className="space-y-3 relative z-10">
            {complaint.aiSummary ? (
              <p className="text-sm text-indigo-800 bg-white/60 p-3 rounded-lg font-medium leading-relaxed">
                {complaint.aiSummary}
              </p>
            ) : (
              <p className="text-sm text-indigo-800/70 italic">No AI summary available for this incident.</p>
            )}

            {complaint.priority && (
              <div className="flex items-start gap-2 bg-white/80 p-3 rounded-lg">
                <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${
                  complaint.priority === 'Critical' ? 'text-rose-500' : 'text-orange-500'
                }`} />
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Recommended Priority</div>
                  <div className="font-bold text-slate-900 mb-1">{complaint.priority}</div>
                  {complaint.priorityReason && (
                    <p className="text-xs text-slate-600">{complaint.priorityReason}</p>
                  )}
                </div>
              </div>
            )}
            
            {(complaint.assignedDepartment || complaint.recommendedVehicle) && (
              <div className="flex items-start gap-2 bg-white/80 p-3 rounded-lg">
                <Tag className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">AI Dispatch Recommendation</div>
                  <div className="font-bold text-slate-900 mb-1">
                    {complaint.assignedDepartment} {complaint.recommendedVehicle ? `• ${complaint.recommendedVehicle}` : ''}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dispatch Action Panel */}
        <DispatchPanel complaint={complaint} />

        {/* Action Timeline */}
        {complaint.timeline && complaint.timeline.length > 0 && (
          <Timeline timeline={complaint.timeline} />
        )}

      </div>
    </div>
  );
}
