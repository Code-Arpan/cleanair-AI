import { CheckCircle, Home, FileText } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface SuccessStepProps {
  complaintId: string;
  isDuplicate: boolean;
}

export function SuccessStep({ complaintId, isDuplicate }: SuccessStepProps) {
  const navigate = useNavigate();

  return (
    <div className="text-center py-8 space-y-6">
      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-12 h-12 text-emerald-600" />
      </div>
      
      <h2 className="text-3xl font-bold text-slate-900">
        {isDuplicate ? "Support Added!" : "Report Submitted!"}
      </h2>
      
      <p className="text-slate-600 font-medium max-w-sm mx-auto">
        {isDuplicate 
          ? "Your support has been added to the existing report. This helps prioritize the issue."
          : "Thank you for helping keep our environment clean. Officers have been notified."}
      </p>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 inline-block mx-auto mb-8">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Reference ID</span>
        <span className="text-lg font-mono font-bold text-slate-900">{complaintId || "REF-PENDING"}</span>
      </div>

      <div className="flex gap-4 max-w-sm mx-auto">
        <button 
          onClick={() => navigate("/citizen/dashboard")} 
          className="flex-1 py-4 font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" /> Home
        </button>
        <button 
          onClick={() => navigate("/citizen/my-reports")} 
          className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl shadow-sm transition-colors flex items-center justify-center gap-2"
        >
          <FileText className="w-5 h-5" /> My Reports
        </button>
      </div>
    </div>
  );
}
