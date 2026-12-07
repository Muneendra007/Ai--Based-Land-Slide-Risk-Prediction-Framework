import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface RiskDistributionChartProps {
  distribution: {
    low: number;
    moderate: number;
    high: number;
    critical: number;
  };
}

export const RiskDistributionChart: React.FC<RiskDistributionChartProps> = ({ distribution }) => {
  const data = [
    { name: 'Low Risk', value: distribution.low, color: '#10b981' }, // emerald-500
    { name: 'Moderate Risk', value: distribution.moderate, color: '#eab308' }, // yellow-500
    { name: 'High Risk', value: distribution.high, color: '#f97316' }, // orange-500
    { name: 'Critical Risk', value: distribution.critical, color: '#ef4444' }, // red-500
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="mb-2">
        <h3 className="text-sm font-semibold text-slate-900">Risk Level Distribution</h3>
        <p className="text-xs text-slate-500">
          Geographical breakdown by severity classification (Demonstration Data)
        </p>
      </div>

      <div className="w-full h-64 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} Locations`, name]}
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
              formatter={(value) => <span className="text-xs text-slate-600 font-medium">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
