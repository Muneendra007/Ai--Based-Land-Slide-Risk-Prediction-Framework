import React from 'react';
import { FileText, Database, MapPin, Clock } from 'lucide-react';
import { REPORT_CATEGORIES, type GeneratedReport } from '../../data/reportData';

interface ReportOverviewProps {
  report: GeneratedReport;
}

export const ReportOverview: React.FC<ReportOverviewProps> = ({ report }) => {
  const cards = [
    {
      title: 'Report Categories',
      value: REPORT_CATEGORIES.length,
      subtitle: 'Risk, Weather, Historical, NDVI, Alerts & Full',
      icon: FileText,
      iconStyle: 'bg-slate-100 text-slate-700',
      badge: '6 Templates',
    },
    {
      title: 'Included Demo Records',
      value: report.totalRecordsCount,
      subtitle: 'Reused from active module datasets',
      icon: Database,
      iconStyle: 'bg-sky-50 text-sky-600',
      badge: 'Demo Data',
    },
    {
      title: 'Selected Reporting Region',
      value: report.selectedState,
      subtitle: `Sub-filter: ${report.selectedRegion}`,
      icon: MapPin,
      iconStyle: 'bg-emerald-50 text-emerald-600',
      badge: '6-State Scope',
    },
    {
      title: 'Latest Generation',
      value: report.generatedAt.split(' ')[1] || report.generatedAt,
      subtitle: report.generatedAt,
      icon: Clock,
      iconStyle: 'bg-indigo-50 text-indigo-600',
      badge: 'Local Preview',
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

            <div className="mt-4 flex items-baseline justify-between gap-2">
              <span className="text-xl font-bold tracking-tight text-slate-900 truncate">
                {card.value}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border bg-slate-50 text-slate-600 border-slate-200 shrink-0">
                {card.badge}
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500 truncate" title={card.subtitle}>
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};
