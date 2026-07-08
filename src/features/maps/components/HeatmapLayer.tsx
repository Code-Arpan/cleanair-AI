import { useEffect, useRef, useMemo } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import { GoogleMapsOverlay } from '@deck.gl/google-maps';
import { HeatmapLayer as DeckGlHeatmapLayer } from '@deck.gl/aggregation-layers';
import { Complaint } from '@/src/types/complaint';

interface HeatmapLayerProps {
  complaints: Complaint[];
}

export function HeatmapLayer({ complaints }: HeatmapLayerProps) {
  const map = useMap();
  const overlayRef = useRef<GoogleMapsOverlay | null>(null);

  const data = useMemo(() =>
    complaints
      .filter(
        c =>
          c.location &&
          typeof c.location.latitude === 'number' &&
          typeof c.location.longitude === 'number' &&
          !isNaN(c.location.latitude) &&
          !isNaN(c.location.longitude),
      )
      .map(c => ({
        coordinates: [c.location.longitude, c.location.latitude] as [number, number],
        weight:
          c.priority === 'Critical' ? 4 :
          c.priority === 'High'     ? 3 :
          c.priority === 'Medium'   ? 2 : 1,
      })),
    [complaints],
  );

  useEffect(() => {
    if (!map) return;

    const heatmapLayer = new DeckGlHeatmapLayer({
      id: 'complaint-heatmap',
      data,
      getPosition: (d: any) => d.coordinates,
      getWeight: (d: any) => d.weight,
      radiusPixels: 50,
      intensity: 1.2,
      threshold: 0.03,
      colorRange: [
        [0, 255, 0, 50],
        [85, 255, 0, 100],
        [170, 255, 0, 150],
        [255, 255, 0, 180],
        [255, 165, 0, 200],
        [255, 0, 0, 220],
      ],
    });

    if (overlayRef.current) {
      overlayRef.current.setProps({ layers: [heatmapLayer] });
    } else {
      const overlay = new GoogleMapsOverlay({ layers: [heatmapLayer] });
      overlay.setMap(map);
      overlayRef.current = overlay;
    }

    return () => {
      if (overlayRef.current) {
        overlayRef.current.setMap(null);
        overlayRef.current = null;
      }
    };
  }, [map, data]);

  return null;
}
