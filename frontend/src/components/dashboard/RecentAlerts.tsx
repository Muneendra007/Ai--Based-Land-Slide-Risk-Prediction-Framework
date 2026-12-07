import React from 'react';
import type { AlertRecord } from '../../data/types';
import { AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RecentAlertsProps {
  alerts: AlertRecord[];
}

export const RecentAlerts: React.FC<RecentAlertsProps> = ({ alerts }) => {
  const getSeverityBadge = (severity: AlertRecord['severity']) => {
    switch (severity) {
      case 'Warning':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Watch':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Advisory':
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Recent Demonstration Alerts</h3>
          <p className="text-xs text-slate-500">
            Illustrative early warning alerts (no external dissemination active)
          </p>
        </div>
        <Link
          to="/alerts"
          className="text-xs text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 font-medium"
        >
          <span>View All Alerts</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-md bg-white border border-slate-200 text-rose-600 shadow-2xs mt-0.5 shrink-0">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-slate-900">{alert.title}</span>
                    <span
                      className={`inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-semibold border ${getSeverityBadge(
                        alert.severity
                      )}`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{alert.location}</p>
                  <p className="text-[11px] text-slate-500 mt-1 italic">
                    Trigger: {alert.triggerFactor}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Clock className="h-3 w-3" />
                  {alert.timestamp}
                </span>
                <span className="mt-1 text-[10px] font-medium text-slate-500 bg-slate-200/60 px-1.5 py-0.5 rounded">
                  {alert.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
