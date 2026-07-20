import React, { useState, useEffect } from 'react';
import TaskFilters from './TaskFilters';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        status: 'all',
        priority: 'all',
        assignee: 'all',
        dueDate: 'all'
    });
    const [sortBy, setSortBy] = useState('dueDate');
    const [sortOrder, setSortOrder] = useState('asc');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            // Mock data - replace with actual API call
            const mockTasks = [
                {
                    id: 1,
                    title: 'Design homepage mockup',
                    description: 'Create initial design mockups for the new homepage',
                    status: 'todo',
                    priority: 'high',
                    dueDate: '2024-01-20',
                    createdAt: '2024-01-10',
                    assignee: {
                        id: 1,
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
                    createdAt: '2024-01-12',
                    assignee: {
                        id: 2,
                        name: 'Jane Smith',
                        avatar: '/api/placeholder/32/32'
                    },
                    tags: ['backend', 'api']
                }
            ];
            setTasks(mockTasks);
        } catch (err) {
            setError('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = (tasks) => {
        return tasks.filter(task => {
            // Status filter
            if (filters.status !== 'all' && task.status !== filters.status) {
                return false;
            }

            // Priority filter
            if (filters.priority !== 'all' && task.priority !== filters.priority) {
                return false;
            }

            // Assignee filter
            if (filters.assignee !== 'all') {
                if (filters.assignee === 'unassigned' && task.assignee) {
                    return false;
                }
                if (filters.assignee === 'me' && (!task.assignee || task.assignee.id !== 1)) {
                    return false;
                }
                if (filters.assignee !== 'unassigned' && filters.assignee !== 'me') {
                    if (!task.assignee || task.assignee.name.toLowerCase() !== filters.assignee) {
                        return false;
                    }
                }
            }

            // Due date filter
            if (filters.dueDate !== 'all') {
                const today = new Date();
                const taskDueDate = task.dueDate ? new Date(task.dueDate) : null;

                switch (filters.dueDate) {
                    case 'overdue':
                        if (!taskDueDate || taskDueDate >= today) return false;
                        break;
                    case 'today':
                        if (!taskDueDate || taskDueDate.toDateString() !== today.toDateString()) return false;
                        break;
                    case 'this-week':
                        if (!taskDueDate) return false;
                        const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                        if (taskDueDate > weekFromNow) return false;
                        break;
                    case 'no-due-date':
                        if (taskDueDate) return false;
                        break;
                    default:
                        break;
                }
            }

            return true;
        });
    };

    const sortTasks = (tasks) => {
        return [...tasks].sort((a, b) => {
            let aValue, bValue;

            switch (sortBy) {
                case 'title':
                    aValue = a.title.toLowerCase();
                    bValue = b.title.toLowerCase();
                    break;
                case 'priority':
                    const priorityOrder = { 'low': 1, 'medium': 2, 'high': 3, 'urgent': 4 };
                    aValue = priorityOrder[a.priority] || 0;
                    bValue = priorityOrder[b.priority] || 0;
                    break;
                case 'dueDate':
                    aValue = a.dueDate ? new Date(a.dueDate) : new Date('9999-12-31');
                    bValue = b.dueDate ? new Date(b.dueDate) : new Date('9999-12-31');
                    break;
                case 'status':
                    aValue = a.status;
                    bValue = b.status;
                    break;
                default:
                    aValue = a.createdAt;
                    bValue = b.createdAt;
            }

            if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
    };

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('asc');
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            'todo': 'gray',
            'in-progress': 'blue',
            'review': 'orange',
            'done': 'green'
        };
        return colors[status] || 'gray';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            'low': 'gray',
            'medium': 'blue',
            'high': 'orange',
            'urgent': 'red'
        };
        return colors[priority] || 'gray';
    };

    const filteredAndSortedTasks = sortTasks(applyFilters(tasks));

    if (loading) return <div className="loading">Loading tasks...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="task-list-container">
            <div className="task-list-header">
                <h1>Tasks</h1>
                <button className="btn btn-primary">+ New Task</button>
            </div>

            <div className="task-list-content">
                <div className="task-list-sidebar">
                    <TaskFilters
                        onFiltersChange={setFilters}
                        initialFilters={filters}
                    />
                </div>

                <div className="task-list-main">
                    <div className="task-list-controls">
                        <div className="sort-controls">
                            <label>Sort by:</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="dueDate">Due Date</option>
                                <option value="title">Title</option>
                                <option value="priority">Priority</option>
                                <option value="status">Status</option>
                                <option value="createdAt">Created Date</option>
                            </select>
                            <button
                                className="sort-order-btn"
                                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                            >
                                {sortOrder === 'asc' ? '' : ''}
                            </button>
                        </div>
                        <div className="task-count">
                            {filteredAndSortedTasks.length} task{filteredAndSortedTasks.length !== 1 ? 's' : ''}
                        </div>
                    </div>

                    <div className="task-list">
                        {filteredAndSortedTasks.map(task => (
                            <div key={task.id} className="task-item">
                                <div className="task-item-header">
                                    <h3 className="task-title">{task.title}</h3>
                                    <div className="task-badges">
                                        <span className={`status-badge ${task.status}`}>
                                            {task.status.replace('-', ' ')}
                                        </span>
                                        <span className={`priority-badge ${task.priority}`}>
                                            {task.priority}
                                        </span>
                                    </div>
                                </div>

                                {task.description && (
                                    <p className="task-description">{task.description}</p>
                                )}

                                <div className="task-meta">
                                    <div className="task-assignee">
                                        {task.assignee ? (
                                            <div className="assignee-info">
                                                <img
                                                    src={task.assignee.avatar}
                                                    alt={task.assignee.name}
                                                    className="assignee-avatar"
                                                />
                                                <span>{task.assignee.name}</span>
                                            </div>
                                        ) : (
                                            <span className="unassigned">Unassigned</span>
                                        )}
                                    </div>

                                    {task.dueDate && (
                                        <div className="task-due-date">
                                            Due: {new Date(task.dueDate).toLocaleDateString()}
                                        </div>
                                    )}
                                </div>

                                {task.tags && task.tags.length > 0 && (
                                    <div className="task-tags">
                                        {task.tags.map(tag => (
                                            <span key={tag} className="task-tag">{tag}</span>
                                        ))}
                                    </div>
                                )}

                                <div className="task-actions">
                                    <button className="btn btn-small">Edit</button>
                                    <button className="btn btn-small btn-secondary">View</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredAndSortedTasks.length === 0 && (
                        <div className="empty-state">
                            <p>No tasks found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskList;
