from django.urls import path
from likes.views import LikeToggle

urlpatterns = [
    path("like/<uuid:post_id>", LikeToggle.as_view())
]