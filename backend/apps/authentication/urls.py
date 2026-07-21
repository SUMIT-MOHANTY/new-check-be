from .views import HealthView
from django.urls import path
from .views import RegisterView, LoginView, JWTRefreshView

urlpatterns = [
    path('health/', HealthView.as_view(), name='health'),
    path('register/', RegisterView.as_view(), name='auth-register'),
    path('login/', LoginView.as_view(), name='auth-login'),
    path('token/refresh/', JWTRefreshView.as_view(), name='auth-token-refresh'),
]
