import React from 'react';
import { Clock, Eye, Trash2, Database } from 'lucide-react';
import type { SimulationScenario } from '../../data/simulationData';
import type { RiskLevel } from '../../data/types';

interface SimulationHistoryProps {
  scenarios: SimulationScenario[];
  onInspectScenario: (scenario: SimulationScenario) => void;
  onRemoveScenario: (scenarioId: string) => void;
}

const BADGE_CLASSES: Record<RiskLevel, string> = {
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Moderate: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  High: 'bg-orange-50 text-orange-700 border-orange-200',
  Critical: 'bg-red-50 text-red-700 border-red-200',
};

export const SimulationHistory: React.FC<SimulationHistoryProps> = ({
  scenarios,
  onInspectScenario,
  onRemoveScenario,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Session Simulation History
          </h3>
          <p className="text-xs text-slate-500">
            Local browser session log of executed hypothetical scenarios (not stored in a permanent database)
          </p>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded self-start sm:self-auto">
          <Database className="h-3 w-3 text-slate-500" />
          <span>Local Session Memory</span>
        </span>
      </div>

      {scenarios.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
          Simulation history is currently empty. Run a scenario to record it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {scenarios.map((sc) => (
            <div
              key={sc.id}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate" title={sc.name}>
                      {sc.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate">
                      {sc.locationName}, {sc.state}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border shrink-0 ${
                      BADGE_CLASSES[sc.result.category]
                    }`}
                  >
                    {sc.result.category} ({sc.result.score})
                  </span>
                </div>

                <div className="text-[11px] text-slate-600 grid grid-cols-2 gap-x-2 gap-y-1 bg-white border border-slate-200/80 rounded p-2">
                  <span>Rain 24h: {sc.inputs.dailyRainfallMm} mm</span>
                  <span>7d Rain: {sc.inputs.sevenDayRainfallMm} mm</span>
                  <span>Slope: {sc.inputs.slopeDegrees}°</span>
                  <span>Elev: {sc.inputs.elevationMeters} m</span>
                  <span>Moist: {sc.inputs.soilMoisturePct}%</span>
                  <span>NDVI: {sc.inputs.ndvi.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                  <Clock className="h-3 w-3" />
                  {sc.executedAt}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onInspectScenario(sc)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <Eye className="h-3 w-3" />
                    <span>Inspect</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveScenario(sc.id)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-rose-200 bg-rose-50 text-[11px] font-medium text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
