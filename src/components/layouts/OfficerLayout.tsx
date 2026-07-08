import { Outlet, Link, useLocation } from "react-router-dom";
import { Leaf, LayoutDashboard, FileText, Activity, Settings, LogOut, Bell, Search, Menu } from "lucide-react";
import { ProfileMenu } from "./ProfileMenu";
import { useState } from "react";
import { useAuth } from "@/src/features/auth/AuthContext";

export function OfficerLayout() {
  const location = useLocation();
  const { logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Dashboard", path: "/officer", icon: LayoutDashboard },
    { name: "Complaints", path: "/officer/reports", icon: FileText },
    { name: "Settings", path: "/officer/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans overflow-x-hidden text-slate-900">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">CleanAir AI</h1>
              <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-semibold">Command Center</span>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path || (link.path !== "/officer" && location.pathname.startsWith(link.path));
            return (
              <Link 
                key={link.name}
                to={link.path} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-600/10 text-emerald-400" 
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => logout()}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 shrink-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30">
          
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current AQI:</span>
              <span className="text-sm font-black text-slate-900">145</span>
              <span className="w-2 h-2 rounded-full bg-yellow-500 ml-1" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Global search..." 
                className="w-full pl-9 pr-4 py-1.5 bg-slate-100 border-transparent rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
              />
            </div>
            
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            
            <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />
            
            <ProfileMenu dark={false} />
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative flex w-64 flex-col bg-slate-900 border-r border-slate-800 pt-5 pb-4">
              <div className="px-6 mb-6">
                 <Link to="/" className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold tracking-tight text-white leading-none">CleanAir AI</h1>
                    <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-semibold">Command Center</span>
                  </div>
                </Link>
              </div>
              <div className="flex-1 overflow-y-auto px-4 space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path || (link.path !== "/officer" && location.pathname.startsWith(link.path));
                  return (
                    <Link 
                      key={link.name}
                      to={link.path} 
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-emerald-600/10 text-emerald-400" 
                          : "text-slate-400 hover:text-white hover:bg-slate-800"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto mb-16 lg:mb-0">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 flex items-center justify-around px-2 z-40 pb-safe">
          {navLinks.slice(0, 4).map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path || (link.path !== "/officer" && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                  isActive ? "text-emerald-600" : "text-slate-500 hover:text-emerald-500"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "fill-emerald-100" : ""}`} />
                <span className="text-[10px] font-semibold">{link.name}</span>
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
