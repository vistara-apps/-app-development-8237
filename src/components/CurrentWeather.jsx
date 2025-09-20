import React from 'react'
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Gauge, 
  Eye, 
  Sun,
  CloudRain,
  Cloud,
  CloudSnow
} from 'lucide-react'

const CurrentWeather = ({ data }) => {
  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun className="w-12 h-12 text-yellow-500" />
      case 'partly cloudy':
        return <Cloud className="w-12 h-12 text-gray-400" />
      case 'cloudy':
        return <Cloud className="w-12 h-12 text-gray-500" />
      case 'rainy':
        return <CloudRain className="w-12 h-12 text-blue-500" />
      case 'snow':
        return <CloudSnow className="w-12 h-12 text-blue-200" />
      default:
        return <Sun className="w-12 h-12 text-yellow-500" />
    }
  }

  const weatherMetrics = [
    { 
      label: 'Humidity', 
      value: `${data.humidity}%`, 
      icon: Droplets,
      color: 'text-blue-400'
    },
    { 
      label: 'Wind Speed', 
      value: `${data.windSpeed} km/h`, 
      icon: Wind,
      color: 'text-green-400'
    },
    { 
      label: 'Pressure', 
      value: `${data.pressure} hPa`, 
      icon: Gauge,
      color: 'text-purple-400'
    },
    { 
      label: 'Visibility', 
      value: `${data.visibility} km`, 
      icon: Eye,
      color: 'text-orange-400'
    },
    { 
      label: 'UV Index', 
      value: data.uvIndex, 
      icon: Sun,
      color: 'text-yellow-400'
    }
  ]

  return (
    <div className="card p-6 space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-textPrimary mb-2">Current Weather</h3>
        <p className="text-sm text-textSecondary">{data.location}</p>
      </div>

      <div className="text-center space-y-4">
        <div className="flex justify-center">
          {getWeatherIcon(data.condition)}
        </div>
        <div>
          <div className="text-4xl font-bold text-textPrimary">{data.temperature}°C</div>
          <div className="text-textSecondary">{data.condition}</div>
        </div>
      </div>

      <div className="space-y-4">
        {weatherMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <span className="text-sm text-textSecondary">{metric.label}</span>
              </div>
              <span className="text-sm font-medium text-textPrimary">{metric.value}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CurrentWeather