import { LocationData } from "@/src/types/complaint";
import { CheckCircle, AlertTriangle, ShieldCheck, MapPin, Tag, FileText } from "lucide-react";

interface ReviewStepProps {
  image: File | null;
  location: LocationData | null;
  category: string;
  description: string;
  verificationResult: any | null; // Changed to any to accept AI orchestrator response
  isVerifying: boolean;
  isSubmitting: boolean;
  onSubmit: () => void;
  onBack: () => void;
  duplicateFound: boolean;
}

export function ReviewStep({
  image, location, category, description, verificationResult, isVerifying, isSubmitting, onSubmit, onBack, duplicateFound
}: ReviewStepProps) {

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Review Report</h2>
        <p className="text-slate-500">Confirm details before submitting</p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Tag className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Category</span>
            <span className="font-semibold text-slate-900">{category}</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Location</span>
            <span className="font-semibold text-slate-900">{location?.address || "Unknown location"}</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Description</span>
            <p className="text-sm font-medium text-slate-700">{description}</p>
          </div>
        </div>
      </div>

      {isVerifying ? (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center justify-center gap-3">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="font-semibold text-blue-800">AI is analyzing your report...</span>
        </div>
      ) : verificationResult ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <ShieldCheck className="w-24 h-24 text-emerald-600" />
          </div>
          
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-emerald-900">AI Verification Complete</h3>
          </div>
          
          <div className="space-y-3 relative z-10">
            <div className="bg-white/60 rounded-xl p-3">
              <span className="text-xs font-bold text-slate-500 block mb-1">Suggested Title</span>
              <span className="font-semibold text-slate-900">{category} Incident</span>
            </div>
            
            <div className="flex gap-2">
              <div className="bg-white/60 rounded-xl p-3 flex-1">
                <span className="text-xs font-bold text-slate-500 block mb-1">Priority</span>
                <span className={`font-bold ${
                  verificationResult.priority?.priority === 'High' || verificationResult.priority?.priority === 'Critical' 
                    ? 'text-rose-600' : 'text-amber-600'
                }`}>
                  {verificationResult.priority?.priority || "Medium"}
                </span>
              </div>
              <div className="bg-white/60 rounded-xl p-3 flex-1">
                <span className="text-xs font-bold text-slate-500 block mb-1">Department</span>
                <span className="font-bold text-slate-700">{verificationResult.department?.department || "General"}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {duplicateFound && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-amber-900 mb-1">Similar Incident Nearby</h4>
            <p className="text-sm font-medium text-amber-800">
              A similar complaint was reported recently. Submitting will add your support to the existing report.
            </p>
          </div>
        </div>
      )}

      <div className="flex gap-4 pt-4">
        <button onClick={onBack} disabled={isSubmitting} className="flex-1 py-4 font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors disabled:opacity-50">
          Edit
        </button>
        <button 
          onClick={onSubmit} 
          disabled={isVerifying || isSubmitting}
          className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 flex items-center justify-center gap-2 text-white font-semibold rounded-2xl shadow-sm transition-colors"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Submitting...
            </>
          ) : duplicateFound ? (
            <>
              <CheckCircle className="w-5 h-5" /> Support Existing
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" /> Submit Report
            </>
          )}
        </button>
      </div>
    </div>
  );
}
