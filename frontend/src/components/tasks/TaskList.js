import React, { useState, useEffect } from 'react';
import { tasksService } from '../../services/tasksService';

const TaskList = ({ projectId, filters = {} }) => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTasks();
  }, [projectId, filters]);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const response = await tasksService.getTasks({ project: projectId, ...filters });
      if (response.success) {
        setTasks(response.data);
      } else {
        setError('Failed to load tasks');
      }
    } catch (err) {
      setError('Network error while loading tasks');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>;
  }

  if (error) {
    return <div className="text-red-600 text-center">{error}</div>;
  }

  return (
    <div className="space-y-4">
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className="bg-white p-4 rounded-lg shadow border">
            <h4 className="font-medium text-gray-900">{task.title}</h4>
            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
            <div className="flex justify-between items-center mt-3 text-sm">
              <span className={`px-2 py-1 rounded text-xs ${
                task.priority === 'High' ? 'bg-red-100 text-red-800' :
                task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                {task.priority}
              </span>
              <span className="text-gray-500">{task.status}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
