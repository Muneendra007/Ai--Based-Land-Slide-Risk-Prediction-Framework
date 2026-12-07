import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Eye } from 'lucide-react';
import {
  HISTORICAL_SEVERITY_STYLES,
  type HistoricalLandslideEvent,
} from '../../data/historicalData';

interface HistoricalEventTableProps {
  events: HistoricalLandslideEvent[];
  selectedEventId: string | null;
  sortOrder: 'desc' | 'asc';
  onToggleSortOrder: () => void;
  onSelectEvent: (event: HistoricalLandslideEvent) => void;
}

export const HistoricalEventTable: React.FC<HistoricalEventTableProps> = ({
  events,
  selectedEventId,
  sortOrder,
  onToggleSortOrder,
  onSelectEvent,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Historical Demonstration Event Log
          </h3>
          <p className="text-xs text-slate-500">
            Showing {events.length} demonstration record{events.length === 1 ? '' : 's'} — click a row or View Details to inspect full metadata
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSortOrder}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors self-start sm:self-auto"
        >
          {sortOrder === 'desc' ? (
            <ArrowDown className="h-3.5 w-3.5 text-slate-500" />
          ) : (
            <ArrowUp className="h-3.5 w-3.5 text-slate-500" />
          )}
          <span>Date: {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}</span>
        </button>
      </div>

      {events.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-500">
          No historical demonstration records match the selected filters.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
                <th className="py-2.5 px-3">Event ID</th>
                <th className="py-2.5 px-3">
                  <button
                    type="button"
                    onClick={onToggleSortOrder}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    <span>Date</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">State</th>
                <th className="py-2.5 px-3">Severity</th>
                <th className="py-2.5 px-3">Reported Impact (Demo)</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((ev) => {
                const isSelected = ev.id === selectedEventId;
                const sevStyle = HISTORICAL_SEVERITY_STYLES[ev.severity];
                return (
                  <tr
                    key={ev.id}
                    onClick={() => onSelectEvent(ev)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-rose-50/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3 px-3 font-mono text-[11px] font-semibold text-slate-700 whitespace-nowrap">
                      {ev.id}
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-800 whitespace-nowrap">
                      {ev.eventDate}
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-900">
                      {ev.location}
                    </td>
                    <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                      {ev.state}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${sevStyle.bgClass} ${sevStyle.textClass} ${sevStyle.borderClass}`}
                      >
                        {ev.severity}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 max-w-xs truncate">
                      {ev.reportedImpact ?? (
                        <span className="italic text-slate-400">Unavailable</span>
                      )}
                    </td>
                    <td
                      className="py-3 px-3 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectEvent(ev)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5 text-slate-500" />
                        <span>View Details</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
