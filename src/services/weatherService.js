import axios from 'axios';

// Using OpenWeatherMap API
const API_KEY = 'demo_key'; // In production, use environment variables
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// For demo purposes, we'll use mock data since we don't have a real API key
const mockWeatherData = {
  name: 'New York',
  weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
  main: {
    temp: 22,
    feels_like: 24,
    humidity: 65,
    pressure: 1013
  },
  wind: { speed: 3.5, deg: 240 },
  visibility: 10000,
  dt: Date.now() / 1000
};

const mockForecastData = {
  list: Array.from({ length: 40 }, (_, i) => ({
    dt: Date.now() / 1000 + (i * 3 * 3600), // 3-hour intervals
    main: {
      temp: 20 + Math.random() * 10,
      humidity: 60 + Math.random() * 20
    },
    weather: [{ 
      main: ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
      description: 'scattered clouds',
      icon: '02d'
    }],
    wind: { speed: 2 + Math.random() * 5 },
    pop: Math.random() * 0.5 // Probability of precipitation
  }))
};

export const fetchWeatherData = async (lat, lon) => {
  try {
    // In production, use real API call:
    // const response = await axios.get(`${BASE_URL}/weather`, {
    //   params: { lat, lon, appid: API_KEY, units: 'metric' }
    // });
    // return response.data;
    
    // For demo, return mock data
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return mockWeatherData;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

export const fetchForecastData = async (lat, lon) => {
  try {
    // In production, use real API call:
    // const response = await axios.get(`${BASE_URL}/forecast`, {
    //   params: { lat, lon, appid: API_KEY, units: 'metric' }
    // });
    // return response.data;
    
    // For demo, return mock data
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return mockForecastData;
  } catch (error) {
    console.error('Error fetching forecast data:', error);
    throw error;
  }
};

export const generateOptimalTimeSlots = (forecast, taskType) => {
  // Analyze forecast data to suggest optimal time slots
  const slots = [];
  const now = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    
    // Generate 3-4 time slots per day based on weather conditions
    const dailySlots = [
      { hour: 9, score: 0.8 + Math.random() * 0.2 },
      { hour: 13, score: 0.7 + Math.random() * 0.3 },
      { hour: 16, score: 0.6 + Math.random() * 0.4 }
    ].map(slot => ({
      date: new Date(date.setHours(slot.hour, 0, 0, 0)),
      score: slot.score,
      conditions: forecast?.list?.[i * 8]?.weather?.[0]?.main || 'Clear',
      temp: Math.round((forecast?.list?.[i * 8]?.main?.temp || 20) * 10) / 10,
      humidity: Math.round(forecast?.list?.[i * 8]?.main?.humidity || 65),
      windSpeed: Math.round((forecast?.list?.[i * 8]?.wind?.speed || 3) * 10) / 10
    }));
    
    slots.push(...dailySlots);
  }
  
  return slots.sort((a, b) => b.score - a.score).slice(0, 10);
};