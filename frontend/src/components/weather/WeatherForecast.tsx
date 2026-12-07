import React from 'react';
import {
  CloudRain,
  CloudLightning,
  CloudDrizzle,
  Cloud,
  Sun,
} from 'lucide-react';
import type { ForecastDay, WeatherConditionType } from '../../data/weatherData';

interface WeatherForecastProps {
  forecast: ForecastDay[];
  regionLabel: string;
}

const ConditionIcon: React.FC<{ condition: WeatherConditionType }> = ({ condition }) => {
  switch (condition) {
    case 'Thunderstorm':
      return <CloudLightning className="h-5 w-5 text-amber-600" />;
    case 'Heavy Rain':
    case 'Moderate Rain':
      return <CloudRain className="h-5 w-5 text-sky-600" />;
    case 'Light Showers':
      return <CloudDrizzle className="h-5 w-5 text-blue-500" />;
    case 'Overcast':
      return <Cloud className="h-5 w-5 text-slate-500" />;
    case 'Partly Cloudy':
      return <Sun className="h-5 w-5 text-amber-500" />;
  }
};

export const WeatherForecast: React.FC<WeatherForecastProps> = ({
  forecast,
  regionLabel,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              7-Day Illustrative Forecast ({regionLabel})
            </h3>
            <span className="text-[10px] font-semibold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded">
              Demo Forecast Only
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Demonstration 7-day weather outlook — not an operational meteorological forecast
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {forecast.map((day) => (
          <div
            key={day.date}
            className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 flex flex-col items-center text-center hover:bg-slate-50 transition-colors"
          >
            <span className="text-xs font-bold text-slate-800">{day.date}</span>
            <span className="text-[11px] text-slate-500 mb-2">{day.dayLabel}</span>

            <div className="h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-2 shadow-2xs">
              <ConditionIcon condition={day.condition} />
            </div>

            <span className="text-[11px] font-medium text-slate-700 leading-tight min-h-[28px] flex items-center">
              {day.condition}
            </span>

            <div className="mt-2 pt-2 border-t border-slate-200/80 w-full space-y-1">
              <div className="text-xs font-semibold text-sky-700">
                {day.expectedRainfallMm} mm
              </div>
              <div className="text-[11px] text-slate-500">
                {day.tempMinC}°C – {day.tempMaxC}°C
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
