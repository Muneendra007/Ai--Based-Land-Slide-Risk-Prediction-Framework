export type VegetationCategory =
  | 'Very Low Vegetation'
  | 'Low Vegetation'
  | 'Moderate Vegetation'
  | 'Dense Vegetation';

export interface SatelliteLocationRecord {
  id: string;
  regionId: string;
  locationName: string;
  district: string;
  state: string;
  lat: number;
  lng: number;
  ndvi: number;
  previousNdvi: number;
  ndviChange: number;
  vegetationCategory: VegetationCategory;
  observationDate: string;
  previousObservationDate: string;
  isDemonstration: true;
}

export interface NDVIComparisonPoint {
  label: string;
  previousNdvi: number;
  currentNdvi: number;
}

export interface RegionSatelliteSummary {
  regionId: string;
  regionName: string;
  state: string;
  center: [number, number];
  zoom: number;
  latestObservationDate: string;
  previousObservationDate: string;
  averageNdvi: number;
  previousAverageNdvi: number;
  coverageCategory: VegetationCategory;
}

export const NDVI_CATEGORIES: Record<
  VegetationCategory,
  {
    range: string;
    hex: string;
    description: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
  }
> = {
  'Very Low Vegetation': {
    range: '< 0.20',
    hex: '#dc2626',
    description: 'Exposed rock, barren slopes, recent landslide scars, or built-up surfaces.',
    bgClass: 'bg-red-50',
    textClass: 'text-red-700',
    borderClass: 'border-red-200',
  },
  'Low Vegetation': {
    range: '0.20 – 0.39',
    hex: '#f59e0b',
    description: 'Sparse scrub, degraded hillslopes, or seasonal grasslands with limited root reinforcement.',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-800',
    borderClass: 'border-amber-200',
  },
  'Moderate Vegetation': {
    range: '0.40 – 0.59',
    hex: '#84cc16',
    description: 'Mixed shrubland, terraced agriculture, or moderately dense hill canopy.',
    bgClass: 'bg-lime-50',
    textClass: 'text-lime-800',
    borderClass: 'border-lime-200',
  },
  'Dense Vegetation': {
    range: '≥ 0.60',
    hex: '#15803d',
    description: 'Healthy dense forest cover providing higher root-matrix slope stabilization.',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-800',
    borderClass: 'border-emerald-200',
  },
};

export function classifyNdvi(ndvi: number): VegetationCategory {
  if (ndvi < 0.2) return 'Very Low Vegetation';
  if (ndvi < 0.4) return 'Low Vegetation';
  if (ndvi < 0.6) return 'Moderate Vegetation';
  return 'Dense Vegetation';
}

export const DEMO_SATELLITE_REGIONS: RegionSatelliteSummary[] = [
  {
    regionId: 'all',
    regionName: 'All Six Supported States (Overview)',
    state: 'Multi-Region Demo',
    center: [23.2, 82.8],
    zoom: 5,
    latestObservationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    averageNdvi: 0.49,
    previousAverageNdvi: 0.53,
    coverageCategory: 'Moderate Vegetation',
  },
  {
    regionId: 'himachal',
    regionName: 'Mandi & Shimla Hills',
    state: 'Himachal Pradesh',
    center: [31.42, 77.12],
    zoom: 8,
    latestObservationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    averageNdvi: 0.46,
    previousAverageNdvi: 0.51,
    coverageCategory: 'Moderate Vegetation',
  },
  {
    regionId: 'uttarakhand',
    regionName: 'Chamoli & Uttarkashi',
    state: 'Uttarakhand',
    center: [30.35, 79.15],
    zoom: 8,
    latestObservationDate: '2026-11-27 (Demo)',
    previousObservationDate: '2026-10-27 (Demo)',
    averageNdvi: 0.41,
    previousAverageNdvi: 0.46,
    coverageCategory: 'Moderate Vegetation',
  },
  {
    regionId: 'sikkim',
    regionName: 'Mangan & Gangtok',
    state: 'Sikkim',
    center: [27.36, 88.50],
    zoom: 9,
    latestObservationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    averageNdvi: 0.54,
    previousAverageNdvi: 0.58,
    coverageCategory: 'Moderate Vegetation',
  },
  {
    regionId: 'assam',
    regionName: 'Dima Hasao & Kamrup',
    state: 'Assam',
    center: [25.65, 92.35],
    zoom: 8,
    latestObservationDate: '2026-11-26 (Demo)',
    previousObservationDate: '2026-10-26 (Demo)',
    averageNdvi: 0.56,
    previousAverageNdvi: 0.55,
    coverageCategory: 'Moderate Vegetation',
  },
  {
    regionId: 'meghalaya',
    regionName: 'East Khasi & Jaintia Hills',
    state: 'Meghalaya',
    center: [25.22, 92.02],
    zoom: 9,
    latestObservationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    averageNdvi: 0.47,
    previousAverageNdvi: 0.52,
    coverageCategory: 'Moderate Vegetation',
  },
  {
    regionId: 'kerala',
    regionName: 'Wayanad & Idukki',
    state: 'Kerala',
    center: [10.65, 76.55],
    zoom: 8,
    latestObservationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    averageNdvi: 0.61,
    previousAverageNdvi: 0.65,
    coverageCategory: 'Dense Vegetation',
  },
];

export const DEMO_SATELLITE_LOCATIONS: SatelliteLocationRecord[] = [
  // Himachal Pradesh
  {
    id: 'sat-hp-1',
    regionId: 'himachal',
    locationName: 'Pandoh Cut-Slope Sector (Demo)',
    district: 'Mandi',
    state: 'Himachal Pradesh',
    lat: 31.6698,
    lng: 77.0422,
    ndvi: 0.18,
    previousNdvi: 0.25,
    ndviChange: -0.07,
    vegetationCategory: 'Very Low Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-hp-2',
    regionId: 'himachal',
    locationName: 'Theog Forested Ridge (Demo)',
    district: 'Shimla',
    state: 'Himachal Pradesh',
    lat: 31.1214,
    lng: 77.3562,
    ndvi: 0.56,
    previousNdvi: 0.60,
    ndviChange: -0.04,
    vegetationCategory: 'Moderate Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-hp-3',
    regionId: 'himachal',
    locationName: 'Sundernagar Valley Canopy (Demo)',
    district: 'Mandi',
    state: 'Himachal Pradesh',
    lat: 31.5333,
    lng: 76.8833,
    ndvi: 0.64,
    previousNdvi: 0.68,
    ndviChange: -0.04,
    vegetationCategory: 'Dense Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },

  // Uttarakhand
  {
    id: 'sat-uk-1',
    regionId: 'uttarakhand',
    locationName: 'Joshimath Escarpment (Demo)',
    district: 'Chamoli',
    state: 'Uttarakhand',
    lat: 30.5564,
    lng: 79.5668,
    ndvi: 0.16,
    previousNdvi: 0.22,
    ndviChange: -0.06,
    vegetationCategory: 'Very Low Vegetation',
    observationDate: '2026-11-27 (Demo)',
    previousObservationDate: '2026-10-27 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-uk-2',
    regionId: 'uttarakhand',
    locationName: 'Bhatwari Valley Slope (Demo)',
    district: 'Uttarkashi',
    state: 'Uttarakhand',
    lat: 30.8167,
    lng: 78.6167,
    ndvi: 0.37,
    previousNdvi: 0.44,
    ndviChange: -0.07,
    vegetationCategory: 'Low Vegetation',
    observationDate: '2026-11-27 (Demo)',
    previousObservationDate: '2026-10-27 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-uk-3',
    regionId: 'uttarakhand',
    locationName: 'Nainital Oak Reserve (Demo)',
    district: 'Nainital',
    state: 'Uttarakhand',
    lat: 29.3919,
    lng: 79.4542,
    ndvi: 0.70,
    previousNdvi: 0.72,
    ndviChange: -0.02,
    vegetationCategory: 'Dense Vegetation',
    observationDate: '2026-11-27 (Demo)',
    previousObservationDate: '2026-10-27 (Demo)',
    isDemonstration: true,
  },

  // Sikkim
  {
    id: 'sat-sk-1',
    regionId: 'sikkim',
    locationName: 'Chungthang Gorge Scarp (Demo)',
    district: 'Mangan',
    state: 'Sikkim',
    lat: 27.6039,
    lng: 88.6472,
    ndvi: 0.31,
    previousNdvi: 0.39,
    ndviChange: -0.08,
    vegetationCategory: 'Low Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-sk-2',
    regionId: 'sikkim',
    locationName: 'Singtam Basin Slopes (Demo)',
    district: 'Gangtok',
    state: 'Sikkim',
    lat: 27.2344,
    lng: 88.4975,
    ndvi: 0.57,
    previousNdvi: 0.61,
    ndviChange: -0.04,
    vegetationCategory: 'Moderate Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-sk-3',
    regionId: 'sikkim',
    locationName: 'Namchi Hill Forest (Demo)',
    district: 'Namchi',
    state: 'Sikkim',
    lat: 27.1667,
    lng: 88.3500,
    ndvi: 0.73,
    previousNdvi: 0.74,
    ndviChange: -0.01,
    vegetationCategory: 'Dense Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },

  // Assam
  {
    id: 'sat-as-1',
    regionId: 'assam',
    locationName: 'Haflong Hill Corridor (Demo)',
    district: 'Dima Hasao',
    state: 'Assam',
    lat: 25.1652,
    lng: 93.0176,
    ndvi: 0.58,
    previousNdvi: 0.56,
    ndviChange: 0.02,
    vegetationCategory: 'Moderate Vegetation',
    observationDate: '2026-11-26 (Demo)',
    previousObservationDate: '2026-10-26 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-as-2',
    regionId: 'assam',
    locationName: 'Nilachal Hill Slope (Demo)',
    district: 'Kamrup Metro',
    state: 'Assam',
    lat: 26.1664,
    lng: 91.7055,
    ndvi: 0.54,
    previousNdvi: 0.54,
    ndviChange: 0.0,
    vegetationCategory: 'Moderate Vegetation',
    observationDate: '2026-11-26 (Demo)',
    previousObservationDate: '2026-10-26 (Demo)',
    isDemonstration: true,
  },

  // Meghalaya
  {
    id: 'sat-ml-1',
    regionId: 'meghalaya',
    locationName: 'Sonapur Exposed Scarp (Demo)',
    district: 'East Jaintia Hills',
    state: 'Meghalaya',
    lat: 25.1118,
    lng: 92.3694,
    ndvi: 0.28,
    previousNdvi: 0.35,
    ndviChange: -0.07,
    vegetationCategory: 'Low Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-ml-2',
    regionId: 'meghalaya',
    locationName: 'Sohra Plateau Grassland (Demo)',
    district: 'East Khasi Hills',
    state: 'Meghalaya',
    lat: 25.2702,
    lng: 91.7323,
    ndvi: 0.66,
    previousNdvi: 0.69,
    ndviChange: -0.03,
    vegetationCategory: 'Dense Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },

  // Kerala
  {
    id: 'sat-kl-1',
    regionId: 'kerala',
    locationName: 'Meppadi Disturbed Slope (Demo)',
    district: 'Wayanad',
    state: 'Kerala',
    lat: 11.5517,
    lng: 76.1269,
    ndvi: 0.34,
    previousNdvi: 0.42,
    ndviChange: -0.08,
    vegetationCategory: 'Low Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-kl-2',
    regionId: 'kerala',
    locationName: 'Munnar Shola Canopy (Demo)',
    district: 'Idukki',
    state: 'Kerala',
    lat: 10.0889,
    lng: 77.0595,
    ndvi: 0.72,
    previousNdvi: 0.75,
    ndviChange: -0.03,
    vegetationCategory: 'Dense Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
  {
    id: 'sat-kl-3',
    regionId: 'kerala',
    locationName: 'Thodupuzha Agroforestry (Demo)',
    district: 'Idukki',
    state: 'Kerala',
    lat: 9.8959,
    lng: 76.7184,
    ndvi: 0.77,
    previousNdvi: 0.78,
    ndviChange: -0.01,
    vegetationCategory: 'Dense Vegetation',
    observationDate: '2026-11-28 (Demo)',
    previousObservationDate: '2026-10-28 (Demo)',
    isDemonstration: true,
  },
];
