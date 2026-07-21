from rest_framework import permissions

class IsProjectMember(permissions.BasePermission):
    """
    Placeholder permission  allow all for now.
    """
    def has_object_permission(self, request, view, obj):
        return True
