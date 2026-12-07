import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import {
  REPORT_CATEGORIES,
  REPORT_SUPPORTED_STATES,
  getAvailableRegionsForState,
  type ReportCategoryId,
  type ReportFilterCriteria,
} from '../../data/reportData';
import type { SupportedState } from '../../data/historicalData';

interface ReportFiltersProps {
  filters: ReportFilterCriteria;
  onChangeFilters: (next: ReportFilterCriteria) => void;
  onResetFilters: () => void;
}

export const ReportFilters: React.FC<ReportFiltersProps> = ({
  filters,
  onChangeFilters,
  onResetFilters,
}) => {
  const availableRegions = getAvailableRegionsForState(filters.state);

  const hasCustomFilters =
    filters.state !== 'All' ||
    filters.region !== 'All' ||
    filters.fromDate !== '' ||
    filters.toDate !== '';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <Filter className="h-3.5 w-3.5 text-slate-500" />
          <span>Report Scope &amp; Date Filters</span>
        </div>

        {hasCustomFilters && (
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
        {/* State Filter */}
        <div>
          <label
            htmlFor="report-state-select"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            State
          </label>
          <select
            id="report-state-select"
            value={filters.state}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                state: e.target.value as 'All' | SupportedState,
                region: 'All',
              })
            }
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            <option value="All">All Six Supported States</option>
            {REPORT_SUPPORTED_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {/* Region Filter */}
        <div>
          <label
            htmlFor="report-region-select"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            Region / District
          </label>
          <select
            id="report-region-select"
            value={filters.region}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                region: e.target.value,
              })
            }
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            <option value="All">All Available Regions</option>
            {availableRegions.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </div>

        {/* Report Type Dropdown */}
        <div>
          <label
            htmlFor="report-type-select"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            Report Type
          </label>
          <select
            id="report-type-select"
            value={filters.reportType}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                reportType: e.target.value as ReportCategoryId,
              })
            }
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            {REPORT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.code}. {cat.shortLabel}
              </option>
            ))}
          </select>
        </div>

        {/* From Date */}
        <div>
          <label
            htmlFor="report-from-date"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            From Date
          </label>
          <input
            id="report-from-date"
            type="date"
            value={filters.fromDate}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                fromDate: e.target.value,
              })
            }
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>

        {/* To Date */}
        <div>
          <label
            htmlFor="report-to-date"
            className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1"
          >
            To Date
          </label>
          <input
            id="report-to-date"
            type="date"
            value={filters.toDate}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                toDate: e.target.value,
              })
            }
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>
      </div>
    </div>
  );
};
