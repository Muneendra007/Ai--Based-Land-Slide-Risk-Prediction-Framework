import React, { useState, useMemo, useCallback } from 'react';
import { CloudRain } from 'lucide-react';
import {
  DEMO_WEATHER_REGIONS,
  DEMO_RAINFALL_MARKERS,
} from '../data/weatherData';
import { RegionSelector } from '../components/weather/RegionSelector';
import { WeatherOverview } from '../components/weather/WeatherOverview';
import { RainfallTrendChart } from '../components/weather/RainfallTrendChart';
import { WeatherForecast } from '../components/weather/WeatherForecast';
import { RainfallThreshold } from '../components/weather/RainfallThreshold';
import { RainfallMap } from '../components/weather/RainfallMap';

export const WeatherPage: React.FC = () => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(
    DEMO_WEATHER_REGIONS[0].regionId
  );

  const selectedProfile = useMemo(() => {
    return (
      DEMO_WEATHER_REGIONS.find((r) => r.regionId === selectedRegionId) ??
      DEMO_WEATHER_REGIONS[0]
    );
  }, [selectedRegionId]);

  const [thresholdMm, setThresholdMm] = useState<number>(
    DEMO_WEATHER_REGIONS[0].defaultThresholdMm
  );

  const handleChangeRegion = useCallback((newRegionId: string) => {
    setSelectedRegionId(newRegionId);
    const nextProfile = DEMO_WEATHER_REGIONS.find((r) => r.regionId === newRegionId);
    if (nextProfile) {
      setThresholdMm(nextProfile.defaultThresholdMm);
    }
  }, []);

  const handleResetThreshold = useCallback(() => {
    setThresholdMm(selectedProfile.defaultThresholdMm);
  }, [selectedProfile]);

  return (
    <div className="space-y-6">
      {/* Page Header & Region Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Meteorological &amp; Rainfall Monitoring
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Data
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Inspect illustrative regional weather summaries, 7-day precipitation trends, configurable rainfall threshold comparisons, and demonstration forecasts.
          </p>
        </div>

        <RegionSelector
          regions={DEMO_WEATHER_REGIONS}
          selectedRegionId={selectedRegionId}
          onChangeRegion={handleChangeRegion}
        />
      </div>

      {/* 1. Weather Overview Cards & Conditions */}
      <WeatherOverview profile={selectedProfile} />

      {/* 2. Daily & Accumulated Rainfall Charts */}
      <RainfallTrendChart
        data={selectedProfile.sevenDayHistory}
        thresholdMm={thresholdMm}
        regionLabel={`${selectedProfile.state} — ${selectedProfile.regionName}`}
      />

      {/* 3. Threshold Monitoring + Geographical Rainfall Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5">
          <RainfallThreshold
            observedRainfallMm={selectedProfile.currentSummary.dailyRainfallMm}
            thresholdMm={thresholdMm}
            defaultThresholdMm={selectedProfile.defaultThresholdMm}
            onThresholdChange={setThresholdMm}
            onResetThreshold={handleResetThreshold}
          />
        </div>

        <div className="lg:col-span-7">
          <RainfallMap
            markers={DEMO_RAINFALL_MARKERS}
            center={selectedProfile.center}
            zoom={selectedProfile.zoom}
            selectedRegionName={`${selectedProfile.state} (${selectedProfile.regionName})`}
          />
        </div>
      </div>

      {/* 4. Illustrative 7-Day Forecast */}
      <WeatherForecast
        forecast={selectedProfile.sevenDayForecast}
        regionLabel={`${selectedProfile.state} — ${selectedProfile.regionName}`}
      />

      {/* Footer Disclaimer */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-start sm:items-center gap-2">
        <CloudRain className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong>Demonstration Mode:</strong> All meteorological readings, rainfall totals, map markers, threshold levels, and 7-day forecasts are static demonstration datasets prepared for future FastAPI weather API integration.
        </span>
      </div>
    </div>
  );
};

export default WeatherPage;
