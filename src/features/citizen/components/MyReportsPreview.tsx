import { FileText, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useComplaints } from "../hooks/useComplaints";

interface MyReportsPreviewProps {
  reports?: any[]; // Keep for compatibility if still passed, but ignore
}

export function MyReportsPreview({ reports }: MyReportsPreviewProps) {
  const { complaints, loading } = useComplaints();
  
  // Show max 3 recent
  const recentReports = complaints.slice(0, 3);

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900">My Recent Reports</h3>
        <Link to="/citizen/my-reports" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
          View All <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-4">
          <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : recentReports.length > 0 ? (
        <div className="space-y-3">
          {recentReports.map(report => (
            <div key={report.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200 shrink-0 overflow-hidden">
                  {report.imageUrl ? (
                    <img src={report.imageUrl} alt="Report" className="w-full h-full object-cover" />
                  ) : (
                    <FileText className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800 truncate max-w-[120px]">{report.title || report.category}</p>
                  <p className="text-xs font-medium text-slate-500">{new Date(report.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${
                (report.status === 'Resolved' || report.status === 'Completed') ? 'bg-emerald-100 text-emerald-700' : 
                (report.status === 'Investigating' || report.status === 'Dispatched') ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
              }`}>
                {report.status}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-sm text-slate-500 font-medium">You haven't submitted any reports yet.</p>
        </div>
      )}
    </div>
  );
}
