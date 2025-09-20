import React from 'react'
import { 
  LayoutDashboard, 
  Bell, 
  Calendar, 
  TrendingUp, 
  MapPin,
  Settings,
  User
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'scheduler', label: 'Scheduler', icon: Calendar },
    { id: 'trends', label: 'Trends', icon: TrendingUp },
  ]

  return (
    <div className="w-64 bg-surface border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-textPrimary">AetherFlow</h1>
            <p className="text-sm text-textSecondary">Weather Analytics</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors duration-200 ${
                    activeTab === item.id
                      ? 'bg-primary text-white'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surfaceHover'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 p-3 rounded-md bg-surfaceHover">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-textPrimary">Pro User</p>
            <p className="text-xs text-textSecondary">user@example.com</p>
          </div>
          <Settings className="w-4 h-4 text-textSecondary" />
        </div>
      </div>
    </div>
  )
}

export default Sidebar