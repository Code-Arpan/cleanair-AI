import { useEffect, useRef } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

interface AQITileLayerProps {
  /** Which OpenWeather map layer to show */
  layer: 'PM2.5' | 'PM10' | 'CO' | 'SO2' | 'NO2' | 'O3' | 'Wind';
  opacity?: number;
  visible?: boolean;
}

const OW_LAYER_IDS: Record<AQITileLayerProps['layer'], string> = {
  'PM2.5': 'PA2',
  'PM10':  'PM10',
  'CO':    'CO',
  'SO2':   'SO2',
  'NO2':   'NO2',
  'O3':    'O3',
  'Wind':  'WND',
};

const OW_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';

export function AQITileLayer({ layer, opacity = 0.6, visible = true }: AQITileLayerProps) {
  const map = useMap();
  const overlayRef = useRef<google.maps.ImageMapType | null>(null);

  useEffect(() => {
    if (!map || !OW_API_KEY) return;

    // Remove any previous overlay
    if (overlayRef.current) {
      map.overlayMapTypes.clear();
      overlayRef.current = null;
    }

    if (!visible) return;

    const layerId = OW_LAYER_IDS[layer];
    const tileUrl = (x: number, y: number, zoom: number) =>
      `https://tile.openweathermap.org/map/${layerId}/{z}/{x}/{y}.png?appid=${OW_API_KEY}`
        .replace('{z}', String(zoom))
        .replace('{x}', String(x))
        .replace('{y}', String(y));

    const imageMapType = new google.maps.ImageMapType({
      getTileUrl: (coord, zoom) => tileUrl(coord.x, coord.y, zoom),
      tileSize: new google.maps.Size(256, 256),
      maxZoom: 18,
      minZoom: 0,
      opacity,
      name: `OpenWeather-${layer}`,
    });

    overlayRef.current = imageMapType;
    map.overlayMapTypes.push(imageMapType);

    return () => {
      if (map && overlayRef.current) {
        const idx = map.overlayMapTypes.indexOf(overlayRef.current);
        if (idx !== -1) {
          map.overlayMapTypes.removeAt(idx);
        }
        overlayRef.current = null;
      }
    };
  }, [map, layer, opacity, visible]);

  return null;
}
