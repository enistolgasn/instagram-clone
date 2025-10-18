from django.urls import path
from posts.views import PostsView

urlpatterns = [
    path('post', PostsView.as_view(), name="posts_list_create"),
    path('post/<uuid:post_id>', PostsView.as_view(), name="posts_update_delete")
]