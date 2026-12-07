import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import {
  NDVI_CATEGORIES,
  type SatelliteLocationRecord,
  type VegetationCategory,
} from '../../data/satelliteData';

interface NDVIMapProps {
  locations: SatelliteLocationRecord[];
  center: [number, number];
  zoom: number;
  selectedLocationId: string | null;
  onSelectLocation: (location: SatelliteLocationRecord) => void;
  regionLabel: string;
}

function createNdviIcon(category: VegetationCategory, isSelected: boolean): L.DivIcon {
  const color = NDVI_CATEGORIES[category].hex;
  const size = isSelected ? 22 : 16;
  const border = isSelected ? '3px solid #0f172a' : '2px solid #ffffff';

  return L.divIcon({
    className: 'ndvi-demo-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: ${border};
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.35);
        cursor: pointer;
      "></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export const NDVIMap: React.FC<NDVIMapProps> = ({
  locations,
  center,
  zoom,
  selectedLocationId,
  onSelectLocation,
  regionLabel,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const onSelectRef = useRef(onSelectLocation);

  useEffect(() => {
    onSelectRef.current = onSelectLocation;
  }, [onSelectLocation]);

  // Initialize Leaflet map once
  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center,
      zoom,
      minZoom: 4,
      maxZoom: 17,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    layerGroupRef.current = group;
    mapRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
      markersByIdRef.current.clear();
    };
  }, []);

  // Update view & rebuild markers when locations or region center/zoom change
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    map.setView(center, zoom, { animate: true });
    group.clearLayers();
    markersByIdRef.current.clear();

    locations.forEach((loc) => {
      const cfg = NDVI_CATEGORIES[loc.vegetationCategory];
      const marker = L.marker([loc.lat, loc.lng], {
        icon: createNdviIcon(loc.vegetationCategory, loc.id === selectedLocationId),
      });

      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 12px; line-height: 1.45; min-width: 195px;">
          <div style="font-weight: 700; color: #0f172a;">${loc.locationName}</div>
          <div style="color: #64748b; font-size: 11px; margin-bottom: 6px;">${loc.district}, ${loc.state}</div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span style="color: #475569;">Demo NDVI:</span>
            <span style="font-weight: 700; color: ${cfg.hex};">${loc.ndvi.toFixed(2)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span style="color: #475569;">Category:</span>
            <span style="font-weight: 600; color: #0f172a;">${loc.vegetationCategory}</span>
          </div>
          <div style="padding-top: 5px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #94a3b8; font-style: italic;">
            Illustrative NDVI point — not raw satellite imagery
          </div>
        </div>
      `);

      marker.on('click', () => {
        onSelectRef.current(loc);
      });

      marker.addTo(group);
      markersByIdRef.current.set(loc.id, marker);
    });
  }, [locations, center, zoom]);

  // Update selected icon & popup cleanly without recreating markers
  useEffect(() => {
    locations.forEach((loc) => {
      const marker = markersByIdRef.current.get(loc.id);
      if (!marker) return;
      const isSelected = loc.id === selectedLocationId;
      marker.setIcon(createNdviIcon(loc.vegetationCategory, isSelected));
      if (isSelected && !marker.isPopupOpen()) {
        marker.openPopup();
      }
    });
  }, [selectedLocationId, locations]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Illustrative NDVI Geographical Distribution
          </h3>
          <p className="text-xs text-slate-500">
            Selected locations across {regionLabel} — coloured markers represent demonstration NDVI values, not satellite raster imagery
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded self-start sm:self-auto shrink-0">
          Demo Markers
        </span>
      </div>

      <div className="relative w-full h-[420px] sm:h-[460px] rounded-lg overflow-hidden border border-slate-200">
        <div ref={containerRef} className="w-full h-full z-10" />

        {/* Compact Map Legend Overlay */}
        <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg p-2.5 shadow-md text-[11px]">
          <div className="font-semibold text-slate-800 uppercase tracking-wider text-[10px] mb-1.5">
            Demo NDVI Key
          </div>
          <div className="space-y-1">
            {(Object.keys(NDVI_CATEGORIES) as VegetationCategory[]).map((cat) => (
              <div key={cat} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white shrink-0"
                  style={{ backgroundColor: NDVI_CATEGORIES[cat].hex }}
                />
                <span className="text-slate-700">{cat.replace(' Vegetation', '')}</span>
                <span className="text-slate-400 font-mono text-[10px]">
                  ({NDVI_CATEGORIES[cat].range})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
