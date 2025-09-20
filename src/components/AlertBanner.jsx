import React from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AlertBanner = ({ alert }) => {
  const { updateAlert } = useUser()

  const handleDismiss = () => {
    updateAlert(alert.id, { isActive: false })
  }

  return (
    <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4 flex items-start space-x-3">
      <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
      <div className="flex-1">
        <h4 className="font-medium text-textPrimary">Weather Alert</h4>
        <p className="text-sm text-textSecondary mt-1">{alert.message}</p>
      </div>
      <button
        onClick={handleDismiss}
        className="text-textSecondary hover:text-textPrimary transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

export default AlertBanner