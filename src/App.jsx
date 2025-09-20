import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Alerts from './components/Alerts'
import Scheduler from './components/Scheduler'
import Trends from './components/Trends'
import { WeatherProvider } from './context/WeatherContext'
import { UserProvider } from './context/UserContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'alerts':
        return <Alerts />
      case 'scheduler':
        return <Scheduler />
      case 'trends':
        return <Trends />
      default:
        return <Dashboard />
    }
  }

  return (
    <UserProvider>
      <WeatherProvider>
        <div className="flex h-screen bg-bg text-textPrimary overflow-hidden">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 overflow-auto">
            <div className="p-6">
              {renderContent()}
            </div>
          </main>
        </div>
      </WeatherProvider>
    </UserProvider>
  )
}

export default App