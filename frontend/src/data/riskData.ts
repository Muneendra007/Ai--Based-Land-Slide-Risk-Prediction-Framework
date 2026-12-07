import type { RiskTrendRecord } from './types';

// Demonstrative 7-day aggregate risk index trends (0 - 100)
export const DEMO_RISK_TRENDS: Record<string, RiskTrendRecord[]> = {
  all: [
    { date: 'Nov 20', demonstrationRiskIndex: 28, confidenceRangeLower: 22, confidenceRangeUpper: 35 },
    { date: 'Nov 21', demonstrationRiskIndex: 35, confidenceRangeLower: 29, confidenceRangeUpper: 42 },
    { date: 'Nov 22', demonstrationRiskIndex: 48, confidenceRangeLower: 40, confidenceRangeUpper: 56 },
    { date: 'Nov 23', demonstrationRiskIndex: 68, confidenceRangeLower: 59, confidenceRangeUpper: 76 },
    { date: 'Nov 24', demonstrationRiskIndex: 82, confidenceRangeLower: 74, confidenceRangeUpper: 90 },
    { date: 'Nov 25', demonstrationRiskIndex: 75, confidenceRangeLower: 66, confidenceRangeUpper: 84 },
    { date: 'Nov 26', demonstrationRiskIndex: 64, confidenceRangeLower: 56, confidenceRangeUpper: 72 },
  ],
  uttarakhand: [
    { date: 'Nov 20', demonstrationRiskIndex: 25, confidenceRangeLower: 19, confidenceRangeUpper: 32 },
    { date: 'Nov 21', demonstrationRiskIndex: 32, confidenceRangeLower: 26, confidenceRangeUpper: 39 },
    { date: 'Nov 22', demonstrationRiskIndex: 50, confidenceRangeLower: 42, confidenceRangeUpper: 58 },
    { date: 'Nov 23', demonstrationRiskIndex: 72, confidenceRangeLower: 64, confidenceRangeUpper: 80 },
    { date: 'Nov 24', demonstrationRiskIndex: 84, confidenceRangeLower: 76, confidenceRangeUpper: 92 },
    { date: 'Nov 25', demonstrationRiskIndex: 77, confidenceRangeLower: 69, confidenceRangeUpper: 85 },
    { date: 'Nov 26', demonstrationRiskIndex: 62, confidenceRangeLower: 54, confidenceRangeUpper: 70 },
  ],
  kerala: [
    { date: 'Nov 20', demonstrationRiskIndex: 32, confidenceRangeLower: 25, confidenceRangeUpper: 40 },
    { date: 'Nov 21', demonstrationRiskIndex: 42, confidenceRangeLower: 34, confidenceRangeUpper: 50 },
    { date: 'Nov 22', demonstrationRiskIndex: 60, confidenceRangeLower: 52, confidenceRangeUpper: 68 },
    { date: 'Nov 23', demonstrationRiskIndex: 85, confidenceRangeLower: 77, confidenceRangeUpper: 93 },
    { date: 'Nov 24', demonstrationRiskIndex: 94, confidenceRangeLower: 86, confidenceRangeUpper: 99 },
    { date: 'Nov 25', demonstrationRiskIndex: 88, confidenceRangeLower: 80, confidenceRangeUpper: 95 },
    { date: 'Nov 26', demonstrationRiskIndex: 74, confidenceRangeLower: 66, confidenceRangeUpper: 82 },
  ],
  sikkim: [
    { date: 'Nov 20', demonstrationRiskIndex: 26, confidenceRangeLower: 20, confidenceRangeUpper: 33 },
    { date: 'Nov 21', demonstrationRiskIndex: 36, confidenceRangeLower: 28, confidenceRangeUpper: 44 },
    { date: 'Nov 22', demonstrationRiskIndex: 46, confidenceRangeLower: 38, confidenceRangeUpper: 54 },
    { date: 'Nov 23', demonstrationRiskIndex: 66, confidenceRangeLower: 58, confidenceRangeUpper: 74 },
    { date: 'Nov 24', demonstrationRiskIndex: 79, confidenceRangeLower: 71, confidenceRangeUpper: 87 },
    { date: 'Nov 25', demonstrationRiskIndex: 71, confidenceRangeLower: 63, confidenceRangeUpper: 79 },
    { date: 'Nov 26', demonstrationRiskIndex: 58, confidenceRangeLower: 50, confidenceRangeUpper: 66 },
  ],
  himachal: [
    { date: 'Nov 20', demonstrationRiskIndex: 20, confidenceRangeLower: 15, confidenceRangeUpper: 27 },
    { date: 'Nov 21', demonstrationRiskIndex: 28, confidenceRangeLower: 22, confidenceRangeUpper: 35 },
    { date: 'Nov 22', demonstrationRiskIndex: 40, confidenceRangeLower: 32, confidenceRangeUpper: 48 },
    { date: 'Nov 23', demonstrationRiskIndex: 60, confidenceRangeLower: 52, confidenceRangeUpper: 68 },
    { date: 'Nov 24', demonstrationRiskIndex: 72, confidenceRangeLower: 64, confidenceRangeUpper: 80 },
    { date: 'Nov 25', demonstrationRiskIndex: 59, confidenceRangeLower: 51, confidenceRangeUpper: 67 },
    { date: 'Nov 26', demonstrationRiskIndex: 46, confidenceRangeLower: 38, confidenceRangeUpper: 54 },
  ],
};
