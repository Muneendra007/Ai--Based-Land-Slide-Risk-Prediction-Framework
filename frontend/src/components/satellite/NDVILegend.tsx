import React from 'react';
import { NDVI_CATEGORIES, type VegetationCategory } from '../../data/satelliteData';

const ORDERED_CATEGORIES: VegetationCategory[] = [
  'Very Low Vegetation',
  'Low Vegetation',
  'Moderate Vegetation',
  'Dense Vegetation',
];

export const NDVILegend: React.FC = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            NDVI Vegetation Classification Guide (Demo)
          </h3>
          <p className="text-xs text-slate-500">
            Normalized Difference Vegetation Index bands used to illustrate surface cover across demonstration locations
          </p>
        </div>
        <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 self-start sm:self-auto">
          Scale: -1.0 to +1.0
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ORDERED_CATEGORIES.map((category) => {
          const cfg = NDVI_CATEGORIES[category];
          return (
            <div
              key={category}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full border border-white shadow-2xs shrink-0"
                    style={{ backgroundColor: cfg.hex }}
                  />
                  <span className="text-xs font-bold text-slate-900">{category}</span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-600">
                  {cfg.range}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">{cfg.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
