import React from 'react';
import { Clock, Cloud, Sun, CloudRain } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

const HourlyForecast = () => {
  const { forecast } = useWeather();

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'Rain': return CloudRain;
      case 'Clouds': return Cloud;
      case 'Clear': return Sun;
      default: return Sun;
    }
  };

  const hourlyData = forecast?.list?.slice(0, 8) || [];

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-textPrimary">Hourly Forecast</h3>
      </div>

      <div className="space-y-4">
        {hourlyData.map((hour, index) => {
          const Icon = getWeatherIcon(hour.weather[0].main);
          const time = new Date(hour.dt * 1000).toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            hour12: true 
          });

          return (
            <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
              <div className="flex items-center gap-3">
                <div className="text-sm text-textSecondary w-12">{time}</div>
                <Icon className="h-4 w-4 text-blue-400" />
                <div className="text-sm text-textSecondary">{hour.weather[0].main}</div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="text-textPrimary font-medium">
                  {Math.round(hour.main.temp)}°
                </div>
                <div className="text-textSecondary text-xs">
                  {Math.round(hour.pop * 100)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-surfaceLight rounded-lg">
        <div className="text-sm text-textSecondary mb-2">24-Hour Summary</div>
        <div className="text-xs text-textSecondary">
          Partly cloudy with occasional clear spells. Light winds from the southwest.
          Temperature ranging from 18°C to 24°C.
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;