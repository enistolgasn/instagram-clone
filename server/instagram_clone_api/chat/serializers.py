from rest_framework import serializers
from chat.models import Message
from users.models import User
from chat.models import Conversation
from users.serializers import GetProfileInfoSerializer

class GetMessageSerializer(serializers.ModelSerializer):
    sender = GetProfileInfoSerializer(read_only=True)

    class Meta:
        model = Message
        fields = ["id", "sender", "content", "created_at", "is_read", "sender_id"]

class CreateMessageSerializer(serializers.ModelSerializer):
    conversation = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = Message
        fields = ["id", "conversation", "content", "created_at", "is_read"]

    def create(self, validated_data):
        request = self.context.get("request")
        validated_data["sender"] = request.user
        return super().create(validated_data)
    
class ConversationSerializer(serializers.ModelSerializer):
    participants = GetProfileInfoSerializer(many=True)

    class Meta:
        model = Conversation
        fields = ["id", "participants", "created_at"]

class ConversationDetailSerializer(serializers.ModelSerializer):
    participants = GetProfileInfoSerializer(many=True)
    messages = GetMessageSerializer(source="message_conversation", many=True)

    class Meta:
        model = Conversation
        fields = ["id", "participants", "messages", "created_at"]

class GetParticipantsSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "fullname", "profile_picture"]

class UserConversationSerializer(serializers.ModelSerializer):
    participants = GetParticipantsSerializer(many=True)
    last_message = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = ["id", "participants", "created_at", "last_message"]

    def get_last_message(self, obj):
        last_msg = obj.message_conversation.first()

        if last_msg:
            return GetMessageSerializer(last_msg).data
        
        return None