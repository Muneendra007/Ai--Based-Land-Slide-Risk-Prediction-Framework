import React from 'react';
import {
  MapPin,
  Calendar,
  CloudRain,
  FileText,
  Database,
  Info,
  X,
  History,
} from 'lucide-react';
import {
  HISTORICAL_SEVERITY_STYLES,
  type HistoricalLandslideEvent,
} from '../../data/historicalData';

interface HistoricalEventDetailsProps {
  event: HistoricalLandslideEvent | null;
  onClose: () => void;
}

export const HistoricalEventDetails: React.FC<HistoricalEventDetailsProps> = ({
  event,
  onClose,
}) => {
  if (!event) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col items-center justify-center text-center h-full min-h-[420px]">
        <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-3">
          <History className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">No Event Selected</h3>
        <p className="mt-1.5 text-xs text-slate-500 max-w-xs leading-relaxed">
          Click any diamond marker on the map or select <strong>View Details</strong> in the event table below to inspect full historical demonstration metadata and provenance.
        </p>
      </div>
    );
  }

  const sevStyle = HISTORICAL_SEVERITY_STYLES[event.severity];

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-mono text-[11px] font-semibold text-slate-600 bg-white px-1.5 py-0.5 rounded border border-slate-200">
              {event.id}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
              {event.recordType} Record
            </span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${sevStyle.bgClass} ${sevStyle.textClass} ${sevStyle.borderClass}`}
            >
              {event.severity} Severity
            </span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 leading-snug">
            {event.eventName}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors shrink-0"
          aria-label="Close event details"
          title="Close details"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3.5 text-xs flex-1 overflow-y-auto">
        {/* Location & Coordinates */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            <span>Location &amp; Coordinates</span>
          </div>
          <div className="font-semibold text-slate-900">{event.location}</div>
          <div className="text-slate-600">
            {event.district}, {event.state}
          </div>
          <div className="pt-1.5 border-t border-slate-200/80 grid grid-cols-2 gap-2 font-mono text-[11px]">
            <div>
              <span className="text-slate-400 font-sans block">Latitude</span>
              <span className="text-slate-800 font-semibold">{event.lat.toFixed(4)}° N</span>
            </div>
            <div>
              <span className="text-slate-400 font-sans block">Longitude</span>
              <span className="text-slate-800 font-semibold">{event.lng.toFixed(4)}° E</span>
            </div>
          </div>
        </div>

        {/* Date & Rainfall */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-slate-200 p-3">
            <div className="flex items-center gap-1 text-[11px] text-slate-500 mb-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              <span>Event Date</span>
            </div>
            <div className="font-bold text-slate-900">{event.eventDate}</div>
          </div>

          <div className="rounded-lg border border-slate-200 p-3">
            <div className="flex items-center gap-1 text-[11px] text-slate-500 mb-1">
              <CloudRain className="h-3.5 w-3.5 text-sky-500" />
              <span>24h Rainfall</span>
            </div>
            <div className="font-bold text-slate-900">
              {event.rainfall24hMm !== null ? `${event.rainfall24hMm} mm (Demo)` : 'Unavailable'}
            </div>
          </div>
        </div>

        {/* Reported Impact */}
        <div className="rounded-lg border border-slate-200 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
            <FileText className="h-3.5 w-3.5 text-slate-400" />
            <span>Reported Impact (Illustrative)</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            {event.reportedImpact ?? 'Not recorded in this demonstration entry.'}
          </p>
        </div>

        {/* Provenance / Source */}
        <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Database className="h-3.5 w-3.5 text-slate-400" />
            <span>Data Source &amp; Provenance</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Record Type:</span>
            <span className="font-semibold text-slate-800">{event.recordType}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Source:</span>
            <span className="font-medium text-slate-800">{event.dataSource}</span>
          </div>
          {event.sourceReferenceUrl && (
            <div className="truncate">
              <span className="text-slate-500">Reference: </span>
              <a
                href={event.sourceReferenceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sky-600 hover:underline"
              >
                {event.sourceReferenceUrl}
              </a>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            This entry is an illustrative demonstration record, not a verified historical disaster catalog entry. Future integration will support verified records from NASA GLC and GSI subject to their usage conditions.
          </span>
        </div>
      </div>
    </div>
  );
};
