import { useState, useEffect } from "react";
import { useAllComplaints } from "./hooks/useAllComplaints";
import { GoogleMapComponent, AQILayerType } from "./components/GoogleMapComponent";
import { Complaint } from "@/src/types/complaint";
import { MarkerPopup } from "./components/MarkerPopup";
import { MapFilters } from "./components/MapFilters";
import { EnvironmentCards } from "./components/EnvironmentCards";
import { Map, Layers, Navigation, Wind, CloudFog, AlertTriangle } from "lucide-react";

const AQI_LAYERS: { id: AQILayerType; label: string; color: string }[] = [
  { id: 'none',  label: 'Off',   color: 'bg-slate-200 text-slate-600' },
  { id: 'PM2.5', label: 'PM2.5', color: 'bg-red-100 text-red-700' },
  { id: 'PM10',  label: 'PM10',  color: 'bg-orange-100 text-orange-700' },
  { id: 'NO2',   label: 'NO₂',   color: 'bg-purple-100 text-purple-700' },
  { id: 'O3',    label: 'O₃',    color: 'bg-blue-100 text-blue-700' },
  { id: 'Wind',  label: 'Wind',  color: 'bg-cyan-100 text-cyan-700' },
];

export function MapPage() {
  const { complaints, loading } = useAllComplaints();
  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [aqiLayer, setAqiLayer] = useState<AQILayerType>('PM2.5');
  const [theme, setTheme] = useState<'light' | 'dark' | 'satellite' | 'terrain'>('light');
  const [showLayerPanel, setShowLayerPanel] = useState(false);

  const [center, setCenter] = useState({ lat: 22.9786, lng: 88.463 });
  const [zoom, setZoom] = useState(13);

  // Auto-detect user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        err => console.warn("Geolocation denied:", err.message),
      );
    }
  }, []);

  // Filtering state
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");

  const filteredComplaints = complaints.filter(c => {
    if (categoryFilter !== "All" && c.category !== categoryFilter) return false;
    if (priorityFilter !== "All" && c.priority !== priorityFilter) return false;
    return true;
  });

  const activeLayerMeta = AQI_LAYERS.find(l => l.id === aqiLayer);

  return (
    <div className="h-[calc(100vh-4rem-64px)] lg:h-[calc(100vh-4rem)] flex flex-col -mx-4 sm:-mx-6 lg:mx-0 lg:flex-row relative">

      {/* Mobile Overlay/Cards - Top */}
      <div className="lg:hidden absolute top-0 left-0 right-0 z-10 p-4 pointer-events-none">
        <EnvironmentCards lat={center.lat} lon={center.lng} />
      </div>

      {/* Main Map Area */}
      <div className="flex-1 relative bg-slate-100 lg:rounded-3xl overflow-hidden">
        <GoogleMapComponent
          complaints={filteredComplaints}
          activeComplaint={activeComplaint}
          onComplaintClick={setActiveComplaint}
          showHeatmap={showHeatmap}
          aqiLayer={aqiLayer}
          theme={theme}
          center={center}
          zoom={zoom}
          onCameraChanged={ev => {
            setCenter(ev.detail.center);
            setZoom(ev.detail.zoom);
          }}
        />

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          {/* Locate Me */}
          <button
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  pos => { setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setZoom(15); },
                  err => console.error(err),
                );
              }
            }}
            className="w-10 h-10 bg-white text-slate-700 hover:bg-slate-50 rounded-xl shadow-sm flex items-center justify-center transition-colors"
            title="Locate Me"
          >
            <Navigation className="w-5 h-5" />
          </button>

          {/* Toggle Complaints Heatmap */}
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`w-10 h-10 rounded-xl shadow-sm flex items-center justify-center transition-colors ${showHeatmap ? 'bg-emerald-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'}`}
            title="Toggle Complaint Heatmap"
          >
            <AlertTriangle className="w-5 h-5" />
          </button>

          {/* AQI Layer Panel Toggle */}
          <button
            onClick={() => setShowLayerPanel(!showLayerPanel)}
            className={`w-10 h-10 rounded-xl shadow-sm flex items-center justify-center transition-colors ${showLayerPanel ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'}`}
            title="Toggle AQI Layers"
          >
            <CloudFog className="w-5 h-5" />
          </button>

          {/* Map Theme Toggle */}
          <button
            onClick={() => setTheme(prev =>
              prev === 'light'     ? 'dark' :
              prev === 'dark'      ? 'satellite' :
              prev === 'satellite' ? 'terrain' : 'light'
            )}
            className="w-10 h-10 bg-white text-slate-700 hover:bg-slate-50 rounded-xl shadow-sm flex items-center justify-center transition-colors"
            title={`Current theme: ${theme}. Click to cycle.`}
          >
            <Map className="w-5 h-5" />
          </button>
        </div>

        {/* AQI Layer Panel */}
        {showLayerPanel && (
          <div className="absolute top-4 right-16 z-10 bg-white rounded-2xl shadow-lg border border-slate-100 p-3 w-52">
            <div className="flex items-center gap-2 mb-2 px-1">
              <Wind className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">AQI Overlay</span>
            </div>
            <div className="flex flex-col gap-1">
              {AQI_LAYERS.map(l => (
                <button
                  key={l.id}
                  onClick={() => setAqiLayer(l.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold text-left transition-colors flex items-center justify-between ${
                    aqiLayer === l.id ? l.color + ' ring-2 ring-offset-1 ring-current' : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  {l.label}
                  {aqiLayer === l.id && (
                    <span className="text-[10px] font-bold uppercase tracking-wide opacity-70">Active</span>
                  )}
                </button>
              ))}
            </div>
            {aqiLayer !== 'none' && (
              <p className="text-[10px] text-slate-400 mt-2 px-1 leading-tight">
                Powered by OpenWeather Map Tiles
              </p>
            )}
          </div>
        )}

        {/* Active AQI Layer Badge */}
        {aqiLayer !== 'none' && !showLayerPanel && (
          <div className={`absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm flex items-center gap-1.5 ${activeLayerMeta?.color}`}>
            <Layers className="w-3.5 h-3.5" />
            {activeLayerMeta?.label} Layer Active
          </div>
        )}

        {activeComplaint && (
          <MarkerPopup complaint={activeComplaint} onClose={() => setActiveComplaint(null)} />
        )}
      </div>

      {/* Sidebar - Desktop */}
      <div className="hidden lg:flex w-96 flex-col gap-4 pl-6 h-full overflow-y-auto pb-6">
        <div className="sticky top-0 bg-slate-50 pt-2 pb-4 z-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-1 flex items-center gap-2">
            Intelligence Center
          </h2>
          <p className="text-slate-500 text-sm">Live environmental monitoring</p>
        </div>

        <EnvironmentCards lat={center.lat} lon={center.lng} />

        <MapFilters
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          totalResults={filteredComplaints.length}
        />
      </div>

      {/* Mobile Bottom Sheet */}
      <div className="lg:hidden absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-[0_-4px_12px_rgba(0,0,0,0.05)] border-t border-slate-100 p-4 z-10">
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />
        <div className="flex items-center justify-between px-2">
          <h3 className="font-bold text-slate-900">Intelligence Filters</h3>
          <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            {filteredComplaints.length} Results
          </span>
        </div>
        <div className="mt-4 pb-safe">
          <MapFilters
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            totalResults={filteredComplaints.length}
            isMobile
          />
        </div>
      </div>
    </div>
  );
}
