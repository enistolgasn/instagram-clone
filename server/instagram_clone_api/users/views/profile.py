from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from users.serializers import GetPrivateProfileInfoSerializer, GetProfileInfoSerializer, UpdateProfileSerializer, GetOwnProfileSerializer, SearchUsersSerializer
from django.shortcuts import get_object_or_404
from users.models import User
from users.permissions import CanViewProfile

class ProfileView(APIView):
    permission_classes = [IsAuthenticated, CanViewProfile]

    def get(self, request, username):
        user = get_object_or_404(User, username=username)
        
        if user.is_private and user != request.user:
            is_following = user.followers.filter(follower=request.user).exists()

            if not is_following:
                serializer = GetPrivateProfileInfoSerializer(user, context={"request": request})
                data = serializer.data.copy()

                return Response(data, status=status.HTTP_403_FORBIDDEN)

        serializer = GetProfileInfoSerializer(user, context={"request": request})

        return Response(serializer.data)
    
class OwnProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        serializer = GetOwnProfileSerializer(user)

        return Response(serializer.data)

    def patch(self, request):
        user = request.user
        serializer = UpdateProfileSerializer(user, data=request.data, context={"request": request}, partial=True)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Profile updated successfully.",
                "data": serializer.data
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request):
        user = request.user
        user.delete()

        return Response({"message": "User deleted successfully."})
    
class SearchUsersView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        query = request.GET.get("query", "")
        
        if query:
            users = User.objects.filter(username__icontains=query)
            serializer = SearchUsersSerializer(users, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        return Response([], status=status.HTTP_200_OK)