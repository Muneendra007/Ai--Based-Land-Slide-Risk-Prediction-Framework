import React, { useState, useMemo, useCallback } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  DEFAULT_SIMULATION_THRESHOLDS,
  SIMULATION_LOCATIONS,
  type EnvironmentalInputsData,
  type ExampleScenarioPreset,
  type SimulationRiskThresholds,
  type SimulationScenario,
} from '../data/simulationData';
import type { SupportedState } from '../data/historicalData';
import {
  buildInitialExampleScenarios,
  classifySimulationScore,
  estimateDemonstrationRisk,
  validateEnvironmentalInputs,
} from '../services/simulationService';
import { SimulationOverview } from '../components/simulation/SimulationOverview';
import { LocationSelector } from '../components/simulation/LocationSelector';
import { EnvironmentalInputs } from '../components/simulation/EnvironmentalInputs';
import { ScenarioConfiguration } from '../components/simulation/ScenarioConfiguration';
import { RiskResultCard } from '../components/simulation/RiskResultCard';
import { ScenarioComparison } from '../components/simulation/ScenarioComparison';
import { SimulationCharts } from '../components/simulation/SimulationCharts';
import { SimulationHistory } from '../components/simulation/SimulationHistory';

function formatExecutionTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export const SimulationPage: React.FC = () => {
  const initialLocation = SIMULATION_LOCATIONS[0];

  const [selectedState, setSelectedState] = useState<SupportedState>(initialLocation.state);
  const [selectedLocationId, setSelectedLocationId] = useState<string>(initialLocation.id);
  const [inputs, setInputs] = useState<EnvironmentalInputsData>({ ...initialLocation.defaults });
  const [thresholds, setThresholds] = useState<SimulationRiskThresholds>({
    ...DEFAULT_SIMULATION_THRESHOLDS,
  });
  const [scenarioName, setScenarioName] = useState<string>('Custom Scenario #1');
  const [scenarioCounter, setScenarioCounter] = useState<number>(2);
  const [savedScenarios, setSavedScenarios] = useState<SimulationScenario[]>(() =>
    buildInitialExampleScenarios(DEFAULT_SIMULATION_THRESHOLDS)
  );

  const locationsForState = useMemo(() => {
    return SIMULATION_LOCATIONS.filter((l) => l.state === selectedState);
  }, [selectedState]);

  const activeLocation = useMemo(() => {
    return (
      SIMULATION_LOCATIONS.find((l) => l.id === selectedLocationId) ??
      locationsForState[0] ??
      SIMULATION_LOCATIONS[0]
    );
  }, [selectedLocationId, locationsForState]);

  const validationErrors = useMemo(() => validateEnvironmentalInputs(inputs), [inputs]);
  const hasValidationErrors = Object.keys(validationErrors).length > 0;

  const activeResult = useMemo(() => {
    if (hasValidationErrors) return null;
    return estimateDemonstrationRisk(inputs, thresholds);
  }, [inputs, thresholds, hasValidationErrors]);

  const handleStateChange = useCallback((nextState: SupportedState) => {
    setSelectedState(nextState);
    const firstLoc = SIMULATION_LOCATIONS.find((l) => l.state === nextState);
    if (firstLoc) {
      setSelectedLocationId(firstLoc.id);
      setInputs({ ...firstLoc.defaults });
    }
  }, []);

  const handleLocationChange = useCallback((nextLocationId: string) => {
    setSelectedLocationId(nextLocationId);
    const loc = SIMULATION_LOCATIONS.find((l) => l.id === nextLocationId);
    if (loc) {
      setInputs({ ...loc.defaults });
    }
  }, []);

  const handleInputChange = useCallback(
    (key: keyof EnvironmentalInputsData, value: number) => {
      setInputs((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const handleThresholdsChange = useCallback((nextThresholds: SimulationRiskThresholds) => {
    setThresholds(nextThresholds);
    const valid =
      nextThresholds.moderateMin >= 1 &&
      nextThresholds.moderateMin < nextThresholds.highMin &&
      nextThresholds.highMin < nextThresholds.criticalMin &&
      nextThresholds.criticalMin <= 99;

    if (valid) {
      setSavedScenarios((prev) =>
        prev.map((sc) => ({
          ...sc,
          thresholds: { ...nextThresholds },
          result: {
            ...sc.result,
            category: classifySimulationScore(sc.result.score, nextThresholds),
          },
        }))
      );
    }
  }, []);

  const handleRunScenario = useCallback(() => {
    if (hasValidationErrors || !activeResult || !scenarioName.trim()) return;

    const newScenario: SimulationScenario = {
      id: `sim-run-${Date.now()}`,
      name: scenarioName.trim(),
      locationId: activeLocation.id,
      locationName: activeLocation.name,
      state: activeLocation.state,
      inputs: { ...inputs },
      thresholds: { ...thresholds },
      result: activeResult,
      executedAt: formatExecutionTimestamp(),
    };

    setSavedScenarios((prev) => [newScenario, ...prev]);
    setScenarioName(`Custom Scenario #${scenarioCounter}`);
    setScenarioCounter((c) => c + 1);
  }, [
    hasValidationErrors,
    activeResult,
    scenarioName,
    activeLocation,
    inputs,
    thresholds,
    scenarioCounter,
  ]);

  const handleResetToDefaults = useCallback(() => {
    setInputs({ ...activeLocation.defaults });
    setThresholds({ ...DEFAULT_SIMULATION_THRESHOLDS });
  }, [activeLocation]);

  const handleNewBlankScenario = useCallback(() => {
    setScenarioName(`Custom Scenario #${scenarioCounter}`);
    setScenarioCounter((c) => c + 1);
    setInputs({ ...activeLocation.defaults });
  }, [scenarioCounter, activeLocation]);

  const handleLoadPreset = useCallback((preset: ExampleScenarioPreset) => {
    const loc =
      SIMULATION_LOCATIONS.find((l) => l.id === preset.locationId) ??
      SIMULATION_LOCATIONS[0];
    setSelectedState(loc.state);
    setSelectedLocationId(loc.id);
    setInputs({ ...preset.inputs });
    setScenarioName(preset.name);
  }, []);

  const handleInspectScenario = useCallback((scenario: SimulationScenario) => {
    setSelectedState(scenario.state);
    setSelectedLocationId(scenario.locationId);
    setInputs({ ...scenario.inputs });
    setScenarioName(scenario.name);
  }, []);

  const handleRemoveScenario = useCallback((scenarioId: string) => {
    setSavedScenarios((prev) => prev.filter((sc) => sc.id !== scenarioId));
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Landslide Risk Simulation
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Simulator — Not ML Prediction
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Configure hypothetical rainfall, slope, elevation, soil moisture, and NDVI parameters to explore illustrative hazard score changes and compare scenarios.
          </p>
        </div>
      </div>

      {/* 1. Simulation Overview Cards */}
      <SimulationOverview
        selectedState={selectedState}
        selectedLocationName={activeLocation.name}
        savedCount={savedScenarios.length}
        thresholds={thresholds}
      />

      {/* 2. Interactive Controls (Left) + Live Risk Result Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 space-y-5">
          <LocationSelector
            selectedState={selectedState}
            selectedLocationId={activeLocation.id}
            locationsForState={locationsForState}
            onStateChange={handleStateChange}
            onLocationChange={handleLocationChange}
          />

          <EnvironmentalInputs
            inputs={inputs}
            errors={validationErrors}
            onInputChange={handleInputChange}
          />

          <ScenarioConfiguration
            scenarioName={scenarioName}
            onScenarioNameChange={setScenarioName}
            thresholds={thresholds}
            onThresholdsChange={handleThresholdsChange}
            hasValidationErrors={hasValidationErrors}
            onRunScenario={handleRunScenario}
            onResetToDefaults={handleResetToDefaults}
            onNewBlankScenario={handleNewBlankScenario}
            onLoadPreset={handleLoadPreset}
          />
        </div>

        <div className="lg:col-span-5">
          <RiskResultCard
            scenarioName={scenarioName}
            locationLabel={`${activeLocation.name}, ${activeLocation.state}`}
            inputs={inputs}
            result={activeResult}
            hasValidationErrors={hasValidationErrors}
          />
        </div>
      </div>

      {/* 3. Visual Comparison Charts */}
      <SimulationCharts scenarios={savedScenarios} />

      {/* 4. Scenario Comparison Table */}
      <ScenarioComparison
        scenarios={savedScenarios}
        onInspectScenario={handleInspectScenario}
        onRemoveScenario={handleRemoveScenario}
      />

      {/* 5. Local Session Simulation History */}
      <SimulationHistory
        scenarios={savedScenarios}
        onInspectScenario={handleInspectScenario}
        onRemoveScenario={handleRemoveScenario}
      />

      {/* Footer Future ML Integration Disclaimer */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-start sm:items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong>Simulation Scope:</strong> This module uses a transparent illustrative scoring formula in browser memory only. In later phases, <code>simulationService.ts</code> will connect to our trained ML model via FastAPI without changing UI components.
        </span>
      </div>
    </div>
  );
};

export default SimulationPage;
