import { MapPin, ThumbsUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface Report {
  id: string;
  title: string;
  category: string;
  priority: string;
  distance: string;
  upvotes: number;
  status: string;
  time: string;
}

interface NearbyReportsProps {
  reports: Report[];
}

export function NearbyReports({ reports }: NearbyReportsProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-bold text-slate-900">Nearby Reports</h3>
        <Link to="/citizen/map" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">View Map</Link>
      </div>
      <div className="divide-y divide-slate-100 flex-1">
        {reports.map((report) => (
          <div key={report.id} className="p-5 hover:bg-slate-50 transition-colors cursor-pointer group">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">{report.title}</h4>
              <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase tracking-wider">
                {report.status}
              </span>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 mb-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {report.distance}
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span>{report.category}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className={`${report.priority === 'High' ? 'text-rose-600' : 'text-amber-600'}`}>
                {report.priority} Priority
              </span>
            </div>
            
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {report.time}
              </span>
              <button className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-slate-200 transition-colors">
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{report.upvotes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
