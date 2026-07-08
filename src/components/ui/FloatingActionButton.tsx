import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

export function FloatingActionButton() {
  return (
    <Link 
      to="/citizen/report"
      className="hidden lg:flex fixed bottom-8 right-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-16 px-6 items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 z-40 group"
    >
      <Plus className="w-6 h-6" />
      <span className="font-bold tracking-wide">Report Issue</span>
    </Link>
  );
}
