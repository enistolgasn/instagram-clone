from rest_framework import serializers
from comments.models import Comment
from posts.models import Post
from users.models import User

class CommentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ["id", "post", "content", "created_at"]

    def create(self, validated_data):
        request = self.context.get("request")
        post_id = request.data["post"]

        if request and hasattr(request, "user"):
            validated_data["user"] = request.user

        if post_id:
            validated_data["post"] = Post.objects.get(id=post_id)

        return Comment.objects.create(**validated_data)
    
class MiniUserLikeSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "profile_picture"]
    
class GetCommentSerializer(serializers.ModelSerializer):
    user = MiniUserLikeSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ["id", "content", "created_at", "post", "user"]