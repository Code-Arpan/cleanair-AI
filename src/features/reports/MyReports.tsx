import { useComplaints } from "@/src/features/citizen/hooks/useComplaints";
import { Clock, MapPin, Tag, Loader2, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

export function MyReports() {
  const { complaints, loading, error } = useComplaints();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-rose-50 border border-rose-100 rounded-3xl text-rose-900 flex items-center gap-3 max-w-4xl mx-auto">
        <AlertCircle className="w-6 h-6 text-rose-600" />
        <div>
          <h3 className="font-bold">Error loading reports</h3>
          <p className="text-sm">Please try refreshing the page. {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">My Reports</h1>
          <p className="text-slate-500 font-medium">Track the status of your environmental reports</p>
        </div>
      </div>

      {complaints.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 border-dashed rounded-3xl p-12 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mx-auto mb-4">
            <Tag className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No Reports Yet</h3>
          <p className="text-slate-500 max-w-sm mx-auto mb-6">
            You haven't submitted any environmental issues. Use the button below to report your first incident.
          </p>
          <Link to="/citizen/report" className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors">
            Report an Issue
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map((complaint) => (
            <div key={complaint.id} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row gap-5">
                {complaint.imageUrl ? (
                  <div className="w-full sm:w-48 h-32 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                    <img src={complaint.imageUrl} alt={complaint.title || complaint.category} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-full sm:w-48 h-32 rounded-2xl overflow-hidden shrink-0 bg-slate-50 flex items-center justify-center border border-slate-100">
                    <Tag className="w-8 h-8 text-slate-300" />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-900 truncate">{complaint.title || complaint.category}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider self-start ${
                      complaint.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' :
                      complaint.status === 'Investigating' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{complaint.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="truncate max-w-[200px]">{complaint.location.address || 'Unknown Location'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${
                        complaint.priority === 'Critical' || complaint.priority === 'High' ? 'bg-rose-500' :
                        complaint.priority === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                      <span>{complaint.priority} Priority</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
