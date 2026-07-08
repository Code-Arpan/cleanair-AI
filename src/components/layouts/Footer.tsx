import { Leaf, Github, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800 shrink-0 text-slate-400">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4 inline-flex">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">CleanAir AI</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm mb-6">
              AI-powered environmental incident response for smarter, cleaner municipalities.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/citizen/login" className="hover:text-emerald-400 transition-colors">Citizen Portal</Link></li>
              <li><Link to="/officer/login" className="hover:text-emerald-400 transition-colors">Officer Portal</Link></li>
              <li><Link to="/map" className="hover:text-emerald-400 transition-colors">Live Map</Link></li>
              <li><Link to="/accessibility" className="hover:text-emerald-400 transition-colors">Accessibility</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Data Security</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 CleanAir AI. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for <span className="text-emerald-400 font-semibold">Hackathon 2026</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
