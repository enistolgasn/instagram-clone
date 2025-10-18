from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from stories.serializers import GetStorySerializer, StoryCreateSerializer
from rest_framework.response import Response
from rest_framework import status
from stories.models import Story, StoryView
from users.models import User
from django.utils import timezone
from collections import defaultdict

class StoriesView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        followings = user.following.values_list("followee", flat=True)
        stories = Story.objects.filter(user__in=followings, expires_at__gt=timezone.now()).select_related("user").order_by("created_at")
        grouped = defaultdict(list)

        for story in stories:
            grouped[story.user].append(story)

        result = []

        for user_id, story_list in grouped.items():
            user_obj = story_list[0].user
            result.append({
                "user": {
                    "id": user_obj.id,
                    "username": user_obj.username,
                    "profile_picture": user_obj.profile_picture if user_obj.profile_picture else None,
                },
                "stories": GetStorySerializer(story_list, many=True, context={"request": request}).data
            })


        return Response(result, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = StoryCreateSerializer(data=request.data, context={"request": request})

        if serializer.is_valid():
            serializer.save()
            
            return Response({
                "status": status.HTTP_201_CREATED,
                "message": "Story is created."
            }, status=status.HTTP_201_CREATED)
        
        return Response({
            "status": status.HTTP_400_BAD_REQUEST,
            "message": "Error",
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
class ViewStoryView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        story_id = request.data.get("storyId")

        if not story_id:
            return Response({
                "error": "storyId is required"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            story = Story.objects.get(id=story_id)
        except Story.DoesNotExist:
            return Response({
                "error": "Story not found."
            }, status=status.HTTP_404_NOT_FOUND)
        
        StoryView.objects.get_or_create(story=story, user=request.user)

        return Response({
            "message": "Story marked as viewed"
        }, status=status.HTTP_200_OK)