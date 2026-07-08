import { Leaf, LayoutDashboard, Map, FileText, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/src/features/auth/AuthContext";
import { useToast } from "@/src/components/ui/Toast";

export function CitizenSidebar() {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const { addToast } = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      addToast({ title: "Logged out successfully", type: "success" });
    } catch (error) {
      addToast({ title: "Error logging out", type: "error" });
    }
  };

  const navItems = [
    { label: "Dashboard", path: "/citizen/dashboard", icon: LayoutDashboard },
    { label: "Pollution Map", path: "/citizen/map", icon: Map },
    { label: "My Reports", path: "/citizen/my-reports", icon: FileText },
  ];

  return (
    <aside className="w-64 bg-slate-900 h-screen hidden lg:flex flex-col border-r border-slate-800 sticky top-0 shrink-0 text-slate-300">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white leading-none">CleanAir AI</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8">
        <div>
          <p className="px-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Menu</p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path || (item.path !== '/citizen' && pathname.startsWith(item.path));
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    isActive 
                      ? "bg-emerald-500/10 text-emerald-400" 
                      : "hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-left"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
