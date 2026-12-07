import React, { useState } from 'react';
import { Play, RotateCcw, PlusCircle, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import {
  EXAMPLE_SCENARIO_PRESETS,
  type ExampleScenarioPreset,
  type SimulationRiskThresholds,
} from '../../data/simulationData';

interface ScenarioConfigurationProps {
  scenarioName: string;
  onScenarioNameChange: (name: string) => void;
  thresholds: SimulationRiskThresholds;
  onThresholdsChange: (next: SimulationRiskThresholds) => void;
  hasValidationErrors: boolean;
  onRunScenario: () => void;
  onResetToDefaults: () => void;
  onNewBlankScenario: () => void;
  onLoadPreset: (preset: ExampleScenarioPreset) => void;
}

export const ScenarioConfiguration: React.FC<ScenarioConfigurationProps> = ({
  scenarioName,
  onScenarioNameChange,
  thresholds,
  onThresholdsChange,
  hasValidationErrors,
  onRunScenario,
  onResetToDefaults,
  onNewBlankScenario,
  onLoadPreset,
}) => {
  const [showThresholds, setShowThresholds] = useState(false);

  const trimmedName = scenarioName.trim();
  const isNameEmpty = trimmedName.length === 0;
  const invalidThresholds =
    thresholds.moderateMin >= thresholds.highMin ||
    thresholds.highMin >= thresholds.criticalMin ||
    thresholds.moderateMin < 1 ||
    thresholds.criticalMin > 99;

  const canRun = !hasValidationErrors && !isNameEmpty && !invalidThresholds;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">
          3. Scenario Configuration &amp; Execution
        </span>

        <button
          type="button"
          onClick={onNewBlankScenario}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <PlusCircle className="h-3.5 w-3.5 text-slate-500" />
          <span>New Scenario</span>
        </button>
      </div>

      {/* Scenario Name Input */}
      <div>
        <label
          htmlFor="sim-scenario-name"
          className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1"
        >
          Scenario Name
        </label>
        <input
          id="sim-scenario-name"
          type="text"
          value={scenarioName}
          onChange={(e) => onScenarioNameChange(e.target.value)}
          placeholder="e.g., Monsoon Surge Test — Chamoli"
          className={`w-full text-xs font-medium bg-white border rounded-lg px-3 py-2 focus:outline-none focus:ring-1 ${
            isNameEmpty
              ? 'border-red-400 focus:ring-red-500'
              : 'border-slate-300 text-slate-900 focus:ring-rose-500'
          }`}
        />
        {isNameEmpty && (
          <p className="text-[11px] text-red-600 mt-1">
            Please provide a name before running and saving the scenario.
          </p>
        )}
      </div>

      {/* Example Scenario Presets */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          <Sparkles className="h-3 w-3 text-amber-500" />
          <span>Example Demonstration Presets</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_SCENARIO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onLoadPreset(preset)}
              title={preset.description}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Configurable Classification Thresholds Toggle */}
      <div className="border-t border-slate-100 pt-2">
        <button
          type="button"
          onClick={() => setShowThresholds(!showThresholds)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900"
        >
          {showThresholds ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
          <span>Configure Risk Classification Thresholds (Demo)</span>
        </button>

        {showThresholds && (
          <div className="mt-2.5 rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-2">
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                  Moderate ≥
                </label>
                <input
                  type="number"
                  min={1}
                  max={95}
                  value={thresholds.moderateMin}
                  onChange={(e) =>
                    onThresholdsChange({
                      ...thresholds,
                      moderateMin: Number(e.target.value),
                    })
                  }
                  className="w-full text-xs font-semibold bg-white border border-slate-300 rounded px-2 py-1"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                  High ≥
                </label>
                <input
                  type="number"
                  min={2}
                  max={97}
                  value={thresholds.highMin}
                  onChange={(e) =>
                    onThresholdsChange({
                      ...thresholds,
                      highMin: Number(e.target.value),
                    })
                  }
                  className="w-full text-xs font-semibold bg-white border border-slate-300 rounded px-2 py-1"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                  Critical ≥
                </label>
                <input
                  type="number"
                  min={3}
                  max={99}
                  value={thresholds.criticalMin}
                  onChange={(e) =>
                    onThresholdsChange({
                      ...thresholds,
                      criticalMin: Number(e.target.value),
                    })
                  }
                  className="w-full text-xs font-semibold bg-white border border-slate-300 rounded px-2 py-1"
                />
              </div>
            </div>
            {invalidThresholds && (
              <p className="text-[11px] text-red-600">
                Thresholds must increase strictly: 1 ≤ Moderate &lt; High &lt; Critical ≤ 99.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={!canRun}
          onClick={onRunScenario}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold shadow-xs hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Run Scenario &amp; Save</span>
        </button>

        <button
          type="button"
          onClick={onResetToDefaults}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          <span>Reset to Defaults</span>
        </button>
      </div>
    </div>
  );
};
