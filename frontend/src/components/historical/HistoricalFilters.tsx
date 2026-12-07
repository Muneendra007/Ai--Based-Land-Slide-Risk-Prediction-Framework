import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import {
  SUPPORTED_STATES,
  HISTORICAL_YEARS,
} from '../../data/historicalData';
import type { RiskLevel } from '../../data/types';

interface HistoricalFiltersProps {
  selectedState: string;
  selectedYear: string;
  selectedSeverity: string;
  startDate: string;
  endDate: string;
  onStateChange: (state: string) => void;
  onYearChange: (year: string) => void;
  onSeverityChange: (severity: string) => void;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onResetFilters: () => void;
}

const SEVERITIES: ('All' | RiskLevel)[] = ['All', 'Critical', 'High', 'Moderate', 'Low'];

export const HistoricalFilters: React.FC<HistoricalFiltersProps> = ({
  selectedState,
  selectedYear,
  selectedSeverity,
  startDate,
  endDate,
  onStateChange,
  onYearChange,
  onSeverityChange,
  onStartDateChange,
  onEndDateChange,
  onResetFilters,
}) => {
  const hasFilters =
    selectedState !== 'All' ||
    selectedYear !== 'All' ||
    selectedSeverity !== 'All' ||
    startDate !== '' ||
    endDate !== '';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <Filter className="h-3.5 w-3.5 text-slate-500" />
          <span>Historical Archive Filters (Demo Records)</span>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* State Selector */}
        <div>
          <label
            htmlFor="hist-state-filter"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            State
          </label>
          <select
            id="hist-state-filter"
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            <option value="All">All 6 Supported States</option>
            {SUPPORTED_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {/* Year Selector */}
        <div>
          <label
            htmlFor="hist-year-filter"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            Year
          </label>
          <select
            id="hist-year-filter"
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            <option value="All">All Years (2021–2025)</option>
            {HISTORICAL_YEARS.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {/* Severity Filter */}
        <div>
          <label
            htmlFor="hist-severity-filter"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            Severity
          </label>
          <select
            id="hist-severity-filter"
            value={selectedSeverity}
            onChange={(e) => onSeverityChange(e.target.value)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            {SEVERITIES.map((sev) => (
              <option key={sev} value={sev}>
                {sev === 'All' ? 'All Severities' : sev}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range: From */}
        <div>
          <label
            htmlFor="hist-start-date"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            From Date
          </label>
          <input
            id="hist-start-date"
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>

        {/* Date Range: To */}
        <div>
          <label
            htmlFor="hist-end-date"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            To Date
          </label>
          <input
            id="hist-end-date"
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>
      </div>
    </div>
  );
};
