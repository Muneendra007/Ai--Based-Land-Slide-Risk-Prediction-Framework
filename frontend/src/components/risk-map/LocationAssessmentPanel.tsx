import React from 'react';
import {
  MapPin,
  Mountain,
  CloudRain,
  Droplets,
  Trees,
  Gauge,
  Compass,
  Info,
  X,
} from 'lucide-react';
import { RISK_COLORS, type LocationAssessment } from '../../data/riskMapData';

interface LocationAssessmentPanelProps {
  assessment: LocationAssessment | null;
  onClearSelection: () => void;
}

export const LocationAssessmentPanel: React.FC<LocationAssessmentPanelProps> = ({
  assessment,
  onClearSelection,
}) => {
  if (!assessment) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col items-center justify-center text-center h-full min-h-[380px]">
        <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-4">
          <Compass className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">No Location Selected</h3>
        <p className="mt-1.5 text-xs text-slate-500 max-w-xs leading-relaxed">
          Click anywhere on the map or select a demonstration marker to inspect coordinates and illustrative terrain, rainfall, and risk attributes.
        </p>
      </div>
    );
  }

  const riskStyle = RISK_COLORS[assessment.riskLevel];

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col h-full overflow-hidden">
      {/* Panel Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
              Illustrative Demo Data
            </span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 truncate">
            {assessment.locationName || 'Selected Map Coordinate'}
          </h3>
          {assessment.state && (
            <p className="text-xs text-slate-500 mt-0.5">
              {assessment.district ? `${assessment.district}, ` : ''}
              {assessment.state}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClearSelection}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
          aria-label="Clear selected location"
          title="Clear selection"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Panel Body */}
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        {/* Coordinates Box */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            <MapPin className="h-3.5 w-3.5 text-slate-500" />
            <span>Selected Coordinates</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="block text-[11px] text-slate-500">Latitude</span>
              <span className="font-mono text-xs font-semibold text-slate-900">
                {assessment.lat.toFixed(4)}° N
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">Longitude</span>
              <span className="font-mono text-xs font-semibold text-slate-900">
                {assessment.lng.toFixed(4)}° E
              </span>
            </div>
          </div>
        </div>

        {/* Risk Category & Score */}
        <div className="rounded-lg border border-slate-200 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">Risk Category</span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold border ${riskStyle.bgClass} ${riskStyle.textClass} ${riskStyle.borderClass}`}
            >
              {assessment.riskLevel} Risk
            </span>
          </div>

          <div className="flex items-center justify-between text-xs mt-3 mb-1.5">
            <span className="text-slate-600 font-medium">Demonstration Risk Score</span>
            <span className="font-bold text-slate-900">{assessment.riskScore} / 100</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${assessment.riskScore}%`,
                backgroundColor: riskStyle.hex,
              }}
            />
          </div>
        </div>

        {/* Terrain & Environmental Metrics */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
            Environmental Parameters (Demo)
          </h4>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1">
                <Gauge className="h-3.5 w-3.5 text-slate-400" />
                <span>Slope</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{assessment.slopeDegrees}°</div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1">
                <Mountain className="h-3.5 w-3.5 text-slate-400" />
                <span>Elevation</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{assessment.elevationMeters} m</div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1">
                <CloudRain className="h-3.5 w-3.5 text-sky-500" />
                <span>Rainfall (24h)</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{assessment.rainfall24hMm} mm</div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1">
                <Droplets className="h-3.5 w-3.5 text-blue-500" />
                <span>Soil Moisture</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{assessment.soilMoisturePct}%</div>
            </div>

            <div className="col-span-2 p-2.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Trees className="h-4 w-4 text-emerald-600" />
                <span>NDVI (Vegetation Index)</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{assessment.ndvi.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            {assessment.sourceType === 'demonstration-marker'
              ? 'Values correspond to a static demonstration location record, not live environmental telemetry or validated ML predictions.'
              : 'Parameters for clicked coordinates are illustrative demonstration estimates. Real terrain, weather, satellite, and ML lookups will connect via FastAPI in later phases.'}
          </span>
        </div>
      </div>
    </div>
  );
};
