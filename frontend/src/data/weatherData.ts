export type WeatherConditionType =
  | 'Heavy Rain'
  | 'Moderate Rain'
  | 'Light Showers'
  | 'Overcast'
  | 'Partly Cloudy'
  | 'Thunderstorm';

export type RainfallIntensity = 'Light' | 'Moderate' | 'Heavy' | 'Extreme';

export interface DailyWeatherPoint {
  date: string;
  dailyRainfallMm: number;
  accumulatedRainfallMm: number;
}

export interface ForecastDay {
  date: string;
  dayLabel: string;
  condition: WeatherConditionType;
  expectedRainfallMm: number;
  tempMinC: number;
  tempMaxC: number;
}

export interface RegionWeatherProfile {
  regionId: string;
  regionName: string;
  state: string;
  center: [number, number];
  zoom: number;
  currentSummary: {
    temperatureC: number;
    humidityPct: number;
    dailyRainfallMm: number;
    sevenDayAccumulatedMm: number;
    windSpeedKmh: number;
    condition: WeatherConditionType;
  };
  defaultThresholdMm: number;
  sevenDayHistory: DailyWeatherPoint[];
  sevenDayForecast: ForecastDay[];
  isDemonstration: true;
}

export interface RainfallMapMarker {
  id: string;
  regionId: string;
  locationName: string;
  region: string;
  state: string;
  lat: number;
  lng: number;
  rainfall24hMm: number;
  intensity: RainfallIntensity;
  isDemonstration: true;
}

export const DEMO_WEATHER_REGIONS: RegionWeatherProfile[] = [
  {
    regionId: 'himachal',
    regionName: 'Mandi & Shimla Hills',
    state: 'Himachal Pradesh',
    center: [31.45, 77.12],
    zoom: 8,
    currentSummary: {
      temperatureC: 14.5,
      humidityPct: 84,
      dailyRainfallMm: 62.4,
      sevenDayAccumulatedMm: 274.8,
      windSpeedKmh: 18,
      condition: 'Moderate Rain',
    },
    defaultThresholdMm: 65,
    sevenDayHistory: [
      { date: 'Nov 25', dailyRainfallMm: 14.2, accumulatedRainfallMm: 14.2 },
      { date: 'Nov 26', dailyRainfallMm: 22.8, accumulatedRainfallMm: 37.0 },
      { date: 'Nov 27', dailyRainfallMm: 38.4, accumulatedRainfallMm: 75.4 },
      { date: 'Nov 28', dailyRainfallMm: 54.0, accumulatedRainfallMm: 129.4 },
      { date: 'Nov 29', dailyRainfallMm: 48.2, accumulatedRainfallMm: 177.6 },
      { date: 'Nov 30', dailyRainfallMm: 34.8, accumulatedRainfallMm: 212.4 },
      { date: 'Dec 01', dailyRainfallMm: 62.4, accumulatedRainfallMm: 274.8 },
    ],
    sevenDayForecast: [
      { date: 'Dec 02', dayLabel: 'Wed', condition: 'Heavy Rain', expectedRainfallMm: 74, tempMinC: 9, tempMaxC: 15 },
      { date: 'Dec 03', dayLabel: 'Thu', condition: 'Moderate Rain', expectedRainfallMm: 46, tempMinC: 8, tempMaxC: 14 },
      { date: 'Dec 04', dayLabel: 'Fri', condition: 'Light Showers', expectedRainfallMm: 18, tempMinC: 7, tempMaxC: 15 },
      { date: 'Dec 05', dayLabel: 'Sat', condition: 'Overcast', expectedRainfallMm: 6, tempMinC: 7, tempMaxC: 16 },
      { date: 'Dec 06', dayLabel: 'Sun', condition: 'Partly Cloudy', expectedRainfallMm: 2, tempMinC: 8, tempMaxC: 17 },
      { date: 'Dec 07', dayLabel: 'Mon', condition: 'Partly Cloudy', expectedRainfallMm: 0, tempMinC: 8, tempMaxC: 18 },
      { date: 'Dec 08', dayLabel: 'Tue', condition: 'Light Showers', expectedRainfallMm: 12, tempMinC: 7, tempMaxC: 16 },
    ],
    isDemonstration: true,
  },
  {
    regionId: 'uttarakhand',
    regionName: 'Chamoli & Uttarkashi',
    state: 'Uttarakhand',
    center: [30.52, 79.05],
    zoom: 8,
    currentSummary: {
      temperatureC: 12.8,
      humidityPct: 88,
      dailyRainfallMm: 86.0,
      sevenDayAccumulatedMm: 356.5,
      windSpeedKmh: 22,
      condition: 'Heavy Rain',
    },
    defaultThresholdMm: 70,
    sevenDayHistory: [
      { date: 'Nov 25', dailyRainfallMm: 18.0, accumulatedRainfallMm: 18.0 },
      { date: 'Nov 26', dailyRainfallMm: 29.5, accumulatedRainfallMm: 47.5 },
      { date: 'Nov 27', dailyRainfallMm: 44.0, accumulatedRainfallMm: 91.5 },
      { date: 'Nov 28', dailyRainfallMm: 68.2, accumulatedRainfallMm: 159.7 },
      { date: 'Nov 29', dailyRainfallMm: 61.8, accumulatedRainfallMm: 221.5 },
      { date: 'Nov 30', dailyRainfallMm: 49.0, accumulatedRainfallMm: 270.5 },
      { date: 'Dec 01', dailyRainfallMm: 86.0, accumulatedRainfallMm: 356.5 },
    ],
    sevenDayForecast: [
      { date: 'Dec 02', dayLabel: 'Wed', condition: 'Heavy Rain', expectedRainfallMm: 92, tempMinC: 7, tempMaxC: 13 },
      { date: 'Dec 03', dayLabel: 'Thu', condition: 'Thunderstorm', expectedRainfallMm: 68, tempMinC: 6, tempMaxC: 12 },
      { date: 'Dec 04', dayLabel: 'Fri', condition: 'Moderate Rain', expectedRainfallMm: 34, tempMinC: 6, tempMaxC: 13 },
      { date: 'Dec 05', dayLabel: 'Sat', condition: 'Light Showers', expectedRainfallMm: 14, tempMinC: 7, tempMaxC: 14 },
      { date: 'Dec 06', dayLabel: 'Sun', condition: 'Overcast', expectedRainfallMm: 5, tempMinC: 7, tempMaxC: 15 },
      { date: 'Dec 07', dayLabel: 'Mon', condition: 'Partly Cloudy', expectedRainfallMm: 2, tempMinC: 8, tempMaxC: 16 },
      { date: 'Dec 08', dayLabel: 'Tue', condition: 'Partly Cloudy', expectedRainfallMm: 0, tempMinC: 8, tempMaxC: 17 },
    ],
    isDemonstration: true,
  },
  {
    regionId: 'sikkim',
    regionName: 'Mangan & Gangtok',
    state: 'Sikkim',
    center: [27.38, 88.52],
    zoom: 9,
    currentSummary: {
      temperatureC: 15.2,
      humidityPct: 91,
      dailyRainfallMm: 79.5,
      sevenDayAccumulatedMm: 382.1,
      windSpeedKmh: 16,
      condition: 'Heavy Rain',
    },
    defaultThresholdMm: 80,
    sevenDayHistory: [
      { date: 'Nov 25', dailyRainfallMm: 24.0, accumulatedRainfallMm: 24.0 },
      { date: 'Nov 26', dailyRainfallMm: 36.2, accumulatedRainfallMm: 60.2 },
      { date: 'Nov 27', dailyRainfallMm: 52.0, accumulatedRainfallMm: 112.2 },
      { date: 'Nov 28', dailyRainfallMm: 64.4, accumulatedRainfallMm: 176.6 },
      { date: 'Nov 29', dailyRainfallMm: 71.0, accumulatedRainfallMm: 247.6 },
      { date: 'Nov 30', dailyRainfallMm: 55.0, accumulatedRainfallMm: 302.6 },
      { date: 'Dec 01', dailyRainfallMm: 79.5, accumulatedRainfallMm: 382.1 },
    ],
    sevenDayForecast: [
      { date: 'Dec 02', dayLabel: 'Wed', condition: 'Moderate Rain', expectedRainfallMm: 58, tempMinC: 10, tempMaxC: 16 },
      { date: 'Dec 03', dayLabel: 'Thu', condition: 'Moderate Rain', expectedRainfallMm: 44, tempMinC: 10, tempMaxC: 15 },
      { date: 'Dec 04', dayLabel: 'Fri', condition: 'Light Showers', expectedRainfallMm: 22, tempMinC: 9, tempMaxC: 16 },
      { date: 'Dec 05', dayLabel: 'Sat', condition: 'Light Showers', expectedRainfallMm: 16, tempMinC: 10, tempMaxC: 17 },
      { date: 'Dec 06', dayLabel: 'Sun', condition: 'Overcast', expectedRainfallMm: 8, tempMinC: 10, tempMaxC: 17 },
      { date: 'Dec 07', dayLabel: 'Mon', condition: 'Partly Cloudy', expectedRainfallMm: 4, tempMinC: 11, tempMaxC: 18 },
      { date: 'Dec 08', dayLabel: 'Tue', condition: 'Light Showers', expectedRainfallMm: 15, tempMinC: 10, tempMaxC: 17 },
    ],
    isDemonstration: true,
  },
  {
    regionId: 'assam',
    regionName: 'Dima Hasao & Kamrup',
    state: 'Assam',
    center: [25.65, 92.35],
    zoom: 8,
    currentSummary: {
      temperatureC: 22.4,
      humidityPct: 86,
      dailyRainfallMm: 54.5,
      sevenDayAccumulatedMm: 268.0,
      windSpeedKmh: 19,
      condition: 'Moderate Rain',
    },
    defaultThresholdMm: 75,
    sevenDayHistory: [
      { date: 'Nov 25', dailyRainfallMm: 16.5, accumulatedRainfallMm: 16.5 },
      { date: 'Nov 26', dailyRainfallMm: 28.0, accumulatedRainfallMm: 44.5 },
      { date: 'Nov 27', dailyRainfallMm: 41.0, accumulatedRainfallMm: 85.5 },
      { date: 'Nov 28', dailyRainfallMm: 39.5, accumulatedRainfallMm: 125.0 },
      { date: 'Nov 29', dailyRainfallMm: 46.5, accumulatedRainfallMm: 171.5 },
      { date: 'Nov 30', dailyRainfallMm: 42.0, accumulatedRainfallMm: 213.5 },
      { date: 'Dec 01', dailyRainfallMm: 54.5, accumulatedRainfallMm: 268.0 },
    ],
    sevenDayForecast: [
      { date: 'Dec 02', dayLabel: 'Wed', condition: 'Thunderstorm', expectedRainfallMm: 64, tempMinC: 18, tempMaxC: 24 },
      { date: 'Dec 03', dayLabel: 'Thu', condition: 'Moderate Rain', expectedRainfallMm: 38, tempMinC: 17, tempMaxC: 23 },
      { date: 'Dec 04', dayLabel: 'Fri', condition: 'Light Showers', expectedRainfallMm: 19, tempMinC: 17, tempMaxC: 25 },
      { date: 'Dec 05', dayLabel: 'Sat', condition: 'Overcast', expectedRainfallMm: 7, tempMinC: 18, tempMaxC: 26 },
      { date: 'Dec 06', dayLabel: 'Sun', condition: 'Partly Cloudy', expectedRainfallMm: 2, tempMinC: 18, tempMaxC: 27 },
      { date: 'Dec 07', dayLabel: 'Mon', condition: 'Partly Cloudy', expectedRainfallMm: 0, tempMinC: 18, tempMaxC: 27 },
      { date: 'Dec 08', dayLabel: 'Tue', condition: 'Partly Cloudy', expectedRainfallMm: 4, tempMinC: 19, tempMaxC: 26 },
    ],
    isDemonstration: true,
  },
  {
    regionId: 'meghalaya',
    regionName: 'East Khasi & Jaintia Hills',
    state: 'Meghalaya',
    center: [25.25, 92.05],
    zoom: 9,
    currentSummary: {
      temperatureC: 17.6,
      humidityPct: 94,
      dailyRainfallMm: 138.4,
      sevenDayAccumulatedMm: 612.8,
      windSpeedKmh: 26,
      condition: 'Heavy Rain',
    },
    defaultThresholdMm: 110,
    sevenDayHistory: [
      { date: 'Nov 25', dailyRainfallMm: 42.0, accumulatedRainfallMm: 42.0 },
      { date: 'Nov 26', dailyRainfallMm: 58.4, accumulatedRainfallMm: 100.4 },
      { date: 'Nov 27', dailyRainfallMm: 74.0, accumulatedRainfallMm: 174.4 },
      { date: 'Nov 28', dailyRainfallMm: 96.5, accumulatedRainfallMm: 270.9 },
      { date: 'Nov 29', dailyRainfallMm: 112.0, accumulatedRainfallMm: 382.9 },
      { date: 'Nov 30', dailyRainfallMm: 91.5, accumulatedRainfallMm: 474.4 },
      { date: 'Dec 01', dailyRainfallMm: 138.4, accumulatedRainfallMm: 612.8 },
    ],
    sevenDayForecast: [
      { date: 'Dec 02', dayLabel: 'Wed', condition: 'Heavy Rain', expectedRainfallMm: 124, tempMinC: 13, tempMaxC: 18 },
      { date: 'Dec 03', dayLabel: 'Thu', condition: 'Heavy Rain', expectedRainfallMm: 98, tempMinC: 13, tempMaxC: 18 },
      { date: 'Dec 04', dayLabel: 'Fri', condition: 'Moderate Rain', expectedRainfallMm: 56, tempMinC: 12, tempMaxC: 19 },
      { date: 'Dec 05', dayLabel: 'Sat', condition: 'Light Showers', expectedRainfallMm: 28, tempMinC: 13, tempMaxC: 20 },
      { date: 'Dec 06', dayLabel: 'Sun', condition: 'Overcast', expectedRainfallMm: 12, tempMinC: 13, tempMaxC: 20 },
      { date: 'Dec 07', dayLabel: 'Mon', condition: 'Light Showers', expectedRainfallMm: 22, tempMinC: 13, tempMaxC: 19 },
      { date: 'Dec 08', dayLabel: 'Tue', condition: 'Moderate Rain', expectedRainfallMm: 45, tempMinC: 12, tempMaxC: 19 },
    ],
    isDemonstration: true,
  },
  {
    regionId: 'kerala',
    regionName: 'Wayanad & Idukki',
    state: 'Kerala',
    center: [10.85, 76.55],
    zoom: 8,
    currentSummary: {
      temperatureC: 23.8,
      humidityPct: 92,
      dailyRainfallMm: 112.5,
      sevenDayAccumulatedMm: 495.0,
      windSpeedKmh: 24,
      condition: 'Thunderstorm',
    },
    defaultThresholdMm: 85,
    sevenDayHistory: [
      { date: 'Nov 25', dailyRainfallMm: 28.0, accumulatedRainfallMm: 28.0 },
      { date: 'Nov 26', dailyRainfallMm: 45.5, accumulatedRainfallMm: 73.5 },
      { date: 'Nov 27', dailyRainfallMm: 62.0, accumulatedRainfallMm: 135.5 },
      { date: 'Nov 28', dailyRainfallMm: 84.0, accumulatedRainfallMm: 219.5 },
      { date: 'Nov 29', dailyRainfallMm: 91.5, accumulatedRainfallMm: 311.0 },
      { date: 'Nov 30', dailyRainfallMm: 71.5, accumulatedRainfallMm: 382.5 },
      { date: 'Dec 01', dailyRainfallMm: 112.5, accumulatedRainfallMm: 495.0 },
    ],
    sevenDayForecast: [
      { date: 'Dec 02', dayLabel: 'Wed', condition: 'Heavy Rain', expectedRainfallMm: 95, tempMinC: 20, tempMaxC: 25 },
      { date: 'Dec 03', dayLabel: 'Thu', condition: 'Moderate Rain', expectedRainfallMm: 52, tempMinC: 20, tempMaxC: 26 },
      { date: 'Dec 04', dayLabel: 'Fri', condition: 'Light Showers', expectedRainfallMm: 24, tempMinC: 21, tempMaxC: 27 },
      { date: 'Dec 05', dayLabel: 'Sat', condition: 'Partly Cloudy', expectedRainfallMm: 8, tempMinC: 21, tempMaxC: 28 },
      { date: 'Dec 06', dayLabel: 'Sun', condition: 'Partly Cloudy', expectedRainfallMm: 4, tempMinC: 21, tempMaxC: 29 },
      { date: 'Dec 07', dayLabel: 'Mon', condition: 'Light Showers', expectedRainfallMm: 16, tempMinC: 21, tempMaxC: 28 },
      { date: 'Dec 08', dayLabel: 'Tue', condition: 'Moderate Rain', expectedRainfallMm: 38, tempMinC: 20, tempMaxC: 26 },
    ],
    isDemonstration: true,
  },
];

export const DEMO_RAINFALL_MARKERS: RainfallMapMarker[] = [
  // Himachal Pradesh
  {
    id: 'rf-hp-1',
    regionId: 'himachal',
    locationName: 'Pandoh Corridor (Demo)',
    region: 'Mandi',
    state: 'Himachal Pradesh',
    lat: 31.6698,
    lng: 77.0422,
    rainfall24hMm: 84.5,
    intensity: 'Heavy',
    isDemonstration: true,
  },
  {
    id: 'rf-hp-2',
    regionId: 'himachal',
    locationName: 'Theog Ridge (Demo)',
    region: 'Shimla',
    state: 'Himachal Pradesh',
    lat: 31.1214,
    lng: 77.3562,
    rainfall24hMm: 41.0,
    intensity: 'Moderate',
    isDemonstration: true,
  },
  {
    id: 'rf-hp-3',
    regionId: 'himachal',
    locationName: 'Sundernagar Valley (Demo)',
    region: 'Mandi',
    state: 'Himachal Pradesh',
    lat: 31.5333,
    lng: 76.8833,
    rainfall24hMm: 16.5,
    intensity: 'Light',
    isDemonstration: true,
  },
  // Uttarakhand
  {
    id: 'rf-uk-1',
    regionId: 'uttarakhand',
    locationName: 'Joshimath Basin (Demo)',
    region: 'Chamoli',
    state: 'Uttarakhand',
    lat: 30.5564,
    lng: 79.5668,
    rainfall24hMm: 118.2,
    intensity: 'Extreme',
    isDemonstration: true,
  },
  {
    id: 'rf-uk-2',
    regionId: 'uttarakhand',
    locationName: 'Bhatwari Valley (Demo)',
    region: 'Uttarkashi',
    state: 'Uttarakhand',
    lat: 30.8167,
    lng: 78.6167,
    rainfall24hMm: 78.4,
    intensity: 'Heavy',
    isDemonstration: true,
  },
  {
    id: 'rf-uk-3',
    regionId: 'uttarakhand',
    locationName: 'Nainital Foothills (Demo)',
    region: 'Nainital',
    state: 'Uttarakhand',
    lat: 29.3919,
    lng: 79.4542,
    rainfall24hMm: 22.0,
    intensity: 'Light',
    isDemonstration: true,
  },
  // Sikkim
  {
    id: 'rf-sk-1',
    regionId: 'sikkim',
    locationName: 'Chungthang Gorge (Demo)',
    region: 'Mangan',
    state: 'Sikkim',
    lat: 27.6039,
    lng: 88.6472,
    rainfall24hMm: 102.0,
    intensity: 'Extreme',
    isDemonstration: true,
  },
  {
    id: 'rf-sk-2',
    regionId: 'sikkim',
    locationName: 'Singtam Basin (Demo)',
    region: 'Gangtok',
    state: 'Sikkim',
    lat: 27.2344,
    lng: 88.4975,
    rainfall24hMm: 68.5,
    intensity: 'Heavy',
    isDemonstration: true,
  },
  {
    id: 'rf-sk-3',
    regionId: 'sikkim',
    locationName: 'Namchi Terrace (Demo)',
    region: 'Namchi',
    state: 'Sikkim',
    lat: 27.1667,
    lng: 88.3500,
    rainfall24hMm: 39.2,
    intensity: 'Moderate',
    isDemonstration: true,
  },
  // Assam
  {
    id: 'rf-as-1',
    regionId: 'assam',
    locationName: 'Haflong Hills (Demo)',
    region: 'Dima Hasao',
    state: 'Assam',
    lat: 25.1652,
    lng: 93.0176,
    rainfall24hMm: 74.0,
    intensity: 'Heavy',
    isDemonstration: true,
  },
  {
    id: 'rf-as-2',
    regionId: 'assam',
    locationName: 'Nilachal Slope (Demo)',
    region: 'Kamrup Metro',
    state: 'Assam',
    lat: 26.1664,
    lng: 91.7055,
    rainfall24hMm: 35.5,
    intensity: 'Moderate',
    isDemonstration: true,
  },
  // Meghalaya
  {
    id: 'rf-ml-1',
    regionId: 'meghalaya',
    locationName: 'Sonapur Escarpment (Demo)',
    region: 'East Jaintia Hills',
    state: 'Meghalaya',
    lat: 25.1118,
    lng: 92.3694,
    rainfall24hMm: 162.0,
    intensity: 'Extreme',
    isDemonstration: true,
  },
  {
    id: 'rf-ml-2',
    regionId: 'meghalaya',
    locationName: 'Sohra Plateau (Demo)',
    region: 'East Khasi Hills',
    state: 'Meghalaya',
    lat: 25.2702,
    lng: 91.7323,
    rainfall24hMm: 138.4,
    intensity: 'Extreme',
    isDemonstration: true,
  },
  // Kerala
  {
    id: 'rf-kl-1',
    regionId: 'kerala',
    locationName: 'Meppadi Sector (Demo)',
    region: 'Wayanad',
    state: 'Kerala',
    lat: 11.5517,
    lng: 76.1269,
    rainfall24hMm: 145.6,
    intensity: 'Extreme',
    isDemonstration: true,
  },
  {
    id: 'rf-kl-2',
    regionId: 'kerala',
    locationName: 'Munnar High-Range (Demo)',
    region: 'Idukki',
    state: 'Kerala',
    lat: 10.0889,
    lng: 77.0595,
    rainfall24hMm: 86.2,
    intensity: 'Heavy',
    isDemonstration: true,
  },
  {
    id: 'rf-kl-3',
    regionId: 'kerala',
    locationName: 'Thodupuzha Plain (Demo)',
    region: 'Idukki',
    state: 'Kerala',
    lat: 9.8959,
    lng: 76.7184,
    rainfall24hMm: 18.0,
    intensity: 'Light',
    isDemonstration: true,
  },
];
