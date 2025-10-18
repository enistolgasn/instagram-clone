import os
from django.conf import settings
from rest_framework import serializers
from posts.models import Post
from likes.models import Like
from comments.serializers import GetCommentSerializer
from likes.serializers import GetLikesSerializer

class PostCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["image_src", "description"]

    def create(self, validated_data):
        request = self.context.get("request")
        image = request.FILES.get("file")
        image_src = request.data.get("image_src")

        image_path = os.path.join(settings.NEXT_PUBLIC_DIR, image_src)

        with open(image_path, "wb+") as destination:
            for chunk in image.chunks():
                destination.write(chunk)

        if request and hasattr(request, "user"):
            print(validated_data)
            validated_data["user"] = request.user

        post = Post.objects.create(**validated_data)

        return post
    
class PostUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["image_src", "description"]

    def update(self, instance, validated_data):
        instance.image_src = validated_data.get("imageSrc", instance.image_src)
        instance.description = validated_data.get("description", instance.description)
        instance.save()

        return instance
    
class GetPostsSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)
    user_image = serializers.CharField(source="user.profile_picture", read_only=True)
    comments = GetCommentSerializer(many=True, read_only=True)
    comments_count = serializers.SerializerMethodField()
    likes = GetLikesSerializer(many=True, read_only=True)
    like_count = serializers.SerializerMethodField()
    is_liked = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = ["id", "username", "user_image", "image_src", "description", "created_at", "comments", "comments_count", "likes", "like_count", "is_liked"]

    def get_like_count(self, obj):
        return obj.likes.count()
    
    def get_is_liked(self, obj):
        request = self.context.get("request")

        if request and request.user.is_authenticated:
            return Like.objects.filter(post=obj, user=request.user).exists()
        
        return False
    
    def get_comments_count(self, obj):
        return obj.comments.count()