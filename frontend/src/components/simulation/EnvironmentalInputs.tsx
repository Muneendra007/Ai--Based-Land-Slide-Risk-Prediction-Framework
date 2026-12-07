import React from 'react';
import { Sliders } from 'lucide-react';
import {
  INPUT_CONSTRAINTS,
  type EnvironmentalInputsData,
} from '../../data/simulationData';
import type { InputValidationErrors } from '../../services/simulationService';

interface EnvironmentalInputsProps {
  inputs: EnvironmentalInputsData;
  errors: InputValidationErrors;
  onInputChange: (key: keyof EnvironmentalInputsData, value: number) => void;
}

export const EnvironmentalInputs: React.FC<EnvironmentalInputsProps> = ({
  inputs,
  errors,
  onInputChange,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <Sliders className="h-3.5 w-3.5 text-slate-500" />
          <span>2. Hypothetical Environmental Parameters</span>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
          Validated Ranges
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {INPUT_CONSTRAINTS.map((field) => {
          const val = inputs[field.key];
          const errorMsg = errors[field.key];
          const sliderValue = Number.isNaN(val)
            ? field.min
            : Math.min(field.max, Math.max(field.min, val));

          return (
            <div
              key={field.key}
              className={`rounded-lg border p-3 space-y-2 ${
                errorMsg
                  ? 'border-red-300 bg-red-50/40'
                  : 'border-slate-200 bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`sim-input-${field.key}`}
                  className="text-xs font-semibold text-slate-800"
                >
                  {field.label} {field.unit && <span className="text-slate-500">({field.unit})</span>}
                </label>

                <input
                  id={`sim-input-${field.key}`}
                  type="number"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={Number.isNaN(val) ? '' : val}
                  onChange={(e) => {
                    const parsed = e.target.value === '' ? Number.NaN : Number(e.target.value);
                    onInputChange(field.key, parsed);
                  }}
                  className={`w-24 text-xs font-semibold text-right bg-white border rounded px-2 py-1 focus:outline-none focus:ring-1 ${
                    errorMsg
                      ? 'border-red-400 text-red-700 focus:ring-red-500'
                      : 'border-slate-300 text-slate-900 focus:ring-rose-500'
                  }`}
                />
              </div>

              <input
                type="range"
                aria-label={`${field.label} slider`}
                min={field.min}
                max={field.max}
                step={field.step}
                value={sliderValue}
                onChange={(e) => onInputChange(field.key, Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />

              <div className="flex items-center justify-between text-[10px]">
                {errorMsg ? (
                  <span className="text-red-600 font-medium">{errorMsg}</span>
                ) : (
                  <span className="text-slate-500">{field.helperText}</span>
                )}
                <span className="text-slate-400 font-mono shrink-0">
                  {field.min}..{field.max}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
