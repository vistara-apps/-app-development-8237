import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchWeatherData, fetchForecastData } from '../services/weatherService';

const WeatherContext = createContext();

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};

export const WeatherProvider = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState({
    name: 'New York',
    lat: 40.7128,
    lon: -74.0060
  });
  const [alerts, setAlerts] = useState([]);
  const [scheduledTasks, setScheduledTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedLocation) {
      loadWeatherData();
    }
  }, [selectedLocation]);

  const loadWeatherData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchWeatherData(selectedLocation.lat, selectedLocation.lon),
        fetchForecastData(selectedLocation.lat, selectedLocation.lon)
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError('Failed to load weather data');
      console.error('Weather data error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addAlert = (alert) => {
    const newAlert = {
      ...alert,
      id: Date.now(),
      isActive: true,
      createdAt: new Date()
    };
    setAlerts(prev => [...prev, newAlert]);
  };

  const removeAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const addScheduledTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date()
    };
    setScheduledTasks(prev => [...prev, newTask]);
  };

  const removeScheduledTask = (taskId) => {
    setScheduledTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const value = {
    currentWeather,
    forecast,
    selectedLocation,
    setSelectedLocation,
    alerts,
    addAlert,
    removeAlert,
    scheduledTasks,
    addScheduledTask,
    removeScheduledTask,
    loading,
    error,
    loadWeatherData
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};