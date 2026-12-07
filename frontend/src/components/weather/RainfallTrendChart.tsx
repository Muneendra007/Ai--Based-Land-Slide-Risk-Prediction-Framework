import React from 'react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import type { DailyWeatherPoint } from '../../data/weatherData';

interface RainfallTrendChartProps {
  data: DailyWeatherPoint[];
  thresholdMm: number;
  regionLabel: string;
}

export const RainfallTrendChart: React.FC<RainfallTrendChartProps> = ({
  data,
  thresholdMm,
  regionLabel,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Daily Rainfall vs Configurable Threshold */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              7-Day Daily Rainfall vs. Threshold
            </h3>
            <p className="text-xs text-slate-500">
              Daily precipitation (mm) compared with configurable demonstration threshold
            </p>
          </div>
          <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 self-start sm:self-auto">
            {regionLabel}
          </span>
        </div>

        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 12, right: 12, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} />
              <YAxis
                unit=" mm"
                tick={{ fontSize: 11, fill: '#64748b' }}
                tickLine={false}
                label={{
                  value: 'Rainfall (mm)',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 16,
                  style: { fontSize: 11, fill: '#64748b' },
                }}
              />
              <Tooltip
                formatter={(value) => [`${value} mm`, 'Daily Rainfall (Demo)']}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem',
                  fontSize: '0.75rem',
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={32}
                formatter={() => (
                  <span className="text-xs text-slate-600 font-medium">
                    Daily Rainfall (mm — Demo)
                  </span>
                )}
              />
              <ReferenceLine
                y={thresholdMm}
                stroke="#e11d48"
                strokeDasharray="4 4"
                strokeWidth={2}
                label={{
                  value: `Demo Threshold: ${thresholdMm} mm`,
                  position: 'insideTopRight',
                  fill: '#e11d48',
                  fontSize: 10,
                  fontWeight: 600,
                }}
              />
              <Bar
                dataKey="dailyRainfallMm"
                name="dailyRainfallMm"
                fill="#0284c7"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: 7-Day Accumulated Rainfall */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              7-Day Accumulated Rainfall
            </h3>
            <p className="text-xs text-slate-500">
              Cumulative demonstration precipitation progression in millimetres
            </p>
          </div>
          <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 self-start sm:self-auto">
            Demonstration Data
          </span>
        </div>

        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 12, right: 12, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="accumulatedRainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} />
              <YAxis
                unit=" mm"
                tick={{ fontSize: 11, fill: '#64748b' }}
                tickLine={false}
                label={{
                  value: 'Accumulated (mm)',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 16,
                  style: { fontSize: 11, fill: '#64748b' },
                }}
              />
              <Tooltip
                formatter={(value) => [`${value} mm`, 'Accumulated Total (Demo)']}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem',
                  fontSize: '0.75rem',
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={32}
                formatter={() => (
                  <span className="text-xs text-slate-600 font-medium">
                    Cumulative 7-Day Rainfall (mm — Demo)
                  </span>
                )}
              />
              <Area
                type="monotone"
                dataKey="accumulatedRainfallMm"
                name="accumulatedRainfallMm"
                stroke="#4f46e5"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#accumulatedRainGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
