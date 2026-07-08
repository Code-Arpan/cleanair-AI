import { Flame, Trash2, Factory, Wind, Cone, Droplets, CloudFog, AlertTriangle } from "lucide-react";

interface CategoryStepProps {
  category: string;
  setCategory: (cat: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function CategoryStep({ category, setCategory, onNext, onBack }: CategoryStepProps) {
  const categories = [
    { id: "Open Waste Burning", icon: Flame, color: "text-rose-500", bg: "bg-rose-50", border: "border-rose-200" },
    { id: "Garbage Dump", icon: Trash2, color: "text-amber-500", bg: "bg-amber-50", border: "border-amber-200" },
    { id: "Industrial Emission", icon: Factory, color: "text-purple-500", bg: "bg-purple-50", border: "border-purple-200" },
    { id: "Road Dust", icon: Wind, color: "text-stone-500", bg: "bg-stone-50", border: "border-stone-200" },
    { id: "Construction Dust", icon: Cone, color: "text-orange-500", bg: "bg-orange-50", border: "border-orange-200" },
    { id: "Water Pollution", icon: Droplets, color: "text-blue-500", bg: "bg-blue-50", border: "border-blue-200" },
    { id: "Smoke", icon: CloudFog, color: "text-slate-500", bg: "bg-slate-100", border: "border-slate-300" },
    { id: "Other", icon: AlertTriangle, color: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-200" }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Category</h2>
        <p className="text-slate-500">What type of incident is this?</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
              category === cat.id 
                ? `border-emerald-500 bg-emerald-50 shadow-sm ring-2 ring-emerald-500/20` 
                : `border-slate-100 bg-white hover:border-slate-300`
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${cat.bg}`}>
              <cat.icon className={`w-6 h-6 ${cat.color}`} />
            </div>
            <span className="text-xs font-bold text-slate-700 text-center">{cat.id}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-4 pt-4">
        <button onClick={onBack} className="flex-1 py-4 font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors">
          Back
        </button>
        <button 
          onClick={onNext} 
          disabled={!category}
          className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-2xl shadow-sm transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
