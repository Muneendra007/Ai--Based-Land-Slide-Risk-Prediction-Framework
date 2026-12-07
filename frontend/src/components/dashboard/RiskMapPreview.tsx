import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { LocationRecord, RiskLevel } from '../../data/types';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RiskMapPreviewProps {
  locations: LocationRecord[];
  center: [number, number];
  zoom: number;
  regionName: string;
}

const getRiskColor = (level: RiskLevel): string => {
  switch (level) {
    case 'Critical':
      return '#ef4444'; // red-500
    case 'High':
      return '#f97316'; // orange-500
    case 'Moderate':
      return '#eab308'; // yellow-500
    case 'Low':
      return '#10b981'; // emerald-500
    default:
      return '#64748b';
  }
};

const createCircleMarkerIcon = (level: RiskLevel) => {
  const color = getRiskColor(level);
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        width: 18px;
        height: 18px;
        background-color: ${color};
        border: 2px solid #ffffff;
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
};

export const RiskMapPreview: React.FC<RiskMapPreviewProps> = ({
  locations,
  center,
  zoom,
  regionName,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        zoomControl: true,
        attributionControl: true,
      }).setView(center, zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(map);

      const markersGroup = L.layerGroup().addTo(map);
      markersLayerRef.current = markersGroup;
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update View and Markers on Props Change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.setView(center, zoom, { animate: true });

    if (markersLayerRef.current) {
      markersLayerRef.current.clearLayers();

      locations.forEach((loc) => {
        const marker = L.marker([loc.lat, loc.lng], {
          icon: createCircleMarkerIcon(loc.riskLevel),
        });

        const badgeClass =
          loc.riskLevel === 'Critical'
            ? 'background: #fef2f2; color: #991b1b; border: 1px solid #fecaca;'
            : loc.riskLevel === 'High'
            ? 'background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa;'
            : loc.riskLevel === 'Moderate'
            ? 'background: #fefce8; color: #854d0e; border: 1px solid #fef08a;'
            : 'background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0;';

        const popupContent = `
          <div style="font-family: inherit; font-size: 12px; line-height: 1.4; min-width: 170px;">
            <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 4px;">
              ${loc.name}
            </div>
            <div style="color: #64748b; font-size: 11px; margin-bottom: 8px;">
              ${loc.district}, ${loc.state}
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
              <span style="color: #475569; font-size: 11px;">Risk Level:</span>
              <span style="font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; ${badgeClass}">
                ${loc.riskLevel}
              </span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #475569; font-size: 11px;">Demonstration Score:</span>
              <span style="font-weight: 600; color: #0f172a;">${loc.riskScore}/100</span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #475569; font-size: 11px;">Slope Angle:</span>
              <span style="font-weight: 500; color: #0f172a;">${loc.slopeDegrees}°</span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <span style="color: #475569; font-size: 11px;">24h Rainfall:</span>
              <span style="font-weight: 500; color: #0284c7;">${loc.rainfall24hMm} mm</span>
            </div>
            <div style="margin-top: 8px; padding-top: 6px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #94a3b8; font-style: italic;">
              Illustrative Demonstration Point
            </div>
          </div>
        `;

        marker.bindPopup(popupContent);
        markersLayerRef.current?.addLayer(marker);
      });
    }
  }, [locations, center, zoom]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-900">Geographical Risk Overview</h3>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              Demo Preview
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Illustrative sample markers ({regionName}) — not actual monitored stations or nationwide coverage
          </p>
        </div>

        <Link
          to="/risk-map"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors w-fit"
        >
          <span>Open Full GIS Map</span>
          <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
        </Link>
      </div>

      {/* Map Viewport */}
      <div className="relative w-full h-80 rounded-lg overflow-hidden border border-slate-200 z-10">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Floating Legend */}
        <div className="absolute bottom-3 right-3 z-[1000] bg-white/95 backdrop-blur-xs p-2.5 rounded-lg border border-slate-200 shadow-md text-xs">
          <div className="font-semibold text-slate-800 mb-1.5 text-[11px] uppercase tracking-wide">
            Risk Category
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 ring-1 ring-white"></span>
              <span className="text-slate-600 text-[11px]">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500 ring-1 ring-white"></span>
              <span className="text-slate-600 text-[11px]">High</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500 ring-1 ring-white"></span>
              <span className="text-slate-600 text-[11px]">Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-1 ring-white"></span>
              <span className="text-slate-600 text-[11px]">Low</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
