import React from 'react';
import {
  MapPin,
  Calendar,
  TrendingDown,
  TrendingUp,
  Minus,
  Satellite,
  Info,
  X,
} from 'lucide-react';
import {
  NDVI_CATEGORIES,
  type SatelliteLocationRecord,
} from '../../data/satelliteData';

interface SatelliteLocationDetailsProps {
  location: SatelliteLocationRecord | null;
  onClearSelection: () => void;
}

export const SatelliteLocationDetails: React.FC<SatelliteLocationDetailsProps> = ({
  location,
  onClearSelection,
}) => {
  if (!location) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col items-center justify-center text-center h-full min-h-[420px]">
        <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-3">
          <Satellite className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">No Location Selected</h3>
        <p className="mt-1.5 text-xs text-slate-500 max-w-xs leading-relaxed">
          Select any marker on the map to view its coordinates, illustrative NDVI value, vegetation category, and period-over-period change.
        </p>
      </div>
    );
  }

  const categoryCfg = NDVI_CATEGORIES[location.vegetationCategory];
  const ndviPct = Math.max(0, Math.min(100, Math.round(location.ndvi * 100)));
  const changeSign =
    location.ndviChange > 0 ? '+' : location.ndviChange < 0 ? '' : '';

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 mb-1.5">
            Illustrative Satellite Record
          </span>
          <h3 className="text-sm font-bold text-slate-900 truncate">
            {location.locationName}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {location.district}, {location.state}
          </p>
        </div>

        <button
          type="button"
          onClick={onClearSelection}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
          aria-label="Clear selected satellite location"
          title="Clear selection"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4 text-xs flex-1 overflow-y-auto">
        {/* Coordinates */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>Coordinates</span>
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono">
            <div>
              <span className="block text-[11px] font-sans text-slate-500">Latitude</span>
              <span className="font-semibold text-slate-900">{location.lat.toFixed(4)}° N</span>
            </div>
            <div>
              <span className="block text-[11px] font-sans text-slate-500">Longitude</span>
              <span className="font-semibold text-slate-900">{location.lng.toFixed(4)}° E</span>
            </div>
          </div>
        </div>

        {/* NDVI & Category */}
        <div className="rounded-lg border border-slate-200 p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-slate-600 font-medium">Vegetation Category</span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${categoryCfg.bgClass} ${categoryCfg.textClass} ${categoryCfg.borderClass}`}
            >
              {location.vegetationCategory}
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-slate-600 font-medium">NDVI Value (Demo)</span>
              <span className="text-base font-bold text-slate-900">
                {location.ndvi.toFixed(2)}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${ndviPct}%`,
                  backgroundColor: categoryCfg.hex,
                }}
              />
            </div>
          </div>
        </div>

        {/* Observation Date & Period Change */}
        <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              <span>Observation Date</span>
            </span>
            <span className="font-semibold text-slate-900">{location.observationDate}</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-slate-500">Previous ({location.previousObservationDate})</span>
            <span className="font-medium text-slate-700">
              {location.previousNdvi.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500">Change vs. Previous</span>
            <span
              className={`inline-flex items-center gap-1 font-bold ${
                location.ndviChange < 0
                  ? 'text-rose-600'
                  : location.ndviChange > 0
                  ? 'text-emerald-600'
                  : 'text-slate-600'
              }`}
            >
              {location.ndviChange < 0 ? (
                <TrendingDown className="h-3.5 w-3.5" />
              ) : location.ndviChange > 0 ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <Minus className="h-3.5 w-3.5" />
              )}
              <span>
                {changeSign}
                {location.ndviChange.toFixed(2)}
              </span>
            </span>
          </div>
        </div>

        {/* Future Source Readiness Note */}
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            This record uses static demonstration NDVI figures. Future versions may ingest Sentinel-2, Landsat, or Google Earth Engine datasets (subject to access and usage requirements) via FastAPI.
          </span>
        </div>
      </div>
    </div>
  );
};
