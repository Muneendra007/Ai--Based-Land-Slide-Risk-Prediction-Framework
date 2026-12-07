import React from 'react';
import { MapPin } from 'lucide-react';
import type { RegionWeatherProfile } from '../../data/weatherData';

interface RegionSelectorProps {
  regions: RegionWeatherProfile[];
  selectedRegionId: string;
  onChangeRegion: (regionId: string) => void;
}

export const RegionSelector: React.FC<RegionSelectorProps> = ({
  regions,
  selectedRegionId,
  onChangeRegion,
}) => {
  return (
    <div className="flex items-center gap-2.5">
      <label
        htmlFor="weather-region-select"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 whitespace-nowrap"
      >
        <MapPin className="h-3.5 w-3.5 text-slate-500" />
        <span>Demo Region:</span>
      </label>
      <select
        id="weather-region-select"
        value={selectedRegionId}
        onChange={(e) => onChangeRegion(e.target.value)}
        className="text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-3 py-1.5 shadow-2xs hover:border-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
      >
        {regions.map((r) => (
          <option key={r.regionId} value={r.regionId}>
            {r.state} — {r.regionName}
          </option>
        ))}
      </select>
    </div>
  );
};
