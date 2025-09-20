import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AlertForm = ({ alert, onClose }) => {
  const { addAlert, updateAlert, user } = useUser()
  
  const [formData, setFormData] = useState({
    locationId: alert?.locationId || (user.savedLocations[0]?.id || 1),
    weatherCondition: alert?.weatherCondition || 'Rain',
    threshold: alert?.threshold || 5,
    notificationType: alert?.notificationType || 'email',
    isActive: alert?.isActive ?? true,
    message: alert?.message || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (alert) {
      updateAlert(alert.id, formData)
    } else {
      addAlert(formData)
    }
    
    onClose()
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="card max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-textPrimary">
            {alert ? 'Edit Alert' : 'Create Alert'}
          </h2>
          <button
            onClick={onClose}
            className="text-textSecondary hover:text-textPrimary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Location
            </label>
            <select
              name="locationId"
              value={formData.locationId}
              onChange={handleChange}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {user.savedLocations.map(location => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Weather Condition
            </label>
            <select
              name="weatherCondition"
              value={formData.weatherCondition}
              onChange={handleChange}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="Rain">Rain</option>
              <option value="Snow">Snow</option>
              <option value="Wind">Wind</option>
              <option value="Temperature">Temperature</option>
              <option value="Humidity">Humidity</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Threshold
            </label>
            <input
              type="number"
              name="threshold"
              value={formData.threshold}
              onChange={handleChange}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., 5 for 5mm/hr rain"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Notification Type
            </label>
            <select
              name="notificationType"
              value={formData.notificationType}
              onChange={handleChange}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="email">Email</option>
              <option value="push">Push Notification</option>
              <option value="sms">SMS</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Custom Message (Optional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Custom alert message..."
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
              className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
            />
            <label className="ml-2 text-sm text-textSecondary">
              Active alert
            </label>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              {alert ? 'Update' : 'Create'} Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AlertForm