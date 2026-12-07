import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import type { RiskLevel } from '../../data/types';
import type { AlertLifecycleStatus, EarlyWarningAlert } from '../../data/alertData';

export type SeverityFilter = 'All' | RiskLevel;
export type StatusFilter = 'All' | AlertLifecycleStatus;

interface AlertFiltersProps {
  alerts: EarlyWarningAlert[];
  severityFilter: SeverityFilter;
  statusFilter: StatusFilter;
  onSeverityChange: (severity: SeverityFilter) => void;
  onStatusChange: (status: StatusFilter) => void;
  onClearFilters: () => void;
}

const SEVERITY_OPTIONS: SeverityFilter[] = ['All', 'Critical', 'High', 'Moderate', 'Low'];
const STATUS_OPTIONS: StatusFilter[] = ['All', 'Active', 'Acknowledged', 'Resolved'];

export const AlertFilters: React.FC<AlertFiltersProps> = ({
  alerts,
  severityFilter,
  statusFilter,
  onSeverityChange,
  onStatusChange,
  onClearFilters,
}) => {
  const countBySeverity = (sev: SeverityFilter) =>
    sev === 'All' ? alerts.length : alerts.filter((a) => a.riskSeverity === sev).length;

  const countByStatus = (st: StatusFilter) =>
    st === 'All' ? alerts.length : alerts.filter((a) => a.status === st).length;

  const hasActiveFilter = severityFilter !== 'All' || statusFilter !== 'All';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        {/* Severity Filter Group */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mr-1.5">
            <Filter className="h-3.5 w-3.5 text-slate-500" />
            <span>Severity:</span>
          </div>
          {SEVERITY_OPTIONS.map((sev) => {
            const active = severityFilter === sev;
            return (
              <button
                key={sev}
                type="button"
                onClick={() => onSeverityChange(sev)}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {sev} ({countBySeverity(sev)})
              </button>
            );
          })}
        </div>

        {/* Status Filter Group */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-600 mr-1.5">Status:</span>
          {STATUS_OPTIONS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => onStatusChange(st)}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {st} ({countByStatus(st)})
              </button>
            );
          })}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onClearFilters}
              className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
