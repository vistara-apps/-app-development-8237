import React, { useState } from 'react'
import { Plus, Calendar, Clock, MapPin, AlertCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'
import ScheduleForm from './ScheduleForm'

const Scheduler = () => {
  const { scheduledTasks } = useUser()
  const [showForm, setShowForm] = useState(false)

  const getRecommendation = (task) => {
    // Mock weather-based scheduling recommendation
    const recommendations = [
      'Optimal conditions - Clear skies expected',
      'Caution - Light rain possible in afternoon',
      'Reschedule recommended - Heavy rain forecast',
      'Good conditions - Mild temperatures'
    ]
    return recommendations[Math.floor(Math.random() * recommendations.length)]
  }

  const getRecommendationColor = (recommendation) => {
    if (recommendation.includes('Optimal') || recommendation.includes('Good')) {
      return 'text-green-400 bg-green-500/20'
    } else if (recommendation.includes('Caution')) {
      return 'text-yellow-400 bg-yellow-500/20'
    } else {
      return 'text-red-400 bg-red-500/20'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Optimized Scheduler</h1>
          <p className="text-textSecondary mt-1">
            AI-powered scheduling recommendations based on weather forecasts
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Task</span>
        </button>
      </div>

      {showForm && (
        <ScheduleForm onClose={() => setShowForm(false)} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {scheduledTasks.map((task) => {
          const recommendation = getRecommendation(task)
          const colorClass = getRecommendationColor(recommendation)
          
          return (
            <div key={task.id} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-textPrimary">{task.taskName}</h3>
                  <p className="text-sm text-textSecondary mt-1">{task.description}</p>
                </div>
                <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                  task.weatherSensitivityLevel === 'high' 
                    ? 'bg-red-500/20 text-red-400'
                    : task.weatherSensitivityLevel === 'medium'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-green-500/20 text-green-400'
                }`}>
                  {task.weatherSensitivityLevel} sensitivity
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-textSecondary">
                  <Calendar className="w-4 h-4" />
                  <span>{task.date}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm text-textSecondary">
                  <Clock className="w-4 h-4" />
                  <span>Preferred: {task.preferredTimeSlots.join(', ')}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm text-textSecondary">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>

                <div className={`flex items-start space-x-2 p-3 rounded-lg ${colorClass}`}>
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Weather Recommendation</p>
                    <p className="text-xs mt-1 opacity-90">{recommendation}</p>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button className="btn-primary text-sm px-3 py-1">
                    View Details
                  </button>
                  <button className="btn-secondary text-sm px-3 py-1">
                    Reschedule
                  </button>
                </div>
              </div>
            </div>
          )
        })}

        {scheduledTasks.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-textSecondary" />
            </div>
            <h3 className="text-lg font-medium text-textPrimary mb-2">No scheduled tasks</h3>
            <p className="text-textSecondary mb-4">
              Create your first weather-sensitive task to get AI-powered scheduling recommendations.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              Schedule Task
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Scheduler