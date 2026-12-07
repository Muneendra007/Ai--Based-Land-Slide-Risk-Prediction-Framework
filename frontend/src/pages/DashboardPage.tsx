import React, { useState, useMemo } from 'react';
import {
  MapPin,
  AlertTriangle,
  RefreshCw,
  PieChart,
  Home,
  CheckCircle2,
} from 'lucide-react';
import { StatisticsCard } from '../components/dashboard/StatisticsCard';
import { RiskDistributionChart } from '../components/dashboard/RiskDistributionChart';
import { RainfallTrendChart } from '../components/dashboard/RainfallTrendChart';
import { RiskTrendChart } from '../components/dashboard/RiskTrendChart';
import { RiskMapPreview } from '../components/dashboard/RiskMapPreview';
import { RegionalSummary } from '../components/dashboard/RegionalSummary';
import { RecentAlerts } from '../components/dashboard/RecentAlerts';

import {
  REGIONS,
  DEMO_LOCATIONS,
  DEMO_REGIONAL_SUMMARY,
} from '../data/dashboardData';
import { DEMO_RAINFALL_TRENDS } from '../data/rainfallData';
import { DEMO_RISK_TRENDS } from '../data/riskData';
import { DEMO_ALERTS } from '../data/alertData';

export const DashboardPage: React.FC = () => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('all');
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Selected Region Info
  const selectedRegion = useMemo(() => {
    return REGIONS.find((r) => r.id === selectedRegionId) || REGIONS[0];
  }, [selectedRegionId]);

  // Filter Locations
  const filteredLocations = useMemo(() => {
    if (selectedRegionId === 'all') return DEMO_LOCATIONS;
    return DEMO_LOCATIONS.filter((loc) => {
      if (selectedRegionId === 'uttarakhand') return loc.state === 'Uttarakhand';
      if (selectedRegionId === 'kerala') return loc.state === 'Kerala';
      if (selectedRegionId === 'sikkim') return loc.state === 'Sikkim' || loc.state === 'West Bengal';
      if (selectedRegionId === 'himachal') return loc.state === 'Himachal Pradesh';
      return true;
    });
  }, [selectedRegionId]);

  // Filter Rainfall Trend
  const currentRainfallData = useMemo(() => {
    return DEMO_RAINFALL_TRENDS[selectedRegionId] || DEMO_RAINFALL_TRENDS['all'];
  }, [selectedRegionId]);

  // Filter Risk Trend
  const currentRiskData = useMemo(() => {
    return DEMO_RISK_TRENDS[selectedRegionId] || DEMO_RISK_TRENDS['all'];
  }, [selectedRegionId]);

  // Filter Alerts
  const filteredAlerts = useMemo(() => {
    if (selectedRegionId === 'all') return DEMO_ALERTS;
    return DEMO_ALERTS.filter((a) => a.regionId === selectedRegionId);
  }, [selectedRegionId]);

  // Computed Statistics
  const statistics = useMemo(() => {
    const total = filteredLocations.length;
    let low = 0;
    let moderate = 0;
    let high = 0;
    let critical = 0;

    filteredLocations.forEach((loc) => {
      if (loc.riskLevel === 'Low') low++;
      if (loc.riskLevel === 'Moderate') moderate++;
      if (loc.riskLevel === 'High') high++;
      if (loc.riskLevel === 'Critical') critical++;
    });

    const highAndCriticalVillages = high + critical;
    const activeAlerts = filteredAlerts.filter((a) => a.status === 'Active').length;

    return {
      totalLocations: total,
      riskDistribution: { low, moderate, high, critical },
      activeAlertsCount: activeAlerts,
      highRiskVillagesCount: highAndCriticalVillages,
    };
  }, [filteredLocations, filteredAlerts]);

  // Refresh handler
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastRefreshed(new Date());
      setIsRefreshing(false);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Landslide Risk Monitoring Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor geographical landslide risk assessments, rainfall conditions, historical landslide information and early warning alerts.
          </p>
        </div>

        {/* Action Controls & Region Selector */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Region Filter */}
          <div className="flex items-center gap-2">
            <label htmlFor="region-select" className="text-xs font-semibold text-slate-600">
              Region:
            </label>
            <select
              id="region-select"
              value={selectedRegionId}
              onChange={(e) => setSelectedRegionId(e.target.value)}
              className="text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 shadow-2xs hover:border-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
            >
              {REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* Refresh Action & Meta */}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900 transition-colors"
            title="Refresh dashboard demonstration dataset"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-slate-500 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <div className="text-[11px] text-slate-400 pl-1">
            Refreshed: {lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </div>
      </div>

      {/* 2. Four Responsive Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatisticsCard
          title="Total Monitored Locations"
          value={statistics.totalLocations}
          subtitle={`Demonstration locations (${selectedRegion.name.split(' ')[0]})`}
          icon={MapPin}
          iconColor="bg-slate-100 text-slate-700"
          badge={{ text: 'Illustrative', variant: 'neutral' }}
        />

        <StatisticsCard
          title="Risk Breakdown"
          value={`${statistics.riskDistribution.critical} Critical / ${statistics.riskDistribution.high} High`}
          subtitle={`${statistics.riskDistribution.moderate} Moderate, ${statistics.riskDistribution.low} Low`}
          icon={PieChart}
          iconColor="bg-orange-50 text-orange-600"
          badge={{ text: 'Categorized', variant: 'warning' }}
        />

        <StatisticsCard
          title="Active Alerts"
          value={statistics.activeAlertsCount}
          subtitle="Unresolved demonstration warning events"
          icon={AlertTriangle}
          iconColor="bg-rose-50 text-rose-600"
          badge={{
            text: statistics.activeAlertsCount > 0 ? 'Action Req' : 'Normal',
            variant: statistics.activeAlertsCount > 0 ? 'danger' : 'success',
          }}
        />

        <StatisticsCard
          title="High-Risk Villages / Sectors"
          value={statistics.highRiskVillagesCount}
          subtitle="Locations in High or Critical hazard tiers"
          icon={Home}
          iconColor="bg-red-50 text-red-600"
          badge={{ text: 'Attention', variant: 'danger' }}
        />
      </div>

      {/* 3. Geographical Map Preview & Risk Level Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RiskMapPreview
            locations={filteredLocations}
            center={selectedRegion.center}
            zoom={selectedRegion.zoom}
            regionName={selectedRegion.name}
          />
        </div>
        <div className="lg:col-span-1">
          <RiskDistributionChart distribution={statistics.riskDistribution} />
        </div>
      </div>

      {/* 4. Trends Section: Rainfall Trend & Landslide Risk Index */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RainfallTrendChart
          data={currentRainfallData}
          regionName={selectedRegion.name}
        />
        <RiskTrendChart
          data={currentRiskData}
          regionName={selectedRegion.name}
        />
      </div>

      {/* 5. Regional Summary Table & Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RegionalSummary
            records={DEMO_REGIONAL_SUMMARY}
            onSelectRegion={(id) => setSelectedRegionId(id)}
            selectedRegionId={selectedRegionId}
          />
        </div>
        <div className="lg:col-span-1">
          <RecentAlerts alerts={filteredAlerts.slice(0, 4)} />
        </div>
      </div>

      {/* Demonstration Banner Footer */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold uppercase tracking-wider text-[10px] bg-amber-200/80 px-2 py-0.5 rounded text-amber-900">
            Demonstration Mode
          </span>
          <span>
            Values, hazard ratings, and alert feeds shown on this dashboard are illustrative demonstration datasets for UI validation and system design.
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[11px] text-amber-700 shrink-0">
          <CheckCircle2 className="h-3.5 w-3.5 text-amber-600" />
          <span>Standalone Frontend Running</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
