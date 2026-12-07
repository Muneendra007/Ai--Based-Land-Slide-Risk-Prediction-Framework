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
import { Info } from 'lucide-react';
import type { HistoricalLandslideEvent } from '../../data/historicalData';

interface RainfallEventComparisonProps {
  events: HistoricalLandslideEvent[];
}

export const RainfallEventComparison: React.FC<RainfallEventComparisonProps> = ({
  events,
}) => {
  const eventsWithRainfall = events.filter((e) => e.rainfall24hMm !== null);
  const unavailableEvents = events.filter((e) => e.rainfall24hMm === null);

  const chartData = eventsWithRainfall.map((ev) => ({
    id: ev.id.replace('HIST-DEMO-', '#'),
    location: ev.location,
    state: ev.state,
    severity: ev.severity,
    rainfallMm: ev.rainfall24hMm as number,
  }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Rainfall &amp; Historical Event Records Comparison
          </h3>
          <p className="text-xs text-slate-500">
            Displays associated 24-hour demonstration rainfall where available ({eventsWithRainfall.length} with data, {unavailableEvents.length} unavailable)
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200 self-start sm:self-auto">
          Illustrative Only — No Causation Implied
        </span>
      </div>

      {chartData.length > 0 ? (
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -8, bottom: 12 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="id"
                tick={{ fontSize: 10, fill: '#64748b' }}
                tickLine={false}
              />
              <YAxis
                unit=" mm"
                tick={{ fontSize: 11, fill: '#64748b' }}
                tickLine={false}
                label={{
                  value: '24h Rainfall (mm)',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 16,
                  style: { fontSize: 11, fill: '#64748b' },
                }}
              />
              <Tooltip
                formatter={(value, _name, item) => [
                  `${value} mm (Demo)`,
                  `${item?.payload?.location} (${item?.payload?.state})`,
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
                    24h Rainfall Recorded in Demonstration Event (mm)
                  </span>
                )}
              />
              <Bar
                dataKey="rainfallMm"
                name="rainfallMm"
                fill="#0284c7"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
          No demonstration rainfall records are available for the currently filtered events.
        </div>
      )}

      {/* Unavailable rainfall records disclosure */}
      {unavailableEvents.length > 0 && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-700">
            Rainfall Unavailable ({unavailableEvents.length}):
          </span>
          {unavailableEvents.map((ev) => (
            <span
              key={ev.id}
              className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600"
            >
              {ev.id} ({ev.location}) — Unavailable
            </span>
          ))}
        </div>
      )}

      <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 flex items-start gap-2 text-[11px] text-slate-600">
        <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
        <span>
          Records without a corresponding rainfall measurement are explicitly marked <strong>Unavailable</strong> rather than interpolated. This chart presents paired demonstration attributes only and does not represent a statistical correlation or causal proof.
        </span>
      </div>
    </div>
  );
};
