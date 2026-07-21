"""Common middleware utilities."""

from django.utils.deprecation import MiddlewareMixin

class CommonMiddleware(MiddlewareMixin):
    """A simple passthrough middleware example."""
    def process_request(self, request):
        # Noop  placeholder for future logic
        return None

