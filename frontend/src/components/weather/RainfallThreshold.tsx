import React from 'react';
import { Sliders, RotateCcw, Info } from 'lucide-react';

interface RainfallThresholdProps {
  observedRainfallMm: number;
  thresholdMm: number;
  defaultThresholdMm: number;
  onThresholdChange: (newThresholdMm: number) => void;
  onResetThreshold: () => void;
}

export const RainfallThreshold: React.FC<RainfallThresholdProps> = ({
  observedRainfallMm,
  thresholdMm,
  defaultThresholdMm,
  onThresholdChange,
  onResetThreshold,
}) => {
  const safeThreshold = Math.max(thresholdMm, 1);
  const percentage = Math.round((observedRainfallMm / safeThreshold) * 100);
  const clampedBar = Math.min(percentage, 100);

  let statusLabel: 'Below threshold' | 'Near threshold' | 'Above threshold' = 'Below threshold';
  let statusClasses = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let barColor = 'bg-emerald-500';

  if (percentage >= 100) {
    statusLabel = 'Above threshold';
    statusClasses = 'bg-red-50 text-red-700 border-red-200';
    barColor = 'bg-red-600';
  } else if (percentage >= 75) {
    statusLabel = 'Near threshold';
    statusClasses = 'bg-amber-50 text-amber-800 border-amber-200';
    barColor = 'bg-amber-500';
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between h-full">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-900">
                Rainfall Threshold Monitoring
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Compare demonstration daily rainfall against a configurable reference threshold
            </p>
          </div>

          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold border shrink-0 ${statusClasses}`}
          >
            {statusLabel}
          </span>
        </div>

        {/* Comparison Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <span className="block text-[11px] text-slate-500">Observed (Demo)</span>
            <span className="text-base font-bold text-slate-900">
              {observedRainfallMm.toFixed(1)} mm
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <span className="block text-[11px] text-slate-500">Configured Limit</span>
            <span className="text-base font-bold text-slate-900">{thresholdMm} mm</span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <span className="block text-[11px] text-slate-500">% Reached</span>
            <span className="text-base font-bold text-slate-900">{percentage}%</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-[11px] text-slate-500 mb-1.5">
            <span>0 mm</span>
            <span>{percentage}% of configured limit</span>
            <span>{thresholdMm} mm</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${barColor}`}
              style={{ width: `${clampedBar}%` }}
            />
          </div>
        </div>

        {/* Interactive Slider + Numeric Input */}
        <div className="rounded-lg border border-slate-200 p-3.5 bg-slate-50/50 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="threshold-slider"
              className="text-xs font-semibold text-slate-700"
            >
              Adjust Demonstration Threshold (mm)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                aria-label="Threshold in millimetres"
                min={20}
                max={200}
                step={5}
                value={thresholdMm}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val)) {
                    onThresholdChange(Math.min(200, Math.max(20, val)));
                  }
                }}
                className="w-16 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded px-2 py-1 text-right focus:outline-none focus:ring-1 focus:ring-rose-500"
              />
              {thresholdMm !== defaultThresholdMm && (
                <button
                  type="button"
                  onClick={onResetThreshold}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <input
            id="threshold-slider"
            type="range"
            min={20}
            max={200}
            step={5}
            value={thresholdMm}
            onChange={(e) => onThresholdChange(Number(e.target.value))}
            className="w-full accent-rose-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>20 mm</span>
            <span>Default ({defaultThresholdMm} mm)</span>
            <span>200 mm</span>
          </div>
        </div>
      </div>

      {/* Scientific Disclaimer */}
      <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-2.5 flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed">
        <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          This configurable value is a generic interface demonstration threshold, not a scientifically validated landslide warning threshold.
        </span>
      </div>
    </div>
  );
};
