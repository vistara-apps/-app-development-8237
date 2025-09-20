import React from 'react'
import WeatherMap from './WeatherMap'
import WeatherChart from './WeatherChart'
import CurrentWeather from './CurrentWeather'
import ForecastCard from './ForecastCard'
import AlertBanner from './AlertBanner'
import { useWeather } from '../context/WeatherContext'
import { useUser } from '../context/UserContext'

const Dashboard = () => {
  const { weatherData, loading } = useWeather()
  const { alerts } = useUser()

  const activeAlerts = alerts.filter(alert => alert.isActive)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Weather Dashboard</h1>
          <p className="text-textSecondary mt-1">
            Predictive insights for {weatherData.current.location}
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-accent/20 text-accent rounded-full">
            Pro Plan
          </span>
        </div>
      </div>

      {activeAlerts.length > 0 && (
        <div className="space-y-3">
          {activeAlerts.map(alert => (
            <AlertBanner key={alert.id} alert={alert} />
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeatherMap />
        </div>
        <div>
          <CurrentWeather data={weatherData.current} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeatherChart 
          title="Hourly Forecast" 
          data={weatherData.hourly}
          type="temperature"
        />
        <WeatherChart 
          title="Precipitation Probability" 
          data={weatherData.hourly}
          type="precipitation"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {weatherData.forecast.map((day, index) => (
          <ForecastCard key={index} forecast={day} />
        ))}
      </div>
    </div>
  )
}

export default Dashboard