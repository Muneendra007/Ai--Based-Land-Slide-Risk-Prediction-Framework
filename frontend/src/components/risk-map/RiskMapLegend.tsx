import React from 'react';
import { RISK_COLORS } from '../../data/riskMapData';
import type { RiskLevel } from '../../data/types';

const LEVELS: RiskLevel[] = ['Low', 'Moderate', 'High', 'Critical'];

export const RiskMapLegend: React.FC = () => {
  return (
    <div className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg shadow-md p-3 text-xs max-w-[200px]">
      <div className="font-semibold text-slate-800 text-[11px] uppercase tracking-wider mb-2">
        Demo Risk Legend
      </div>
      <div className="space-y-1.5">
        {LEVELS.map((level) => (
          <div key={level} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full border border-white shadow-2xs shrink-0"
              style={{ backgroundColor: RISK_COLORS[level].hex }}
            />
            <span className="text-slate-700 font-medium">{RISK_COLORS[level].label} Risk</span>
          </div>
        ))}
        <div className="pt-1.5 mt-1.5 border-t border-slate-100 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-sky-600 border-2 border-slate-900 shrink-0" />
          <span className="text-slate-600 text-[11px]">Selected Point</span>
        </div>
      </div>
    </div>
  );
};
