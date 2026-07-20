if (isOpen && notifications.length === 0) {
      fetchNotifications();
    }
  }, [isOpen, notifications.length, fetchNotifications]);

  useEffect(() => {
    // Show only recent notifications in the panel
    const recent = notifications
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, maxDisplayedNotifications);
    setDisplayedNotifications(recent);
  }, [notifications]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapePress);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapePress);
    };
  }, [isOpen, onClose]);

  const handleEscapePress = (event) => {
    if (event.key === 'Escape') {
      onClose();
    }
  };

  const handleNotificationClick = async (notification) => {
    try {
      // Mark as read if unread
      if (!notification.isRead) {
        await markAsRead(notification.id);
      }

      // Navigate to related item
      if (notification.relatedType && notification.relatedId) {
        switch (notification.relatedType) {
          case 'task':
            navigate(`/tasks/${notification.relatedId}`);
            break;
          case 'project':
            navigate(`/projects/${notification.relatedId}`);
            break;
          case 'team':
            navigate(`/teams/${notification.relatedId}`);
            break;
          default:
            // For general notifications, go to activity page
            navigate('/activity');
        }
      } else {
        navigate('/activity');
      }

      onClose();
    } catch (err) {
      console.error('Error handling notification click:', err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
    } catch (err) {
      console.error('Error marking all notifications as read:', err);
    }
  };

  const handleViewAll = () => {
    navigate('/activity');
    onClose();
  };

  const getNotificationIcon = (type) => {
    const icons = {
      task_assigned: '📋',
      status_changed: '🔄',
      project_invite: '📨',
      deadline_reminder: '⏰',
      team_member_added: '👥',
      comment_added: '💬',
      task_completed: '✅',
      project_created: '🎯'
    };
    return icons[type] || '📢';
  };

  const formatRelativeTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d ago`;
    return time.toLocaleDateString();
  };

  if (!isOpen) return null;

  return (
    <div className="notification-panel-overlay">
      <div 
        ref={panelRef}
        className="notification-panel"
        role="dialog"
        aria-label="Notifications"
        aria-modal="true"
      >
        <div className="notification-panel__header">
          <div className="notification-panel__title">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <span className="notification-panel__count">
                {unreadCount}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              className="notification-panel__mark-all-read"
              onClick={handleMarkAllAsRead}
              disabled={loading}
            >
              Mark all read
            </button>
          )}
        </div>

        <div className="notification-panel__content">
          {loading && displayedNotifications.length === 0 ? (
            <div className="notification-panel__loading">
              <div className="loading-spinner"></div>
              <span>Loading notifications...</span>
            </div>
          ) : error ? (
            <div className="notification-panel__error">
              <span className="error-icon">⚠️</span>
              <p>Failed to load notifications</p>
              <button 
                className="retry-button"
                onClick={() => fetchNotifications()}
              >
                Retry
              </button>
            </div>
          ) : displayedNotifications.length === 0 ? (
            <div className="notification-panel__empty">
              <span className="empty-icon">🔔</span>
              <p>No notifications yet</p>
              <small>You'll see updates about your tasks and projects here</small>
            </div>
          ) : (
            <div className="notification-panel__list">
              {displayedNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`notification-panel__item ${
                    !notification.isRead ? 'notification-panel__item--unread' : ''
                  }`}
                  onClick={() => handleNotificationClick(notification)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleNotificationClick(notification);
                    }
                  }}
                >
                  <div className="notification-panel__item-icon">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-panel__item-content">
                    <p className="notification-panel__item-message">
                      {notification.message}
                    </p>
                    <span className="notification-panel__item-time">
                      {formatRelativeTime(notification.timestamp)}
                    </span>
                  </div>
                  {!notification.isRead && (
                    <div className="notification-panel__item-indicator"></div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {displayedNotifications.length > 0 && (
          <div className="notification-panel__footer">
            <button
              className="notification-panel__view-all"
              onClick={handleViewAll}
            >
              View all activity
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;