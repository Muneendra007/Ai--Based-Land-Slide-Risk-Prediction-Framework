import type { DailyRainfallRecord } from './types';

// Demonstrative 7-day rainfall history records
export const DEMO_RAINFALL_TRENDS: Record<string, DailyRainfallRecord[]> = {
  all: [
    { date: 'Nov 20', rainfallMm: 18.2, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 21', rainfallMm: 29.4, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 22', rainfallMm: 44.1, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 23', rainfallMm: 78.6, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 24', rainfallMm: 112.4, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 25', rainfallMm: 89.0, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 26', rainfallMm: 62.3, thresholdMm: 65, isDemonstration: true },
  ],
  uttarakhand: [
    { date: 'Nov 20', rainfallMm: 12.0, thresholdMm: 60, isDemonstration: true },
    { date: 'Nov 21', rainfallMm: 22.5, thresholdMm: 60, isDemonstration: true },
    { date: 'Nov 22', rainfallMm: 51.0, thresholdMm: 60, isDemonstration: true },
    { date: 'Nov 23', rainfallMm: 84.2, thresholdMm: 60, isDemonstration: true },
    { date: 'Nov 24', rainfallMm: 104.8, thresholdMm: 60, isDemonstration: true },
    { date: 'Nov 25', rainfallMm: 76.5, thresholdMm: 60, isDemonstration: true },
    { date: 'Nov 26', rainfallMm: 48.0, thresholdMm: 60, isDemonstration: true },
  ],
  kerala: [
    { date: 'Nov 20', rainfallMm: 25.0, thresholdMm: 75, isDemonstration: true },
    { date: 'Nov 21', rainfallMm: 38.0, thresholdMm: 75, isDemonstration: true },
    { date: 'Nov 22', rainfallMm: 68.4, thresholdMm: 75, isDemonstration: true },
    { date: 'Nov 23', rainfallMm: 124.0, thresholdMm: 75, isDemonstration: true },
    { date: 'Nov 24', rainfallMm: 156.2, thresholdMm: 75, isDemonstration: true },
    { date: 'Nov 25', rainfallMm: 110.0, thresholdMm: 75, isDemonstration: true },
    { date: 'Nov 26', rainfallMm: 85.0, thresholdMm: 75, isDemonstration: true },
  ],
  sikkim: [
    { date: 'Nov 20', rainfallMm: 15.0, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 21', rainfallMm: 30.5, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 22', rainfallMm: 42.0, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 23', rainfallMm: 72.8, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 24', rainfallMm: 98.4, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 25', rainfallMm: 82.0, thresholdMm: 65, isDemonstration: true },
    { date: 'Nov 26', rainfallMm: 55.0, thresholdMm: 65, isDemonstration: true },
  ],
  himachal: [
    { date: 'Nov 20', rainfallMm: 10.5, thresholdMm: 55, isDemonstration: true },
    { date: 'Nov 21', rainfallMm: 18.2, thresholdMm: 55, isDemonstration: true },
    { date: 'Nov 22', rainfallMm: 36.4, thresholdMm: 55, isDemonstration: true },
    { date: 'Nov 23', rainfallMm: 64.0, thresholdMm: 55, isDemonstration: true },
    { date: 'Nov 24', rainfallMm: 88.0, thresholdMm: 55, isDemonstration: true },
    { date: 'Nov 25', rainfallMm: 60.5, thresholdMm: 55, isDemonstration: true },
    { date: 'Nov 26', rainfallMm: 35.0, thresholdMm: 55, isDemonstration: true },
  ],
};
