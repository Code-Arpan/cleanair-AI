import { LayoutDashboard, Map, PlusCircle, FileText, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function CitizenBottomNav() {
  const { pathname } = useLocation();

  const items = [
    { label: "Dashboard", path: "/citizen/dashboard", icon: LayoutDashboard },
    { label: "Map", path: "/citizen/map", icon: Map },
    { label: "Report", path: "/citizen/report", icon: PlusCircle, special: true },
    { label: "Reports", path: "/citizen/my-reports", icon: FileText },
    { label: "Settings", path: "/citizen", icon: Settings }, // Will be active if /citizen exactly (temp placeholder)
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-2 pt-2 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around h-16 px-2">
        {items.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/citizen' && pathname.startsWith(item.path));
          
          if (item.special) {
            return (
              <Link 
                key={item.label}
                to={item.path}
                className="relative -top-5 flex flex-col items-center justify-center"
              >
                <div className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white transform transition-transform active:scale-95">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 mt-1">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link 
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
                isActive ? "text-emerald-600" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <item.icon className={`w-6 h-6 mb-1 ${isActive ? "fill-emerald-50" : ""}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
