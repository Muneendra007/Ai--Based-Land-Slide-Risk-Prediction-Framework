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
import type { SatelliteLocationRecord } from '../../data/satelliteData';

interface NDVITrendChartProps {
  locations: SatelliteLocationRecord[];
  regionLabel: string;
}

export const NDVITrendChart: React.FC<NDVITrendChartProps> = ({
  locations,
  regionLabel,
}) => {
  const chartData = locations.map((loc) => ({
    name: loc.locationName.replace(' (Demo)', ''),
    previousNdvi: loc.previousNdvi,
    currentNdvi: loc.ndvi,
  }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Historical NDVI Comparison (Two Illustrative Observation Periods)
          </h3>
          <p className="text-xs text-slate-500">
            Comparing previous vs. latest demonstration NDVI records across {regionLabel}
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded self-start sm:self-auto">
          Demonstration Records Only
        </span>
      </div>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 16, left: -10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickLine={false}
              interval={0}
              angle={chartData.length > 6 ? -20 : 0}
              textAnchor={chartData.length > 6 ? 'end' : 'middle'}
              height={chartData.length > 6 ? 60 : 35}
            />
            <YAxis
              domain={[0, 1]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              label={{
                value: 'NDVI Index (0–1)',
                angle: -90,
                position: 'insideLeft',
                offset: 18,
                style: { fontSize: 11, fill: '#64748b' },
              }}
            />
            <Tooltip
              formatter={(value, name) => [
                Number(value).toFixed(2),
                name === 'previousNdvi'
                  ? 'Previous Period (Oct Demo)'
                  : 'Latest Period (Nov Demo)',
              ]}
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
              }}
            />
            <Legend
              verticalAlign="top"
              height={32}
              formatter={(value) => (
                <span className="text-xs text-slate-600 font-medium">
                  {value === 'previousNdvi'
                    ? 'Previous Observation (Oct Demo)'
                    : 'Latest Observation (Nov Demo)'}
                </span>
              )}
            />
            <Bar
              dataKey="previousNdvi"
              name="previousNdvi"
              fill="#94a3b8"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="currentNdvi"
              name="currentNdvi"
              fill="#15803d"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
