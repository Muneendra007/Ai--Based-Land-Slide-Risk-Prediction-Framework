import React from 'react';
import {
  MapPin,
  CloudRain,
  Mountain,
  Gauge,
  Clock,
  Check,
  CheckCheck,
  Info,
  X,
  FileWarning,
} from 'lucide-react';
import type { EarlyWarningAlert } from '../../data/alertData';
import { AlertSeverityBadge, AlertStatusBadge } from './AlertStatusBadge';

interface AlertDetailsProps {
  alert: EarlyWarningAlert | null;
  onClose: () => void;
  onAcknowledge: (alertId: string) => void;
  onResolve: (alertId: string) => void;
}

export const AlertDetails: React.FC<AlertDetailsProps> = ({
  alert,
  onClose,
  onAcknowledge,
  onResolve,
}) => {
  if (!alert) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col items-center justify-center text-center min-h-[380px]">
        <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-3">
          <FileWarning className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">Select an Alert Record</h3>
        <p className="mt-1.5 text-xs text-slate-500 max-w-xs leading-relaxed">
          Click any alert card or choose <strong>View Details</strong> to inspect its full coordinates, rainfall threshold context, and local management actions.
        </p>
      </div>
    );
  }

  const canAcknowledge = alert.status === 'Active';
  const canResolve = alert.status !== 'Resolved';

  const scoreBarColor =
    alert.riskSeverity === 'Critical'
      ? 'bg-red-600'
      : alert.riskSeverity === 'High'
      ? 'bg-orange-500'
      : alert.riskSeverity === 'Moderate'
      ? 'bg-yellow-500'
      : 'bg-emerald-500';

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col overflow-hidden sticky top-20">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-mono text-[11px] font-semibold text-slate-600 bg-white px-1.5 py-0.5 rounded border border-slate-200">
              {alert.id}
            </span>
            <AlertSeverityBadge severity={alert.riskSeverity} />
            <AlertStatusBadge status={alert.status} />
          </div>
          <h3 className="text-sm font-bold text-slate-900 leading-snug">{alert.title}</h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors shrink-0"
          aria-label="Close alert details"
          title="Close details"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4 text-xs">
        {/* Location & Coordinates */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            <span>Location &amp; Region</span>
          </div>
          <div className="font-semibold text-slate-900">{alert.locationName}</div>
          <div className="text-slate-600">
            {alert.region}, {alert.state}
          </div>
          <div className="pt-1 border-t border-slate-200/80 grid grid-cols-2 gap-2 font-mono text-[11px]">
            <div>
              <span className="text-slate-400 font-sans block">Latitude</span>
              <span className="text-slate-800 font-semibold">{alert.lat.toFixed(4)}° N</span>
            </div>
            <div>
              <span className="text-slate-400 font-sans block">Longitude</span>
              <span className="text-slate-800 font-semibold">{alert.lng.toFixed(4)}° E</span>
            </div>
          </div>
        </div>

        {/* Demonstration Risk Score */}
        <div className="rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-medium text-slate-600">Demonstration Risk Score</span>
            <span className="font-bold text-slate-900">{alert.riskScore} / 100</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${scoreBarColor}`}
              style={{ width: `${alert.riskScore}%` }}
            />
          </div>
        </div>

        {/* Rainfall & Terrain Information */}
        <div className="space-y-2">
          <div className="rounded-lg border border-slate-200 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              <CloudRain className="h-3.5 w-3.5 text-sky-500" />
              <span>Rainfall Information (Demo)</span>
            </div>
            <p className="font-semibold text-slate-900">{alert.rainfallSummary}</p>
            <p className="text-slate-500 mt-1">
              Reference Threshold: {alert.rainfallThresholdMm.toFixed(1)} mm / 24h
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-200 p-2.5">
              <div className="flex items-center gap-1 text-[11px] text-slate-500 mb-0.5">
                <Gauge className="h-3.5 w-3.5 text-slate-400" />
                <span>Slope Angle</span>
              </div>
              <span className="text-sm font-bold text-slate-900">{alert.slopeDegrees}°</span>
            </div>

            <div className="rounded-lg border border-slate-200 p-2.5">
              <div className="flex items-center gap-1 text-[11px] text-slate-500 mb-0.5">
                <Mountain className="h-3.5 w-3.5 text-slate-400" />
                <span>Elevation</span>
              </div>
              <span className="text-sm font-bold text-slate-900">{alert.elevationMeters} m</span>
            </div>
          </div>
        </div>

        {/* Trigger & Guidance */}
        <div className="space-y-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-1">
              Trigger Assessment
            </span>
            <p className="text-slate-700 leading-relaxed">{alert.triggerFactor}</p>
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-1">
              Illustrative Guidance
            </span>
            <p className="text-slate-600 leading-relaxed">{alert.recommendedAction}</p>
          </div>
        </div>

        {/* Timestamps */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-1 text-[11px] text-slate-600">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-slate-500">
              <Clock className="h-3 w-3" /> Created:
            </span>
            <span className="font-medium text-slate-800">{alert.createdAt}</span>
          </div>
          {alert.acknowledgedAt && (
            <div className="flex items-center justify-between">
              <span className="text-sky-600">Acknowledged (Local):</span>
              <span className="font-medium text-slate-800">{alert.acknowledgedAt}</span>
            </div>
          )}
          {alert.resolvedAt && (
            <div className="flex items-center justify-between">
              <span className="text-emerald-600">Resolved (Local):</span>
              <span className="font-medium text-slate-800">{alert.resolvedAt}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            disabled={!canAcknowledge}
            onClick={() => onAcknowledge(alert.id)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
              canAcknowledge
                ? 'border-sky-300 bg-sky-600 text-white hover:bg-sky-700'
                : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Check className="h-4 w-4" />
            <span>Acknowledge</span>
          </button>

          <button
            type="button"
            disabled={!canResolve}
            onClick={() => onResolve(alert.id)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
              canResolve
                ? 'border-emerald-300 bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <CheckCheck className="h-4 w-4" />
            <span>Resolve</span>
          </button>
        </div>

        {/* Local Demo State Disclaimer */}
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            Local demonstration state only. Acknowledging or resolving does not notify external authorities or trigger SMS, email, or WhatsApp messages.
          </span>
        </div>
      </div>
    </div>
  );
};
