import React, { useState } from 'react';
import { TrendingUp, Calendar, BarChart3, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const TrendAnalysis = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedMetric, setSelectedMetric] = useState('temperature');

  // Mock trend data
  const generateTrendData = (period, metric) => {
    const dataPoints = period === 'yearly' ? 12 : period === 'monthly' ? 30 : 7;
    const baseValue = metric === 'temperature' ? 20 : metric === 'humidity' ? 65 : 5;
    
    return Array.from({ length: dataPoints }, (_, i) => ({
      period: period === 'yearly' ? `Month ${i + 1}` : 
              period === 'monthly' ? `Day ${i + 1}` : 
              ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      value: baseValue + (Math.sin(i * 0.5) * 10) + (Math.random() * 5),
      average: baseValue + (Math.sin(i * 0.5) * 8),
      historical: baseValue + (Math.sin(i * 0.3) * 12) + 2
    }));
  };

  const trendData = generateTrendData(selectedPeriod, selectedMetric);

  const metrics = [
    { value: 'temperature', label: 'Temperature', unit: '°C' },
    { value: 'humidity', label: 'Humidity', unit: '%' },
    { value: 'precipitation', label: 'Precipitation', unit: 'mm' },
    { value: 'windSpeed', label: 'Wind Speed', unit: 'm/s' }
  ];

  const periods = [
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  const insights = [
    {
      title: 'Temperature Rising Trend',
      description: 'Average temperature has increased by 2.3°C compared to historical data',
      impact: 'Consider adjusting cooling systems and outdoor activity schedules',
      trend: 'up',
      value: '+2.3°C'
    },
    {
      title: 'Humidity Patterns Shifting',
      description: 'Humidity levels showing increased volatility in recent weeks',
      impact: 'Monitor equipment sensitive to moisture changes',
      trend: 'neutral',
      value: '±15%'
    },
    {
      title: 'Precipitation Decrease',
      description: 'Rainfall 30% below seasonal average',
      impact: 'Water conservation measures recommended',
      trend: 'down',
      value: '-30%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Trend Analysis</h2>
          <p className="text-textSecondary">Long-term climate patterns and insights</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-md text-textSecondary hover:bg-surfaceLight transition-colors">
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>

      {/* Controls */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm text-textSecondary mb-2">Time Period</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
            >
              {periods.map(period => (
                <option key={period.value} value={period.value}>
                  {period.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex-1">
            <label className="block text-sm text-textSecondary mb-2">Metric</label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
            >
              {metrics.map(metric => (
                <option key={metric.value} value={metric.value}>
                  {metric.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">
          {metrics.find(m => m.value === selectedMetric)?.label} Trend
        </h3>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis 
                dataKey="period" 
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
              <Area
                type="monotone"
                dataKey="historical"
                stackId="1"
                stroke="rgba(255, 255, 255, 0.3)"
                fill="rgba(255, 255, 255, 0.1)"
                name="Historical Average"
              />
              <Area
                type="monotone"
                dataKey="value"
                stackId="2"
                stroke="hsl(210, 70%, 50%)"
                fill="hsl(210, 70%, 50%)"
                fillOpacity={0.6}
                name="Current"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Key Insights</h3>
        
        <div className="grid gap-4">
          {insights.map((insight, index) => (
            <div key={index} className="p-4 bg-surfaceLight rounded-lg border border-border">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-textPrimary font-medium">{insight.title}</h4>
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  insight.trend === 'up' ? 'bg-red-500/20 text-red-400' :
                  insight.trend === 'down' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {insight.value}
                </div>
              </div>
              
              <p className="text-textSecondary text-sm mb-2">{insight.description}</p>
              <p className="text-textSecondary text-xs">{insight.impact}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-6 w-6 text-green-400" />
            <h3 className="text-lg font-semibold text-textPrimary">Trend Strength</h3>
          </div>
          <div className="text-2xl font-bold text-textPrimary mb-2">Strong</div>
          <div className="text-textSecondary text-sm">
            Clear directional pattern with 85% confidence
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-textPrimary">Seasonality</h3>
          </div>
          <div className="text-2xl font-bold text-textPrimary mb-2">Detected</div>
          <div className="text-textSecondary text-sm">
            Regular patterns every 30-45 days
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="h-6 w-6 text-purple-400" />
            <h3 className="text-lg font-semibold text-textPrimary">Variance</h3>
          </div>
          <div className="text-2xl font-bold text-textPrimary mb-2">Moderate</div>
          <div className="text-textSecondary text-sm">
            Within expected range for the season
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendAnalysis;