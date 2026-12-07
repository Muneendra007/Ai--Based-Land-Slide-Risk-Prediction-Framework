import React, { useState, useMemo, useCallback } from 'react';
import { RotateCcw, ShieldAlert } from 'lucide-react';
import {
  DEMO_EARLY_WARNING_ALERTS,
  type EarlyWarningAlert,
} from '../data/alertData';
import { AlertStatistics } from '../components/alerts/AlertStatistics';
import {
  AlertFilters,
  type SeverityFilter,
  type StatusFilter,
} from '../components/alerts/AlertFilters';
import { AlertList } from '../components/alerts/AlertList';
import { AlertDetails } from '../components/alerts/AlertDetails';

function formatLocalTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())} Local`;
}

export const AlertsPage: React.FC = () => {
  const [alerts, setAlerts] = useState<EarlyWarningAlert[]>(DEMO_EARLY_WARNING_ALERTS);
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(
    DEMO_EARLY_WARNING_ALERTS[0]?.id ?? null
  );

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesSeverity =
        severityFilter === 'All' || alert.riskSeverity === severityFilter;
      const matchesStatus = statusFilter === 'All' || alert.status === statusFilter;
      return matchesSeverity && matchesStatus;
    });
  }, [alerts, severityFilter, statusFilter]);

  const selectedAlert = useMemo(() => {
    if (!selectedAlertId) return null;
    return alerts.find((a) => a.id === selectedAlertId) ?? null;
  }, [alerts, selectedAlertId]);

  const handleAcknowledge = useCallback((alertId: string) => {
    const ts = formatLocalTimestamp();
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId && a.status === 'Active'
          ? { ...a, status: 'Acknowledged', acknowledgedAt: ts }
          : a
      )
    );
  }, []);

  const handleResolve = useCallback((alertId: string) => {
    const ts = formatLocalTimestamp();
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId && a.status !== 'Resolved'
          ? {
              ...a,
              status: 'Resolved',
              acknowledgedAt: a.acknowledgedAt ?? ts,
              resolvedAt: ts,
            }
          : a
      )
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSeverityFilter('All');
    setStatusFilter('All');
  }, []);

  const handleResetDemoState = useCallback(() => {
    setAlerts(DEMO_EARLY_WARNING_ALERTS);
    setSeverityFilter('All');
    setStatusFilter('All');
    setSelectedAlertId(DEMO_EARLY_WARNING_ALERTS[0]?.id ?? null);
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Early Warning Alerts
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Data — Local State Only
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Review illustrative landslide early warning alerts, filter by severity or lifecycle status, and test local acknowledgment and resolution workflows.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDemoState}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900 transition-colors self-start lg:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          <span>Reset Demo Alerts</span>
        </button>
      </div>

      {/* 1. Alert Overview Cards */}
      <AlertStatistics alerts={alerts} />

      {/* 2. Alert Filters */}
      <AlertFilters
        alerts={alerts}
        severityFilter={severityFilter}
        statusFilter={statusFilter}
        onSeverityChange={setSeverityFilter}
        onStatusChange={setStatusFilter}
        onClearFilters={handleClearFilters}
      />

      {/* 3. Alert Records List + Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 xl:col-span-8 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing <strong className="text-slate-800">{filteredAlerts.length}</strong> of{' '}
              <strong className="text-slate-800">{alerts.length}</strong> demonstration alerts
            </span>
          </div>

          <AlertList
            alerts={filteredAlerts}
            selectedAlertId={selectedAlertId}
            onSelectAlert={(alert) => setSelectedAlertId(alert.id)}
            onAcknowledge={handleAcknowledge}
            onResolve={handleResolve}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <AlertDetails
            alert={selectedAlert}
            onClose={() => setSelectedAlertId(null)}
            onAcknowledge={handleAcknowledge}
            onResolve={handleResolve}
          />
        </div>
      </div>

      {/* Scope Disclaimer */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-start sm:items-center gap-2">
        <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong>Demonstration Mode:</strong> Alert records and status updates are stored in local browser state only. No external authority is notified and no real-time feed, SMS, email, or WhatsApp delivery is connected.
        </span>
      </div>
    </div>
  );
};

export default AlertsPage;
