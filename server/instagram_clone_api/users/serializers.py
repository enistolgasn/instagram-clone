import os
from django.conf import settings
from rest_framework import serializers
from users.models import User
from posts.models import Post
from posts.serializers import GetPostsSerializer
from follows.serializers import GetFollowingSerializer, GetFollowersSerializer
from rest_framework.response import Response
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import authenticate

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()

    def validate(self, attrs):
        user = authenticate(username=attrs["username"], password=attrs["password"])
        
        if not user:
            raise serializers.ValidationError("Invalid username or password")
        
        return user
    
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "phone_number", "email", "password", "fullname", "username", "birthday"]
        read_only_fields = ["id", "created_at"]

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)

        return user
    
class GetPrivateProfileInfoSerializer(serializers.ModelSerializer):
    following_count = serializers.SerializerMethodField()
    followers_count = serializers.SerializerMethodField()
    posts_count = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "username", "fullname", "profile_picture", "bio", "following_count", "followers_count", "posts_count"]

    def get_following_count(self, obj):
        return obj.following.count()
    
    def get_followers_count(self, obj):
        return obj.followers.count()
    
    def get_posts_count(self, obj):
        return obj.user_posts.count()
    
class GetProfileInfoSerializer(serializers.ModelSerializer):
    following_count = serializers.SerializerMethodField()
    followers_count = serializers.SerializerMethodField()
    user_followings = serializers.SerializerMethodField()
    user_followers = serializers.SerializerMethodField()
    posts_count = serializers.SerializerMethodField()
    posts_user = GetPostsSerializer(source="user_posts", many=True, read_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "email", "fullname", "profile_picture", "bio", "following_count", "followers_count", "posts_count", "posts_user", "user_followings", "user_followers"]
        read_only_fields = ["id", "username", "email", "fullname"]

    def get_following_count(self, obj):
        return obj.following.count()
    
    def get_followers_count(self, obj):
        return obj.followers.count()
    
    def get_posts_count(self, obj):
        return obj.user_posts.count()
    
    def get_user_followings(self, obj):
        followings = obj.following.select_related("followee")
        return GetFollowersSerializer([f.followee for f in followings], many=True).data
    
    def get_user_followers(self, obj):
        followers = obj.followers.select_related("follower")
        return GetFollowersSerializer([f.follower for f in followers], many=True).data
    
class GetOwnProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "profile_picture", "username", "fullname", "bio", "is_private"]

class UpdateProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "profile_picture", "bio", "is_private"]

    def update(self, instance, validated_data):
        request = self.context.get("request")
        image = request.FILES.get("file")
        image_src = request.data.get("profile_picture")

        if image and image_src:
            image_path = os.path.join(settings.NEXT_PUBLIC_DIR, image_src)

            with open(image_path, "wb+") as destination:
                for chunk in image.chunks():
                    destination.write(chunk)

            instance.profile_picture = validated_data.get("profile_picture", instance.profile_picture)

        instance.bio = validated_data.get("bio", instance.bio)
        instance.is_private = validated_data.get("is_private", instance.is_private)
        instance.save()

        return instance
        
class MeSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "profile_picture"]

class SearchUsersSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "fullname", "profile_picture"]