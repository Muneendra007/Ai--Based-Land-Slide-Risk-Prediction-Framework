import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  HISTORICAL_YEARS,
  type HistoricalLandslideEvent,
} from '../../data/historicalData';

interface HistoricalTrendChartProps {
  events: HistoricalLandslideEvent[];
}

export const HistoricalTrendChart: React.FC<HistoricalTrendChartProps> = ({
  events,
}) => {
  const yearlyData = HISTORICAL_YEARS.map((yr) => ({
    year: String(yr),
    eventCount: events.filter((e) => e.year === yr).length,
  }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Yearly Historical Event Trend
          </h3>
          <p className="text-xs text-slate-500">
            Number of illustrative demonstration events per year (updates with active filters)
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 self-start sm:self-auto">
          Demonstration Data
        </span>
      </div>

      <div className="w-full h-64 mt-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={yearlyData} margin={{ top: 10, right: 12, left: -12, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              label={{
                value: 'Year',
                position: 'insideBottom',
                offset: -4,
                style: { fontSize: 11, fill: '#64748b' },
              }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              label={{
                value: 'Events',
                angle: -90,
                position: 'insideLeft',
                offset: 18,
                style: { fontSize: 11, fill: '#64748b' },
              }}
            />
            <Tooltip
              formatter={(value) => [`${value} events`, 'Demo Historical Count']}
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
              }}
            />
            <Legend
              verticalAlign="top"
              height={28}
              formatter={() => (
                <span className="text-xs text-slate-600 font-medium">
                  Demonstration Event Count by Year
                </span>
              )}
            />
            <Bar
              dataKey="eventCount"
              name="eventCount"
              fill="#0f172a"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
