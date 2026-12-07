import React, { useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import { Maximize2 } from 'lucide-react';
import {
  HISTORICAL_SEVERITY_STYLES,
  type HistoricalLandslideEvent,
} from '../../data/historicalData';
import type { RiskLevel } from '../../data/types';

interface HistoricalMapProps {
  events: HistoricalLandslideEvent[];
  selectedEventId: string | null;
  onSelectEvent: (event: HistoricalLandslideEvent) => void;
}

// Bounds covering all 6 supported Indian states (Kerala in south to Himachal/Uttarakhand in north, Assam/Meghalaya in east)
const SIX_STATES_BOUNDS = L.latLngBounds([9.2, 75.5], [32.5, 94.0]);

function createHistoricalDiamondIcon(severity: RiskLevel, isSelected: boolean): L.DivIcon {
  const color = HISTORICAL_SEVERITY_STYLES[severity].hex;
  const size = isSelected ? 18 : 14;
  const border = isSelected ? '2.5px solid #0f172a' : '2px solid #ffffff';

  return L.divIcon({
    className: 'historical-diamond-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: ${border};
        border-radius: 3px;
        transform: rotate(45deg);
        box-shadow: 0 2px 5px rgba(15, 23, 42, 0.35);
        cursor: pointer;
      "></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export const HistoricalMap: React.FC<HistoricalMapProps> = ({
  events,
  selectedEventId,
  onSelectEvent,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const onSelectRef = useRef(onSelectEvent);

  useEffect(() => {
    onSelectRef.current = onSelectEvent;
  }, [onSelectEvent]);

  const fitMapToEvents = useCallback((targetEvents: HistoricalLandslideEvent[]) => {
    const map = mapRef.current;
    if (!map) return;

    if (targetEvents.length === 0) {
      map.fitBounds(SIX_STATES_BOUNDS, { padding: [28, 28], maxZoom: 5, animate: true });
      return;
    }

    const bounds = L.latLngBounds(targetEvents.map((ev) => [ev.lat, ev.lng] as [number, number]));
    map.fitBounds(bounds, {
      padding: [42, 42],
      maxZoom: targetEvents.length === 1 ? 8 : 7,
      animate: true,
    });
  }, []);

  // Initialize Leaflet map centered across the 6 supported states
  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      minZoom: 4,
      maxZoom: 16,
      zoomControl: true,
      attributionControl: true,
    });

    map.fitBounds(SIX_STATES_BOUNDS, { padding: [28, 28] });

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

  // Rebuild markers and update bounds whenever filtered events change
  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group) return;

    group.clearLayers();
    markersByIdRef.current.clear();

    events.forEach((ev) => {
      const style = HISTORICAL_SEVERITY_STYLES[ev.severity];
      const marker = L.marker([ev.lat, ev.lng], {
        icon: createHistoricalDiamondIcon(ev.severity, ev.id === selectedEventId),
      });

      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 12px; line-height: 1.45; min-width: 195px;">
          <div style="font-size: 10px; font-family: monospace; color: #64748b;">${ev.id} · ${ev.recordType}</div>
          <div style="font-weight: 700; color: #0f172a; margin: 2px 0;">${ev.eventName}</div>
          <div style="color: #475569; font-size: 11px; margin-bottom: 6px;">${ev.location}, ${ev.state}</div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
            <span style="color: #475569;">Coordinates:</span>
            <span style="font-family: monospace; color: #0f172a;">${ev.lat.toFixed(4)}, ${ev.lng.toFixed(4)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
            <span style="color: #475569;">Event Date:</span>
            <span style="font-weight: 600; color: #0f172a;">${ev.eventDate}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
            <span style="color: #475569;">Severity:</span>
            <span style="font-weight: 700; color: ${style.hex};">${ev.severity}</span>
          </div>
          <div style="padding-top: 5px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #94a3b8; font-style: italic;">
            Historical demonstration marker (not current risk)
          </div>
        </div>
      `);

      marker.on('click', () => {
        onSelectRef.current(ev);
      });

      marker.addTo(group);
      markersByIdRef.current.set(ev.id, marker);
    });

    fitMapToEvents(events);
  }, [events, fitMapToEvents]);

  // Update selected marker highlight & open popup when user explicitly selects an event
  useEffect(() => {
    events.forEach((ev) => {
      const marker = markersByIdRef.current.get(ev.id);
      if (!marker) return;
      const isSelected = ev.id === selectedEventId;
      marker.setIcon(createHistoricalDiamondIcon(ev.severity, isSelected));
      if (isSelected && !marker.isPopupOpen()) {
        marker.openPopup();
      }
    });
  }, [selectedEventId, events]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Historical Landslide Events Map (Demo Archive)
          </h3>
          <p className="text-xs text-slate-500">
            Diamond markers denote illustrative past event locations across the six supported states
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => fitMapToEvents(events)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700 transition-colors"
            title="Fit map view to displayed markers"
          >
            <Maximize2 className="h-3 w-3 text-slate-500" />
            <span>Fit Markers</span>
          </button>
          <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
            Historical Demo Markers
          </span>
        </div>
      </div>

      <div className="relative w-full h-[420px] sm:h-[460px] rounded-lg overflow-hidden border border-slate-200">
        <div ref={containerRef} className="w-full h-full z-10" />

        {/* Diamond Marker Legend */}
        <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg p-2.5 shadow-md text-[11px]">
          <div className="font-semibold text-slate-800 uppercase tracking-wider text-[10px] mb-1.5">
            Past Event Severity (Demo)
          </div>
          <div className="space-y-1.5">
            {(['Critical', 'High', 'Moderate', 'Low'] as RiskLevel[]).map((sev) => (
              <div key={sev} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 border border-white shadow-2xs shrink-0 inline-block"
                  style={{
                    backgroundColor: HISTORICAL_SEVERITY_STYLES[sev].hex,
                    transform: 'rotate(45deg)',
                    borderRadius: '2px',
                  }}
                />
                <span className="text-slate-700">{sev}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
