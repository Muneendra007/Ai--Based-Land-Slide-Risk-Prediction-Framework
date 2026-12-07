import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { INDIA_DEFAULT_VIEW, type RiskMapLocation } from '../../data/riskMapData';
import { RiskMarker } from './RiskMarker';
import { RiskMapLegend } from './RiskMapLegend';

interface RiskMapProps {
  locations: RiskMapLocation[];
  selectedMarkerId: string | null;
  selectedCoordinates: { lat: number; lng: number } | null;
  resetTrigger: number;
  onSelectMarker: (location: RiskMapLocation) => void;
  onSelectMapPoint: (lat: number, lng: number) => void;
}

export const RiskMap: React.FC<RiskMapProps> = ({
  locations,
  selectedMarkerId,
  selectedCoordinates,
  resetTrigger,
  onSelectMarker,
  onSelectMapPoint,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [markersLayer, setMarkersLayer] = useState<L.LayerGroup | null>(null);
  const selectionMarkerRef = useRef<L.Marker | null>(null);

  // Keep latest map click callback without re-initializing Leaflet map
  const onMapClickRef = useRef(onSelectMapPoint);
  useEffect(() => {
    onMapClickRef.current = onSelectMapPoint;
  }, [onSelectMapPoint]);

  // Initialize Leaflet map once
  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: INDIA_DEFAULT_VIEW.center,
      zoom: INDIA_DEFAULT_VIEW.zoom,
      minZoom: 4,
      maxZoom: 18,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    setMarkersLayer(group);

    map.on('click', (e: L.LeafletMouseEvent) => {
      onMapClickRef.current(e.latlng.lat, e.latlng.lng);
    });

    // Ensure proper Leaflet sizing when sidebar toggles or viewport resizes
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      setMarkersLayer(null);
    };
  }, []);

  // Reset map view when triggered
  useEffect(() => {
    if (resetTrigger === 0 || !mapRef.current) return;
    mapRef.current.setView(INDIA_DEFAULT_VIEW.center, INDIA_DEFAULT_VIEW.zoom, {
      animate: true,
    });
  }, [resetTrigger]);

  // Manage custom selected-location pin
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (selectionMarkerRef.current) {
      map.removeLayer(selectionMarkerRef.current);
      selectionMarkerRef.current = null;
    }

    // Only render the custom pin when a coordinate was clicked directly (not a named demo marker)
    if (selectedCoordinates && !selectedMarkerId) {
      const selectedIcon = L.divIcon({
        className: 'selected-coordinate-marker',
        html: `
          <div style="
            width: 22px;
            height: 22px;
            background-color: #0284c7;
            border: 3px solid #0f172a;
            border-radius: 50%;
            box-shadow: 0 0 0 4px rgba(2, 132, 199, 0.25), 0 2px 6px rgba(0, 0, 0, 0.35);
          "></div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });

      const marker = L.marker([selectedCoordinates.lat, selectedCoordinates.lng], {
        icon: selectedIcon,
        zIndexOffset: 500,
      }).addTo(map);

      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 12px;">
          <div style="font-weight: 700; color: #0f172a; margin-bottom: 2px;">Selected Coordinate (Demo)</div>
          <div style="font-family: monospace; color: #334155;">
            ${selectedCoordinates.lat.toFixed(4)}° N, ${selectedCoordinates.lng.toFixed(4)}° E
          </div>
        </div>
      `).openPopup();

      selectionMarkerRef.current = marker;
    }
  }, [selectedCoordinates, selectedMarkerId]);

  return (
    <div className="relative rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs h-[480px] sm:h-[560px] lg:h-[620px]">
      <div ref={containerRef} className="w-full h-full z-10" />

      {/* Render filtered demonstration markers */}
      {markersLayer &&
        locations.map((loc) => (
          <RiskMarker
            key={loc.id}
            layerGroup={markersLayer}
            location={loc}
            isSelected={selectedMarkerId === loc.id}
            onSelect={onSelectMarker}
          />
        ))}

      {/* Map Legend Overlay */}
      <div className="absolute bottom-4 left-3 z-[400] pointer-events-auto">
        <RiskMapLegend />
      </div>

      {/* Interactive Hint Pill */}
      <div className="hidden sm:flex absolute top-3 right-3 z-[400] bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg px-3 py-1.5 shadow-sm text-[11px] font-medium text-slate-600 pointer-events-none">
        Click anywhere on the map or select a marker to inspect coordinates
      </div>
    </div>
  );
};
