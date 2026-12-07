export type RiskLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export interface LocationRecord {
  id: string;
  name: string;
  district: string;
  state: string;
  lat: number;
  lng: number;
  riskLevel: RiskLevel;
  riskScore: number; // 0 - 100
  slopeDegrees: number;
  rainfall24hMm: number;
  isDemonstration: true;
}

export interface RegionSummaryRecord {
  regionId: string;
  regionName: string;
  state: string;
  totalLocations: number;
  highRiskLocations: number;
  activeAlerts: number;
  overallRisk: RiskLevel;
}

export interface DailyRainfallRecord {
  date: string;
  rainfallMm: number;
  thresholdMm: number;
  isDemonstration: true;
}

export interface RiskTrendRecord {
  date: string;
  demonstrationRiskIndex: number;
  confidenceRangeLower: number;
  confidenceRangeUpper: number;
}

export interface AlertRecord {
  id: string;
  title: string;
  location: string;
  regionId: string;
  severity: 'Advisory' | 'Watch' | 'Warning';
  riskLevel: RiskLevel;
  timestamp: string;
  status: 'Active' | 'Under Review' | 'Resolved';
  triggerFactor: string;
  isDemonstration: true;
}

export interface StatisticsData {
  totalLocations: number;
  riskDistribution: {
    low: number;
    moderate: number;
    high: number;
    critical: number;
  };
  activeAlertsCount: number;
  highRiskVillagesCount: number;
}
