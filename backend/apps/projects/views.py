from rest_framework import viewsets
from .models import Project
from .serializers import ProjectSerializer
from .permissions import IsProjectMember

class ProjectViewSet(viewsets.ModelViewSet):
    """
    CRUD viewset for Project.
    """
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [IsProjectMember]
