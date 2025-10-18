from rest_framework import serializers
from follows.models import Follow, FollowRequest
from users.models import User

class FollowCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Follow
        fields = ["id", "created_at", "followee", "follower"]
        read_only_fields = ["follower", "followee"]

    def create(self, validated_data):
        request = self.context.get("request")
        following_id = request.data.get("following_id")

        if request and hasattr(request, "user"):
            validated_data["follower"] = request.user

        if following_id:
            try:
                validated_data["followee"] = User.objects.get(id=following_id)
            except User.DoesNotExist:
                raise serializers.ValidationError({"followee": "User not found."})

        return Follow.objects.create(**validated_data)

class GetFollowingSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "fullname", "profile_picture"]

class GetFollowersSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "fullname", "profile_picture"]

class FollowRequestSerializer(serializers.ModelSerializer):
    from_user = serializers.StringRelatedField(read_only=True)
    to_user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = FollowRequest
        fields = ["id", "from_user", "to_user", "status", "created_at"]