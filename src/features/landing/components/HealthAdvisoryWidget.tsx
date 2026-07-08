import { useState } from "react";
import { motion } from "framer-motion";
import { HeartPulse, Stethoscope, Wind, Activity, Loader2, Info } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { useHealthAdvice } from "@/src/hooks/useHealthAdvice";

export function HealthAdvisoryWidget() {
  const [age, setAge] = useState("");
  const [condition, setCondition] = useState("");
  
  // Use current values
  const currentAqi = 85;
  const weather = { temp: 28, condition: "Sunny" };

  const { advisory, loading: isLoading, refetch } = useHealthAdvice(currentAqi, weather, age, condition);

  const handleGetAdvice = () => {
    refetch();
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <HeartPulse className="w-64 h-64 text-emerald-600" />
          </div>

          <div className="flex items-center gap-4 mb-8 relative z-10">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">AI Health Advisory</h2>
              <p className="text-slate-500">Personalized recommendations based on real-time air quality.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
                <Input 
                  type="number" 
                  placeholder="e.g. 34" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Existing Respiratory Conditions</label>
                <Input 
                  type="text" 
                  placeholder="e.g. Mild Asthma, None" 
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="bg-slate-50"
                />
              </div>
              
              <Button 
                onClick={handleGetAdvice} 
                disabled={!age || !condition || isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Get Personalized Advice"}
              </Button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                Your Advisory
              </h3>
              
              {isLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-emerald-600">
                  <Loader2 className="w-8 h-8 mb-3 animate-spin" />
                  <p className="text-sm">Consulting AI public health engine...</p>
                </div>
              ) : advisory ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose prose-sm prose-slate text-slate-600 leading-relaxed"
                >
                  <p>{advisory.advisory}</p>
                  {advisory.precautions && advisory.precautions.length > 0 && (
                    <div className="mt-4 bg-white rounded-xl p-4 border border-slate-200">
                      <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                        <Info className="w-4 h-4 text-emerald-600" /> Precautions
                      </div>
                      <ul className="list-disc pl-4 space-y-1">
                        {advisory.precautions.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400">
                  <Wind className="w-12 h-12 mb-3 opacity-20" />
                  <p className="text-sm">Fill in your details to get an AI-powered health recommendation based on the current 85 AQI.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
