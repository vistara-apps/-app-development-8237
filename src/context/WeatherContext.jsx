import React, { createContext, useContext, useState, useEffect } from 'react'

const WeatherContext = createContext()

export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider')
  }
  return context
}

// Mock weather data for demo
const mockWeatherData = {
  current: {
    location: 'San Francisco, CA',
    temperature: 21,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    pressure: 1015,
    visibility: 10,
    uvIndex: 5,
    icon: '02d'
  },
  forecast: [
    { day: 'Mon', high: 23, low: 15, condition: 'Sunny', precipitation: 0 },
    { day: 'Tue', high: 25, low: 17, condition: 'Partly Cloudy', precipitation: 10 },
    { day: 'Wed', high: 22, low: 16, condition: 'Cloudy', precipitation: 30 },
    { day: 'Thu', high: 19, low: 13, condition: 'Rainy', precipitation: 80 },
    { day: 'Fri', high: 21, low: 14, condition: 'Partly Cloudy', precipitation: 20 },
    { day: 'Sat', high: 24, low: 18, condition: 'Sunny', precipitation: 5 },
    { day: 'Sun', high: 26, low: 19, condition: 'Sunny', precipitation: 0 }
  ],
  hourly: Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    temperature: 15 + Math.sin(i * Math.PI / 12) * 8 + Math.random() * 3,
    precipitation: Math.random() * 100,
    windSpeed: 5 + Math.random() * 15
  }))
}

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(mockWeatherData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchWeatherData = async (location) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setWeatherData(mockWeatherData)
    } catch (err) {
      setError('Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  const value = {
    weatherData,
    loading,
    error,
    fetchWeatherData
  }

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  )
}