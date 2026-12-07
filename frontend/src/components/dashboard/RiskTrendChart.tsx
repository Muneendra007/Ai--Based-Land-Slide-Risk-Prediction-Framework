import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { RiskTrendRecord } from '../../data/types';

interface RiskTrendChartProps {
  data: RiskTrendRecord[];
  regionName?: string;
}

export const RiskTrendChart: React.FC<RiskTrendChartProps> = ({ data, regionName }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Estimated Landslide Risk Trend</h3>
          <p className="text-xs text-slate-500">
            Composite demonstration hazard score index (0–100 scale, non-validated)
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
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
            />
            <Tooltip
              formatter={(value, name) => [
                `${value} / 100`,
                name === 'demonstrationRiskIndex' ? 'Demonstration Risk Index' : 'Confidence Band',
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
                  {value === 'demonstrationRiskIndex' ? 'Demonstration Risk Index (0-100)' : value}
                </span>
              )}
            />
            <Line
              type="monotone"
              dataKey="demonstrationRiskIndex"
              name="demonstrationRiskIndex"
              stroke="#e11d48"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#e11d48' }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
