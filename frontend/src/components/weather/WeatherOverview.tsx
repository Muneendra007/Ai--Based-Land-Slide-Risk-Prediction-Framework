import React from 'react';
import { Thermometer, Droplets, CloudRain, Waves, Wind } from 'lucide-react';
import type { RegionWeatherProfile } from '../../data/weatherData';

interface WeatherOverviewProps {
  profile: RegionWeatherProfile;
}

export const WeatherOverview: React.FC<WeatherOverviewProps> = ({ profile }) => {
  const { currentSummary } = profile;

  const cards = [
    {
      title: 'Temperature',
      value: `${currentSummary.temperatureC.toFixed(1)} °C`,
      subtitle: `${currentSummary.condition} · Wind ${currentSummary.windSpeedKmh} km/h`,
      icon: Thermometer,
      iconStyle: 'bg-amber-50 text-amber-600',
      badge: 'Demo Value',
    },
    {
      title: 'Relative Humidity',
      value: `${currentSummary.humidityPct}%`,
      subtitle: 'Atmospheric moisture (demonstration)',
      icon: Droplets,
      iconStyle: 'bg-sky-50 text-sky-600',
      badge: 'Demo Value',
    },
    {
      title: 'Daily Rainfall',
      value: `${currentSummary.dailyRainfallMm.toFixed(1)} mm`,
      subtitle: '24-hour illustrative precipitation',
      icon: CloudRain,
      iconStyle: 'bg-blue-50 text-blue-600',
      badge: 'Demo Value',
    },
    {
      title: '7-Day Accumulated',
      value: `${currentSummary.sevenDayAccumulatedMm.toFixed(1)} mm`,
      subtitle: 'Rolling 7-day demonstration total',
      icon: Waves,
      iconStyle: 'bg-indigo-50 text-indigo-600',
      badge: 'Demo Value',
    },
  ];

  return (
    <div className="space-y-3">
      {/* Condition & Wind Context Strip */}
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-semibold text-slate-900">
            {profile.state} ({profile.regionName})
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-slate-600">
            Condition: <strong className="text-slate-800">{currentSummary.condition}</strong>
          </span>
          <span className="text-slate-300">|</span>
          <span className="inline-flex items-center gap-1 text-slate-600">
            <Wind className="h-3.5 w-3.5 text-slate-400" />
            Wind Speed: <strong className="text-slate-800">{currentSummary.windSpeedKmh} km/h</strong>
          </span>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
          Illustrative Weather Summary — Not Live Observations
        </span>
      </div>

      {/* 4 Overview Cards */}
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

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                  {card.value}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border bg-slate-50 text-slate-600 border-slate-200">
                  {card.badge}
                </span>
              </div>

              <p className="mt-1 text-xs text-slate-500 truncate">{card.subtitle}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
