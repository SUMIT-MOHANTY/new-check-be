import { BellIcon } from "@heroicons/react/24/outline";
if (isLoading || error || (!showZero && unreadCount === 0)) {
    return null;
  }

  // Determine size classes
  const sizeClasses = {
    small: 'h-4 w-4 text-xs',
    medium: 'h-5 w-5 text-sm',
    large: 'h-6 w-6 text-base'
  };

  // Format count display (show 99+ for counts over 99)
  const displayCount = unreadCount > 99 ? '99+' : unreadCount.toString();

  return (
    <span
      className={`
        inline-flex items-center justify-center
        ${sizeClasses[size] || sizeClasses.small}
        rounded-full
        bg-red-500
        text-white
        font-medium
        leading-none
        ${className}
      `}
      role="status"
      aria-label={`${unreadCount} unread notifications`}
      data-testid="notification-badge"
    >
      {displayCount}
    </span>
  );
});

NotificationBadge.displayName = 'NotificationBadge';

export default NotificationBadge;