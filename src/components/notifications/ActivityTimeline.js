case 'task_created':
      case 'task_assigned':
        return <FileText {...iconProps} />;
      case 'task_completed':
        return <CheckCircle {...iconProps} />;
      case 'task_status_changed':
        return <ArrowRight {...iconProps} />;
      case 'project_created':
      case 'project_updated':
        return <FileText {...iconProps} />;
      case 'team_member_added':
      case 'team_member_removed':
        return <Users {...iconProps} />;
      case 'deadline_reminder':
        return <Calendar {...iconProps} />;
      case 'comment_added':
        return <AlertTriangle {...iconProps} />;
      default:
        return <User {...iconProps} />;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'task_created':
      case 'task_assigned':
        return 'bg-blue-500';
      case 'task_completed':
        return 'bg-green-500';
      case 'task_status_changed':
        return 'bg-yellow-500';
      case 'project_created':
      case 'project_updated':
        return 'bg-purple-500';
      case 'team_member_added':
        return 'bg-emerald-500';
      case 'team_member_removed':
        return 'bg-red-500';
      case 'deadline_reminder':
        return 'bg-orange-500';
      case 'comment_added':
        return 'bg-indigo-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatActivityTime = (timestamp) => {
    try {
      const date = new Date(timestamp);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      return 'Unknown time';
    }
  };

  const renderActivityItem = (activity) => {
    if (!activity || !activity.id) {
      return null;
    }

    const iconColor = getActivityColor(activity.type);
    const icon = getActivityIcon(activity.type);

    return (
      <div key={activity.id} className="flex items-start space-x-3 pb-6 relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-10 w-0.5 h-full bg-gray-200"></div>
        
        {/* Activity icon */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full ${iconColor} flex items-center justify-center relative z-10`}>
          {icon}
        </div>
        
        {/* Activity content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-900">
              {activity.userName || 'Unknown User'}
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <Clock size={12} className="mr-1" />
              {formatActivityTime(activity.timestamp)}
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mt-1">
            {activity.description || 'No description available'}
          </p>
          
          {/* Related project/task info */}
          {(activity.projectName || activity.taskName) && (
            <div className="mt-2 flex items-center space-x-2 text-xs">
              {activity.projectName && (
                <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                  Project: {activity.projectName}
                </span>
              )}
              {activity.taskName && (
                <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-800">
                  Task: {activity.taskName}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={`space-y-4 ${className}`}>
        {[...Array(5)].map((_, index) => (
          <div key={index} className="flex items-start space-x-3 animate-pulse">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <User size={48} className="mx-auto text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Activity Yet</h3>
        <p className="text-gray-500">
          Activity will appear here as team members work on projects and tasks.
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-0 ${className}`}>
      {activities.map(renderActivityItem)}
    </div>
  );
};

export default ActivityTimeline;