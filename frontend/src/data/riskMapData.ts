import type { RiskLevel } from './types';

export interface RiskMapLocation {
  id: string;
  name: string;
  district: string;
  state: string;
  lat: number;
  lng: number;
  riskLevel: RiskLevel;
  riskScore: number; // 0 - 100
  slopeDegrees: number;
  elevationMeters: number;
  rainfall24hMm: number;
  soilMoisturePct: number;
  ndvi: number;
  isDemonstration: true;
}

export interface LocationAssessment {
  lat: number;
  lng: number;
  locationName: string | null;
  district?: string;
  state?: string;
  riskLevel: RiskLevel;
  riskScore: number;
  slopeDegrees: number;
  elevationMeters: number;
  rainfall24hMm: number;
  soilMoisturePct: number;
  ndvi: number;
  sourceType: 'demonstration-marker' | 'custom-coordinate';
  isDemonstration: true;
}

export const INDIA_DEFAULT_VIEW = {
  center: [22.5, 81.5] as [number, number],
  zoom: 5,
};

export const RISK_COLORS: Record<RiskLevel, { hex: string; label: string; bgClass: string; textClass: string; borderClass: string }> = {
  Low: {
    hex: '#16a34a',
    label: 'Low',
    bgClass: 'bg-green-50',
    textClass: 'text-green-700',
    borderClass: 'border-green-200',
  },
  Moderate: {
    hex: '#eab308',
    label: 'Moderate',
    bgClass: 'bg-yellow-50',
    textClass: 'text-yellow-800',
    borderClass: 'border-yellow-200',
  },
  High: {
    hex: '#f97316',
    label: 'High',
    bgClass: 'bg-orange-50',
    textClass: 'text-orange-700',
    borderClass: 'border-orange-200',
  },
  Critical: {
    hex: '#dc2626',
    label: 'Critical',
    bgClass: 'bg-red-50',
    textClass: 'text-red-700',
    borderClass: 'border-red-200',
  },
};

export const DEMO_RISK_MAP_LOCATIONS: RiskMapLocation[] = [
  // Himachal Pradesh
  {
    id: 'rm-hp-1',
    name: 'Pandoh Slope Corridor (Demo)',
    district: 'Mandi',
    state: 'Himachal Pradesh',
    lat: 31.6698,
    lng: 77.0422,
    riskLevel: 'Critical',
    riskScore: 88,
    slopeDegrees: 39,
    elevationMeters: 1120,
    rainfall24hMm: 105.4,
    soilMoisturePct: 44.2,
    ndvi: 0.42,
    isDemonstration: true,
  },
  {
    id: 'rm-hp-2',
    name: 'Theog Ridge Sector (Demo)',
    district: 'Shimla',
    state: 'Himachal Pradesh',
    lat: 31.1214,
    lng: 77.3562,
    riskLevel: 'Moderate',
    riskScore: 48,
    slopeDegrees: 22,
    elevationMeters: 1965,
    rainfall24hMm: 41.0,
    soilMoisturePct: 29.5,
    ndvi: 0.58,
    isDemonstration: true,
  },
  {
    id: 'rm-hp-3',
    name: 'Sundernagar Valley Floor (Demo)',
    district: 'Mandi',
    state: 'Himachal Pradesh',
    lat: 31.5333,
    lng: 76.8833,
    riskLevel: 'Low',
    riskScore: 21,
    slopeDegrees: 11,
    elevationMeters: 860,
    rainfall24hMm: 16.5,
    soilMoisturePct: 21.0,
    ndvi: 0.64,
    isDemonstration: true,
  },

  // Uttarakhand
  {
    id: 'rm-uk-1',
    name: 'Joshimath Escarpment (Demo)',
    district: 'Chamoli',
    state: 'Uttarakhand',
    lat: 30.5564,
    lng: 79.5668,
    riskLevel: 'Critical',
    riskScore: 91,
    slopeDegrees: 41,
    elevationMeters: 1875,
    rainfall24hMm: 118.2,
    soilMoisturePct: 46.8,
    ndvi: 0.36,
    isDemonstration: true,
  },
  {
    id: 'rm-uk-2',
    name: 'Bhatwari Valley Flank (Demo)',
    district: 'Uttarkashi',
    state: 'Uttarakhand',
    lat: 30.8167,
    lng: 78.6167,
    riskLevel: 'High',
    riskScore: 76,
    slopeDegrees: 34,
    elevationMeters: 1580,
    rainfall24hMm: 86.0,
    soilMoisturePct: 39.4,
    ndvi: 0.49,
    isDemonstration: true,
  },
  {
    id: 'rm-uk-3',
    name: 'Nainital Foothill Zone (Demo)',
    district: 'Nainital',
    state: 'Uttarakhand',
    lat: 29.3919,
    lng: 79.4542,
    riskLevel: 'Low',
    riskScore: 27,
    slopeDegrees: 17,
    elevationMeters: 1938,
    rainfall24hMm: 22.0,
    soilMoisturePct: 24.3,
    ndvi: 0.69,
    isDemonstration: true,
  },

  // Sikkim
  {
    id: 'rm-sk-1',
    name: 'Chungthang Gorge (Demo)',
    district: 'Mangan',
    state: 'Sikkim',
    lat: 27.6039,
    lng: 88.6472,
    riskLevel: 'Critical',
    riskScore: 86,
    slopeDegrees: 44,
    elevationMeters: 1790,
    rainfall24hMm: 121.0,
    soilMoisturePct: 45.1,
    ndvi: 0.51,
    isDemonstration: true,
  },
  {
    id: 'rm-sk-2',
    name: 'Singtam Basin Slope (Demo)',
    district: 'Gangtok',
    state: 'Sikkim',
    lat: 27.2344,
    lng: 88.4975,
    riskLevel: 'High',
    riskScore: 72,
    slopeDegrees: 29,
    elevationMeters: 425,
    rainfall24hMm: 79.5,
    soilMoisturePct: 38.0,
    ndvi: 0.55,
    isDemonstration: true,
  },
  {
    id: 'rm-sk-3',
    name: 'Namchi Ridge Terrace (Demo)',
    district: 'Namchi',
    state: 'Sikkim',
    lat: 27.1667,
    lng: 88.3500,
    riskLevel: 'Moderate',
    riskScore: 46,
    slopeDegrees: 21,
    elevationMeters: 1315,
    rainfall24hMm: 39.2,
    soilMoisturePct: 31.2,
    ndvi: 0.67,
    isDemonstration: true,
  },

  // Assam
  {
    id: 'rm-as-1',
    name: 'Haflong Hill Section (Demo)',
    district: 'Dima Hasao',
    state: 'Assam',
    lat: 25.1652,
    lng: 93.0176,
    riskLevel: 'High',
    riskScore: 78,
    slopeDegrees: 33,
    elevationMeters: 680,
    rainfall24hMm: 94.0,
    soilMoisturePct: 41.5,
    ndvi: 0.61,
    isDemonstration: true,
  },
  {
    id: 'rm-as-2',
    name: 'Nilachal Hill Perimeter (Demo)',
    district: 'Kamrup Metro',
    state: 'Assam',
    lat: 26.1664,
    lng: 91.7055,
    riskLevel: 'Moderate',
    riskScore: 53,
    slopeDegrees: 25,
    elevationMeters: 210,
    rainfall24hMm: 54.5,
    soilMoisturePct: 33.8,
    ndvi: 0.52,
    isDemonstration: true,
  },

  // Meghalaya
  {
    id: 'rm-ml-1',
    name: 'Sonapur Escarpment (Demo)',
    district: 'East Jaintia Hills',
    state: 'Meghalaya',
    lat: 25.1118,
    lng: 92.3694,
    riskLevel: 'Critical',
    riskScore: 89,
    slopeDegrees: 42,
    elevationMeters: 840,
    rainfall24hMm: 162.0,
    soilMoisturePct: 48.0,
    ndvi: 0.59,
    isDemonstration: true,
  },
  {
    id: 'rm-ml-2',
    name: 'Sohra Plateau Margin (Demo)',
    district: 'East Khasi Hills',
    state: 'Meghalaya',
    lat: 25.2702,
    lng: 91.7323,
    riskLevel: 'High',
    riskScore: 74,
    slopeDegrees: 31,
    elevationMeters: 1484,
    rainfall24hMm: 138.4,
    soilMoisturePct: 43.2,
    ndvi: 0.63,
    isDemonstration: true,
  },

  // Kerala
  {
    id: 'rm-kl-1',
    name: 'Meppadi Sector (Demo)',
    district: 'Wayanad',
    state: 'Kerala',
    lat: 11.5517,
    lng: 76.1269,
    riskLevel: 'Critical',
    riskScore: 93,
    slopeDegrees: 40,
    elevationMeters: 920,
    rainfall24hMm: 145.6,
    soilMoisturePct: 47.4,
    ndvi: 0.66,
    isDemonstration: true,
  },
  {
    id: 'rm-kl-2',
    name: 'Munnar High-Range (Demo)',
    district: 'Idukki',
    state: 'Kerala',
    lat: 10.0889,
    lng: 77.0595,
    riskLevel: 'High',
    riskScore: 75,
    slopeDegrees: 32,
    elevationMeters: 1532,
    rainfall24hMm: 96.2,
    soilMoisturePct: 40.1,
    ndvi: 0.71,
    isDemonstration: true,
  },
  {
    id: 'rm-kl-3',
    name: 'Thodupuzha Drainage Plain (Demo)',
    district: 'Idukki',
    state: 'Kerala',
    lat: 9.8959,
    lng: 76.7184,
    riskLevel: 'Low',
    riskScore: 19,
    slopeDegrees: 10,
    elevationMeters: 120,
    rainfall24hMm: 18.0,
    soilMoisturePct: 22.5,
    ndvi: 0.74,
    isDemonstration: true,
  },
];

export function locationToAssessment(loc: RiskMapLocation): LocationAssessment {
  return {
    lat: loc.lat,
    lng: loc.lng,
    locationName: loc.name,
    district: loc.district,
    state: loc.state,
    riskLevel: loc.riskLevel,
    riskScore: loc.riskScore,
    slopeDegrees: loc.slopeDegrees,
    elevationMeters: loc.elevationMeters,
    rainfall24hMm: loc.rainfall24hMm,
    soilMoisturePct: loc.soilMoisturePct,
    ndvi: loc.ndvi,
    sourceType: 'demonstration-marker',
    isDemonstration: true,
  };
}

/**
 * Generates deterministic illustrative demonstration parameters for any clicked
 * coordinate on the map. Intended solely for frontend interactivity until
 * FastAPI terrain, weather, satellite, and ML services are connected.
 */
export function buildIllustrativeAssessment(lat: number, lng: number): LocationAssessment {
  const seed = Math.abs(Math.sin(lat * 12.9898 + lng * 78.233) * 43758.5453);
  const frac = seed - Math.floor(seed);

  const riskScore = Math.round(15 + frac * 78);
  let riskLevel: RiskLevel = 'Low';
  if (riskScore >= 80) riskLevel = 'Critical';
  else if (riskScore >= 60) riskLevel = 'High';
  else if (riskScore >= 35) riskLevel = 'Moderate';

  const slopeDegrees = Math.round(8 + (riskScore / 100) * 34);
  const elevationMeters = Math.round(180 + ((Math.abs(lat - 15) * 65 + frac * 400) % 2400));
  const rainfall24hMm = Number((10 + (riskScore / 100) * 125).toFixed(1));
  const soilMoisturePct = Number((18 + (riskScore / 100) * 29).toFixed(1));
  const ndvi = Number((0.25 + (1 - frac * 0.5) * 0.55).toFixed(2));

  return {
    lat,
    lng,
    locationName: null,
    riskLevel,
    riskScore,
    slopeDegrees,
    elevationMeters,
    rainfall24hMm,
    soilMoisturePct,
    ndvi,
    sourceType: 'custom-coordinate',
    isDemonstration: true,
  };
}
