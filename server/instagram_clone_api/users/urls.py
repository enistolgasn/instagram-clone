from django.urls import path
from users.views.auth import LoginView, RegisterView, LogoutView, LogoutAllView, MeView
from users.views.profile import ProfileView, OwnProfileView, SearchUsersView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView, TokenVerifyView

urlpatterns = [
    path('auth/login', LoginView.as_view(), name="login_view"),
    path('auth/register', RegisterView.as_view(), name="register_view"),
    path('auth/refresh', TokenRefreshView.as_view(), name="token_refresh"),
    path('auth/verify', TokenVerifyView.as_view(), name="token_verify"),
    path('auth/logout', LogoutView.as_view(), name="logout_view"),
    path('auth/logout_all', LogoutAllView.as_view(), name="logout_all_view"),
    path('auth/me', MeView.as_view(), name="me_view"),
    path('profile/<str:username>', ProfileView.as_view(), name="get_profile_detail"),
    path('profile', OwnProfileView.as_view(), name="own_profile_view"),
    path('search', SearchUsersView.as_view(), name="search_view")
]