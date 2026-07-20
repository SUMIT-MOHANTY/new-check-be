import React, { useState, useEffect } from 'react';
import DragDropProvider, { useDragDrop } from './DragDropProvider';

const TaskColumn = ({ title, status, tasks, onTaskMove }) => {
    const { handleDragOver, handleDrop } = useDragDrop();

    return (
        <div
            className={`task-column ${status}`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status, onTaskMove)}
        >
            <div className="column-header">
                <h3>{title}</h3>
                <span className="task-count">{tasks.length}</span>
            </div>
            <div className="column-content">
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
};

const TaskCard = ({ task }) => {
    const { handleDragStart, handleDragEnd } = useDragDrop();

    return (
        <div
            className={`task-card priority-${task.priority}`}
            draggable
            onDragStart={() => handleDragStart(task, task.status)}
            onDragEnd={handleDragEnd}
        >
            <div className="task-header">
                <h4 className="task-title">{task.title}</h4>
                <span className={`priority-badge ${task.priority}`}>
                    {task.priority}
                </span>
            </div>

            {task.description && (
                <p className="task-description">{task.description}</p>
            )}

            <div className="task-meta">
                {task.assignee && (
                    <div className="assignee">
                        <img
                            src={task.assignee.avatar}
                            alt={task.assignee.name}
                            className="assignee-avatar"
                        />
                        <span>{task.assignee.name}</span>
                    </div>
                )}

                {task.dueDate && (
                    <div className="due-date">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                )}
            </div>

            {task.tags && task.tags.length > 0 && (
                <div className="task-tags">
                    {task.tags.map(tag => (
                        <span key={tag} className="task-tag">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

const TaskBoard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            // Mock data - replace with actual API call
            const mockTasks = [
                {
                    id: 1,
                    title: 'Design homepage mockup',
                    description: 'Create initial design mockups for the new homepage',
                    status: 'todo',
                    priority: 'high',
                    dueDate: '2024-01-20',
                    assignee: {
                        name: 'John Doe',
                        avatar: '/api/placeholder/32/32'
                    },
                    tags: ['design', 'frontend']
                },
                {
                    id: 2,
                    title: 'API integration',
                    description: 'Integrate user authentication API',
                    status: 'in-progress',
                    priority: 'medium',
                    dueDate: '2024-01-25',
                    assignee: {
                        name: 'Jane Smith',
                        avatar: '/api/placeholder/32/32'
                    },
                    tags: ['backend', 'api']
                },
                {
                    id: 3,
                    title: 'Write unit tests',
                    description: 'Add comprehensive unit tests for user module',
                    status: 'done',
                    priority: 'low',
                    dueDate: '2024-01-15',
                    assignee: {
                        name: 'Bob Johnson',
                        avatar: '/api/placeholder/32/32'
                    },
                    tags: ['testing']
                }
            ];
            setTasks(mockTasks);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleTaskMove = (task, newStatus) => {
        setTasks(prev => prev.map(t =>
            t.id === task.id ? { ...t, status: newStatus } : t
        ));
    };

    const getTasksByStatus = (status) => {
        return tasks.filter(task => task.status === status);
    };

    const columns = [
        { title: 'To Do', status: 'todo' },
        { title: 'In Progress', status: 'in-progress' },
        { title: 'Review', status: 'review' },
        { title: 'Done', status: 'done' }
    ];

    if (loading) {
        return <div className="loading">Loading task board...</div>;
    }

    return (
        <DragDropProvider>
            <div className="task-board">
                <div className="board-header">
                    <h1>Task Board</h1>
                    <button className="btn btn-primary">
                        + Add Task
                    </button>
                </div>

                <div className="board-columns">
                    {columns.map(column => (
                        <TaskColumn
                            key={column.status}
                            title={column.title}
                            status={column.status}
                            tasks={getTasksByStatus(column.status)}
                            onTaskMove={handleTaskMove}
                        />
                    ))}
                </div>
            </div>
        </DragDropProvider>
    );
};

export default TaskBoard;
