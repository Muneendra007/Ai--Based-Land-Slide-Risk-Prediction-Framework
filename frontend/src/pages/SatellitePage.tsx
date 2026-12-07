import React, { useState, useMemo, useCallback } from 'react';
import { Globe2, Satellite } from 'lucide-react';
import {
  DEMO_SATELLITE_REGIONS,
  DEMO_SATELLITE_LOCATIONS,
  type SatelliteLocationRecord,
} from '../data/satelliteData';
import { SatelliteOverview } from '../components/satellite/SatelliteOverview';
import { NDVIMap } from '../components/satellite/NDVIMap';
import { NDVILegend } from '../components/satellite/NDVILegend';
import { NDVITrendChart } from '../components/satellite/NDVITrendChart';
import { SatelliteLocationDetails } from '../components/satellite/SatelliteLocationDetails';

export const SatellitePage: React.FC = () => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('all');
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

  const selectedSummary = useMemo(() => {
    return (
      DEMO_SATELLITE_REGIONS.find((r) => r.regionId === selectedRegionId) ??
      DEMO_SATELLITE_REGIONS[0]
    );
  }, [selectedRegionId]);

  const filteredLocations = useMemo(() => {
    if (selectedRegionId === 'all') return DEMO_SATELLITE_LOCATIONS;
    return DEMO_SATELLITE_LOCATIONS.filter((loc) => loc.regionId === selectedRegionId);
  }, [selectedRegionId]);

  const selectedLocation = useMemo(() => {
    if (!selectedLocationId) return null;
    return filteredLocations.find((loc) => loc.id === selectedLocationId) ?? null;
  }, [filteredLocations, selectedLocationId]);

  const handleRegionChange = useCallback((newRegionId: string) => {
    setSelectedRegionId(newRegionId);
    setSelectedLocationId(null);
  }, []);

  const handleSelectLocation = useCallback((location: SatelliteLocationRecord) => {
    setSelectedLocationId(location.id);
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header & Region Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Satellite Data &amp; Vegetation (NDVI)
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Data
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Explore illustrative Normalized Difference Vegetation Index (NDVI) records and period-over-period vegetation changes across six landslide-prone Indian states.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="satellite-region-select"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 whitespace-nowrap"
          >
            <Globe2 className="h-3.5 w-3.5 text-slate-500" />
            <span>Demo Region:</span>
          </label>
          <select
            id="satellite-region-select"
            value={selectedRegionId}
            onChange={(e) => handleRegionChange(e.target.value)}
            className="text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-3 py-1.5 shadow-2xs hover:border-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            {DEMO_SATELLITE_REGIONS.map((region) => (
              <option key={region.regionId} value={region.regionId}>
                {region.regionId === 'all'
                  ? region.regionName
                  : `${region.state} — ${region.regionName}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 1. Satellite Overview Cards */}
      <SatelliteOverview summary={selectedSummary} />

      {/* 2. NDVI Geographical Map + Location Environmental Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8">
          <NDVIMap
            locations={filteredLocations}
            center={selectedSummary.center}
            zoom={selectedSummary.zoom}
            selectedLocationId={selectedLocationId}
            onSelectLocation={handleSelectLocation}
            regionLabel={
              selectedSummary.regionId === 'all'
                ? 'all six supported states'
                : `${selectedSummary.state} (${selectedSummary.regionName})`
            }
          />
        </div>

        <div className="lg:col-span-4">
          <SatelliteLocationDetails
            location={selectedLocation}
            onClearSelection={() => setSelectedLocationId(null)}
          />
        </div>
      </div>

      {/* 3. NDVI Vegetation Categories & Legend */}
      <NDVILegend />

      {/* 4. Historical Two-Period Comparison Chart */}
      <NDVITrendChart
        locations={filteredLocations}
        regionLabel={
          selectedSummary.regionId === 'all'
            ? 'All Six Supported States'
            : `${selectedSummary.state} — ${selectedSummary.regionName}`
        }
      />

      {/* Footer Future Integration & Scope Disclaimer */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-start sm:items-center gap-2">
        <Satellite className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong>Demonstration Mode:</strong> Displayed NDVI values and coloured markers are static illustrative records, not processed satellite imagery. Future integration may connect Sentinel-2, Landsat, or Google Earth Engine pipelines (subject to their access and usage requirements) via FastAPI.
        </span>
      </div>
    </div>
  );
};

export default SatellitePage;
