if (loading) {
    return (
      <div className="activity-timeline-loading">
        <div className="loading-spinner"></div>
        <p>Loading activities...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="activity-timeline-error">
        <div className="error-icon">⚠</div>
        <p>Failed to load activities: {error}</p>
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="activity-timeline-empty">
        <div className="empty-icon">📋</div>
        <p>No activities found</p>
        <span>Activities will appear here as they occur</span>
      </div>
    );
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'task_created':
        return '📝';
      case 'task_updated':
        return '✏️';
      case 'task_completed':
        return '✅';
      case 'task_assigned':
        return '👤';
      case 'project_created':
        return '🚀';
      case 'project_updated':
        return '📊';
      case 'team_joined':
        return '👥';
      case 'team_left':
        return '👋';
      case 'comment_added':
        return '💬';
      case 'file_uploaded':
        return '📎';
      case 'deadline_updated':
        return '⏰';
      default:
        return '📌';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'task_completed':
        return 'success';
      case 'task_created':
      case 'project_created':
        return 'primary';
      case 'task_assigned':
      case 'team_joined':
        return 'info';
      case 'deadline_updated':
        return 'warning';
      case 'team_left':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const formatRelativeTime = (timestamp) => {
    const now = new Date();
    const activityDate = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityDate) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours}h ago`;
    } else if (diffInMinutes < 10080) {
      const days = Math.floor(diffInMinutes / 1440);
      return `${days}d ago`;
    } else {
      return activityDate.toLocaleDateString();
    }
  };

  const groupActivitiesByDate = (activities) => {
    const groups = {};
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    activities.forEach(activity => {
      const activityDate = new Date(activity.timestamp).toDateString();
      let groupKey;

      if (activityDate === today) {
        groupKey = 'Today';
      } else if (activityDate === yesterday) {
        groupKey = 'Yesterday';
      } else {
        groupKey = new Date(activity.timestamp).toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric'
        });
      }

      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(activity);
    });

    return groups;
  };

  const activityGroups = groupActivitiesByDate(activities);

  const handleActivityClick = (activity) => {
    if (activity.taskId) {
      window.location.href = `/tasks/${activity.taskId}`;
    } else if (activity.projectId) {
      window.location.href = `/projects/${activity.projectId}`;
    }
  };

  return (
    <div className="activity-timeline">
      {Object.entries(activityGroups).map(([dateGroup, groupActivities]) => (
        <div key={dateGroup} className="activity-group">
          <div className="activity-group-header">
            <h3 className="activity-group-title">{dateGroup}</h3>
            <div className="activity-group-line"></div>
          </div>
          
          <div className="activity-items">
            {groupActivities.map((activity, index) => (
              <div
                key={activity.id}
                className={`activity-item ${activity.taskId || activity.projectId ? 'clickable' : ''}`}
                onClick={() => handleActivityClick(activity)}
              >
                <div className="activity-timeline-line">
                  <div className={`activity-dot ${getActivityColor(activity.type)}`}>
                    <span className="activity-icon">
                      {getActivityIcon(activity.type)}
                    </span>
                  </div>
                  {index < groupActivities.length - 1 && (
                    <div className="activity-connector"></div>
                  )}
                </div>
                
                <div className="activity-content">
                  <div className="activity-header">
                    <div className="activity-meta">
                      <span className="activity-user">{activity.userName}</span>
                      <span className="activity-time">
                        {formatRelativeTime(activity.timestamp)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="activity-description">
                    {activity.description}
                  </div>
                  
                  {(activity.projectName || activity.taskName) && (
                    <div className="activity-context">
                      {activity.projectName && (
                        <span className="activity-project">
                          📁 {activity.projectName}
                        </span>
                      )}
                      {activity.taskName && (
                        <span className="activity-task">
                          📝 {activity.taskName}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

ActivityTimeline.propTypes = {
  activities: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      userName: PropTypes.string.isRequired,
      action: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      timestamp: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      projectId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      projectName: PropTypes.string,
      taskId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      taskName: PropTypes.string,
    })
  ),
  loading: PropTypes.bool,
  error: PropTypes.string,
};

ActivityTimeline.defaultProps = {
  activities: [],
  loading: false,
  error: null,
};

export default ActivityTimeline;