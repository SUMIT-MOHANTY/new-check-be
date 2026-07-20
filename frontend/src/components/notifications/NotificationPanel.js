if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen, fetchNotifications]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onClose]);

  const handleNotificationClick = async (notification) => {
    try {
      if (!notification.isRead) {
        await markAsRead(notification.id);
      }

      // Navigate to the related item based on notification type
      if (notification.relatedType === 'task' && notification.relatedId) {
        navigate(`/tasks/${notification.relatedId}`);
      } else if (notification.relatedType === 'project' && notification.relatedId) {
        navigate(`/projects/${notification.relatedId}`);
      } else if (notification.relatedType === 'team' && notification.relatedId) {
        navigate(`/teams/${notification.relatedId}`);
      }

      onClose();
    } catch (error) {
      console.error('Error handling notification click:', error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead();
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  const handleViewAll = () => {
    navigate('/activity');
    onClose();
  };

  const handleLoadMore = () => {
    setDisplayLimit(prevLimit => prevLimit + 10);
  };

  if (!isOpen) {
    return null;
  }

  const displayedNotifications = notifications.slice(0, displayLimit);
  const hasMore = notifications.length > displayLimit;

  return (
    <div className="notification-panel-overlay">
      <div className="notification-panel" ref={panelRef}>
        <div className="notification-panel-header">
          <div className="notification-panel-title">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <span className="unread-count">{unreadCount}</span>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              className="mark-all-read-btn"
              onClick={handleMarkAllRead}
              disabled={loading}
            >
              Mark all read
            </button>
          )}
        </div>

        <div className="notification-panel-content">
          {loading && notifications.length === 0 ? (
            <div className="notification-loading">
              <LoadingSpinner size="small" />
            </div>
          ) : notifications.length === 0 ? (
            <div className="no-notifications">
              <div className="no-notifications-icon">🔔</div>
              <p>No notifications yet</p>
              <span>You're all caught up!</span>
            </div>
          ) : (
            <>
              <div className="notification-list">
                {displayedNotifications.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onClick={() => handleNotificationClick(notification)}
                  />
                ))}
              </div>

              {hasMore && (
                <button
                  className="load-more-btn"
                  onClick={handleLoadMore}
                  disabled={loading}
                >
                  Load more notifications
                </button>
              )}
            </>
          )}
        </div>

        <div className="notification-panel-footer">
          <button
            className="view-all-btn"
            onClick={handleViewAll}
          >
            View all activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;