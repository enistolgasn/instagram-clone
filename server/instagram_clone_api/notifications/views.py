from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from notifications.models import Notification
from rest_framework.response import Response
from follows.models import Follow, FollowRequest
from notifications.serializers import NotificationSerializer

class NotificationView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        notifications = Notification.objects.filter(to_user=request.user).order_by("-created_at")
        serializer = NotificationSerializer(notifications, many=True, context={"request": request})
        
        return Response(serializer.data)