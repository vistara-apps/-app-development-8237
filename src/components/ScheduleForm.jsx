import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useUser } from '../context/UserContext'

const ScheduleForm = ({ onClose }) => {
  const { addScheduledTask, user } = useUser()
  
  const [formData, setFormData] = useState({
    taskName: '',
    description: '',
    date: '',
    preferredTimeSlots: [],
    weatherSensitivityLevel: 'medium',
    locationId: user.savedLocations[0]?.id || 1
  })

  const timeSlots = ['morning', 'afternoon', 'evening']
  const sensitivityLevels = ['low', 'medium', 'high']

  const handleSubmit = (e) => {
    e.preventDefault()
    addScheduledTask(formData)
    onClose()
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleTimeSlotChange = (slot) => {
    setFormData(prev => ({
      ...prev,
      preferredTimeSlots: prev.preferredTimeSlots.includes(slot)
        ? prev.preferredTimeSlots.filter(s => s !== slot)
        : [...prev.preferredTimeSlots, slot]
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="card max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-textPrimary">Schedule Task</h2>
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
              Task Name
            </label>
            <input
              type="text"
              name="taskName"
              value={formData.taskName}
              onChange={handleChange}
              required
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Outdoor Event Setup"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Describe your task..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Preferred Time Slots
            </label>
            <div className="space-y-2">
              {timeSlots.map(slot => (
                <label key={slot} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.preferredTimeSlots.includes(slot)}
                    onChange={() => handleTimeSlotChange(slot)}
                    className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
                  />
                  <span className="ml-2 text-sm text-textSecondary capitalize">{slot}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Weather Sensitivity
            </label>
            <select
              name="weatherSensitivityLevel"
              value={formData.weatherSensitivityLevel}
              onChange={handleChange}
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {sensitivityLevels.map(level => (
                <option key={level} value={level} className="capitalize">
                  {level}
                </option>
              ))}
            </select>
          </div>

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
              Schedule Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ScheduleForm