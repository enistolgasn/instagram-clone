from django.urls import path
from follows.views import ListFollowRequestView, ToggleFollowView, RespondFollowRequestView, GetFollowingView, GetFollowersView, FollowStatusView

urlpatterns = [
    path('toggle_follow/<str:username>', ToggleFollowView.as_view(), name="toggle_follow_view"),
    path('get_following', GetFollowingView.as_view(), name="get_following_view"),
    path('get_followers', GetFollowersView.as_view(), name="get_followers_view"),
    path('status/<str:username>', FollowStatusView.as_view(), name="follow_status_view"),
    path('follow_requests', ListFollowRequestView.as_view(), name="list_follow_requests"),
    path('follow_requests/respond/<uuid:request_id>', RespondFollowRequestView.as_view(), name="respond_follow_request")
]