import React from 'react';
import { History, MapPin, Calendar, Flame } from 'lucide-react';
import type { HistoricalLandslideEvent } from '../../data/historicalData';

interface HistoricalOverviewProps {
  events: HistoricalLandslideEvent[];
  selectedYear: string;
}

export const HistoricalOverview: React.FC<HistoricalOverviewProps> = ({
  events,
  selectedYear,
}) => {
  const totalEvents = events.length;
  const affectedStatesCount = new Set(events.map((e) => e.state)).size;

  const yearToDisplay = selectedYear !== 'All' ? Number(selectedYear) : 2025;
  const eventsInYear = events.filter((e) => e.year === yearToDisplay).length;

  // Compute most frequently affected state(s) in the filtered dataset
  const countsByState = new Map<string, number>();
  events.forEach((e) => {
    countsByState.set(e.state, (countsByState.get(e.state) ?? 0) + 1);
  });

  let maxStateCount = 0;
  countsByState.forEach((count) => {
    if (count > maxStateCount) maxStateCount = count;
  });

  const topStates: string[] = [];
  countsByState.forEach((count, state) => {
    if (count === maxStateCount && maxStateCount > 0) {
      topStates.push(state);
    }
  });

  let topRegionValue = 'N/A';
  let topRegionSubtitle = 'No matching demonstration events';
  if (topStates.length === 1) {
    topRegionValue = topStates[0];
    topRegionSubtitle = `${maxStateCount} demonstration event${maxStateCount === 1 ? '' : 's'}`;
  } else if (topStates.length > 1) {
    topRegionValue = `${topStates[0]} (+${topStates.length - 1} tied)`;
    topRegionSubtitle = `${maxStateCount} events each: ${topStates.join(', ')}`;
  }

  const yearCardTitle =
    selectedYear !== 'All'
      ? `Events in ${selectedYear}`
      : `Events in ${yearToDisplay} (Latest)`;

  const yearCardSubtitle =
    eventsInYear === 0
      ? `No ${yearToDisplay} demonstration records in selection`
      : selectedYear !== 'All'
      ? `Filtered to year ${selectedYear}`
      : 'Most recent year in demo catalog';

  const cards = [
    {
      title: 'Total Historical Events',
      value: totalEvents,
      subtitle: 'Matching illustrative demonstration records',
      icon: History,
      iconStyle: 'bg-slate-100 text-slate-700',
      badge: 'Demo Archive',
      badgeStyle: 'bg-slate-50 text-slate-600 border-slate-200',
    },
    {
      title: 'Affected States',
      value: `${affectedStatesCount} / 6`,
      subtitle: 'Across supported hill states',
      icon: MapPin,
      iconStyle: 'bg-sky-50 text-sky-600',
      badge: '6-State Scope',
      badgeStyle: 'bg-slate-50 text-slate-600 border-slate-200',
    },
    {
      title: yearCardTitle,
      value: eventsInYear === 0 ? 'None (0)' : eventsInYear,
      subtitle: yearCardSubtitle,
      icon: Calendar,
      iconStyle: 'bg-indigo-50 text-indigo-600',
      badge: eventsInYear === 0 ? `No ${yearToDisplay} Records` : 'Annual Count',
      badgeStyle:
        eventsInYear === 0
          ? 'bg-amber-50 text-amber-800 border-amber-200'
          : 'bg-slate-50 text-slate-600 border-slate-200',
    },
    {
      title: 'Most Affected Region',
      value: topRegionValue,
      subtitle: topRegionSubtitle,
      icon: Flame,
      iconStyle: 'bg-amber-50 text-amber-600',
      badge: 'Demo Peak',
      badgeStyle: 'bg-slate-50 text-slate-600 border-slate-200',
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
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 truncate">
                {card.value}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border shrink-0 ${card.badgeStyle}`}
              >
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
