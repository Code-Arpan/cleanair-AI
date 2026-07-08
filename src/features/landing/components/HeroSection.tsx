import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/src/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold tracking-wide mb-6">
            Municipal Environmental Response Platform
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            AI-Powered Incident Response <br className="hidden md:block" />
            for <span className="text-emerald-600">Smarter Cities</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed">
            Bridge the gap between citizens and municipal officers. Report environmental hazards, verify with AI, and track resolutions in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/citizen/login" className="w-full sm:w-auto">
              <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-emerald-200 transition-transform hover:-translate-y-0.5">
                Citizen Portal
              </Button>
            </Link>
            <Link to="/officer/login" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full rounded-full px-8 py-6 text-lg border-slate-300 text-slate-700 hover:bg-slate-100 transition-transform hover:-translate-y-0.5">
                Officer Portal
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
