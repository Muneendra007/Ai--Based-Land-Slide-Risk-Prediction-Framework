import React from 'react';
import type { RegionSummaryRecord, RiskLevel } from '../../data/types';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RegionalSummaryProps {
  records: RegionSummaryRecord[];
  onSelectRegion?: (regionId: string) => void;
  selectedRegionId?: string;
}

const getRiskBadgeClass = (level: RiskLevel): string => {
  switch (level) {
    case 'Critical':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'High':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'Moderate':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Low':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
};

export const RegionalSummary: React.FC<RegionalSummaryProps> = ({
  records,
  onSelectRegion,
  selectedRegionId,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Regional Risk Summary</h3>
          <p className="text-xs text-slate-500">
            Comparative demonstration records across monitored Indian hill states
          </p>
        </div>
        <Link
          to="/historical"
          className="text-xs text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 font-medium"
        >
          <span>Historical Analysis</span>
          <ExternalLink className="h-3 w-3" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
              <th className="pb-2.5 pt-1 px-3">Region / Cluster</th>
              <th className="pb-2.5 pt-1 px-3">State</th>
              <th className="pb-2.5 pt-1 px-3 text-center">Demo Locations</th>
              <th className="pb-2.5 pt-1 px-3 text-center">High / Critical</th>
              <th className="pb-2.5 pt-1 px-3 text-center">Active Alerts</th>
              <th className="pb-2.5 pt-1 px-3 text-right">Aggregate Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((r) => {
              const isSelected = selectedRegionId === r.regionId;
              return (
                <tr
                  key={r.regionId}
                  onClick={() => onSelectRegion?.(r.regionId)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'bg-rose-50/50' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="py-3 px-3 font-medium text-slate-900 flex items-center gap-1.5">
                    {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-rose-600"></span>}
                    {r.regionName}
                  </td>
                  <td className="py-3 px-3 text-slate-500">{r.state}</td>
                  <td className="py-3 px-3 text-center text-slate-700 font-medium">
                    {r.totalLocations}
                  </td>
                  <td className="py-3 px-3 text-center font-semibold text-rose-600">
                    {r.highRiskLocations}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold">
                      {r.activeAlerts}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${getRiskBadgeClass(
                        r.overallRisk
                      )}`}
                    >
                      {r.overallRisk}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
