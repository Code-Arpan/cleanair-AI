import { APIProvider, Map, MapCameraChangedEvent } from '@vis.gl/react-google-maps';
import { ComplaintMarker } from './ComplaintMarker';
import { AQITileLayer } from './AQITileLayer';
import { HeatmapLayer } from './HeatmapLayer';
import { Complaint } from '@/src/types/complaint';

const GOOGLE_MAPS_API_KEY =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
  import.meta.env.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  '';

// A valid Cloud Console Map ID is required for AdvancedMarkers.
// If none is set, we fall back to a generic map ID that works without advanced markers.
// To get one: https://console.cloud.google.com/google/maps-apis/studio/maps
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

export type AQILayerType = 'none' | 'PM2.5' | 'PM10' | 'NO2' | 'CO' | 'O3' | 'Wind';

interface GoogleMapComponentProps {
  complaints: Complaint[];
  activeComplaint: Complaint | null;
  onComplaintClick: (complaint: Complaint) => void;
  showHeatmap: boolean;
  aqiLayer?: AQILayerType;
  theme: 'light' | 'dark' | 'satellite' | 'terrain';
  center?: { lat: number; lng: number };
  zoom?: number;
  onCameraChanged?: (ev: MapCameraChangedEvent) => void;
}

// Dark-mode custom style for Google Maps
const DARK_STYLE: google.maps.MapTypeStyle[] = [
  { elementType: 'geometry', stylers: [{ color: '#1a1a2e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1a2e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2d3561' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#212a37' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#746855' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#1f2835' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#f3d19c' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#17263c' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#515c6d' }] },
  { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
];

export function GoogleMapComponent({
  complaints,
  activeComplaint,
  onComplaintClick,
  showHeatmap,
  aqiLayer = 'none',
  theme,
  center,
  zoom,
  onCameraChanged,
}: GoogleMapComponentProps) {
  const mapTypeId =
    theme === 'satellite' ? 'satellite' :
    theme === 'terrain'   ? 'terrain' :
    'roadmap';

  const mapStyles = theme === 'dark' ? DARK_STYLE : undefined;

  const validComplaints = complaints.filter(
    c =>
      c.location &&
      typeof c.location.latitude  === 'number' && !isNaN(c.location.latitude)  &&
      typeof c.location.longitude === 'number' && !isNaN(c.location.longitude),
  );

  return (
    <div className="relative w-full h-full">
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} version="quarterly">
        <Map
          defaultCenter={{ lat: 22.9786, lng: 88.463 }}
          defaultZoom={13}
          center={center}
          zoom={zoom}
          onCameraChanged={onCameraChanged}
          mapId={MAP_ID}
          mapTypeId={mapTypeId}
          styles={mapStyles}
          disableDefaultUI={true}
          zoomControl={true}
          fullscreenControl={false}
          clickableIcons={false}
          style={{ width: '100%', height: '100%', borderRadius: '1.5rem' }}
          className="shadow-sm"
        >
          {/* OpenWeather AQI tile overlay */}
          {aqiLayer !== 'none' && (
            <AQITileLayer
              layer={aqiLayer as any}
              opacity={0.65}
              visible={true}
            />
          )}

          {/* Complaint markers (when heatmap is off) */}
          {!showHeatmap &&
            validComplaints.map(complaint => (
              <ComplaintMarker
                key={complaint.id}
                complaint={complaint}
                isActive={activeComplaint?.id === complaint.id}
                onClick={() => onComplaintClick(complaint)}
              />
            ))}

          {/* Deck.gl heatmap (when enabled) */}
          {showHeatmap && <HeatmapLayer complaints={validComplaints} />}
        </Map>
      </APIProvider>
    </div>
  );
}
