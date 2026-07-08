import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export function DemoVideoComponent() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-emerald-900/20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">See CleanAir AI in Action</h2>
        <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto">
          Watch how a citizen report turns into municipal action in under 60 seconds.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto aspect-video bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-700 group cursor-pointer"
        >
          {/* Placeholder for actual video */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-slate-800 to-slate-700">
            <div className="w-20 h-20 rounded-full bg-emerald-500/90 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-sm text-slate-300 bg-slate-900/50 backdrop-blur-md px-4 py-2 rounded-lg">
            <span>Demo Preview</span>
            <span>02:14</span>
          </div>
        </motion.div>

        <div className="mt-10">
          <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 hover:text-white rounded-full">
            Watch Full Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
