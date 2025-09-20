import React from 'react';
import { Cloud, Bell, User, Search } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

const Header = () => {
  const { selectedLocation, currentWeather, loading } = useWeather();

  return (
    <header className="bg-surface border-b border-border p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Cloud className="h-8 w-8 text-primary" />
            <h1 className="text-xl md:text-2xl font-bold text-textPrimary">AetherFlow</h1>
          </div>
          <div className="hidden md:block text-sm text-textSecondary">
            Predictive Weather Insights
          </div>
        </div>
        
        <div className="flex items-center gap-3 md:gap-4">
          {/* Search Bar */}
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textSecondary" />
            <input
              type="text"
              placeholder="Search location..."
              className="w-full sm:w-64 pl-10 pr-4 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary placeholder-textSecondary focus:outline-none focus:border-primary"
            />
          </div>
          
          {/* Current Weather Info */}
          {currentWeather && !loading && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-2 bg-surfaceLight rounded-md">
              <div className="text-sm">
                <div className="text-textPrimary font-medium">{selectedLocation.name}</div>
                <div className="text-textSecondary">{Math.round(currentWeather.main.temp)}°C</div>
              </div>
            </div>
          )}
          
          {/* Notifications */}
          <button className="relative p-2 bg-surfaceLight rounded-md hover:bg-border transition-colors">
            <Bell className="h-5 w-5 text-textSecondary" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full"></span>
          </button>
          
          {/* User Menu */}
          <button className="p-2 bg-surfaceLight rounded-md hover:bg-border transition-colors">
            <User className="h-5 w-5 text-textSecondary" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;