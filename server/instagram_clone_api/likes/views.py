from django.shortcuts import render
from django.shortcuts import render
from likes.serializers import LikeCreateSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from posts.models import Post
from likes.models import Like
from rest_framework.views import APIView

class LikeToggle(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, post_id):
        post = Post.objects.get(id=post_id)
        like, created = Like.objects.get_or_create(post=post, user=request.user)

        if not created:
            like.delete()
            return Response({"liked": False})
        
        return Response({"liked": True})