import React, { useState, useMemo, useCallback } from 'react';
import { History } from 'lucide-react';
import {
  DEMO_HISTORICAL_EVENTS,
  type HistoricalLandslideEvent,
} from '../data/historicalData';
import { HistoricalOverview } from '../components/historical/HistoricalOverview';
import { HistoricalFilters } from '../components/historical/HistoricalFilters';
import { HistoricalMap } from '../components/historical/HistoricalMap';
import { HistoricalEventDetails } from '../components/historical/HistoricalEventDetails';
import { HistoricalTrendChart } from '../components/historical/HistoricalTrendChart';
import { RegionalComparisonChart } from '../components/historical/RegionalComparisonChart';
import { RainfallEventComparison } from '../components/historical/RainfallEventComparison';
import { HistoricalEventTable } from '../components/historical/HistoricalEventTable';

export const HistoricalAnalysisPage: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  // Filter events consistently across map, statistics, charts, and table
  const filteredEvents = useMemo(() => {
    const filtered = DEMO_HISTORICAL_EVENTS.filter((ev) => {
      if (selectedState !== 'All' && ev.state !== selectedState) return false;
      if (selectedYear !== 'All' && ev.year !== Number(selectedYear)) return false;
      if (selectedSeverity !== 'All' && ev.severity !== selectedSeverity) return false;
      if (startDate && ev.eventDate < startDate) return false;
      if (endDate && ev.eventDate > endDate) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      return sortOrder === 'desc'
        ? b.eventDate.localeCompare(a.eventDate)
        : a.eventDate.localeCompare(b.eventDate);
    });
  }, [selectedState, selectedYear, selectedSeverity, startDate, endDate, sortOrder]);

  const selectedEvent = useMemo(() => {
    if (!selectedEventId) return null;
    return filteredEvents.find((ev) => ev.id === selectedEventId) ?? null;
  }, [filteredEvents, selectedEventId]);

  const handleResetFilters = useCallback(() => {
    setSelectedState('All');
    setSelectedYear('All');
    setSelectedSeverity('All');
    setStartDate('');
    setEndDate('');
  }, []);

  const handleSelectEvent = useCallback((event: HistoricalLandslideEvent) => {
    setSelectedEventId(event.id);
  }, []);

  const handleToggleSortOrder = useCallback(() => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Historical Landslide Analysis
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Archive Only
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Explore illustrative historical landslide records, spatial locations, yearly trends, and state-level distributions across the six supported hill states.
          </p>
        </div>
      </div>

      {/* 1. Overview Cards */}
      <HistoricalOverview events={filteredEvents} selectedYear={selectedYear} />

      {/* 2. Filters */}
      <HistoricalFilters
        selectedState={selectedState}
        selectedYear={selectedYear}
        selectedSeverity={selectedSeverity}
        startDate={startDate}
        endDate={endDate}
        onStateChange={setSelectedState}
        onYearChange={setSelectedYear}
        onSeverityChange={setSelectedSeverity}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onResetFilters={handleResetFilters}
      />

      {/* 3. Map + Event Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8">
          <HistoricalMap
            events={filteredEvents}
            selectedEventId={selectedEvent?.id ?? null}
            onSelectEvent={handleSelectEvent}
          />
        </div>
        <div className="lg:col-span-4">
          <HistoricalEventDetails
            event={selectedEvent}
            onClose={() => setSelectedEventId(null)}
          />
        </div>
      </div>

      {/* 4. Yearly Trend & Regional Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HistoricalTrendChart events={filteredEvents} />
        <RegionalComparisonChart events={filteredEvents} />
      </div>

      {/* 5. Rainfall & Historical Event Records Comparison */}
      <RainfallEventComparison events={filteredEvents} />

      {/* 6. Sortable Historical Event Table */}
      <HistoricalEventTable
        events={filteredEvents}
        selectedEventId={selectedEvent?.id ?? null}
        sortOrder={sortOrder}
        onToggleSortOrder={handleToggleSortOrder}
        onSelectEvent={handleSelectEvent}
      />

      {/* Data Provenance & Future Catalog Footer */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-start sm:items-center gap-2">
        <History className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong>Data Provenance Notice:</strong> Current entries are illustrative demonstration records (not verified real-world events). Schema fields support future integration of verified archives such as the NASA Global Landslide Catalog and Geological Survey of India records, subject to their data availability and usage conditions.
        </span>
      </div>
    </div>
  );
};

export default HistoricalAnalysisPage;
