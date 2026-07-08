import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Leaf, Menu, X } from "lucide-react";
import { useAuth } from "@/src/features/auth/AuthContext";
import { Button } from "@/src/components/ui/Button";
import { ProfileMenu } from "./ProfileMenu";

export function Navbar() {
  const { user } = useAuth();
  const location = useLocation();
  const isLanding = location.pathname === "/";
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isLanding && !isScrolled;

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isTransparent 
          ? "bg-transparent border-transparent py-2" 
          : "bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm py-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 relative z-50">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
            <Leaf className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className={`text-xl font-bold tracking-tight leading-none transition-colors ${isTransparent ? 'text-slate-900' : 'text-slate-900'}`}>
              CleanAir AI
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-emerald-600 font-semibold drop-shadow-sm">
              Municipal Response Platform
            </span>
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 h-full">
          <Link 
            to="/map" 
            className={`text-sm font-medium transition-colors h-full flex items-center border-b-2 border-transparent hover:border-emerald-600 ${
              isTransparent ? "text-slate-700 hover:text-emerald-700" : "text-slate-500 hover:text-emerald-600"
            }`}
          >
            Incident Map
          </Link>
          <Link 
            to="/accessibility" 
            className={`text-sm font-medium transition-colors h-full flex items-center border-b-2 border-transparent hover:border-emerald-600 ${
              isTransparent ? "text-slate-700 hover:text-emerald-700" : "text-slate-500 hover:text-emerald-600"
            }`}
          >
            Accessibility
          </Link>
          
          {user ? (
            <ProfileMenu />
          ) : (
            <div className="flex items-center gap-4 ml-4">
              <Link to="/citizen/login">
                <Button variant="ghost" size="sm" className={`transition-colors ${isTransparent ? "text-slate-800 hover:bg-slate-200/50" : "text-slate-700 hover:bg-slate-100"}`}>
                  Citizen Login
                </Button>
              </Link>
              <Link to="/officer/login">
                <Button variant="primary" size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-md shadow-sm">
                  Officer Portal
                </Button>
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center relative z-50">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-md ${isTransparent ? 'text-slate-800' : 'text-slate-600'}`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-white pt-20 px-4 flex flex-col gap-4">
          <Link to="/map" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium text-slate-800 border-b border-slate-100">Incident Map</Link>
          <Link to="/accessibility" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium text-slate-800 border-b border-slate-100">Accessibility</Link>
          {!user && (
            <div className="flex flex-col gap-3 p-4 mt-4 bg-slate-50 rounded-xl border border-slate-100">
              <Link to="/citizen/login" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-white text-emerald-700 border border-emerald-200">Citizen Login</Button>
              </Link>
              <Link to="/officer/login" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">Officer Portal</Button>
              </Link>
            </div>
          )}
          {user && (
            <div className="p-4 mt-4">
              <ProfileMenu />
            </div>
          )}
        </div>
      )}
    </header>
  );
}
