import React from 'react';
import { MapPin } from 'lucide-react';
import {
  SIMULATION_SUPPORTED_STATES,
  type SimulationLocationDefault,
} from '../../data/simulationData';
import type { SupportedState } from '../../data/historicalData';

interface LocationSelectorProps {
  selectedState: SupportedState;
  selectedLocationId: string;
  locationsForState: SimulationLocationDefault[];
  onStateChange: (state: SupportedState) => void;
  onLocationChange: (locationId: string) => void;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  selectedState,
  selectedLocationId,
  locationsForState,
  onStateChange,
  onLocationChange,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <MapPin className="h-3.5 w-3.5 text-slate-500" />
          <span>1. Demonstration Location Selection</span>
        </div>
        <span className="text-[11px] text-slate-400">
          Loads default environmental baseline
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="sim-state-select"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1"
          >
            State
          </label>
          <select
            id="sim-state-select"
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value as SupportedState)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            {SIMULATION_SUPPORTED_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="sim-location-select"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1"
          >
            Demonstration Location
          </label>
          <select
            id="sim-location-select"
            value={selectedLocationId}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            {locationsForState.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} — {loc.district}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
