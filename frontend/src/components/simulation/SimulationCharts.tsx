import React from 'react';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { SimulationScenario } from '../../data/simulationData';
import type { RiskLevel } from '../../data/types';

interface SimulationChartsProps {
  scenarios: SimulationScenario[];
}

const SCORE_COLORS: Record<RiskLevel, string> = {
  Low: '#16a34a',
  Moderate: '#eab308',
  High: '#f97316',
  Critical: '#dc2626',
};

export const SimulationCharts: React.FC<SimulationChartsProps> = ({ scenarios }) => {
  const scoreChartData = scenarios.map((sc) => ({
    name: sc.name.length > 20 ? `${sc.name.slice(0, 18)}…` : sc.name,
    fullName: sc.name,
    score: sc.result.score,
    category: sc.result.category,
  }));

  const paramChartData = scenarios.map((sc) => ({
    name: sc.name.length > 18 ? `${sc.name.slice(0, 16)}…` : sc.name,
    dailyRainfallMm: sc.inputs.dailyRainfallMm,
    soilMoisturePct: sc.inputs.soilMoisturePct,
    slopeDegrees: sc.inputs.slopeDegrees,
    ndviScaled: Number((sc.inputs.ndvi * 100).toFixed(0)), // scaled to 0-100 for shared visual comparison
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Scenario Risk Score Comparison */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Scenario Risk Score Comparison (Demo Estimates)
          </h3>
          <p className="text-xs text-slate-500">
            Demonstration score (0–100) across saved hypothetical scenarios
          </p>
        </div>

        {scenarios.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">
            Run a scenario to visualize risk score comparisons.
          </div>
        ) : (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreChartData} margin={{ top: 10, right: 12, left: -12, bottom: 18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  tickLine={false}
                  interval={0}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  tickLine={false}
                  label={{
                    value: 'Demo Score (0–100)',
                    angle: -90,
                    position: 'insideLeft',
                    offset: 18,
                    style: { fontSize: 11, fill: '#64748b' },
                  }}
                />
                <Tooltip
                  formatter={(value, _name, item) => [
                    `${value} / 100 (${item?.payload?.category})`,
                    item?.payload?.fullName || 'Scenario',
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
                  height={28}
                  formatter={() => (
                    <span className="text-xs text-slate-600 font-medium">
                      Demonstration Risk Score (0–100)
                    </span>
                  )}
                />
                <Bar dataKey="score" name="Demo Risk Score" radius={[4, 4, 0, 0]}>
                  {scoreChartData.map((entry, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={SCORE_COLORS[entry.category as RiskLevel]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Chart 2: Environmental Parameter Comparison */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Environmental Parameter Comparison
          </h3>
          <p className="text-xs text-slate-500">
            Daily Rainfall (mm), Soil Moisture (%), Slope (°), and NDVI (×100 scale)
          </p>
        </div>

        {scenarios.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">
            Run a scenario to compare input parameters.
          </div>
        ) : (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paramChartData} margin={{ top: 10, right: 12, left: -12, bottom: 18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  tickLine={false}
                  interval={0}
                />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} />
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
                  height={32}
                  formatter={(value) => (
                    <span className="text-[11px] text-slate-600 font-medium">{value}</span>
                  )}
                />
                <Bar
                  dataKey="dailyRainfallMm"
                  name="Daily Rain (mm)"
                  fill="#0284c7"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="soilMoisturePct"
                  name="Moisture (%)"
                  fill="#4f46e5"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="slopeDegrees"
                  name="Slope (°)"
                  fill="#f97316"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="ndviScaled"
                  name="NDVI (×100)"
                  fill="#16a34a"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};
