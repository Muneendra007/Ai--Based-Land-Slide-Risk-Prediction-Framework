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
  SUPPORTED_STATES,
  type HistoricalLandslideEvent,
} from '../../data/historicalData';

interface RegionalComparisonChartProps {
  events: HistoricalLandslideEvent[];
}

export const RegionalComparisonChart: React.FC<RegionalComparisonChartProps> = ({
  events,
}) => {
  const regionalData = SUPPORTED_STATES.map((state) => ({
    state: state === 'Himachal Pradesh' ? 'Himachal' : state,
    fullState: state,
    events: events.filter((e) => e.state === state).length,
  }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Regional Comparison (Six Supported States)
          </h3>
          <p className="text-xs text-slate-500">
            Distribution of filtered demonstration records across supported Indian hill states
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 self-start sm:self-auto">
          Demonstration Data
        </span>
      </div>

      <div className="w-full h-64 mt-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={regionalData} margin={{ top: 10, right: 12, left: -12, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="state"
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickLine={false}
              interval={0}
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
              formatter={(value, _name, item) => [
                `${value} events`,
                item?.payload?.fullState || 'State',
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
                  Demonstration Events per State
                </span>
              )}
            />
            <Bar
              dataKey="events"
              name="events"
              fill="#e11d48"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
