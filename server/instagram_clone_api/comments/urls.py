from django.urls import path
from comments.views import CommentView

urlpatterns = [
    path('comment', CommentView.as_view(), name="comment_create_view"),
    path('comment/<uuid:comment_id>', CommentView.as_view(), name="comment_delete_view")
]