import os
from django.conf import settings
from rest_framework import serializers
from stories.models import Story

class GetStorySerializer(serializers.ModelSerializer):
    is_viewed = serializers.SerializerMethodField()

    class Meta:
        model = Story
        fields = ["id", "user", "image_src", "content", "created_at", "is_viewed"]

    def get_is_viewed(self, obj):
        request = self.context.get("request")
        return obj.view_user.filter(user=request.user).exists()

class StoryCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Story
        fields = ["image_src", "content"]

    def create(self, validated_data):
        request = self.context.get("request")
        # image = request.FILES.get("file")
        image_src = request.data.get("image_src")

        # image_path = os.path.join(settings.NEXT_PUBLIC_DIR, imageSrc)

        # with open(image_path, "wb+") as destination:
        #     for chunk in image.chunks():
        #         destination.write(chunk)

        if request and hasattr(request, "user"):
            validated_data["user"] = request.user

        story = Story.objects.create(**validated_data)

        return story