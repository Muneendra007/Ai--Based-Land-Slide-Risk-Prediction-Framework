import { SUPPORTED_STATES, type SupportedState } from './historicalData';
import { DEMO_RISK_MAP_LOCATIONS } from './riskMapData';
import { DEMO_WEATHER_REGIONS } from './weatherData';

export type ReportCategoryId =
  | 'regional-risk'
  | 'weather-rainfall'
  | 'historical-landslide'
  | 'satellite-ndvi'
  | 'early-warning-alerts'
  | 'comprehensive';

export interface ReportCategoryMeta {
  id: ReportCategoryId;
  code: string;
  title: string;
  shortLabel: string;
  description: string;
}

export interface ReportFilterCriteria {
  state: 'All' | SupportedState;
  region: string; // 'All' or specific district/region
  reportType: ReportCategoryId;
  fromDate: string;
  toDate: string;
}

export interface ReportStatItem {
  label: string;
  value: string | number;
  subtext?: string;
}

export interface ReportChartSeries {
  key: string;
  label: string;
  color: string;
}

export interface ReportChartData {
  id: string;
  title: string;
  subtitle: string;
  type: 'bar' | 'grouped-bar' | 'area';
  xKey: string;
  unit?: string;
  data: Record<string, string | number>[];
  series: ReportChartSeries[];
}

export interface ReportTableData {
  id: string;
  title: string;
  subtitle?: string;
  columns: string[];
  rows: (string | number)[][];
  emptyMessage: string;
}

export interface GeneratedReport {
  projectTitle: string;
  reportTitle: string;
  reportType: ReportCategoryId;
  selectedState: string;
  selectedRegion: string;
  reportingPeriod: string;
  generatedAt: string;
  summary: string;
  statistics: ReportStatItem[];
  charts: ReportChartData[];
  tables: ReportTableData[];
  unavailableNotes: string[];
  provenanceDisclaimer: string;
  totalRecordsCount: number;
  isDemonstration: true;
}

export const REPORT_CATEGORIES: ReportCategoryMeta[] = [
  {
    id: 'regional-risk',
    code: 'A',
    title: 'Regional Risk Assessment Report',
    shortLabel: 'Regional Risk',
    description:
      'Monitored demonstration locations, risk category breakdown, and slope/environmental attributes.',
  },
  {
    id: 'weather-rainfall',
    code: 'B',
    title: 'Weather & Rainfall Report',
    shortLabel: 'Weather & Rainfall',
    description:
      'Temperature, humidity, daily and 7-day accumulated rainfall, and threshold comparison.',
  },
  {
    id: 'historical-landslide',
    code: 'C',
    title: 'Historical Landslide Report',
    shortLabel: 'Historical Archive',
    description:
      'Past demonstration event records, dates, severities, yearly counts, and regional distribution.',
  },
  {
    id: 'satellite-ndvi',
    code: 'D',
    title: 'Satellite & Vegetation Report',
    shortLabel: 'Satellite (NDVI)',
    description:
      'Average NDVI, vegetation classification, observation dates, and two-period comparison.',
  },
  {
    id: 'early-warning-alerts',
    code: 'E',
    title: 'Early Warning Alerts Report',
    shortLabel: 'Alerts Summary',
    description:
      'Alert counts by lifecycle status, severity breakdown, locations, and timestamps.',
  },
  {
    id: 'comprehensive',
    code: 'F',
    title: 'Comprehensive Regional Report',
    shortLabel: 'Comprehensive',
    description:
      'Unified summary combining risk, weather, historical, satellite NDVI, and alert categories.',
  },
];

export const REPORT_SUPPORTED_STATES = SUPPORTED_STATES;

/**
 * Returns distinct available regions/districts for a given state from existing datasets.
 */
export function getAvailableRegionsForState(state: 'All' | SupportedState): string[] {
  const regionSet = new Set<string>();

  DEMO_RISK_MAP_LOCATIONS.forEach((loc) => {
    if (state === 'All' || loc.state === state) {
      regionSet.add(loc.district);
    }
  });

  DEMO_WEATHER_REGIONS.forEach((wr) => {
    if (state === 'All' || wr.state === state) {
      regionSet.add(wr.regionName);
    }
  });

  return Array.from(regionSet).sort((a, b) => a.localeCompare(b));
}
