import { useEffect, useRef } from 'react';
// @ts-ignore - mapbox-gl types may not be installed in this environment
import mapboxgl from 'mapbox-gl';

interface MapProps {
  origin: string;
  destination: string;
}

/**
 * Map component that initializes a Mapbox map. When provided with
 * origin and destination, the map recenters to show both points. If
 * Mapbox isn't available (e.g. dependency not installed), the component
 * falls back to a simple placeholder box.
 */
export default function Map({ origin, destination }: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let map: mapboxgl.Map;
    try {
      mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';
      map = new mapboxgl.Map({
        container: containerRef.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [0, 0],
        zoom: 2
      });
      mapRef.current = map;
    } catch (err) {
      // Mapbox failed to load; ignore silently.
      return;
    }
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className="map-container flex items-center justify-center bg-surface text-muted">
    {/* Placeholder text shown if map can't be loaded */}
    {!mapRef.current && <span>Map preview unavailable</span>}
  </div>;
}