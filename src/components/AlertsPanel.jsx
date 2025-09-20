import React, { useState } from 'react';
import { Bell, Plus, Trash2, AlertTriangle, CheckCircle, Settings } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

const AlertsPanel = () => {
  const { alerts, addAlert, removeAlert, selectedLocation } = useWeather();
  const [showAddAlert, setShowAddAlert] = useState(false);
  const [newAlert, setNewAlert] = useState({
    name: '',
    weatherCondition: 'rain',
    threshold: '',
    notificationType: 'email'
  });

  const handleAddAlert = () => {
    if (newAlert.name.trim() && newAlert.threshold) {
      addAlert({
        ...newAlert,
        locationId: selectedLocation.name
      });
      setNewAlert({
        name: '',
        weatherCondition: 'rain',
        threshold: '',
        notificationType: 'email'
      });
      setShowAddAlert(false);
    }
  };

  const weatherConditions = [
    { value: 'rain', label: 'Rain', unit: 'mm/hr' },
    { value: 'temperature', label: 'Temperature', unit: '°C' },
    { value: 'wind', label: 'Wind Speed', unit: 'm/s' },
    { value: 'humidity', label: 'Humidity', unit: '%' }
  ];

  // Mock active alerts based on current conditions
  const activeAlerts = [
    {
      id: 'active-1',
      type: 'warning',
      title: 'Heavy Rain Expected',
      description: 'Rainfall expected to exceed 10mm/hr starting tomorrow at 2 PM',
      time: '2 hours ago',
      severity: 'medium'
    },
    {
      id: 'active-2',
      type: 'info',
      title: 'Temperature Drop',
      description: 'Temperature will drop below 5°C tonight',
      time: '5 hours ago',
      severity: 'low'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Weather Alerts</h2>
          <p className="text-textSecondary">Proactive notifications for weather events</p>
        </div>
        <button
          onClick={() => setShowAddAlert(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Alert
        </button>
      </div>

      {/* Add Alert Modal */}
      {showAddAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md border border-border">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Alert</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-textSecondary mb-2">Alert Name</label>
                <input
                  type="text"
                  value={newAlert.name}
                  onChange={(e) => setNewAlert({ ...newAlert, name: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
                  placeholder="e.g., Heavy Rain Alert"
                />
              </div>
              
              <div>
                <label className="block text-sm text-textSecondary mb-2">Weather Condition</label>
                <select
                  value={newAlert.weatherCondition}
                  onChange={(e) => setNewAlert({ ...newAlert, weatherCondition: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
                >
                  {weatherConditions.map(condition => (
                    <option key={condition.value} value={condition.value}>
                      {condition.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm text-textSecondary mb-2">
                  Threshold ({weatherConditions.find(c => c.value === newAlert.weatherCondition)?.unit})
                </label>
                <input
                  type="number"
                  value={newAlert.threshold}
                  onChange={(e) => setNewAlert({ ...newAlert, threshold: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
                  placeholder="Enter threshold value"
                />
              </div>
              
              <div>
                <label className="block text-sm text-textSecondary mb-2">Notification Type</label>
                <select
                  value={newAlert.notificationType}
                  onChange={(e) => setNewAlert({ ...newAlert, notificationType: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
                >
                  <option value="email">Email</option>
                  <option value="push">Push Notification</option>
                  <option value="both">Email + Push</option>
                </select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddAlert(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-md text-textSecondary hover:bg-surfaceLight transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddAlert}
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                >
                  Create Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Alerts */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Active Alerts</h3>
        
        {activeAlerts.length === 0 ? (
          <div className="text-center py-8 text-textSecondary">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No active alerts</p>
            <p className="text-sm">All conditions are within normal ranges</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className="p-4 bg-surfaceLight rounded-lg border border-border">
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`h-5 w-5 mt-0.5 ${
                    alert.severity === 'high' ? 'text-red-400' :
                    alert.severity === 'medium' ? 'text-yellow-400' : 'text-blue-400'
                  }`} />
                  <div className="flex-1">
                    <h4 className="text-textPrimary font-medium">{alert.title}</h4>
                    <p className="text-textSecondary text-sm mt-1">{alert.description}</p>
                    <div className="text-xs text-textSecondary mt-2">{alert.time}</div>
                  </div>
                  <button className="text-textSecondary hover:text-textPrimary">
                    <Settings className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Configured Alerts */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Your Alert Rules</h3>
        
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-textSecondary">
            <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No alert rules configured</p>
            <p className="text-sm">Create your first alert to get notified about weather changes</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 bg-surfaceLight rounded-lg border border-border">
                <div>
                  <h4 className="text-textPrimary font-medium">{alert.name}</h4>
                  <p className="text-textSecondary text-sm">
                    {alert.weatherCondition} {alert.threshold > 0 ? 'above' : 'below'} {Math.abs(alert.threshold)}
                    {weatherConditions.find(c => c.value === alert.weatherCondition)?.unit}
                  </p>
                  <div className="text-xs text-textSecondary mt-1">
                    Location: {alert.locationId} • {alert.notificationType}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${alert.isActive ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                  <button
                    onClick={() => removeAlert(alert.id)}
                    className="p-2 text-textSecondary hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;