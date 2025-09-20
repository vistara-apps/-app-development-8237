import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useWeather } from '../context/WeatherContext';

const WeatherChart = () => {
  const { forecast } = useWeather();

  // Process forecast data for charts
  const chartData = forecast?.list?.slice(0, 24).map((item, index) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric' }),
    temperature: Math.round(item.main.temp),
    humidity: item.main.humidity,
    precipitation: Math.round(item.pop * 100),
    windSpeed: Math.round(item.wind.speed * 10) / 10
  })) || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Temperature Chart */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Temperature Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis 
                dataKey="time" 
                stroke="rgba(255, 255, 255, 0.6)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255, 255, 255, 0.6)"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(210, 15%, 16%)',
                  border: '1px solid hsl(210, 15%, 20%)',
                  borderRadius: '8px',
                  color: 'hsl(210, 20%, 95%)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="temperature" 
                stroke="hsl(210, 70%, 50%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 0, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Precipitation Chart */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Precipitation Chance</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis 
                dataKey="time" 
                stroke="rgba(255, 255, 255, 0.6)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255, 255, 255, 0.6)"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(210, 15%, 16%)',
                  border: '1px solid hsl(210, 15%, 20%)',
                  borderRadius: '8px',
                  color: 'hsl(210, 20%, 95%)'
                }}
              />
              <Bar 
                dataKey="precipitation" 
                fill="hsl(130, 70%, 50%)"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WeatherChart;