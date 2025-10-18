from django.shortcuts import render
from follows.serializers import FollowCreateSerializer, GetFollowingSerializer, GetFollowersSerializer, FollowRequestSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from follows.models import Follow, FollowRequest
from users.models import User
from notifications.models import Notification
from rest_framework.views import APIView

class ListFollowRequestView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        requests = FollowRequest.objects.filter(to_user=request.user, status="pending")
        serializer = FollowRequestSerializer(requests, many=True)
        return Response(serializer.data)
    
class ToggleFollowView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, username):
        follower = request.user
        
        try:
            followee = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)
        
        if follower == followee:
            return Response({"error": "You can't follow yourself!"}, status=status.HTTP_400_BAD_REQUEST)
        
        if followee.is_private:
            if Follow.objects.filter(follower=follower, followee=followee).exists():
                Follow.objects.filter(follower=follower, followee=followee).delete()

                Notification.objects.filter(from_user=follower, to_user=followee, notification_type="follow").delete()

                return Response({
                    "follow_status": "none",
                    "is_following": False
                })
            
            existing_request = FollowRequest.objects.filter(from_user=follower, to_user=followee, status="pending").first()
        
            if existing_request:
                existing_request.delete()

                Notification.objects.filter(from_user=follower, to_user=followee, notification_type="follow_request").delete()

                return Response({
                    "detail": "Follow request cancelled.",
                    "follow_status": "none"
                }, status=status.HTTP_200_OK)
            
            follow_request = FollowRequest.objects.create(from_user=follower, to_user=followee)
            Notification.objects.create(from_user=follower, to_user=followee, notification_type="follow_request", object_id=follow_request.id)

            return Response({
                "detail": "Follow request sent.",
                "follow_status": "pending",
                "is_following": False
            }, status=status.HTTP_201_CREATED)
        else:
            follow, created = Follow.objects.get_or_create(follower=follower, followee=followee)

            if not created:
                follow.delete()
                Notification.objects.filter(from_user=follower, to_user=followee, notification_type="follow").delete()

                return Response({
                    "follow_status": "none",
                    "is_following": False
                })
            else:
                Notification.objects.create(from_user=follower, to_user=followee, notification_type="follow")
                return Response({
                    "follow_status": "following",
                    "is_following": True
                })
            
class RespondFollowRequestView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, request_id):
        action = request.data.get("action")

        try:
            follow_request = FollowRequest.objects.get(id=request_id, to_user=request.user)
        except FollowRequest.DoesNotExist:
            return Response({"error": "Follow request not found."}, status=status.HTTP_404_NOT_FOUND)
        
        if action == "accept":
            Follow.objects.get_or_create(follower=follow_request.from_user, followee=follow_request.to_user) 
            is_following_back = Follow.objects.filter(follower=request.user, followee=follow_request.from_user).exists()

            Notification.objects.filter(
                from_user=follow_request.from_user, 
                to_user=follow_request.to_user, 
                notification_type="follow_request", 
                object_id=follow_request.id
            ).update(notification_type="follow")

            follow_request.delete()

            return Response({
                "detail": "Follow request accepted.",
                "follow_status": "following",
                "is_follower": True,
                "is_following_back": is_following_back
            })
        elif action == "reject":
            Notification.objects.filter(
                from_user=follow_request.from_user,
                to_user=follow_request.to_user,
                notification_type="follow_request",
                object_id=follow_request.id
            ).delete()

            follow_request.delete()
            
            return Response({
                "follow_status": "none",
                "detail": "Follow request rejected."
            })
        else:
            return Response({"error": "Invalid action"}, status=status.HTTP_400_BAD_REQUEST)

class GetFollowingView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
    
        follows = Follow.objects.filter(follower=user)
        followees = [follow.followeeId for follow in follows]

        serializer = GetFollowingSerializer(followees, many=True)

        return Response(serializer.data)
    
class GetFollowersView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
    
        followers = Follow.objects.filter(followee=user)
        user_followers = [follower.followerId for follower in followers]

        serializer = GetFollowersSerializer(user_followers, many=True)

        return Response(serializer.data)
    
class FollowStatusView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, username):
        try:
            followee = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({"error": "username is not found."}, status=status.HTTP_404_NOT_FOUND)
        
        is_following = Follow.objects.filter(follower=request.user, followee=followee).exists()
        follow_request = FollowRequest.objects.filter(from_user=request.user, to_user=followee, status="pending").first()

        if is_following:
            status_str = "following"
        elif follow_request:
            status_str = "pending"
        else:
            status_str = "none"

        return Response({"follow_status": status_str})