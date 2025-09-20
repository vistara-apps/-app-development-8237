import React from 'react'
import { Sun, Cloud, CloudRain, CloudSnow } from 'lucide-react'

const ForecastCard = ({ forecast }) => {
  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun className="w-6 h-6 text-yellow-500" />
      case 'partly cloudy':
        return <Cloud className="w-6 h-6 text-gray-400" />
      case 'cloudy':
        return <Cloud className="w-6 h-6 text-gray-500" />
      case 'rainy':
        return <CloudRain className="w-6 h-6 text-blue-500" />
      case 'snow':
        return <CloudSnow className="w-6 h-6 text-blue-200" />
      default:
        return <Sun className="w-6 h-6 text-yellow-500" />
    }
  }

  return (
    <div className="card p-4 text-center hover:bg-surfaceHover transition-colors duration-200">
      <div className="text-sm font-medium text-textSecondary mb-2">{forecast.day}</div>
      <div className="flex justify-center mb-3">
        {getWeatherIcon(forecast.condition)}
      </div>
      <div className="space-y-1">
        <div className="text-lg font-semibold text-textPrimary">{forecast.high}°</div>
        <div className="text-sm text-textSecondary">{forecast.low}°</div>
      </div>
      <div className="mt-2 text-xs text-blue-400">
        {forecast.precipitation}% rain
      </div>
    </div>
  )
}

export default ForecastCard