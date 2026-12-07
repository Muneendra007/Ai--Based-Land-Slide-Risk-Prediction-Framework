import React from 'react';
import {
  MapPin,
  CloudRain,
  Clock,
  Eye,
  Check,
  CheckCheck,
  AlertTriangle,
} from 'lucide-react';
import type { EarlyWarningAlert } from '../../data/alertData';
import { AlertSeverityBadge, AlertStatusBadge } from './AlertStatusBadge';

interface AlertListProps {
  alerts: EarlyWarningAlert[];
  selectedAlertId: string | null;
  onSelectAlert: (alert: EarlyWarningAlert) => void;
  onAcknowledge: (alertId: string) => void;
  onResolve: (alertId: string) => void;
}

export const AlertList: React.FC<AlertListProps> = ({
  alerts,
  selectedAlertId,
  onSelectAlert,
  onAcknowledge,
  onResolve,
}) => {
  if (alerts.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-xs">
        <div className="mx-auto h-11 w-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-3">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">No Matching Demonstration Alerts</h3>
        <p className="mt-1 text-xs text-slate-500">
          Adjust the severity or status filters above to inspect other alert records.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const isSelected = alert.id === selectedAlertId;
        const canAcknowledge = alert.status === 'Active';
        const canResolve = alert.status !== 'Resolved';

        return (
          <div
            key={alert.id}
            onClick={() => onSelectAlert(alert)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectAlert(alert);
              }
            }}
            className={`rounded-xl border bg-white p-4 shadow-xs transition-all cursor-pointer ${
              isSelected
                ? 'border-rose-500 ring-1 ring-rose-500/30 bg-rose-50/10'
                : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
            }`}
          >
            {/* Top Row: ID, Title, Severity & Status */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                    {alert.id}
                  </span>
                  <AlertSeverityBadge severity={alert.riskSeverity} />
                  <AlertStatusBadge status={alert.status} />
                </div>
                <h3 className="text-sm font-bold text-slate-900 pt-0.5">{alert.title}</h3>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg shrink-0 self-start">
                <span className="text-[11px] font-normal text-slate-500">Demo Score:</span>
                <span>{alert.riskScore}/100</span>
              </div>
            </div>

            {/* Metadata Grid */}
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                <span className="truncate">
                  {alert.locationName} · {alert.region}, {alert.state}
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                <span>
                  {alert.lat.toFixed(4)}° N, {alert.lng.toFixed(4)}° E
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <CloudRain className="h-3.5 w-3.5 text-sky-500 shrink-0" />
                <span className="truncate">{alert.rainfall24hMm} mm / 24h</span>
              </div>
            </div>

            {/* Bottom Row: Timestamp & Local Action Buttons */}
            <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                <span>Created: {alert.createdAt}</span>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onSelectAlert(alert)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5 text-slate-500" />
                  <span>View Details</span>
                </button>

                <button
                  type="button"
                  disabled={!canAcknowledge}
                  onClick={() => onAcknowledge(alert.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors ${
                    canAcknowledge
                      ? 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100'
                      : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Acknowledge</span>
                </button>

                <button
                  type="button"
                  disabled={!canResolve}
                  onClick={() => onResolve(alert.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors ${
                    canResolve
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  <span>Resolve</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
