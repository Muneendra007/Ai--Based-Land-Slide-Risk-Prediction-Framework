import React, { useState, useMemo, useCallback } from 'react';
import {
  DEMO_RISK_MAP_LOCATIONS,
  locationToAssessment,
  buildIllustrativeAssessment,
  type RiskMapLocation,
  type LocationAssessment,
} from '../data/riskMapData';
import type { RiskLevel } from '../data/types';
import { RiskMap } from '../components/risk-map/RiskMap';
import { RiskMapFilters } from '../components/risk-map/RiskMapFilters';
import { LocationAssessmentPanel } from '../components/risk-map/LocationAssessmentPanel';

const INITIAL_FILTERS: Record<RiskLevel, boolean> = {
  Low: true,
  Moderate: true,
  High: true,
  Critical: true,
};

export const RiskMapPage: React.FC = () => {
  const [activeLevels, setActiveLevels] = useState<Record<RiskLevel, boolean>>(INITIAL_FILTERS);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [selectedCoordinates, setSelectedCoordinates] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [assessment, setAssessment] = useState<LocationAssessment | null>(null);
  const [resetTrigger, setResetTrigger] = useState<number>(0);

  // Count demonstration locations per risk category
  const levelCounts = useMemo(() => {
    const counts: Record<RiskLevel, number> = {
      Low: 0,
      Moderate: 0,
      High: 0,
      Critical: 0,
    };
    DEMO_RISK_MAP_LOCATIONS.forEach((loc) => {
      counts[loc.riskLevel]++;
    });
    return counts;
  }, []);

  // Filter demonstration markers by active risk categories
  const filteredLocations = useMemo(() => {
    return DEMO_RISK_MAP_LOCATIONS.filter((loc) => activeLevels[loc.riskLevel]);
  }, [activeLevels]);

  const handleToggleLevel = useCallback((level: RiskLevel) => {
    setActiveLevels((prev) => ({
      ...prev,
      [level]: !prev[level],
    }));
  }, []);

  const handleSelectAllLevels = useCallback(() => {
    setActiveLevels(INITIAL_FILTERS);
  }, []);

  const handleSelectMarker = useCallback((location: RiskMapLocation) => {
    setSelectedMarkerId(location.id);
    setSelectedCoordinates({ lat: location.lat, lng: location.lng });
    setAssessment(locationToAssessment(location));
  }, []);

  const handleSelectMapPoint = useCallback((lat: number, lng: number) => {
    setSelectedMarkerId(null);
    setSelectedCoordinates({ lat, lng });
    setAssessment(buildIllustrativeAssessment(lat, lng));
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedMarkerId(null);
    setSelectedCoordinates(null);
    setAssessment(null);
  }, []);

  const handleResetView = useCallback(() => {
    setResetTrigger((prev) => prev + 1);
  }, []);

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Geospatial Risk Map
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Locations
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Interactive Leaflet map displaying illustrative demonstration locations across selected Indian hill states. Click any marker or coordinate to inspect sample parameters.
          </p>
        </div>

        <div className="text-xs text-slate-500 shrink-0">
          Showing <span className="font-semibold text-slate-800">{filteredLocations.length}</span> of{' '}
          <span className="font-semibold text-slate-800">{DEMO_RISK_MAP_LOCATIONS.length}</span>{' '}
          demo locations
        </div>
      </div>

      {/* Filters & Map Actions */}
      <RiskMapFilters
        activeLevels={activeLevels}
        levelCounts={levelCounts}
        onToggleLevel={handleToggleLevel}
        onSelectAllLevels={handleSelectAllLevels}
        onResetView={handleResetView}
        onClearSelection={handleClearSelection}
        hasSelection={assessment !== null}
      />

      {/* Main Map Workspace + Side Location Assessment Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 xl:col-span-9">
          <RiskMap
            locations={filteredLocations}
            selectedMarkerId={selectedMarkerId}
            selectedCoordinates={selectedCoordinates}
            resetTrigger={resetTrigger}
            onSelectMarker={handleSelectMarker}
            onSelectMapPoint={handleSelectMapPoint}
          />
        </div>

        <div className="lg:col-span-4 xl:col-span-3">
          <LocationAssessmentPanel
            assessment={assessment}
            onClearSelection={handleClearSelection}
          />
        </div>
      </div>

      {/* Footer Scope Disclaimer */}
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <span>
          <strong>Scope Note:</strong> Displayed markers and environmental values are static/illustrative demonstration records, not verified current risk assessments or nationwide prediction coverage.
        </span>
        <span className="text-[11px] text-slate-400 shrink-0">
          Ready for future FastAPI GIS &amp; ML integration
        </span>
      </div>
    </div>
  );
};

export default RiskMapPage;
