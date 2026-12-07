import {
  DEFAULT_SIMULATION_THRESHOLDS,
  EXAMPLE_SCENARIO_PRESETS,
  INPUT_CONSTRAINTS,
  SIMULATION_LOCATIONS,
  type EnvironmentalInputsData,
  type RiskFactorContribution,
  type SimulationResult,
  type SimulationRiskThresholds,
  type SimulationScenario,
} from '../data/simulationData';
import type { RiskLevel } from '../data/types';

export type InputValidationErrors = Partial<Record<keyof EnvironmentalInputsData, string>>;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Validates all six environmental parameters against their permitted physical/UI bounds.
 */
export function validateEnvironmentalInputs(
  inputs: EnvironmentalInputsData
): InputValidationErrors {
  const errors: InputValidationErrors = {};

  for (const rule of INPUT_CONSTRAINTS) {
    const val = inputs[rule.key];
    if (typeof val !== 'number' || Number.isNaN(val)) {
      errors[rule.key] = `${rule.label} must be a valid number.`;
    } else if (val < rule.min || val > rule.max) {
      errors[rule.key] = `${rule.label} must be between ${rule.min} and ${rule.max}${
        rule.unit ? ` ${rule.unit}` : ''
      }.`;
    }
  }

  return errors;
}

/**
 * Classifies a 0-100 demonstration score using configurable risk tier thresholds.
 */
export function classifySimulationScore(
  score: number,
  thresholds: SimulationRiskThresholds = DEFAULT_SIMULATION_THRESHOLDS
): RiskLevel {
  if (score >= thresholds.criticalMin) return 'Critical';
  if (score >= thresholds.highMin) return 'High';
  if (score >= thresholds.moderateMin) return 'Moderate';
  return 'Low';
}

/**
 * Interface reserved for future FastAPI ML inference integration.
 */
export interface RiskEstimationProvider {
  estimate: (
    inputs: EnvironmentalInputsData,
    thresholds: SimulationRiskThresholds
  ) => SimulationResult;
}

/**
 * Transparent illustrative weighted heuristic for frontend simulation demonstration.
 * NOTE: Not a trained ML model and not scientifically validated.
 * Can be replaced cleanly by a FastAPI prediction client in later phases.
 */
export function estimateDemonstrationRisk(
  inputs: EnvironmentalInputsData,
  thresholds: SimulationRiskThresholds = DEFAULT_SIMULATION_THRESHOLDS
): SimulationResult {
  const dailyRainPts = clamp(inputs.dailyRainfallMm / 160, 0, 1) * 22;
  const sevenDayRainPts = clamp(inputs.sevenDayRainfallMm / 500, 0, 1) * 18;
  const slopePts = clamp(inputs.slopeDegrees / 45, 0, 1) * 22;
  const moisturePts = clamp(inputs.soilMoisturePct / 60, 0, 1) * 16;
  const ndviDeficitPts = clamp((0.8 - inputs.ndvi) / 1.2, 0, 1) * 12;
  const elevationPts = clamp(inputs.elevationMeters / 3000, 0, 1) * 10;

  const rawScore =
    dailyRainPts +
    sevenDayRainPts +
    slopePts +
    moisturePts +
    ndviDeficitPts +
    elevationPts;

  const score = Math.round(clamp(rawScore, 0, 100));
  const category = classifySimulationScore(score, thresholds);

  const factorBreakdown: RiskFactorContribution[] = [
    {
      factor: 'Daily Rainfall (24h)',
      contribution: Number(dailyRainPts.toFixed(1)),
      maxContribution: 22,
      detail: `${inputs.dailyRainfallMm} mm / 160 mm reference cap`,
    },
    {
      factor: '7-Day Rainfall',
      contribution: Number(sevenDayRainPts.toFixed(1)),
      maxContribution: 18,
      detail: `${inputs.sevenDayRainfallMm} mm / 500 mm reference cap`,
    },
    {
      factor: 'Slope Angle',
      contribution: Number(slopePts.toFixed(1)),
      maxContribution: 22,
      detail: `${inputs.slopeDegrees}° / 45° reference cap`,
    },
    {
      factor: 'Soil Moisture',
      contribution: Number(moisturePts.toFixed(1)),
      maxContribution: 16,
      detail: `${inputs.soilMoisturePct}% / 60% saturation cap`,
    },
    {
      factor: 'Vegetation Deficit (NDVI)',
      contribution: Number(ndviDeficitPts.toFixed(1)),
      maxContribution: 12,
      detail: `NDVI ${inputs.ndvi.toFixed(2)} (lower cover adds weight)`,
    },
    {
      factor: 'Elevation Relief',
      contribution: Number(elevationPts.toFixed(1)),
      maxContribution: 10,
      detail: `${inputs.elevationMeters} m / 3000 m reference cap`,
    },
  ];

  return {
    score,
    category,
    factorBreakdown,
    formulaExplanation:
      'Score = weighted demonstration sum across Daily Rainfall (22%), Slope (22%), 7-Day Rainfall (18%), Soil Moisture (16%), NDVI Vegetation Deficit (12%), and Elevation Relief (10%), clamped to 0–100. Illustrative heuristic only — not a trained ML model or validated hazard formula.',
    isDemonstrationEstimate: true,
  };
}

/**
 * Generates initial example scenarios so the comparison & history views start populated.
 */
export function buildInitialExampleScenarios(
  thresholds: SimulationRiskThresholds = DEFAULT_SIMULATION_THRESHOLDS
): SimulationScenario[] {
  return EXAMPLE_SCENARIO_PRESETS.map((preset, index) => {
    const loc =
      SIMULATION_LOCATIONS.find((l) => l.id === preset.locationId) ??
      SIMULATION_LOCATIONS[0];
    return {
      id: `sim-init-${index + 1}`,
      name: preset.name,
      locationId: loc.id,
      locationName: loc.name,
      state: loc.state,
      inputs: { ...preset.inputs },
      thresholds: { ...thresholds },
      result: estimateDemonstrationRisk(preset.inputs, thresholds),
      executedAt: 'Example Preset (Initial)',
      isExamplePreset: true,
    };
  });
}
