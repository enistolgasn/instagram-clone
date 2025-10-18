from django.urls import path
from stories.views import StoriesView, ViewStoryView

urlpatterns = [
    path("story", StoriesView.as_view(), name="story"),
    path("story/view", ViewStoryView.as_view(), name="story_viewed")
]