import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans overflow-x-hidden text-slate-900">
      <Navbar />
      <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pt-16 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
