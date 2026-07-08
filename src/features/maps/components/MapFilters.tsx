import { Filter } from "lucide-react";

interface MapFiltersProps {
  categoryFilter: string;
  setCategoryFilter: (val: string) => void;
  priorityFilter: string;
  setPriorityFilter: (val: string) => void;
  totalResults: number;
  isMobile?: boolean;
}

export function MapFilters({ 
  categoryFilter, setCategoryFilter, priorityFilter, setPriorityFilter, isMobile 
}: MapFiltersProps) {

  const categories = ["All", "Open Waste Burning", "Garbage Dump", "Industrial Emission", "Road Dust", "Construction Dust", "Water Pollution", "Smoke", "Other"];
  const priorities = ["All", "Critical", "High", "Medium", "Low"];

  return (
    <div className={`bg-white rounded-3xl p-5 shadow-sm border border-slate-100 ${isMobile ? 'shadow-none border-none p-0' : ''}`}>
      {!isMobile && (
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-slate-500" />
          <h3 className="font-bold text-slate-900">Filters</h3>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Category</label>
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium appearance-none"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Priority</label>
          <div className="flex flex-wrap gap-2">
            {priorities.map(p => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  priorityFilter === p 
                    ? 'bg-slate-800 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
