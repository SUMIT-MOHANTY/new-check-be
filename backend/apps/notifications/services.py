
def mark_as_read(notification_id):
    """Mark a single notification as read."""
    from .models import Notification
    Notification.objects.filter(id=notification_id).update(isRead=True)

def mark_all_as_read():
    """Mark all notifications as read."""
    from .models import Notification
    Notification.objects.update(isRead=True)
