
'use client';
import { useState } from 'react';
import TaskCard from './TaskCard';
import { TaskData } from '@/src/types/next-auth';

interface ColumnProps {
  title: string;
  tasks: TaskData[];
  onTaskDrop: (taskId: string, newStatus: string) => void;
  onUpdateTask: (task: TaskData) => void;     
  onDeleteTask: (taskId: string) => void;
  onAddTask: () => void;
}

export default function Column({ title, tasks, onTaskDrop, onAddTask }: ColumnProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onTaskDrop(taskId, title); 
    }
  };

  return (
    <div
      className={`flex-1 p-4 rounded-lg ${
        isDraggingOver ? 'bg-gray-700' : 'bg-gray-800'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h2 className={`text-xl font-bold mb-4 ${
        title === 'Todo' ? 'text-green-400' :
        title === 'In Progress' ? 'text-orange-400' : 'text-purple-400'
      }`}>
        {title}
      </h2>
      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDragStart={(e, taskId) => {
              e.dataTransfer.setData('taskId', taskId);
            }}
            onDragEnd={() => {}}
          />
        ))}
      </div>
      <button
        onClick={onAddTask}
        className="mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium"
      >
        + Add Task
      </button>
    </div>
  );
}