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
import type { ReportChartData } from '../../data/reportData';

interface ReportChartsProps {
  charts: ReportChartData[];
}

export const ReportCharts: React.FC<ReportChartsProps> = ({ charts }) => {
  if (charts.length === 0) return null;

  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Visual Analytics (Demonstration)
      </h4>

      <div
        className={`grid grid-cols-1 ${
          charts.length > 1 ? 'lg:grid-cols-2' : ''
        } gap-4`}
      >
        {charts.map((chart) => (
          <div
            key={chart.id}
            data-report-chart="true"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
          >
            <div className="mb-3">
              <h5 className="text-sm font-semibold text-slate-900">{chart.title}</h5>
              <p className="text-xs text-slate-500">{chart.subtitle}</p>
            </div>

            <div className="w-full h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chart.data}
                  margin={{ top: 8, right: 12, left: -12, bottom: 12 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey={chart.xKey}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    tickLine={false}
                    interval={0}
                    angle={chart.data.length > 6 ? -18 : 0}
                    textAnchor={chart.data.length > 6 ? 'end' : 'middle'}
                    height={chart.data.length > 6 ? 50 : 30}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    tickLine={false}
                    unit={chart.unit ? ` ${chart.unit}` : undefined}
                  />
                  <Tooltip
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
                    formatter={(val) => (
                      <span className="text-xs text-slate-600 font-medium">{val}</span>
                    )}
                  />
                  {chart.series.map((s) => (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      name={s.label}
                      fill={s.color}
                      radius={[4, 4, 0, 0]}
                      isAnimationActive={false}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
