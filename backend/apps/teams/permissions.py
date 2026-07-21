
# --- Added by CHECK 4 fix script ---
from rest_framework import permissions

class TeamPermission(permissions.BasePermission):
    """Custom permission for team objects."""

    def has_object_permission(self, request, view, obj):
        # Example: only team members can edit/view
        return request.user in obj.members.all()

