from django.db import models
from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from chat.models import Message, Conversation
from chat.serializers import GetMessageSerializer, CreateMessageSerializer, ConversationSerializer, ConversationDetailSerializer, UserConversationSerializer
from users.models import User
from django.shortcuts import get_object_or_404

class MessageView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, conversation_id):
        conversation = get_object_or_404(Conversation, id=conversation_id, participants=request.user)
        messages = conversation.message_conversation.all().order_by("created_at")
        serializer = GetMessageSerializer(messages, many=True)
        return Response(serializer.data)

    def post(self, request, conversation_id):
        conversation = get_object_or_404(Conversation, id=conversation_id, participants=request.user)
        serializer = CreateMessageSerializer(data=request.data, context={"request": request})

        if serializer.is_valid():
            serializer.save(conversation=conversation)

            return Response(serializer.data, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class CreateOrGetConversationView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        other_user_id = request.data.get("user_id")

        if not other_user_id:
            return Response({"error": "user_id is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        other_user = get_object_or_404(User, id=other_user_id)

        conversations = Conversation.objects.filter(participants=request.user).filter(participants=other_user)

        if conversations.exists():
            conversation = conversations.first()
        else:
            conversation = Conversation.objects.create()
            conversation.participants.add(request.user, other_user)

        serializer = ConversationSerializer(conversation)

        return Response(serializer.data)
    

class ConversationDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, conversation_id):
        conversation = get_object_or_404(Conversation, id=conversation_id, participants=request.user)
        serializer = ConversationDetailSerializer(conversation)
        return Response(serializer.data)
    
class UserConversationView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        conversations = Conversation.objects.filter(participants=request.user)
        serializer = UserConversationSerializer(conversations, many=True)

        return Response(serializer.data)