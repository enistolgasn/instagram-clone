from rest_framework import serializers
from likes.models import Like
from posts.models import Post
from users.models import User

class LikeCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Like
        fields = ["id", "post", "user", "createdAt"]

    def create(self, validated_data):
        request = self.context.get("request")
        post_id = request.data["post_id"]

        if request and hasattr(request, "user"):
            validated_data["user"] = request.user

        if post_id:
            validated_data["post"] = Post.objects.get(id=post_id)

        return Like.objects.create(**validated_data)
    
class MiniUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "fullname", "profile_picture"]
    
class GetLikesSerializer(serializers.ModelSerializer):
    user = MiniUserSerializer(read_only=True)

    class Meta:
        model = Like
        fields = ["id", "created_at", "user"]