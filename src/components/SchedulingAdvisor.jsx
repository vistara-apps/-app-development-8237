import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, AlertTriangle, Plus } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';
import { generateOptimalTimeSlots } from '../services/weatherService';

const SchedulingAdvisor = () => {
  const { forecast, addScheduledTask, scheduledTasks } = useWeather();
  const [optimalSlots, setOptimalSlots] = useState([]);
  const [selectedTask, setSelectedTask] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    name: '',
    description: '',
    weatherSensitivity: 'medium',
    duration: 2
  });

  useEffect(() => {
    if (forecast) {
      const slots = generateOptimalTimeSlots(forecast, 'outdoor');
      setOptimalSlots(slots);
    }
  }, [forecast]);

  const handleAddTask = () => {
    if (newTask.name.trim()) {
      addScheduledTask({
        ...newTask,
        preferredTimeSlots: optimalSlots.slice(0, 3)
      });
      setNewTask({
        name: '',
        description: '',
        weatherSensitivity: 'medium',
        duration: 2
      });
      setShowAddTask(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 0.8) return 'text-green-400';
    if (score >= 0.6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreIcon = (score) => {
    if (score >= 0.8) return CheckCircle;
    return AlertTriangle;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Scheduling Advisor</h2>
          <p className="text-textSecondary">AI-powered recommendations for optimal timing</p>
        </div>
        <button
          onClick={() => setShowAddTask(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md border border-border">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Add New Task</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-textSecondary mb-2">Task Name</label>
                <input
                  type="text"
                  value={newTask.name}
                  onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
                  placeholder="e.g., Outdoor Photography Session"
                />
              </div>
              
              <div>
                <label className="block text-sm text-textSecondary mb-2">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary h-20 resize-none"
                  placeholder="Brief description of the task..."
                />
              </div>
              
              <div>
                <label className="block text-sm text-textSecondary mb-2">Weather Sensitivity</label>
                <select
                  value={newTask.weatherSensitivity}
                  onChange={(e) => setNewTask({ ...newTask, weatherSensitivity: e.target.value })}
                  className="w-full px-3 py-2 bg-surfaceLight border border-border rounded-md text-textPrimary focus:outline-none focus:border-primary"
                >
                  <option value="low">Low - Can proceed in most conditions</option>
                  <option value="medium">Medium - Affected by poor weather</option>
                  <option value="high">High - Requires ideal conditions</option>
                </select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddTask(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-md text-textSecondary hover:bg-surfaceLight transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddTask}
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                >
                  Add Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Optimal Time Slots */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Recommended Time Slots</h3>
        
        <div className="grid gap-4">
          {optimalSlots.slice(0, 6).map((slot, index) => {
            const ScoreIcon = getScoreIcon(slot.score);
            const scoreColor = getScoreColor(slot.score);
            
            return (
              <div key={index} className="flex items-center justify-between p-4 bg-surfaceLight rounded-lg border border-border">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <ScoreIcon className={`h-5 w-5 ${scoreColor}`} />
                    <div className={`text-sm font-medium ${scoreColor}`}>
                      {Math.round(slot.score * 100)}% optimal
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-textPrimary font-medium">
                      {slot.date.toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="text-textSecondary text-sm">
                      {slot.date.toLocaleTimeString('en-US', { 
                        hour: 'numeric', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-textPrimary">{slot.temp}°C</div>
                    <div className="text-textSecondary">Temp</div>
                  </div>
                  <div className="text-center">
                    <div className="text-textPrimary">{slot.humidity}%</div>
                    <div className="text-textSecondary">Humidity</div>
                  </div>
                  <div className="text-center">
                    <div className="text-textPrimary">{slot.windSpeed}m/s</div>
                    <div className="text-textSecondary">Wind</div>
                  </div>
                  <button className="px-3 py-1 bg-primary text-white rounded text-xs hover:bg-primary/90 transition-colors">
                    Schedule
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scheduled Tasks */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Your Scheduled Tasks</h3>
        
        {scheduledTasks.length === 0 ? (
          <div className="text-center py-8 text-textSecondary">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No tasks scheduled yet</p>
            <p className="text-sm">Add your first weather-sensitive task to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {scheduledTasks.map((task) => (
              <div key={task.id} className="p-4 bg-surfaceLight rounded-lg border border-border">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-textPrimary font-medium">{task.name}</h4>
                    <p className="text-textSecondary text-sm mt-1">{task.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-textSecondary">
                      <span>Sensitivity: {task.weatherSensitivity}</span>
                      <span>Duration: {task.duration}h</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-textSecondary" />
                    <span className="text-sm text-textSecondary">Scheduled</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchedulingAdvisor;