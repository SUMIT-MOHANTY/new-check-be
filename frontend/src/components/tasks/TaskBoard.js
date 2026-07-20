import React, { useState, useEffect } from 'react';
import { useDrop } from 'react-dnd';
import { tasksService } from '../../services/tasksService';
import DragDropProvider from './DragDropProvider';

const TaskCard = ({ task, onEdit }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'task',
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-lg shadow-sm border cursor-move ${
        isDragging ? 'opacity-50' : ''
      }`}
      onClick={() => onEdit(task)}
    >
      <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>

      <div className="flex justify-between items-center">
        <span className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
        {task.due_date && (
          <span className="text-xs text-gray-500">
            Due: {new Date(task.due_date).toLocaleDateString()}
          </span>
        )}
      </div>

      {task.assignee && (
        <div className="mt-2 text-xs text-gray-600">
          Assigned to: {task.assignee.first_name} {task.assignee.last_name}
        </div>
      )}
    </div>
  );
};

const TaskColumn = ({ title, status, tasks, onTaskMove, onEdit }) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'task',
    drop: (item) => {
      if (item.status !== status) {
        onTaskMove(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div className="flex-1 bg-gray-50 rounded-lg p-4">
      <h3 className="font-medium text-gray-900 mb-4">{title}</h3>
      <div
        ref={drop}
        className={`min-h-96 space-y-3 ${isOver ? 'bg-blue-50' : ''}`}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
};

const TaskBoardContent = ({ projectId }) => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTasks();
  }, [projectId]);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const response = await tasksService.getTasks({ project: projectId });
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

  const handleTaskMove = async (taskId, newStatus) => {
    try {
      const response = await tasksService.updateTask(taskId, { status: newStatus });
      if (response.success) {
        setTasks(tasks.map(task =>
          task.id === taskId ? { ...task, status: newStatus } : task
        ));
      } else {
        setError('Failed to update task status');
      }
    } catch (err) {
      setError('Network error while updating task');
    }
  };

  const handleEditTask = (task) => {
    // TODO: Open task edit modal
    console.log('Edit task:', task);
  };

  const columns = [
    { title: 'To Do', status: 'To Do' },
    { title: 'In Progress', status: 'In Progress' },
    { title: 'Review', status: 'Review' },
    { title: 'Done', status: 'Done' }
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="flex space-x-6 overflow-x-auto">
        {columns.map((column) => (
          <TaskColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={tasks.filter(task => task.status === column.status)}
            onTaskMove={handleTaskMove}
            onEdit={handleEditTask}
          />
        ))}
      </div>
    </div>
  );
};

const TaskBoard = ({ projectId }) => {
  return (
    <DragDropProvider>
      <TaskBoardContent projectId={projectId} />
    </DragDropProvider>
  );
};

export default TaskBoard;
