import React, { useState } from 'react';

const TaskFilters = ({
    onFiltersChange,
    initialFilters = {
        status: 'all',
        priority: 'all',
        assignee: 'all',
        dueDate: 'all'
    }
}) => {
    const [filters, setFilters] = useState(initialFilters);
    const [isExpanded, setIsExpanded] = useState(false);

    const handleFilterChange = (filterType, value) => {
        const newFilters = {
            ...filters,
            [filterType]: value
        };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const clearAllFilters = () => {
        const clearedFilters = {
            status: 'all',
            priority: 'all',
            assignee: 'all',
            dueDate: 'all'
        };
        setFilters(clearedFilters);
        onFiltersChange(clearedFilters);
    };

    const hasActiveFilters = Object.values(filters).some(value => value !== 'all');

    return (
        <div className="task-filters">
            <div className="filters-header">
                <h3>Filters</h3>
                <div className="filters-actions">
                    {hasActiveFilters && (
                        <button
                            className="btn btn-small btn-text"
                            onClick={clearAllFilters}
                        >
                            Clear All
                        </button>
                    )}
                    <button
                        className="btn btn-small btn-text"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded ? 'Collapse' : 'Expand'}
                    </button>
                </div>
            </div>

            <div className={`filters-content ${isExpanded ? 'expanded' : ''}`}>
                <div className="filter-group">
                    <label htmlFor="status-filter">Status</label>
                    <select
                        id="status-filter"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">All Status</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="review">Review</option>
                        <option value="done">Done</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="priority-filter">Priority</label>
                    <select
                        id="priority-filter"
                        value={filters.priority}
                        onChange={(e) => handleFilterChange('priority', e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="assignee-filter">Assignee</label>
                    <select
                        id="assignee-filter"
                        value={filters.assignee}
                        onChange={(e) => handleFilterChange('assignee', e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">All Assignees</option>
                        <option value="unassigned">Unassigned</option>
                        <option value="me">Assigned to Me</option>
                        <option value="john">John Doe</option>
                        <option value="jane">Jane Smith</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="due-date-filter">Due Date</label>
                    <select
                        id="due-date-filter"
                        value={filters.dueDate}
                        onChange={(e) => handleFilterChange('dueDate', e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">Any Time</option>
                        <option value="overdue">Overdue</option>
                        <option value="today">Due Today</option>
                        <option value="this-week">This Week</option>
                        <option value="this-month">This Month</option>
                        <option value="no-due-date">No Due Date</option>
                    </select>
                </div>
            </div>

            {hasActiveFilters && (
                <div className="active-filters">
                    <div className="active-filters-header">Active Filters:</div>
                    <div className="active-filters-list">
                        {Object.entries(filters)
                            .filter(([key, value]) => value !== 'all')
                            .map(([key, value]) => (
                                <span key={key} className="active-filter-tag">
                                    {key}: {value}
                                    <button
                                        className="remove-filter"
                                        onClick={() => handleFilterChange(key, 'all')}
                                        aria-label={`Remove ${key} filter`}
                                    >

                                    </button>
                                </span>
                            ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskFilters;
