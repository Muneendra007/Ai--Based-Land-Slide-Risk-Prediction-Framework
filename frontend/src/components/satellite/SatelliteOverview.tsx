import React from 'react';
import { Globe2, Calendar, Activity, Trees } from 'lucide-react';
import { NDVI_CATEGORIES, type RegionSatelliteSummary } from '../../data/satelliteData';

interface SatelliteOverviewProps {
  summary: RegionSatelliteSummary;
}

export const SatelliteOverview: React.FC<SatelliteOverviewProps> = ({ summary }) => {
  const delta = Number((summary.averageNdvi - summary.previousAverageNdvi).toFixed(2));
  const deltaText = delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2);
  const categoryCfg = NDVI_CATEGORIES[summary.coverageCategory];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Selected Region */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Selected Region
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <Globe2 className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4 text-lg font-bold text-slate-900 truncate" title={summary.state}>
          {summary.state}
        </div>
        <p className="mt-1 text-xs text-slate-500 truncate">{summary.regionName}</p>
      </div>

      {/* Card 2: Latest Illustrative Observation Date */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Observation Date
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
            <Calendar className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4 text-lg font-bold text-slate-900">
          {summary.latestObservationDate}
        </div>
        <p className="mt-1 text-xs text-slate-500 truncate">
          Baseline: {summary.previousObservationDate}
        </p>
      </div>

      {/* Card 3: Average NDVI */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Average NDVI (Demo)
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Activity className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            {summary.averageNdvi.toFixed(2)}
          </span>
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
              delta < 0
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            {deltaText} vs prev
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500">Illustrative normalized vegetation index</p>
      </div>

      {/* Card 4: Vegetation Coverage Category */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Vegetation Coverage
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-50 text-lime-700">
            <Trees className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${categoryCfg.bgClass} ${categoryCfg.textClass} ${categoryCfg.borderClass}`}
          >
            {summary.coverageCategory}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-500 truncate">
          Demo range: {categoryCfg.range}
        </p>
      </div>
    </div>
  );
};
