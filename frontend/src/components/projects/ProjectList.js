import React, { useState, useEffect } from 'react';

const ProjectList = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            // Mock data - replace with actual API call
            const mockProjects = [
                {
                    id: 1,
                    name: 'Website Redesign',
                    description: 'Complete overhaul of company website',
                    status: 'active',
                    priority: 'high',
                    dueDate: '2024-02-15',
                    createdAt: '2024-01-01',
                    tasksCount: 12,
                    completedTasks: 5
                },
                {
                    id: 2,
                    name: 'Mobile App Development',
                    description: 'Native mobile application for iOS and Android',
                    status: 'active',
                    priority: 'medium',
                    dueDate: '2024-03-30',
                    createdAt: '2024-01-05',
                    tasksCount: 8,
                    completedTasks: 2
                }
            ];
            setProjects(mockProjects);
        } catch (err) {
            setError('Failed to fetch projects');
        } finally {
            setLoading(false);
        }
    };

    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             project.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || project.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        const colors = {
            active: 'green',
            'on-hold': 'orange',
            completed: 'blue',
            cancelled: 'red'
        };
        return colors[status] || 'gray';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            low: 'gray',
            medium: 'blue',
            high: 'orange',
            urgent: 'red'
        };
        return colors[priority] || 'gray';
    };

    const calculateProgress = (project) => {
        if (project.tasksCount === 0) return 0;
        return Math.round((project.completedTasks / project.tasksCount) * 100);
    };

    if (loading) return <div className="loading">Loading projects...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="project-list">
            <div className="project-list-header">
                <h1>Projects</h1>
                <button className="btn btn-primary">
                    + New Project
                </button>
            </div>

            <div className="project-filters">
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="status-filter"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="on-hold">On Hold</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>

            <div className="project-grid">
                {filteredProjects.map(project => (
                    <div key={project.id} className="project-card">
                        <div className="project-header">
                            <h3 className="project-title">{project.name}</h3>
                            <div className="project-badges">
                                <span className={`status-badge ${project.status}`}>
                                    {project.status}
                                </span>
                                <span className={`priority-badge ${project.priority}`}>
                                    {project.priority}
                                </span>
                            </div>
                        </div>

                        <p className="project-description">{project.description}</p>

                        <div className="project-progress">
                            <div className="progress-header">
                                <span>Progress</span>
                                <span>{calculateProgress(project)}%</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${calculateProgress(project)}%` }}
                                />
                            </div>
                            <div className="progress-text">
                                {project.completedTasks} of {project.tasksCount} tasks completed
                            </div>
                        </div>

                        <div className="project-footer">
                            <div className="project-dates">
                                <div>Created: {project.createdAt}</div>
                                <div>Due: {project.dueDate}</div>
                            </div>
                            <div className="project-actions">
                                <button className="btn btn-small">View</button>
                                <button className="btn btn-small btn-secondary">Edit</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="empty-state">
                    <p>No projects found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default ProjectList;
