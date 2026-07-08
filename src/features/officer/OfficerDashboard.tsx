import { useState } from "react";
import { useLiveComplaints } from "./hooks/useLiveComplaints";
import { useLiveDispatches } from "./hooks/useLiveDispatches";
import { DashboardCards } from "./components/DashboardCards";
import { AnalyticsCharts } from "./components/AnalyticsCharts";
import { ComplaintTable } from "./components/ComplaintTable";
import { ComplaintDrawer } from "./components/ComplaintDrawer";
import { DispatchHistory } from "./components/DispatchHistory";
import { Complaint } from "@/src/types/complaint";
import { Search, Filter, Loader2, Sparkles } from "lucide-react";
import { useAI } from "@/src/hooks/useAI";
import { Button } from "@/src/components/ui/Button";

export function OfficerDashboard() {
  const { complaints, loading: complaintsLoading } = useLiveComplaints();
  const { dispatches, loading: dispatchesLoading } = useLiveDispatches();
  
  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const { search, loading: searchLoading } = useAI();
  const [activeAIFilters, setActiveAIFilters] = useState<any>(null);

  const handleSmartSearch = async () => {
    if (!searchQuery.trim()) {
      setActiveAIFilters(null);
      return;
    }
    try {
      const result = await search(searchQuery);
      setActiveAIFilters(result);
    } catch (e) {
      console.error(e);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setActiveAIFilters(null);
  };

  const filteredComplaints = complaints.filter(c => {
    // If active AI filters exist, use them
    if (activeAIFilters) {
      if (activeAIFilters.category && !c.category.toLowerCase().includes(activeAIFilters.category.toLowerCase())) return false;
      if (activeAIFilters.status && c.status !== activeAIFilters.status) return false;
      if (activeAIFilters.priority && c.priority !== activeAIFilters.priority) return false;
      if (activeAIFilters.keyword) {
        const k = activeAIFilters.keyword.toLowerCase();
        if (!c.title?.toLowerCase().includes(k) && !c.description?.toLowerCase().includes(k)) return false;
      }
      return true;
    }

    // Otherwise use standard filters
    if (statusFilter !== "All" && c.status !== statusFilter) return false;
    if (priorityFilter !== "All" && c.priority !== priorityFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!c.title?.toLowerCase().includes(q) && 
          !c.category.toLowerCase().includes(q) &&
          !c.id.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  if (complaintsLoading || dispatchesLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full gap-6 relative">
      
      {/* Header & Overview */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Command Center Overview</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <DashboardCards complaints={complaints} dispatches={dispatches} />
            <AnalyticsCharts complaints={complaints} />
          </div>
          <div className="lg:col-span-1">
            <DispatchHistory dispatches={dispatches} />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-4 justify-between items-center shrink-0">
          <div className="relative w-full sm:w-96 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Smart search (e.g., 'Critical garbage near hospital')..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSmartSearch()}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
            <Button 
              onClick={handleSmartSearch}
              disabled={searchLoading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2"
            >
              {searchLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              AI Search
            </Button>
            {activeAIFilters && (
              <Button variant="outline" onClick={handleClearSearch} className="text-slate-500">
                Clear
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-1">
              <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                disabled={!!activeAIFilters}
                className="text-sm bg-transparent outline-none py-1 pr-2 cursor-pointer font-medium text-slate-700 disabled:opacity-50"
              >
                <option value="All">All Statuses</option>
                <option value="Reported">Reported</option>
                <option value="Investigating">Investigating</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-1">
              <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
              <select 
                value={priorityFilter} 
                onChange={(e) => setPriorityFilter(e.target.value)}
                disabled={!!activeAIFilters}
                className="text-sm bg-transparent outline-none py-1 pr-2 cursor-pointer font-medium text-slate-700 disabled:opacity-50"
              >
                <option value="All">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Filter Badges */}
        {activeAIFilters && (
          <div className="px-4 py-3 bg-emerald-50 border-b border-emerald-100 flex gap-2 flex-wrap text-xs">
            <span className="font-semibold text-emerald-800 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI Filters:
            </span>
            {activeAIFilters.category && <span className="bg-white text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">Category: {activeAIFilters.category}</span>}
            {activeAIFilters.priority && <span className="bg-white text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">Priority: {activeAIFilters.priority}</span>}
            {activeAIFilters.status && <span className="bg-white text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">Status: {activeAIFilters.status}</span>}
            {activeAIFilters.keyword && <span className="bg-white text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">Keyword: {activeAIFilters.keyword}</span>}
            {activeAIFilters.location && <span className="bg-white text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">Location: {activeAIFilters.location}</span>}
          </div>
        )}

        {/* Table Area (Scrollable) */}
        <div className="flex-1 overflow-auto p-4">
          <ComplaintTable 
            complaints={filteredComplaints} 
            onSelect={setActiveComplaint} 
          />
        </div>
      </div>

      {/* Slide-over Panel for Details */}
      {activeComplaint && (
        <>
          <div 
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40" 
            onClick={() => setActiveComplaint(null)}
          />
          <ComplaintDrawer 
            complaint={activeComplaint} 
            onClose={() => setActiveComplaint(null)} 
          />
        </>
      )}

    </div>
  );
}
