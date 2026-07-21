
class NotificationViewSet(viewsets.ModelViewSet):
    """
    CRUD + custom actions for Notification model.
    """
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer

    @action(detail=True, methods=["post"], url_path="mark-read")
    def mark_read(self, request, pk=None):
        """Mark a single notification as read."""
        services.mark_as_read(pk)
        return Response({"status": "marked as read"}, status=status.HTTP_200_OK)

    @action(detail=False, methods=["post"], url_path="mark-all-read")
    def mark_all_read(self, request):
        """Mark all notifications as read."""
        services.mark_all_as_read()
        return Response({"status": "all marked as read"}, status=status.HTTP_200_OK)

class ActivityViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Readonly viewset for activity history.
    """
    queryset = ActivityEntry.objects.all()
    serializer_class = ActivitySerializer
