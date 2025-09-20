import React, { useState } from 'react'
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react'
import { useUser } from '../context/UserContext'
import AlertForm from './AlertForm'

const Alerts = () => {
  const { alerts, deleteAlert } = useUser()
  const [showForm, setShowForm] = useState(false)
  const [editingAlert, setEditingAlert] = useState(null)

  const handleEdit = (alert) => {
    setEditingAlert(alert)
    setShowForm(true)
  }

  const handleClose = () => {
    setShowForm(false)
    setEditingAlert(null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Weather Alerts</h1>
          <p className="text-textSecondary mt-1">
            Manage your weather notifications and thresholds
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Alert</span>
        </button>
      </div>

      {showForm && (
        <AlertForm 
          alert={editingAlert} 
          onClose={handleClose}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alerts.map((alert) => (
          <div key={alert.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-textSecondary">Location Alert</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEdit(alert)}
                  className="text-textSecondary hover:text-textPrimary transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteAlert(alert.id)}
                  className="text-textSecondary hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-textPrimary">{alert.weatherCondition} Alert</h3>
                <p className="text-sm text-textSecondary">
                  Threshold: {alert.threshold}mm/hr
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                  alert.isActive 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {alert.isActive ? 'Active' : 'Inactive'}
                </span>
                <span className="text-xs text-textSecondary capitalize">
                  Via {alert.notificationType}
                </span>
              </div>

              {alert.message && (
                <div className="mt-3 p-3 bg-bg rounded-lg">
                  <p className="text-sm text-textSecondary">{alert.message}</p>
                </div>
              )}
            </div>
          </div>
        ))}

        {alerts.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-textSecondary" />
            </div>
            <h3 className="text-lg font-medium text-textPrimary mb-2">No alerts configured</h3>
            <p className="text-textSecondary mb-4">
              Create your first weather alert to get notified about important conditions.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              Create Alert
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Alerts