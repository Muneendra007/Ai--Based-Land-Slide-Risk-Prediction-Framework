import React from 'react';
import { Info, FlaskConical } from 'lucide-react';
import type { EnvironmentalInputsData, SimulationResult } from '../../data/simulationData';
import type { RiskLevel } from '../../data/types';

interface RiskResultCardProps {
  scenarioName: string;
  locationLabel: string;
  inputs: EnvironmentalInputsData;
  result: SimulationResult | null;
  hasValidationErrors: boolean;
}

const CATEGORY_STYLES: Record<
  RiskLevel,
  { badge: string; bar: string; ring: string }
> = {
  Low: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bar: 'bg-emerald-500',
    ring: 'text-emerald-600',
  },
  Moderate: {
    badge: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    bar: 'bg-yellow-500',
    ring: 'text-yellow-600',
  },
  High: {
    badge: 'bg-orange-50 text-orange-700 border-orange-200',
    bar: 'bg-orange-500',
    ring: 'text-orange-600',
  },
  Critical: {
    badge: 'bg-red-50 text-red-700 border-red-200',
    bar: 'bg-red-600',
    ring: 'text-red-600',
  },
};

export const RiskResultCard: React.FC<RiskResultCardProps> = ({
  scenarioName,
  locationLabel,
  inputs,
  result,
  hasValidationErrors,
}) => {
  if (hasValidationErrors || !result) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col items-center justify-center text-center h-full min-h-[380px]">
        <div className="h-12 w-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-3">
          <FlaskConical className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">Fix Invalid Inputs to Preview</h3>
        <p className="mt-1 text-xs text-slate-500 max-w-xs">
          One or more environmental inputs are outside valid ranges. Adjust highlighted fields to compute the demonstration score.
        </p>
      </div>
    );
  }

  const style = CATEGORY_STYLES[result.category];

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 mb-1.5">
            Demonstration Estimate (Non-ML)
          </span>
          <h3 className="text-sm font-bold text-slate-900 truncate">
            {scenarioName.trim() || 'Active Simulation Preview'}
          </h3>
          <p className="text-xs text-slate-500 truncate mt-0.5">{locationLabel}</p>
        </div>

        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border shrink-0 ${style.badge}`}
        >
          {result.category} Risk
        </span>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4 text-xs flex-1 overflow-y-auto">
        {/* Score Display */}
        <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">
              Demonstration Risk Score
            </span>
            <div>
              <span className={`text-3xl font-extrabold ${style.ring}`}>
                {result.score}
              </span>
              <span className="text-xs font-semibold text-slate-400"> / 100</span>
            </div>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
              style={{ width: `${result.score}%` }}
            />
          </div>
        </div>

        {/* Parameter Summary */}
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Active Environmental Summary
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded border border-slate-200 p-2">
              <span className="text-[10px] text-slate-400 block">Daily Rain</span>
              <span className="font-bold text-slate-800">{inputs.dailyRainfallMm} mm</span>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <span className="text-[10px] text-slate-400 block">7-Day Rain</span>
              <span className="font-bold text-slate-800">{inputs.sevenDayRainfallMm} mm</span>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <span className="text-[10px] text-slate-400 block">Slope</span>
              <span className="font-bold text-slate-800">{inputs.slopeDegrees}°</span>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <span className="text-[10px] text-slate-400 block">Elevation</span>
              <span className="font-bold text-slate-800">{inputs.elevationMeters} m</span>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <span className="text-[10px] text-slate-400 block">Soil Moist.</span>
              <span className="font-bold text-slate-800">{inputs.soilMoisturePct}%</span>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <span className="text-[10px] text-slate-400 block">NDVI</span>
              <span className="font-bold text-slate-800">{inputs.ndvi.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Transparent Factor Breakdown */}
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Illustrative Factor Contributions
          </h4>
          <div className="space-y-2">
            {result.factorBreakdown.map((item) => {
              const pct = Math.round((item.contribution / item.maxContribution) * 100);
              return (
                <div key={item.factor} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-slate-700">{item.factor}</span>
                    <span className="font-semibold text-slate-900">
                      {item.contribution} / {item.maxContribution} pts
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-700 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Formula Transparency Disclaimer */}
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{result.formulaExplanation}</span>
        </div>
      </div>
    </div>
  );
};
