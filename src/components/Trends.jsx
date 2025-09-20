import React, { useState } from 'react'
import { TrendingUp, TrendingDown, Calendar, Filter } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Trends = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [selectedMetric, setSelectedMetric] = useState('temperature')

  // Mock historical data
  const temperatureData = [
    { period: 'Jan', value: 15, historical: 12 },
    { period: 'Feb', value: 17, historical: 14 },
    { period: 'Mar', value: 19, historical: 16 },
    { period: 'Apr', value: 22, historical: 19 },
    { period: 'May', value: 25, historical: 22 },
    { period: 'Jun', value: 28, historical: 25 },
    { period: 'Jul', value: 31, historical: 28 },
    { period: 'Aug', value: 30, historical: 27 },
    { period: 'Sep', value: 27, historical: 24 },
    { period: 'Oct', value: 23, historical: 20 },
    { period: 'Nov', value: 19, historical: 16 },
    { period: 'Dec', value: 16, historical: 13 }
  ]

  const precipitationData = [
    { period: 'Jan', value: 85, historical: 90 },
    { period: 'Feb', value: 70, historical: 75 },
    { period: 'Mar', value: 65, historical: 70 },
    { period: 'Apr', value: 40, historical: 45 },
    { period: 'May', value: 20, historical: 25 },
    { period: 'Jun', value: 5, historical: 10 },
    { period: 'Jul', value: 2, historical: 5 },
    { period: 'Aug', value: 3, historical: 8 },
    { period: 'Sep', value: 15, historical: 20 },
    { period: 'Oct', value: 55, historical: 60 },
    { period: 'Nov', value: 75, historical: 80 },
    { period: 'Dec', value: 90, historical: 95 }
  ]

  const getCurrentData = () => {
    return selectedMetric === 'temperature' ? temperatureData : precipitationData
  }

  const getUnit = () => {
    return selectedMetric === 'temperature' ? '°C' : 'mm'
  }

  const trends = [
    {
      title: 'Temperature Trend',
      value: '+2.3°C',
      change: '+5.2%',
      direction: 'up',
      description: 'Above historical average'
    },
    {
      title: 'Precipitation',
      value: '-15mm',
      change: '-12.8%',
      direction: 'down',
      description: 'Below historical average'
    },
    {
      title: 'Humidity',
      value: '68%',
      change: '+3.1%',
      direction: 'up',
      description: 'Slightly above normal'
    },
    {
      title: 'Wind Speed',
      value: '14 km/h',
      change: '-2.4%',
      direction: 'down',
      description: 'Within normal range'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Climate Trends</h1>
          <p className="text-textSecondary mt-1">
            Long-term weather pattern analysis and seasonal insights
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <Filter className="w-4 h-4 text-textSecondary" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="bg-surface border border-border rounded-md px-3 py-2 text-textPrimary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trends.map((trend, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-textSecondary">{trend.title}</h3>
              {trend.direction === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-400" />
              )}
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-textPrimary">{trend.value}</div>
              <div className={`text-sm ${
                trend.direction === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {trend.change} vs last period
              </div>
              <p className="text-xs text-textSecondary">{trend.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-textPrimary">Historical Comparison</h3>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="bg-bg border border-border rounded-md px-3 py-2 text-textPrimary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="temperature">Temperature</option>
              <option value="precipitation">Precipitation</option>
            </select>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={getCurrentData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
                <XAxis 
                  dataKey="period" 
                  stroke="hsl(210, 20%, 70%)" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="hsl(210, 20%, 70%)" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(210, 20%, 12%)', 
                    border: '1px solid hsl(210, 20%, 20%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 20%, 95%)'
                  }}
                  formatter={(value, name) => [
                    `${value}${getUnit()}`, 
                    name === 'value' ? 'Current Year' : 'Historical Average'
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(130, 70%, 50%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(130, 70%, 50%)', strokeWidth: 0, r: 4 }}
                  name="value"
                />
                <Line 
                  type="monotone" 
                  dataKey="historical" 
                  stroke="hsl(210, 70%, 50%)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 0, r: 4 }}
                  name="historical"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-textPrimary mb-6">Seasonal Patterns</h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-bg rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-textPrimary">Spring Pattern</span>
                <span className="text-xs text-green-400">Emerging</span>
              </div>
              <p className="text-xs text-textSecondary">
                Temperatures rising earlier than usual. Expect warmer spring conditions.
              </p>
            </div>

            <div className="p-4 bg-bg rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-textPrimary">Rainfall Pattern</span>
                <span className="text-xs text-yellow-400">Shifting</span>
              </div>
              <p className="text-xs text-textSecondary">
                Precipitation patterns show a shift toward more intense but less frequent events.
              </p>
            </div>

            <div className="p-4 bg-bg rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-textPrimary">Wind Patterns</span>
                <span className="text-xs text-blue-400">Stable</span>
              </div>
              <p className="text-xs text-textSecondary">
                Wind patterns remain consistent with historical averages for this region.
              </p>
            </div>

            <div className="p-4 bg-bg rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-textPrimary">Micro-climate Effects</span>
                <span className="text-xs text-purple-400">Intensifying</span>
              </div>
              <p className="text-xs text-textSecondary">
                Urban heat island effects becoming more pronounced during summer months.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Trends