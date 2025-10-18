from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from comments.serializers import CommentCreateSerializer
from rest_framework.response import Response
from rest_framework import status
from comments.models import Comment
from rest_framework.views import APIView

class CommentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CommentCreateSerializer(data=request.data, context={"request": request})
        
        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Comment added successfully.",
                "data": serializer.data
            }, status=status.HTTP_201_CREATED)
        
        return Response({
            "message": "An error occured when comment create.",
            "error": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request, comment_id):
        try:
            comment = Comment.objects.get(id=comment_id, user=request.user)
            comment.delete()
            return Response({"message", "Comment deleted successfully."}, status=status.HTTP_204_NO_CONTENT)
        except Comment.DoesNotExist:
            return Response({"error": "Comment not found."}, status=status.HTTP_404_NOT_FOUND)