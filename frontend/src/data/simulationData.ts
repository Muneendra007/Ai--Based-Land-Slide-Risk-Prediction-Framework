import type { RiskLevel } from './types';
import { SUPPORTED_STATES, type SupportedState } from './historicalData';

export interface EnvironmentalInputsData {
  dailyRainfallMm: number;
  sevenDayRainfallMm: number;
  slopeDegrees: number;
  elevationMeters: number;
  soilMoisturePct: number;
  ndvi: number;
}

export interface InputConstraint {
  key: keyof EnvironmentalInputsData;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  helperText: string;
}

export interface SimulationLocationDefault {
  id: string;
  name: string;
  district: string;
  state: SupportedState;
  defaults: EnvironmentalInputsData;
}

export interface SimulationRiskThresholds {
  moderateMin: number;
  highMin: number;
  criticalMin: number;
}

export interface RiskFactorContribution {
  factor: string;
  contribution: number;
  maxContribution: number;
  detail: string;
}

export interface SimulationResult {
  score: number; // 0 - 100
  category: RiskLevel;
  factorBreakdown: RiskFactorContribution[];
  formulaExplanation: string;
  isDemonstrationEstimate: true;
}

export interface SimulationScenario {
  id: string;
  name: string;
  locationId: string;
  locationName: string;
  state: SupportedState;
  inputs: EnvironmentalInputsData;
  thresholds: SimulationRiskThresholds;
  result: SimulationResult;
  executedAt: string;
  isExamplePreset?: boolean;
}

export const SIMULATION_SUPPORTED_STATES = SUPPORTED_STATES;

export const DEFAULT_SIMULATION_THRESHOLDS: SimulationRiskThresholds = {
  moderateMin: 35,
  highMin: 60,
  criticalMin: 80,
};

export const INPUT_CONSTRAINTS: InputConstraint[] = [
  {
    key: 'dailyRainfallMm',
    label: 'Daily Rainfall',
    unit: 'mm',
    min: 0,
    max: 400,
    step: 1,
    helperText: '24-hour hypothetical precipitation (0–400 mm)',
  },
  {
    key: 'sevenDayRainfallMm',
    label: '7-Day Accumulated Rainfall',
    unit: 'mm',
    min: 0,
    max: 1200,
    step: 5,
    helperText: 'Antecedent 7-day rainfall total (0–1200 mm)',
  },
  {
    key: 'slopeDegrees',
    label: 'Slope Angle',
    unit: '°',
    min: 0,
    max: 75,
    step: 1,
    helperText: 'Terrain incline in degrees (0–75°)',
  },
  {
    key: 'elevationMeters',
    label: 'Elevation',
    unit: 'm',
    min: 0,
    max: 6000,
    step: 10,
    helperText: 'Elevation above sea level (0–6000 m)',
  },
  {
    key: 'soilMoisturePct',
    label: 'Soil Moisture',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
    helperText: 'Estimated volumetric moisture (0–100%)',
  },
  {
    key: 'ndvi',
    label: 'NDVI (Vegetation Index)',
    unit: '',
    min: -1,
    max: 1,
    step: 0.05,
    helperText: 'Normalized vegetation index (-1.00 to +1.00)',
  },
];

export const SIMULATION_LOCATIONS: SimulationLocationDefault[] = [
  // Himachal Pradesh
  {
    id: 'sim-hp-1',
    name: 'Pandoh Slope Corridor (Demo)',
    district: 'Mandi',
    state: 'Himachal Pradesh',
    defaults: {
      dailyRainfallMm: 105,
      sevenDayRainfallMm: 340,
      slopeDegrees: 39,
      elevationMeters: 1120,
      soilMoisturePct: 44,
      ndvi: 0.42,
    },
  },
  {
    id: 'sim-hp-2',
    name: 'Theog Ridge Sector (Demo)',
    district: 'Shimla',
    state: 'Himachal Pradesh',
    defaults: {
      dailyRainfallMm: 41,
      sevenDayRainfallMm: 185,
      slopeDegrees: 22,
      elevationMeters: 1965,
      soilMoisturePct: 30,
      ndvi: 0.58,
    },
  },
  // Uttarakhand
  {
    id: 'sim-uk-1',
    name: 'Joshimath Escarpment (Demo)',
    district: 'Chamoli',
    state: 'Uttarakhand',
    defaults: {
      dailyRainfallMm: 118,
      sevenDayRainfallMm: 390,
      slopeDegrees: 41,
      elevationMeters: 1875,
      soilMoisturePct: 47,
      ndvi: 0.36,
    },
  },
  {
    id: 'sim-uk-2',
    name: 'Nainital Foothill Zone (Demo)',
    district: 'Nainital',
    state: 'Uttarakhand',
    defaults: {
      dailyRainfallMm: 22,
      sevenDayRainfallMm: 95,
      slopeDegrees: 17,
      elevationMeters: 1938,
      soilMoisturePct: 24,
      ndvi: 0.69,
    },
  },
  // Sikkim
  {
    id: 'sim-sk-1',
    name: 'Chungthang Gorge (Demo)',
    district: 'Mangan',
    state: 'Sikkim',
    defaults: {
      dailyRainfallMm: 121,
      sevenDayRainfallMm: 410,
      slopeDegrees: 44,
      elevationMeters: 1790,
      soilMoisturePct: 45,
      ndvi: 0.51,
    },
  },
  {
    id: 'sim-sk-2',
    name: 'Namchi Ridge Terrace (Demo)',
    district: 'Namchi',
    state: 'Sikkim',
    defaults: {
      dailyRainfallMm: 39,
      sevenDayRainfallMm: 165,
      slopeDegrees: 21,
      elevationMeters: 1315,
      soilMoisturePct: 31,
      ndvi: 0.67,
    },
  },
  // Assam
  {
    id: 'sim-as-1',
    name: 'Haflong Hill Section (Demo)',
    district: 'Dima Hasao',
    state: 'Assam',
    defaults: {
      dailyRainfallMm: 94,
      sevenDayRainfallMm: 310,
      slopeDegrees: 33,
      elevationMeters: 680,
      soilMoisturePct: 42,
      ndvi: 0.61,
    },
  },
  {
    id: 'sim-as-2',
    name: 'Nilachal Hill Perimeter (Demo)',
    district: 'Kamrup Metro',
    state: 'Assam',
    defaults: {
      dailyRainfallMm: 54,
      sevenDayRainfallMm: 215,
      slopeDegrees: 25,
      elevationMeters: 210,
      soilMoisturePct: 34,
      ndvi: 0.52,
    },
  },
  // Meghalaya
  {
    id: 'sim-ml-1',
    name: 'Sonapur Escarpment (Demo)',
    district: 'East Jaintia Hills',
    state: 'Meghalaya',
    defaults: {
      dailyRainfallMm: 162,
      sevenDayRainfallMm: 580,
      slopeDegrees: 42,
      elevationMeters: 840,
      soilMoisturePct: 48,
      ndvi: 0.59,
    },
  },
  {
    id: 'sim-ml-2',
    name: 'Sohra Plateau Margin (Demo)',
    district: 'East Khasi Hills',
    state: 'Meghalaya',
    defaults: {
      dailyRainfallMm: 138,
      sevenDayRainfallMm: 520,
      slopeDegrees: 31,
      elevationMeters: 1484,
      soilMoisturePct: 43,
      ndvi: 0.63,
    },
  },
  // Kerala
  {
    id: 'sim-kl-1',
    name: 'Meppadi Sector (Demo)',
    district: 'Wayanad',
    state: 'Kerala',
    defaults: {
      dailyRainfallMm: 146,
      sevenDayRainfallMm: 495,
      slopeDegrees: 40,
      elevationMeters: 920,
      soilMoisturePct: 47,
      ndvi: 0.66,
    },
  },
  {
    id: 'sim-kl-2',
    name: 'Thodupuzha Drainage Plain (Demo)',
    district: 'Idukki',
    state: 'Kerala',
    defaults: {
      dailyRainfallMm: 18,
      sevenDayRainfallMm: 80,
      slopeDegrees: 10,
      elevationMeters: 120,
      soilMoisturePct: 22,
      ndvi: 0.74,
    },
  },
];

export interface ExampleScenarioPreset {
  id: string;
  name: string;
  locationId: string;
  inputs: EnvironmentalInputsData;
  description: string;
}

export const EXAMPLE_SCENARIO_PRESETS: ExampleScenarioPreset[] = [
  {
    id: 'preset-dry',
    name: 'Baseline Pre-Monsoon (Low)',
    locationId: 'sim-uk-2',
    inputs: {
      dailyRainfallMm: 12,
      sevenDayRainfallMm: 45,
      slopeDegrees: 16,
      elevationMeters: 950,
      soilMoisturePct: 18,
      ndvi: 0.72,
    },
    description: 'Light rainfall, low soil saturation, and dense vegetation cover.',
  },
  {
    id: 'preset-monsoon',
    name: 'Sustained Monsoon Wetting (High)',
    locationId: 'sim-hp-1',
    inputs: {
      dailyRainfallMm: 95,
      sevenDayRainfallMm: 340,
      slopeDegrees: 34,
      elevationMeters: 1250,
      soilMoisturePct: 42,
      ndvi: 0.45,
    },
    description: 'Elevated multi-day rainfall and moderate-steep slope conditions.',
  },
  {
    id: 'preset-cloudburst',
    name: 'Extreme Cloudburst Surge (Critical)',
    locationId: 'sim-kl-1',
    inputs: {
      dailyRainfallMm: 185,
      sevenDayRainfallMm: 560,
      slopeDegrees: 43,
      elevationMeters: 1650,
      soilMoisturePct: 58,
      ndvi: 0.22,
    },
    description: 'Intense 24h storm accumulation on steep terrain with sparse vegetation.',
  },
];
