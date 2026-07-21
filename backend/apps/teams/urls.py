from django.urls import include, path
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r"teams", views.TeamViewSet)
router.register(r"team-members", views.TeamMemberViewSet)

urlpatterns = [
    path("", include(router.urls)),
]

