import { Bell, MapPin, Globe } from "lucide-react";
import { ProfileMenu } from "../ProfileMenu";
import { useNotifications } from "@/src/features/citizen/hooks/useNotifications";
import { useState } from "react";
import { NotificationDrawer } from "./NotificationDrawer";

export function CitizenTopNav() {
  const { unreadCount } = useNotifications();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 lg:hidden">
          {/* Mobile branding could go here, but omitted for clean layout as per FAB/Bottom Nav strategy */}
          <span className="font-bold text-slate-900">Dashboard</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Kalyani, WB</span>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-amber-900">AQI: 85 (Moderate)</span>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium">
            <Globe className="w-5 h-5" />
            <span className="hidden sm:inline">English</span>
          </button>
          
          <button 
            onClick={() => setDrawerOpen(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-600 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />
            )}
          </button>
          
          <div className="w-px h-6 bg-slate-200 hidden sm:block" />
          
          <ProfileMenu />
        </div>
      </header>
      
      <NotificationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
