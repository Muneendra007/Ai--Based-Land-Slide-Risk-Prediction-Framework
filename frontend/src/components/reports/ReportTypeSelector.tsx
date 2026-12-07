import React from 'react';
import {
  MapPin,
  CloudRain,
  History,
  Satellite,
  AlertTriangle,
  Layers,
} from 'lucide-react';
import {
  REPORT_CATEGORIES,
  type ReportCategoryId,
} from '../../data/reportData';

interface ReportTypeSelectorProps {
  selectedType: ReportCategoryId;
  onSelectType: (type: ReportCategoryId) => void;
}

const ICONS: Record<ReportCategoryId, React.ComponentType<{ className?: string }>> = {
  'regional-risk': MapPin,
  'weather-rainfall': CloudRain,
  'historical-landslide': History,
  'satellite-ndvi': Satellite,
  'early-warning-alerts': AlertTriangle,
  comprehensive: Layers,
};

export const ReportTypeSelector: React.FC<ReportTypeSelectorProps> = ({
  selectedType,
  onSelectType,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Select Report Category
        </h2>
        <span className="text-[11px] text-slate-400">6 Structured Report Templates</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {REPORT_CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.id];
          const isSelected = selectedType === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectType(cat.id)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl border p-3.5 transition-all flex items-start gap-3 ${
                isSelected
                  ? 'border-rose-500 bg-rose-50/40 ring-1 ring-rose-500/30 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
              }`}
            >
              <div
                className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-slate-200/80 text-slate-700">
                    {cat.code}
                  </span>
                  <span className="text-xs font-bold text-slate-900 truncate">
                    {cat.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
