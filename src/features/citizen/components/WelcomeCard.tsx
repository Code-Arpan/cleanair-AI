import { useAuth } from "@/src/features/auth/AuthContext";
import { Leaf } from "lucide-react";
import { motion } from "motion/react";

interface WelcomeCardProps {
  location: string;
}

export function WelcomeCard({ location }: WelcomeCardProps) {
  const { user } = useAuth();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-sm relative overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 text-emerald-500 opacity-20 pointer-events-none">
        <Leaf className="w-48 h-48" />
      </div>
      
      <div className="relative z-10">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          Hello, {user?.name?.split(' ')[0] || "Citizen"}! 👋
        </h2>
        <p className="text-emerald-100 mb-6 font-medium">
          {location}
        </p>
        
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 inline-block">
          <p className="text-sm font-medium">
            <span className="font-bold text-emerald-200">Tip of the day:</span> Report open waste burning to help maintain local air quality standards.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
