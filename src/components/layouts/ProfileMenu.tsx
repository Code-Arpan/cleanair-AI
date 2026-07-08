import { Link } from "react-router-dom";
import { LogOut, Settings } from "lucide-react";
import { useAuth } from "@/src/features/auth/AuthContext";

export function ProfileMenu({ dark = false }: { dark?: boolean }) {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="flex items-center gap-4 ml-4 h-full relative group">
      <span className={`text-sm font-medium hidden sm:block ${dark ? "text-slate-200" : "text-slate-700"}`}>
        {user.name}
      </span>
      <button className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-600 shadow-sm overflow-hidden focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
        {user.photoURL ? (
          <img src={user.photoURL} alt={user.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-sm font-bold text-emerald-700">
            {user.name?.substring(0, 2).toUpperCase() || "U"}
          </span>
        )}
      </button>
      
      {/* Dropdown Menu */}
      <div className="absolute top-16 right-0 w-48 rounded-xl bg-white shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">

        <div className="p-3 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
          <p className="text-xs text-slate-500 truncate">{user.email}</p>
          <span className="mt-1 inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase">
            {user.role}
          </span>
        </div>
        <div className="p-1">
          <Link to="/settings" className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-emerald-600 rounded-md">
            <Settings className="w-4 h-4" />
            Settings
          </Link>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
