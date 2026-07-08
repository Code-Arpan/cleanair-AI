import { Complaint } from "@/src/types/complaint";
import { X, MapPin, Tag, ThumbsUp, Clock, FileText } from "lucide-react";
import { Link } from "react-router-dom";

interface MarkerPopupProps {
  complaint: Complaint;
  onClose: () => void;
}

export function MarkerPopup({ complaint, onClose }: MarkerPopupProps) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-sm bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden z-10 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
      {complaint.imageUrl && (
        <div className="h-32 bg-slate-100 relative">
          <img src={complaint.imageUrl} alt="Incident" className="w-full h-full object-cover" />
          <button 
            onClick={onClose}
            className="absolute top-2 right-2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      {!complaint.imageUrl && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-slate-900 truncate pr-8">{complaint.title || complaint.category}</h3>
        </div>
        
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">{complaint.description}</p>
        
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${
              complaint.priority === 'Critical' ? 'bg-rose-500' :
              complaint.priority === 'High' ? 'bg-orange-500' :
              complaint.priority === 'Medium' ? 'bg-yellow-500' : 'bg-emerald-500'
            }`} />
            <span>{complaint.priority}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            <span className="truncate">{complaint.category}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{complaint.upvotes} {complaint.upvotes === 1 ? 'supporter' : 'supporters'}</span>
          </div>
        </div>

        <Link 
          to={`/citizen/reports/${complaint.id}`}
          className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <FileText className="w-4 h-4" /> View Details
        </Link>
      </div>
    </div>
  );
}
