import React from 'react';
import WeatherMap from './WeatherMap';
import WeatherCards from './WeatherCards';
import HourlyForecast from './HourlyForecast';
import WeatherChart from './WeatherChart';
import { useWeather } from '../context/WeatherContext';

const Dashboard = () => {
  const { loading, error } = useWeather();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-textSecondary">Loading weather data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-400">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <WeatherCards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Map */}
        <div className="lg:col-span-2">
          <WeatherMap />
        </div>

        {/* Hourly Forecast */}
        <div className="lg:col-span-1">
          <HourlyForecast />
        </div>
      </div>

      {/* Weather Chart */}
      <WeatherChart />
    </div>
  );
};

export default Dashboard;