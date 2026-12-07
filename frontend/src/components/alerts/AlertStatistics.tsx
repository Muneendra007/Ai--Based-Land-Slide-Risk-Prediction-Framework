import React from 'react';
import { BellRing, AlertOctagon, ShieldAlert, CheckCircle2 } from 'lucide-react';
import type { EarlyWarningAlert } from '../../data/alertData';

interface AlertStatisticsProps {
  alerts: EarlyWarningAlert[];
}

export const AlertStatistics: React.FC<AlertStatisticsProps> = ({ alerts }) => {
  const totalAlerts = alerts.length;
  const activeAlerts = alerts.filter((a) => a.status === 'Active').length;
  const criticalAlerts = alerts.filter((a) => a.riskSeverity === 'Critical').length;
  const resolvedAlerts = alerts.filter((a) => a.status === 'Resolved').length;

  const cards = [
    {
      title: 'Total Alerts',
      value: totalAlerts,
      subtitle: 'All demonstration records',
      icon: BellRing,
      iconStyle: 'bg-slate-100 text-slate-700',
      badge: 'Demo Set',
      badgeStyle: 'bg-slate-100 text-slate-700 border-slate-200',
    },
    {
      title: 'Active Alerts',
      value: activeAlerts,
      subtitle: 'Pending acknowledgment or resolution',
      icon: ShieldAlert,
      iconStyle: 'bg-rose-50 text-rose-600',
      badge: activeAlerts > 0 ? 'Unresolved' : 'Clear',
      badgeStyle:
        activeAlerts > 0
          ? 'bg-rose-50 text-rose-700 border-rose-200'
          : 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'Critical Alerts',
      value: criticalAlerts,
      subtitle: 'Highest demonstration severity tier',
      icon: AlertOctagon,
      iconStyle: 'bg-red-50 text-red-600',
      badge: 'Priority',
      badgeStyle: 'bg-red-50 text-red-700 border-red-200',
    },
    {
      title: 'Resolved Alerts',
      value: resolvedAlerts,
      subtitle: 'Marked resolved in local session',
      icon: CheckCircle2,
      iconStyle: 'bg-emerald-50 text-emerald-600',
      badge: 'Archived',
      badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {card.title}
              </span>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.iconStyle}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                {card.value}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${card.badgeStyle}`}
              >
                {card.badge}
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500 truncate">{card.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
};
