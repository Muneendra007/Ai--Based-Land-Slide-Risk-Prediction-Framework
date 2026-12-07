import React from 'react';
import type { ReportStatItem } from '../../data/reportData';

interface ReportStatisticsProps {
  statistics: ReportStatItem[];
}

export const ReportStatistics: React.FC<ReportStatisticsProps> = ({ statistics }) => {
  if (statistics.length === 0) return null;

  return (
    <div className="space-y-2.5">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Key Summary Statistics (Demonstration)
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {statistics.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
          >
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide truncate">
              {item.label}
            </div>
            <div className="mt-1.5 text-lg font-bold text-slate-900 truncate">
              {item.value}
            </div>
            {item.subtext && (
              <div className="mt-0.5 text-[11px] text-slate-500 truncate" title={item.subtext}>
                {item.subtext}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
