import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { RainfallIntensity, RainfallMapMarker } from '../../data/weatherData';

interface RainfallMapProps {
  markers: RainfallMapMarker[];
  center: [number, number];
  zoom: number;
  selectedRegionName: string;
}

const INTENSITY_STYLES: Record<
  RainfallIntensity,
  { hex: string; size: number; label: string }
> = {
  Light: { hex: '#38bdf8', size: 12, label: 'Light (<30 mm)' },
  Moderate: { hex: '#2563eb', size: 15, label: 'Moderate (30–60 mm)' },
  Heavy: { hex: '#f97316', size: 18, label: 'Heavy (60–100 mm)' },
  Extreme: { hex: '#dc2626', size: 22, label: 'Extreme (>100 mm)' },
};

export const RainfallMap: React.FC<RainfallMapProps> = ({
  markers,
  center,
  zoom,
  selectedRegionName,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center,
      zoom,
      minZoom: 4,
      maxZoom: 16,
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
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    map.setView(center, zoom, { animate: true });
    group.clearLayers();

    markers.forEach((m) => {
      const style = INTENSITY_STYLES[m.intensity];
      const icon = L.divIcon({
        className: 'rainfall-demo-marker',
        html: `
          <div style="
            width: ${style.size}px;
            height: ${style.size}px;
            background-color: ${style.hex};
            border: 2px solid #ffffff;
            border-radius: 50%;
            box-shadow: 0 2px 5px rgba(15, 23, 42, 0.35);
            cursor: pointer;
          "></div>
        `,
        iconSize: [style.size, style.size],
        iconAnchor: [style.size / 2, style.size / 2],
      });

      const marker = L.marker([m.lat, m.lng], { icon });
      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 12px; line-height: 1.45; min-width: 180px;">
          <div style="font-weight: 700; color: #0f172a; margin-bottom: 2px;">${m.locationName}</div>
          <div style="color: #64748b; font-size: 11px; margin-bottom: 6px;">${m.region}, ${m.state}</div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span style="color: #475569;">Demo Rainfall (24h):</span>
            <span style="font-weight: 700; color: ${style.hex};">${m.rainfall24hMm} mm</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
            <span style="color: #475569;">Intensity Tier:</span>
            <span style="font-weight: 600; color: #0f172a;">${m.intensity}</span>
          </div>
          <div style="padding-top: 5px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #94a3b8; font-style: italic;">
            Illustrative demonstration value (not measured)
          </div>
        </div>
      `);
      marker.addTo(group);
    });
  }, [markers, center, zoom]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Rainfall Geographical Overview
          </h3>
          <p className="text-xs text-slate-500">
            Illustrative precipitation markers centered on {selectedRegionName} (demo values)
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded self-start sm:self-auto">
          Illustrative Only
        </span>
      </div>

      <div className="relative w-full h-72 sm:h-80 rounded-lg overflow-hidden border border-slate-200">
        <div ref={containerRef} className="w-full h-full z-10" />

        {/* Rainfall Intensity Legend */}
        <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg p-2.5 shadow-md text-[11px]">
          <div className="font-semibold text-slate-800 uppercase tracking-wider text-[10px] mb-1.5">
            Demo Intensity
          </div>
          <div className="space-y-1">
            {(Object.keys(INTENSITY_STYLES) as RainfallIntensity[]).map((tier) => (
              <div key={tier} className="flex items-center gap-2">
                <span
                  className="rounded-full border border-white shrink-0"
                  style={{
                    backgroundColor: INTENSITY_STYLES[tier].hex,
                    width: '10px',
                    height: '10px',
                  }}
                />
                <span className="text-slate-600">{INTENSITY_STYLES[tier].label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
