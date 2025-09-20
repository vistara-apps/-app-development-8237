import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const WeatherChart = ({ title, data, type }) => {
  const formatHour = (hour) => {
    return hour === 0 ? '12 AM' : hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`
  }

  const chartData = data.map(item => ({
    hour: formatHour(item.hour),
    value: type === 'temperature' ? Math.round(item.temperature) : Math.round(item.precipitation),
    fullHour: item.hour
  })).filter((_, index) => index % 3 === 0) // Show every 3rd hour

  const renderChart = () => {
    if (type === 'precipitation') {
      return (
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
          <XAxis 
            dataKey="hour" 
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
            formatter={(value) => [`${value}%`, 'Precipitation']}
          />
          <Bar 
            dataKey="value" 
            fill="hsl(210, 70%, 50%)" 
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      )
    }

    return (
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
        <XAxis 
          dataKey="hour" 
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
          formatter={(value) => [`${value}°C`, 'Temperature']}
        />
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke="hsl(130, 70%, 50%)" 
          strokeWidth={2}
          dot={{ fill: 'hsl(130, 70%, 50%)', strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, stroke: 'hsl(130, 70%, 50%)', strokeWidth: 2, fill: 'hsl(210, 20%, 12%)' }}
        />
      </LineChart>
    )
  }

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-textPrimary mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default WeatherChart