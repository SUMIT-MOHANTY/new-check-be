if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [notificationsStore]);

  const handleClick = (e) => {
    if (onToggle && typeof onToggle === 'function') {
      onToggle(e);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick(e);
    }
  };

  const unreadCount = notificationsStore.unreadCount;
  const hasUnreadNotifications = unreadCount > 0;

  return (
    <div 
      className="notification-badge-container"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Notifications${hasUnreadNotifications ? `, ${unreadCount} unread` : ''}`}
    >
      <div className="notification-badge-wrapper">
        {children}
        {hasUnreadNotifications && (
          <span className="notification-badge">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </div>

      <style jsx>{`
        .notification-badge-container {
          position: relative;
          display: inline-flex;
          cursor: pointer;
          outline: none;
        }

        .notification-badge-container:focus {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
          border-radius: 4px;
        }

        .notification-badge-wrapper {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .notification-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background-color: #ef4444;
          color: white;
          border-radius: 50%;
          min-width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 600;
          line-height: 1;
          padding: 0 4px;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          z-index: 10;
          animation: pulse 2s infinite;
        }

        .notification-badge:empty {
          display: none;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }

        @media (max-width: 768px) {
          .notification-badge {
            top: -6px;
            right: -6px;
            min-width: 18px;
            height: 18px;
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .notification-badge {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
});

NotificationBadge.displayName = 'NotificationBadge';

export default NotificationBadge;