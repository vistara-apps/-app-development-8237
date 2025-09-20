import React from 'react';
import { Thermometer, Droplets, Wind, Eye } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

const WeatherCards = () => {
  const { currentWeather } = useWeather();

  if (!currentWeather) return null;

  const cards = [
    {
      title: 'Temperature',
      value: `${Math.round(currentWeather.main.temp)}°C`,
      subtitle: `Feels like ${Math.round(currentWeather.main.feels_like)}°C`,
      icon: Thermometer,
      color: 'text-orange-400'
    },
    {
      title: 'Humidity',
      value: `${currentWeather.main.humidity}%`,
      subtitle: 'Relative humidity',
      icon: Droplets,
      color: 'text-blue-400'
    },
    {
      title: 'Wind Speed',
      value: `${currentWeather.wind.speed} m/s`,
      subtitle: `${currentWeather.wind.deg}° direction`,
      icon: Wind,
      color: 'text-green-400'
    },
    {
      title: 'Visibility',
      value: `${(currentWeather.visibility / 1000).toFixed(1)} km`,
      subtitle: 'Clear visibility',
      icon: Eye,
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-surface rounded-lg p-6 shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <Icon className={`h-6 w-6 ${card.color}`} />
              <div className="text-2xl font-bold text-textPrimary">{card.value}</div>
            </div>
            <div className="text-textSecondary text-sm mb-1">{card.title}</div>
            <div className="text-textSecondary text-xs">{card.subtitle}</div>
          </div>
        );
      })}
    </div>
  );
};

export default WeatherCards;