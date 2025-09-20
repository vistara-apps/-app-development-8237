import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SchedulingAdvisor from './components/SchedulingAdvisor';
import AlertsPanel from './components/AlertsPanel';
import TrendAnalysis from './components/TrendAnalysis';
import { WeatherProvider } from './context/WeatherContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'scheduler':
        return <SchedulingAdvisor />;
      case 'alerts':
        return <AlertsPanel />;
      case 'trends':
        return <TrendAnalysis />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <WeatherProvider>
      <div className="min-h-screen bg-bg flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </WeatherProvider>
  );
}

export default App;