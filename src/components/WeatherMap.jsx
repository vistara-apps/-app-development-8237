import React from 'react';
import { MapPin, Zap, Cloud, Sun } from 'lucide-react';

const WeatherMap = () => {
  // Mock world map with weather indicators
  const weatherPoints = [
    { id: 1, x: '20%', y: '30%', type: 'storm', intensity: 'high' },
    { id: 2, x: '45%', y: '25%', type: 'clear', intensity: 'low' },
    { id: 3, x: '70%', y: '40%', type: 'cloudy', intensity: 'medium' },
    { id: 4, x: '15%', y: '60%', type: 'storm', intensity: 'medium' },
    { id: 5, x: '85%', y: '20%', type: 'clear', intensity: 'low' },
  ];

  const getWeatherIcon = (type) => {
    switch (type) {
      case 'storm': return Zap;
      case 'cloudy': return Cloud;
      case 'clear': return Sun;
      default: return Sun;
    }
  };

  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-textPrimary">Global Weather Map</h3>
        <div className="flex items-center gap-2 text-sm text-textSecondary">
          <MapPin className="h-4 w-4" />
          <span>Real-time conditions</span>
        </div>
      </div>

      {/* World Map Container */}
      <div className="relative bg-gradient-to-br from-blue-900/20 to-blue-700/20 rounded-lg h-64 md:h-80 overflow-hidden">
        {/* Continents (simplified shapes) */}
        <div className="absolute inset-0">
          <svg viewBox="0 0 400 200" className="w-full h-full opacity-60">
            {/* North America */}
            <path d="M50 40 L120 35 L110 80 L60 85 Z" fill="rgba(34, 197, 94, 0.3)" />
            {/* Europe */}
            <path d="M140 30 L180 25 L175 60 L145 65 Z" fill="rgba(34, 197, 94, 0.3)" />
            {/* Asia */}
            <path d="M180 20 L320 25 L310 90 L185 85 Z" fill="rgba(34, 197, 94, 0.3)" />
            {/* Africa */}
            <path d="M140 60 L200 65 L190 140 L150 135 Z" fill="rgba(34, 197, 94, 0.3)" />
            {/* South America */}
            <path d="M70 90 L110 95 L100 160 L80 155 Z" fill="rgba(34, 197, 94, 0.3)" />
            {/* Australia */}
            <path d="M270 140 L320 145 L315 165 L275 160 Z" fill="rgba(34, 197, 94, 0.3)" />
          </svg>
        </div>

        {/* Weather Points */}
        {weatherPoints.map((point) => {
          const Icon = getWeatherIcon(point.type);
          const colorClass = getIntensityColor(point.intensity);
          
          return (
            <div
              key={point.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
              style={{ left: point.x, top: point.y }}
            >
              <div className={`p-2 rounded-full bg-surface/80 border border-border ${colorClass}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-surface/90 rounded-lg p-3 border border-border">
          <div className="text-xs text-textSecondary mb-2">Weather Intensity</div>
          <div className="flex gap-3 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <span className="text-textSecondary">Low</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
              <span className="text-textSecondary">Med</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-400"></div>
              <span className="text-textSecondary">High</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherMap;