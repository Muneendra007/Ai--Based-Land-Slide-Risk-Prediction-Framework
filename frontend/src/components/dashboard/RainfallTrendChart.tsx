import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import type { DailyRainfallRecord } from '../../data/types';

interface RainfallTrendChartProps {
  data: DailyRainfallRecord[];
  regionName?: string;
}

export const RainfallTrendChart: React.FC<RainfallTrendChartProps> = ({ data, regionName }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">7-Day Rainfall Trend</h3>
          <p className="text-xs text-slate-500">
            Daily precipitation accumulation vs. geological alert threshold (Demonstration Data)
          </p>
        </div>
        {regionName && (
          <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
            {regionName}
          </span>
        )}
      </div>

      <div className="w-full h-64 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="rainfallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} />
            <YAxis
              unit="mm"
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              domain={[0, 'auto']}
            />
            <Tooltip
              formatter={(value, name) => [
                `${value} mm`,
                name === 'rainfallMm' ? 'Precipitation' : 'Threshold',
              ]}
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-xs text-slate-600 font-medium">
                  {value === 'rainfallMm' ? 'Daily Rainfall (mm)' : 'Geological Threshold (mm)'}
                </span>
              )}
            />
            <ReferenceLine
              y={data[0]?.thresholdMm || 65}
              stroke="#ef4444"
              strokeDasharray="4 4"
              label={{
                value: 'Trigger Threshold',
                position: 'top',
                fill: '#ef4444',
                fontSize: 10,
              }}
            />
            <Area
              type="monotone"
              dataKey="rainfallMm"
              name="rainfallMm"
              stroke="#0284c7"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#rainfallGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
