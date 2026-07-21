from .models import Notification
from django.core.mail import send_mail
from django.conf import settings


def send_in_app_notification(user, message):
    """Create an inapp notification for a user."""
    Notification.objects.create(user=user, message=message)


def send_email_notification(user_email, subject, message):
    """Send an email notification using Django's email backend."""
    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [user_email],
        fail_silently=False,
    )

