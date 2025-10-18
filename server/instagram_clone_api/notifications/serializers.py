from rest_framework import serializers
from notifications.models import Notification
from follows.models import Follow, FollowRequest

class NotificationSerializer(serializers.ModelSerializer):
    from_user = serializers.SerializerMethodField()
    is_following = serializers.SerializerMethodField()
    is_follower = serializers.SerializerMethodField()
    follow_request = serializers.SerializerMethodField()

    class Meta:
        model = Notification
        fields = ["id", "from_user", "notification_type", "is_read", "created_at", "object_id", "is_following", "is_follower", "follow_request"]

    def get_from_user(self, obj):
        return {
            "username": obj.from_user.username,
            "profile_picture": obj.from_user.profile_picture
        }
    
    def get_is_following(self, obj):
        request = self.context.get("request")

        return Follow.objects.filter(follower=request.user, followee=obj.from_user).exists()
    
    def get_is_follower(self, obj):
        request = self.context.get("request")

        return Follow.objects.filter(follower=obj.from_user, followee=request.user).exists()
    
    def get_follow_request(self, obj):
        request = self.context.get("request")

        return FollowRequest.objects.filter(from_user=request.user, to_user=obj.from_user, status="pending").exists()