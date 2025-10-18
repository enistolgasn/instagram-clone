from posts.serializers import PostCreateSerializer, PostUpdateSerializer, GetPostsSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from posts.models import Post
from follows.models import Follow
from rest_framework.views import APIView

class PostsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        following_ids = Follow.objects.filter(follower=user).values_list('followee', flat=True)
        posts = Post.objects.filter(user__id__in=following_ids).order_by("-created_at")

        serializer = GetPostsSerializer(posts, many=True, context={"request": request})

        return Response(serializer.data)
    
    def post(self, request):
        serializer = PostCreateSerializer(data=request.data, context={"request": request})

        if serializer.is_valid():
            serializer.save()

            return Response({
                "status": status.HTTP_201_CREATED,
                "message": "Post is created."
            }, status=status.HTTP_201_CREATED)
    
        return Response({
            "status": status.HTTP_400_BAD_REQUEST,
            "message": "Error",
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    def put(self, request, post_id):
        print(f"Post ID: {post_id}, User: {request.user}")

        try:
            post = Post.objects.get(id=post_id, user=request.user)
        except Post.DoesNotExist:
            return Response({"error": "Post not found."}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = PostUpdateSerializer(instance=post, data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "status": status.HTTP_200_OK,
                "message": "Post is updated."
            }, status=status.HTTP_200_OK)
        
        return Response({
            "status": status.HTTP_400_BAD_REQUEST,
            "message": "Error",
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request, post_id):
        print(f"Post ID: {post_id}, User: {request.user}")

        try:
            post = Post.objects.get(id=post_id, user=request.user)
            post.delete()
            return Response({"message", "Post deleted successfully."}, status=status.HTTP_204_NO_CONTENT)
        except Post.DoesNotExist:
            return Response({"error": "Post not found."}, status=status.HTTP_404_NOT_FOUND)