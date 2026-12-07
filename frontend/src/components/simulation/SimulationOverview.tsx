import React from 'react';
import { SlidersHorizontal, MapPin, Layers, FlaskConical } from 'lucide-react';
import type { SimulationRiskThresholds } from '../../data/simulationData';
import type { SupportedState } from '../../data/historicalData';

interface SimulationOverviewProps {
  selectedState: SupportedState;
  selectedLocationName: string;
  savedCount: number;
  thresholds: SimulationRiskThresholds;
}

export const SimulationOverview: React.FC<SimulationOverviewProps> = ({
  selectedState,
  selectedLocationName,
  savedCount,
  thresholds,
}) => {
  const cards = [
    {
      title: 'Selected Location',
      value: selectedState,
      subtitle: selectedLocationName,
      icon: MapPin,
      iconStyle: 'bg-slate-100 text-slate-700',
      badge: '6-State Demo',
    },
    {
      title: 'Saved Scenarios',
      value: savedCount,
      subtitle: 'In local session comparison & history',
      icon: Layers,
      iconStyle: 'bg-sky-50 text-sky-600',
      badge: 'Session Only',
    },
    {
      title: 'Estimation Method',
      value: 'Illustrative Formula',
      subtitle: 'Transparent weighted demo heuristic (not ML)',
      icon: FlaskConical,
      iconStyle: 'bg-amber-50 text-amber-600',
      badge: 'Demo Mode',
    },
    {
      title: 'Tier Cutoffs (0–100)',
      value: `${thresholds.moderateMin} / ${thresholds.highMin} / ${thresholds.criticalMin}`,
      subtitle: 'Moderate / High / Critical score thresholds',
      icon: SlidersHorizontal,
      iconStyle: 'bg-indigo-50 text-indigo-600',
      badge: 'Configurable',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {card.title}
              </span>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.iconStyle}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-2">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 truncate">
                {card.value}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border bg-slate-50 text-slate-600 border-slate-200 shrink-0">
                {card.badge}
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500 truncate" title={card.subtitle}>
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};
