if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return notificationTime.toLocaleDateString();
  };

  const getNavigationPath = (relatedType, relatedId) => {
    const pathMap = {
      task: `/tasks/${relatedId}`,
      project: `/projects/${relatedId}`,
      team: `/teams/${relatedId}`,
      user: `/profile/${relatedId}`
    };
    
    return pathMap[relatedType] || '/dashboard';
  };

  const handleClick = async () => {
    try {
      // Mark notification as read if it's unread
      if (!notification.isRead) {
        await markAsRead(notification.id);
      }
      
      // Navigate to the related item if it exists
      if (notification.relatedType && notification.relatedId) {
        const path = getNavigationPath(notification.relatedType, notification.relatedId);
        navigate(path);
      }
      
      // Close the notification panel
      if (onClose) {
        onClose();
      }
    } catch (error) {
      console.error('Error handling notification click:', error);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  };

  if (!notification) {
    return null;
  }

  return (
    <div
      className={`
        relative p-4 border-b border-gray-200 cursor-pointer transition-colors duration-200
        hover:bg-gray-50 focus:bg-gray-50 focus:outline-none
        ${!notification.isRead ? 'bg-blue-50' : 'bg-white'}
      `}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Notification: ${notification.message}`}
    >
      {/* Unread indicator dot */}
      {!notification.isRead && (
        <div className="absolute top-4 right-4 w-2 h-2 bg-blue-500 rounded-full" />
      )}
      
      <div className="flex items-start space-x-3">
        {/* Notification icon */}
        <div className="flex-shrink-0 mt-1">
          {getNotificationIcon(notification.type)}
        </div>
        
        {/* Notification content */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm ${!notification.isRead ? 'font-medium text-gray-900' : 'text-gray-800'}`}>
            {notification.message}
          </p>
          
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-gray-500">
              {getRelativeTime(notification.timestamp)}
            </p>
            
            {/* Notification type badge */}
            {notification.type && (
              <span className={`
                inline-flex items-center px-2 py-1 text-xs font-medium rounded-full
                ${notification.type === 'task_assigned' ? 'bg-blue-100 text-blue-800' : ''}
                ${notification.type === 'status_changed' ? 'bg-green-100 text-green-800' : ''}
                ${notification.type === 'project_invite' ? 'bg-purple-100 text-purple-800' : ''}
                ${notification.type === 'deadline_reminder' ? 'bg-red-100 text-red-800' : ''}
                ${notification.type === 'team_member_added' ? 'bg-indigo-100 text-indigo-800' : ''}
              `}>
                {notification.type.replace('_', ' ')}
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Click indicator arrow */}
      {notification.relatedType && notification.relatedId && (
        <div className="absolute top-1/2 right-6 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default NotificationItem;