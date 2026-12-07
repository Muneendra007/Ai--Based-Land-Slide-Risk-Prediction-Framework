import React from 'react';
import { Trash2, Eye } from 'lucide-react';
import type { SimulationScenario } from '../../data/simulationData';
import type { RiskLevel } from '../../data/types';

interface ScenarioComparisonProps {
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

export const ScenarioComparison: React.FC<ScenarioComparisonProps> = ({
  scenarios,
  onInspectScenario,
  onRemoveScenario,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Saved Scenario Comparison Matrix
          </h3>
          <p className="text-xs text-slate-500">
            Side-by-side comparison of demonstration inputs and estimated hazard scores ({scenarios.length} saved)
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200 self-start sm:self-auto">
          Illustrative Estimates
        </span>
      </div>

      {scenarios.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-500">
          No scenarios saved for comparison. Configure inputs above and click <strong>Run Scenario &amp; Save</strong>.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
                <th className="py-2.5 px-3">Scenario Name</th>
                <th className="py-2.5 px-3">Location / State</th>
                <th className="py-2.5 px-3 text-right">Daily Rain</th>
                <th className="py-2.5 px-3 text-right">7-Day Rain</th>
                <th className="py-2.5 px-3 text-right">Slope</th>
                <th className="py-2.5 px-3 text-right">Moisture</th>
                <th className="py-2.5 px-3 text-right">NDVI</th>
                <th className="py-2.5 px-3 text-right">Demo Score</th>
                <th className="py-2.5 px-3 text-center">Risk Category</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {scenarios.map((sc) => (
                <tr key={sc.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-3 font-semibold text-slate-900">{sc.name}</td>
                  <td className="py-3 px-3 text-slate-600">
                    {sc.locationName} ({sc.state})
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-slate-700">
                    {sc.inputs.dailyRainfallMm} mm
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-slate-700">
                    {sc.inputs.sevenDayRainfallMm} mm
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-slate-700">
                    {sc.inputs.slopeDegrees}°
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-slate-700">
                    {sc.inputs.soilMoisturePct}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-slate-700">
                    {sc.inputs.ndvi.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-slate-900">
                    {sc.result.score} / 100
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${
                        BADGE_CLASSES[sc.result.category]
                      }`}
                    >
                      {sc.result.category}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap space-x-1.5">
                    <button
                      type="button"
                      onClick={() => onInspectScenario(sc)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                      title="Load scenario inputs into simulator"
                    >
                      <Eye className="h-3 w-3" />
                      <span>Load</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveScenario(sc.id)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-rose-200 bg-rose-50 text-[11px] font-medium text-rose-700 hover:bg-rose-100"
                      title="Remove scenario"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Remove</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
