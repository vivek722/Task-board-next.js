
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import Column from '../../components/kanban/Column';
import { TaskData } from '../../../types/next-auth';

export default function Dashboard() {
  const { auth } = useAuth();
  const [tasks, setTasks] = useState<TaskData[]>([]); 
  const [filter, setFilter] = useState({
    assignee: '',
    priority: '',
    status: 'All Columns' as const,
  });

  // work static right now 
  const filteredTasks = tasks.filter((task) => {
    if (filter.status !== 'All Columns' && task.status !== filter.status) return false;
    if (filter.assignee && task.assignee !== filter.assignee) return false;
    if (filter.priority && task.priority !== filter.priority) return false;
    return true;
  });

  const handleTaskDrop = (taskId: string, newStatus: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, status: newStatus as any } : task
      )
    );
  };

  const handleAddTask = (column: 'Todo' | 'In Progress' | 'Done') => {
    const newTask: TaskData = {
      id: Date.now().toString(),
      title: '',
      description: '',
      status: column,
      assignee: '',
      creator: auth.user?.username ||'Unknown',
      priority: 'Medium',
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  const handleUpdateTask = (updatedTask: TaskData) => {
    setTasks(prev =>
      prev.map(task => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  if (!auth.isAuthenticated) {
    return <div className="p-6">Loading...</div>;
  }
  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
    
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Welcome, {auth.user?.username}!</h1>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-1">
            <label className="text-sm whitespace-nowrap">Assignee:</label>
            <select
              value={filter.assignee}
              onChange={e => setFilter({ ...filter, assignee: e.target.value })}
              className="bg-gray-800 text-white text-sm px-2 py-1 rounded"
            >
              <option value="">All</option>
              <option value={auth.user?.username}>{auth.user?.username}</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <label className="text-sm whitespace-nowrap">Priority:</label>
            <select
              value={filter.priority}
              onChange={e => setFilter({ ...filter, priority: e.target.value })}
              className="bg-gray-800 text-white text-sm px-2 py-1 rounded"
            >
              <option value="">All</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <button
            onClick={() => setFilter({ assignee: '', priority: '', status: 'All Columns' })}
            className="bg-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-600"
          >
            Clear
          </button>
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {(['Todo', 'In Progress', 'Done'] as const).map((status) => (
          <Column
            key={status}
            title={status}
            tasks={filteredTasks.filter(t => t.status === status)}
            onTaskDrop={handleTaskDrop}
            onAddTask={() => handleAddTask(status)}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        ))}
        <div className="w-64 flex-shrink-0"></div> {/* Spacer */}
      </div>
    </div>
  );
}