import { Outlet } from "react-router-dom";
import { CitizenSidebar } from "./citizen/CitizenSidebar";
import { CitizenTopNav } from "./citizen/CitizenTopNav";
import { CitizenBottomNav } from "./citizen/CitizenBottomNav";
import { FloatingActionButton } from "../ui/FloatingActionButton";

export function CitizenLayout() {
  return (
    <div className="min-h-screen flex bg-[#F8FAFC] font-sans text-slate-900">
      <CitizenSidebar />
      
      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        <CitizenTopNav />
        
        <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </main>
        
        <CitizenBottomNav />
      </div>
    </div>
  );
}
