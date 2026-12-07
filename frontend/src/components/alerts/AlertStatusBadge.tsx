import React from 'react';
import type { RiskLevel } from '../../data/types';
import type { AlertLifecycleStatus } from '../../data/alertData';

interface SeverityBadgeProps {
  severity: RiskLevel;
}

export const AlertSeverityBadge: React.FC<SeverityBadgeProps> = ({ severity }) => {
  const styles: Record<RiskLevel, string> = {
    Critical: 'bg-red-50 text-red-700 border-red-200',
    High: 'bg-orange-50 text-orange-700 border-orange-200',
    Moderate: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  const dotColors: Record<RiskLevel, string> = {
    Critical: 'bg-red-600',
    High: 'bg-orange-500',
    Moderate: 'bg-yellow-500',
    Low: 'bg-emerald-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold border ${styles[severity]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[severity]}`} />
      <span>{severity}</span>
    </span>
  );
};

interface AlertStatusBadgeProps {
  status: AlertLifecycleStatus;
}

export const AlertStatusBadge: React.FC<AlertStatusBadgeProps> = ({ status }) => {
  const styles: Record<AlertLifecycleStatus, string> = {
    Active: 'bg-rose-50 text-rose-700 border-rose-200',
    Acknowledged: 'bg-sky-50 text-sky-700 border-sky-200',
    Resolved: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${styles[status]}`}
    >
      {status}
    </span>
  );
};
