import React from 'react';
import { RotateCcw, XCircle, Filter } from 'lucide-react';
import type { RiskLevel } from '../../data/types';
import { RISK_COLORS } from '../../data/riskMapData';

interface RiskMapFiltersProps {
  activeLevels: Record<RiskLevel, boolean>;
  levelCounts: Record<RiskLevel, number>;
  onToggleLevel: (level: RiskLevel) => void;
  onSelectAllLevels: () => void;
  onResetView: () => void;
  onClearSelection: () => void;
  hasSelection: boolean;
}

const LEVELS: RiskLevel[] = ['Low', 'Moderate', 'High', 'Critical'];

export const RiskMapFilters: React.FC<RiskMapFiltersProps> = ({
  activeLevels,
  levelCounts,
  onToggleLevel,
  onSelectAllLevels,
  onResetView,
  onClearSelection,
  hasSelection,
}) => {
  const allActive = LEVELS.every((l) => activeLevels[l]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
      {/* Risk Category Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mr-1">
          <Filter className="h-3.5 w-3.5 text-slate-500" />
          <span>Risk Filter:</span>
        </div>

        <button
          type="button"
          onClick={onSelectAllLevels}
          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
            allActive
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          All
        </button>

        {LEVELS.map((level) => {
          const isActive = activeLevels[level];
          const cfg = RISK_COLORS[level];
          return (
            <button
              key={level}
              type="button"
              onClick={() => onToggleLevel(level)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                isActive
                  ? `${cfg.bgClass} ${cfg.textClass} ${cfg.borderClass}`
                  : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50 opacity-70'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: isActive ? cfg.hex : '#cbd5e1' }}
              />
              <span>{level}</span>
              <span className="text-[11px] opacity-75">({levelCounts[level]})</span>
            </button>
          );
        })}
      </div>

      {/* Map Control Actions */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onResetView}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          <span>Reset Map View</span>
        </button>

        <button
          type="button"
          onClick={onClearSelection}
          disabled={!hasSelection}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
            hasSelection
              ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
              : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
          }`}
        >
          <XCircle className="h-3.5 w-3.5" />
          <span>Clear Selection</span>
        </button>
      </div>
    </div>
  );
};
