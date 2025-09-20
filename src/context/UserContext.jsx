import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user-1',
    email: 'user@example.com',
    subscriptionTier: 'Pro',
    savedLocations: [
      { id: 1, name: 'San Francisco, CA', lat: 37.7749, lng: -122.4194 },
      { id: 2, name: 'New York, NY', lat: 40.7128, lng: -74.0060 }
    ]
  })

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      locationId: 1,
      weatherCondition: 'Rain',
      threshold: 5,
      notificationType: 'email',
      isActive: true,
      message: 'Heavy rain expected tomorrow'
    }
  ])

  const [scheduledTasks, setScheduledTasks] = useState([
    {
      id: 1,
      taskName: 'Outdoor Event Setup',
      description: 'Setup for farmers market',
      preferredTimeSlots: ['morning'],
      weatherSensitivityLevel: 'high',
      locationId: 1,
      date: '2024-01-15'
    }
  ])

  const addAlert = (alert) => {
    setAlerts(prev => [...prev, { ...alert, id: Date.now() }])
  }

  const updateAlert = (id, updates) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, ...updates } : alert
    ))
  }

  const deleteAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const addScheduledTask = (task) => {
    setScheduledTasks(prev => [...prev, { ...task, id: Date.now() }])
  }

  const value = {
    user,
    alerts,
    scheduledTasks,
    addAlert,
    updateAlert,
    deleteAlert,
    addScheduledTask
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}