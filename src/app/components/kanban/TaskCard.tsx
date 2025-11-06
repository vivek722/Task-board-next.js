
'use client';
import { TaskData } from '@/src/types/next-auth';
import { useState } from 'react';
import { getUSerData} from "../../Services/User-Service"
interface TaskCardProps {
  task: TaskData;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
}


export default async function TaskCard({ task, onDragStart, onDragEnd }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
 

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      className="bg-gray-800 p-4 rounded mb-2 cursor-move hover:bg-gray-700 transition"
    >
      <h3 className="font-semibold text-white">{task.title}</h3>
      <p className="text-sm text-gray-300 mt-1">{task.description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className={`text-xs px-2 py-1 rounded ${
          task.priority === 'High' ? 'bg-red-500' :
          task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
        }`}>
          {task.priority}
        </span>
        <span className="text-xs text-gray-400">Assigned to: {task.assignee}</span>
      </div>
      <button
        onClick={() => setIsEditing(true)}
        className="mt-2 text-xs text-blue-400 hover:text-blue-300"
      >
        Edit
      </button>
      {isEditing && (
        <div className="mt-2 p-2 bg-gray-900 rounded">
         <div style={{ display : 'flex'}}>
         <label className="w-half p-1 mb-1 bg-gray-800 text-white border border-gray-600">Task Title</label>
          <input
            placeholder='Enter Task Title'
            defaultValue={task.title}
            className="w-full p-1 mb-1 bg-gray-800 text-white border border-gray-600"
          />
          </div>
          <div style={{ display : 'flex'}}>
          <label className="w-half p-1 mb-1 bg-gray-800 text-white border border-gray-600">Task Description</label>
          <textarea
            placeholder='Enter Task description'
            defaultValue={task.description}
            className="w-full p-1 mb-1 bg-gray-800 text-white border border-gray-600"
          />
          </div>
          <div style={{ display : 'flex'}}>
          <label className="w-half p-1 mb-1 bg-gray-800 text-white border border-gray-600">Task Priority</label>
          <select id="TaskPriority" className="w-full p-1 mb-1 bg-gray-800 text-white border border-gray-600" >
            <option value="1">🔥 Priority 1 (Highest)</option>
            <option value="2">⚠️ Priority 2</option>
            <option value="3">⭐ Priority 3 (Normal)</option>
            <option value="4">🕓 Priority 4</option>
            <option value="5">💤 Priority 5 (Lowest)</option>
          </select>
          </div>
          <div style={{ display : 'flex'}}>
          <label className="w-half p-1 mb-1 bg-gray-800 text-white border border-gray-600">Task Assign To</label>
          <select id="assignUser" className="w-full p-1 mb-1 bg-gray-800 text-white border border-gray-600" >
            <option value="1">🔥 Priority 1 (Highest)</option>
            <option value="2">⚠️ Priority 2</option>
            <option value="3">⭐ Priority 3 (Normal)</option>
            <option value="4">🕓 Priority 4</option>
            <option value="5">💤 Priority 5 (Lowest)</option>
          </select>
          </div>
          <div style={{ display : 'flex'}}>
            <label className="w-half p-1 mb-1 bg-gray-800 text-white border border-gray-600">Task Status</label>
            <input type="status" defaultValue={task.status} disabled  className="w-full p-1 mb-1 bg-gray-800 text-white border border-gray-600"/>
          </div>
          <button className="px-2 py-1 bg-green-600 text-white text-xs rounded">Save</button>
          <button
            onClick={() => setIsEditing(false)}
            className="ml-1 px-2 py-1 bg-gray-600 text-white text-xs rounded"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}